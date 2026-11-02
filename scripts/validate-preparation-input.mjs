import {assertPriorityDistribution} from './priority-review.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {assertPreparation,preparationHash,preparationPlanFromCase,assertPreparationContract} from './execution-preparation.mjs';
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
export const preparationEvidenceHash = manifest => hash(JSON.stringify(manifest.输入文件
  .filter(e=>['当前业务证据','风险与缺口'].includes(e.角色)).map(e=>[e.路径,e['SHA-256']]).sort((a,b)=>a[0].localeCompare(b[0]))));

// This gate is shared by both input schemas. File names are only legacy aliases;
// declared source-design paths/types and rule/case fallbacks prevent omission.
export async function loadPreparationInput(root, manifest, taskDirectory) {
  if(taskDirectory && path.resolve(taskDirectory)!==path.resolve(root,manifest.任务工作目录 || ''))throw new Error('执行准备任务目录与当前清单位置不一致');
  const entries=new Map(manifest.输入文件.map(e=>[e.路径,e]));
  const read=async relative=>{
    if(typeof relative!=='string'||path.isAbsolute(relative)||path.relative(root,path.resolve(root,relative)).startsWith('..'))throw new Error('执行准备输入路径越界');
    if(!relative.startsWith((manifest.任务工作目录 || '')+'/'))throw new Error('执行准备派生产物不属于当前任务目录');
    const entry=entries.get(relative);
    if(!entry || entry.角色!=='本次派生产物')throw new Error('执行准备输入必须登记为本次派生产物');
    const bytes=await fs.readFile(path.resolve(root,relative));
    if(hash(bytes)!==entry['SHA-256'])throw new Error(`执行准备输入哈希变化：${relative}`);
    return JSON.parse(bytes);
  };
  const declared=manifest.执行准备源设计 || [];
  if(!Array.isArray(declared))throw new Error('执行准备源设计必须为路径数组');
  const sourcePaths=[...new Set([...declared,...manifest.输入文件.filter(e=>e.角色==='本次派生产物'&&
    (/独立来源契约|独立源设计|源场景设计/u.test(e.内容类型 || '')||e.路径.endsWith('/independent-source-contracts.json'))).map(e=>e.路径)])];
  const plans=new Map(), priorityReports=[];
  for(const relative of sourcePaths){
    const source=await read(relative);
    if(!Array.isArray(source.场景契约))throw new Error('源设计缺少场景契约数组');
    priorityReports.push([source.场景契约,source.优先级分布复核]);
    for(const plan of source.场景契约){
      if(!plan.场景标识||plans.has(plan.场景标识))throw new Error('源设计场景标识为空或重复');
      plans.set(plan.场景标识,plan);
    }
  }
  let legacyHashes={},allowLegacy=false;
  if(manifest.执行准备兼容基线){
    const baseline=await read(manifest.执行准备兼容基线);
    if(manifest.执行准备模式!=='既有交付迁移'||baseline.任务工作目录!==manifest.任务工作目录||!manifest.任务工作目录
      ||baseline.项目目录!==manifest.项目目录||baseline.来源基线SHA256!==preparationEvidenceHash(manifest))throw new Error('兼容基线仅限同任务、同项目、同来源的既有交付迁移；新批次或来源变化必须复核');
    if(!baseline.源快照?.startsWith(manifest.任务工作目录+'/'))throw new Error('兼容源快照必须保存在本任务目录');
    const snapshot=await read(baseline.源快照);
    const frozen=new Map((snapshot.场景契约 || []).map(p=>[p.场景标识,preparationHash(p)]));
    for(const [id,digest]of Object.entries(baseline.源设计 || {}))if(frozen.get(id)!==digest)throw new Error('兼容基线扩充或与冻结源快照不符');
    legacyHashes=baseline.源设计 || {};allowLegacy=true;
  }
  const checkedPlans=new Map();
  const check=async plan=>{
    const status=assertPreparation(plan,legacyHashes,{allowLegacy});
    const evidence=plan.执行准备设计?.受控准备?.准备依据;
    const refs=[...(plan.准备引用 || []),...(evidence?[evidence]:[])];
    for(const ref of refs){
      if((plan.准备引用 || []).includes(ref)&&!String(ref.位置 || '').trim())throw new Error('准备引用缺少可定位位置');
      const entry=entries.get(ref.路径);
      if(!entry||entry['SHA-256']!==ref.SHA256||!['执行工具','本次派生产物'].includes(entry.角色))throw new Error('准备引用未登记或哈希不一致；不得把准备说明当成业务证据');
      if(path.isAbsolute(ref.路径)||path.relative(root,path.resolve(root,ref.路径)).startsWith('..'))throw new Error('准备引用路径越界');
      if(hash(await fs.readFile(path.resolve(root,ref.路径)))!==ref.SHA256)throw new Error('准备引用内容已变化，复核失效');
    }
    checkedPlans.set(plan.场景标识,plan);
    return status;
  };
  const issues=new Map();
  for(const plan of plans.values())if(!plan.尚缺内容?.length){try{await check(plan);}catch(error){issues.set(plan.场景标识,error.message);}}
  checkedPlans.clear();
  const checkCase=async(testcase,scene)=>{const plan=plans.get(scene?.场景标识);const status=await check(plan || preparationPlanFromCase(testcase,scene));if(plan)assertPreparationContract(plan,testcase);return status;};
  const assertPriorityBatch=()=>{
    const sourced=new Set();
    for(const [rows,report] of priorityReports){
      if(!rows.some(p=>checkedPlans.has(p.场景标识)))continue;
      const ready=rows.filter(p=>!issues.has(p.场景标识)&&!p.尚缺内容?.length);
      assertPriorityDistribution(ready,report);
      for(const p of ready)sourced.add(p.场景标识);
    }
    const fallback=[...checkedPlans.values()].filter(p=>!sourced.has(p.场景标识));
    if(fallback.length)assertPriorityDistribution(fallback,manifest.优先级分布复核);
  };
  return {plans,check,checkCase,assertPriorityBatch,issues,hasSources:sourcePaths.length>0};
}
