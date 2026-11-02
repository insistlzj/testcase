import fs from 'node:fs/promises';import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview,assertPreparation} from '../../scripts/execution-preparation.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {rewrite} from './preview-business-label-draft.mjs';
const base='work/liveshow-regenerate-261015-001',repair=base+'/business-label-repair-261016';
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const preflight=await runGeneratorPreflight(process.cwd());await verifyMainBasis(process.cwd(),'liveshow-proto');
const staged=[];
for(let end of ['user','guild','admin']){
 let dir=base+'/'+end,[source,oldSource,cov,units,semantic,manifest,drafts]=await Promise.all([read(dir+'/independent-source-contracts.json'),read(repair+'/'+end+'/independent-source-contracts.json'),read(dir+'/requirement-coverage.json'),read(dir+'/requirement-units.json'),read(dir+'/semantic-scenario-designs.json'),read(dir+'/generation-input-manifest.json'),read(dir+'/business-label-repair/draft.json')]);
 assert.deepEqual(source,await read(repair+'/'+end+'/source-before-final-phrasing.json'));const tracking=new Map(source.场景契约.map(p=>[p.场景标识,p.固定流程编号]));source.场景契约=structuredClone(oldSource.场景契约);for(let p of source.场景契约)if(tracking.get(p.场景标识)!==undefined)p.固定流程编号=tracking.get(p.场景标识);let by=new Map(drafts.map(x=>[x.场景标识,x])),changed=new Map();
 for(let p of source.场景契约){let d=by.get(p.场景标识);if(!d)continue;let old=structuredClone(p),transform=s=>rewrite(s,d);
  for(let[k,v]of Object.entries(p.用例契约))p.用例契约[k]=v.map(transform);
  if(fingerprint(old.用例契约)===fingerprint(p.用例契约))continue;
  const walk=x=>typeof x==='string'?transform(x):Array.isArray(x)?x.map(walk):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,['路径','SHA256','SHA-256','位置'].includes(k)?v:walk(v)])):x;
  for(let k of ['外部配合','环境准备','投影依据'])if(p[k])p[k]=walk(p[k]);
  if(p.计算){if(p.计算.数据范围)p.计算.数据范围=transform(p.计算.数据范围);for(let v of p.计算.变量||[])if(v.业务含义)v.业务含义=transform(v.业务含义);}
  const reason=transform(old.执行准备设计.删去条件的影响),selections=old.执行准备设计.条件用途.map(x=>({...x,条件:transform(x.条件),必要性:transform(x.必要性)}));
  selectPreparation(p,selections,{删去条件的影响:reason,优先级判断:old.执行准备设计.优先级判断,...old.执行准备设计.受控准备?{受控准备:walk(old.执行准备设计.受控准备)}:{}});
  const detail=Object.entries(d.映射).map(([c,m])=>`${c}对应${m.名称}`).join('；');
  recordPreparationReview(p,transform(old.执行准备设计.语义复核.复核说明)+' 本轮仅调整对象指代：'+detail+'；原条件用途、关联步骤、权限状态、输入值及单一业务结果保持。');assertPreparation(p);
  if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
  p.中文对象指代复核={原契约SHA256:fingerprint(old.用例契约),映射:d.映射,词组:d.词组,说明:'中文名称是对象指代，不是真实系统名称；未增加或改变业务规则。具体值仍使用现有数据，执行时取得的值不虚构。'};
  assert.equal(p.用例契约.操作步骤.length,old.用例契约.操作步骤.length);assert.equal(p.用例契约.预期结果.length,old.用例契约.预期结果.length);const math=c=>c?{...c,数据范围:null,变量:(c.变量||[]).map(v=>({...v,业务含义:null}))}:c;assert.deepEqual(math(p.计算),math(old.计算));
  // Preserve actual input tokens, paths, IDs, hashes, and password samples exactly.
  const literal=s=>s.match(/[A-Za-z0-9_./-]{3,}/g)||[];
  for(let key of ['前置条件','操作步骤','预期结果','备注'])for(let[i,s]of old.用例契约[key].entries())for(let token of literal(s))if(!d.映射[token]&&!/^[A-Z]\d+$/.test(token))assert(p.用例契约[key][i].includes(token),`${p.场景标识} 实际输入被改写：${token}`);
  changed.set(p.场景标识,p);
 }
 for(let row of cov.逐项){let touched=false;for(let b of row.分支基线||[])if(changed.has(b.源场景标识)){let p=changed.get(b.源场景标识);Object.assign(b,{用例契约:p.用例契约,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,尚缺内容:p.尚缺内容});touched=true;}if(touched){row.状态='未覆盖';for(let b of row.分支){b.状态='未覆盖';delete b.用例编号;b.说明='中文对象指代源设计修复，返回计划渲染；来源分支不变';}row.分支基线复核={说明:'仅调整既有对象的可读指代，不改变来源分支和单一业务结果',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}}
 sealCoverageBranches(units,cov);cov.语义复核={说明:'本轮既有交付对象指代修复；原生成缺口仍保留',内容SHA256:reviewHash(cov)};
 for(let p of changed.values()){let s=semantic.语义设计.find(s=>s.场景标识===p.场景标识);assert(s);Object.assign(s,{前置条件:p.用例契约.前置条件,操作步骤:p.用例契约.操作步骤,预期结果:p.用例契约.预期结果,测试数据:p.用例契约.备注,计算:p.计算,执行准备设计:p.执行准备设计,中文对象指代复核:p.中文对象指代复核,...p.字段设计复核?{字段设计复核:p.字段设计复核}:{}});}
 staged.push({end,dir,source,cov,semantic,manifest,changed:changed.size});
}
await assertGeneratorPreflightCurrent(process.cwd(),preflight);
for(let x of staged){for(let[n,v]of Object.entries({'independent-source-contracts.json':x.source,'requirement-coverage.json':x.cov,'semantic-scenario-designs.json':x.semantic}))await save(x.dir+'/'+n,v);for(let file of ['scripts/business-object-labels.mjs','scripts/business-object-labels.test.mjs',base+'/apply-business-label-repair.mjs',base+'/preview-business-label-draft.mjs',x.dir+'/business-label-repair/draft.json'])if(!x.manifest.输入文件.some(e=>e.路径===file))x.manifest.输入文件.push({路径:file,角色:file.endsWith('draft.json')?'本次派生产物':'执行工具',内容类型:'中文对象指代修复；禁止定义业务规则',允许定义业务规则:false});x.manifest.输入文件=x.manifest.输入文件.filter(e=>!e.路径.endsWith('/business-label-repair-261016/'+x.end+'/draft.json'));for(let e of x.manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(x.dir+'/generation-input-manifest.json',x.manifest);console.log(x.end,x.changed);}
await save(repair+'/application-check.json',{状态:'已应用源设计，待导出检查',生成前检查:preflight,修改源场景:staged.map(x=>({端:x.end,数量:x.changed})),新增业务场景:0});
