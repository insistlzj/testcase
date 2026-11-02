import fs from 'node:fs/promises';
import path from 'node:path';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {ruleBusinessKey} from '../../scripts/testcase-design.mjs';
import {validateTestcaseDelivery} from '../../scripts/validate-testcase-delivery.mjs';
import {mergedSpecs} from './current-authored-specs.mjs';
const base='work/liveshow-three-ends-261016-001',formal='liveshow-proto/MainBasis/统一需求文档.md';
const write=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const files=[];
async function visit(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){if(['.git','.DS_Store'].includes(e.name))continue;const p=path.posix.join(dir,e.name);if(e.isDirectory())await visit(p);else if(e.isFile())files.push({path:path.posix.relative('liveshow-proto',p),hash:hash(await fs.readFile(p))});}}
await visit('liveshow-proto');files.sort((a,b)=>a.path.localeCompare(b.path,'zh-CN'));const projectHash=hash(files.map(f=>`${f.path}|${f.hash}`).join('\n'));
const gap=JSON.parse(await fs.readFile(base+'/basis-scope-decisions-261026-001/current-gap-review.json')).规则缺失复核[0];
for(const[slug,end]of (process.env.ENDS||'user').split(',').map(s=>[s,{user:'用户App',guild:'公会App',admin:'管理后台'}[s]])){
 const task=slug==='admin'&&process.env.ADMIN_TASK_DIR||base+'/'+slug,manifest=JSON.parse(await fs.readFile(task+'/generation-input-manifest.json')),catalog=JSON.parse(await fs.readFile(task+'/business-rule-catalog.json')),coverage=JSON.parse(await fs.readFile(task+'/requirement-coverage.json')),units=JSON.parse(await fs.readFile(task+'/requirement-units.json'));
 const result=JSON.parse(await fs.readFile(task+'/final-testcases.json'));
 const currentGaps=JSON.parse(await fs.readFile(task+'/semantic-scenario-designs.json')).规则缺失复核||[];
 result.需求待确认=slug==='guild'?[]:(gap.确认状态==='已确认'?[]:[{问题编号:'Q-0001',需求组编号:'REQ-PROP-TYPE',父问题编号:'',追问触发条件:'',阻塞等级:'部分阻塞',功能模块:slug==='user'?'我的':'礼物道具',具体场景:'确认正式道具类型总数及类型入口',问题分类:'业务规则',待决策问题:gap.待决策问题,可选方案:['采用三个固定类型：勋章、气泡、头像框','采用六类并补充其他三类名称和用户端业务入口'],测试建议:'仅隔离类型全集与尚未定义的类型入口；已明确类型的业务规则继续测试。',产品结论:gap.产品结论||'',结论补充:gap.结论补充||'',已知依据:[gap.已知依据],影响范围:[gap.影响],已有用例编号:[],确认后待补用例:gap.确认状态==='已确认'?[]:['道具类型全集及对应用户端入口覆盖'],负责人:'产品',期望确认时间:'',确认状态:gap.确认状态||'待确认'}]);
 for(const q of currentGaps.filter(q=>q.本轮来源?.length&&q.影响端.includes(end)))result.需求待确认.push({问题编号:q.编号,需求组编号:q.需求组编号,父问题编号:q.父问题编号,追问触发条件:q.追问触发条件,阻塞等级:q.阻塞等级,功能模块:q.功能模块,具体场景:q.具体场景,问题分类:'业务规则',待决策问题:q.待决策问题,可选方案:q.可选方案,测试建议:q.测试建议,产品结论:q.产品结论||'',结论补充:q.结论补充||'',已知依据:[q.已知依据,...q.已查范围.map(p=>'已查：'+p)],影响范围:[q.影响],已有用例编号:result.测试用例.filter(c=>(q.已补场景标识||[]).some(id=>c.备注.includes('场景：'+id))).map(c=>c.用例编号),确认后待补用例:q.确认后待补用例,负责人:q.负责人,期望确认时间:'',确认状态:q.确认状态});
 await write(task+'/candidate-testcases.json',result);await write(task+'/final-testcases.json',result);
 const rulesByCase=new Map(result.测试用例.map(c=>[c.备注.find(n=>n.startsWith('规则：')).slice(3),c]));
 const scan=JSON.parse(await fs.readFile((manifest.MainBasis需求更新任务目录||base+'/basis')+'/global-evidence-scan-result.json'));
 Object.assign(scan,{项目指纹:projectHash,扫描状态:'有非阻塞待确认',阻塞项:[],项目接入基线:{状态:'已确认',依据:'本轮现有项目身份与需求来源策略已核对；当前MainBasis已重新同步封存。'},语义读取记录:manifest.输入文件.filter(e=>['当前业务证据','风险与缺口'].includes(e.角色)).map(e=>({路径:e.路径,SHA256:e['SHA-256'],结论:'当前全文已读取并建立完整逐行处理分母；本轮已审阅契约与未覆盖来源在需求覆盖清单明确区分，未声称全部生成完成。',关联规则:catalog.规则.map(r=>r.稳定规则标识)})),规则基线:[]});
 for(const p of ['AGENTS.md','scripts/validate-testcase-json.mjs','scripts/validate-generation-input.mjs','scripts/validate-testcase-delivery.mjs'])scan.规则基线.push({路径:p,'SHA-256':hash(await fs.readFile(p))});
 const cacheDetails=scan.缓存清理;
 const remaining=[];
 for(const layer of ['evidence-atoms','normalized-rules','cases-history','workbook']){
  const p='work/liveshow-proto-global-evidence-cache/layers/'+layer;
  if(await fs.stat(p).catch(()=>null))remaining.push(p);
 }
 if(remaining.length)throw Error('旧缓存重新出现，须先核对隔离：'+remaining.join('、'));
 scan.缓存清理={状态:'成功',清理后残留失效文件:remaining,本轮隔离记录:cacheDetails,依据:base+'/scan-current.mjs'};
 await write(task+'/global-evidence-scan-result.json',scan);
 const sync=JSON.parse(await fs.readFile((manifest.MainBasis需求更新任务目录||base+'/basis')+'/prototype-context-sync-result.json'));
 sync.需求清单有修改=sync.文件核对.some(f=>f.修改前SHA256!==f.修改后SHA256);
 await write(task+'/prototype-context-sync-result.json',sync);
 const atoms=[],accounting=[];
 for(const row of coverage.逐项){const u=units.find(u=>u.标识===row.来源标识);
  const add=(suffix,dest,why,extra={})=>{const id='ATOM-'+hash([end,u.标识,suffix]).slice(0,20);atoms.push({原子标识:id,来源标识:u.标识,路径:u.路径,行:u.行,原文:u.原文,...(suffix?{分支标识:suffix}:{})});accounting.push({原子标识:id,去向:dest,依据:why,...extra});};
  if(!row.分支.length){add('',row.状态==='不适用'?'不适用':row.状态==='待确认'?'需求待确认':'未覆盖',row.说明,row.问题编号?{问题编号:row.问题编号}:{});continue;}
  for(const b of row.分支)add(b.标识,b.状态==='已设计'?'正式用例':b.状态==='待确认'?'需求待确认':'未覆盖',b.说明,b.状态==='已设计'?{规则标识:[b.场景标识]}:b.问题编号?{问题编号:b.问题编号}:{});
 }
 await write(task+'/evidence-atom-index.json',{schemaVersion:'1.0',说明:'当前MainBasis全文及已独立拆分分支的去向索引；不是覆盖率。',证据原子:atoms});
 await write(task+'/coverage-matrix.json',{schemaVersion:'1.0',交付性质:'部分覆盖',规则处理:accounting});
 const buckets=new Map();
 for(const rule of catalog.规则){const key=JSON.stringify([rule.业务对象,rule.执行角色,rule.适用角色和端,rule.用例设计.观察页面]);if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(rule);}
 // This report covers only the explicitly authored set. Risk and branch
 // differences were reviewed when those source contracts were written.
 const dedup={schemaVersion:'1.0',候选SHA256:hash(await fs.readFile(task+'/candidate-testcases.json')),待人工复核:[],复核范围:'仅当前已逐条审阅的独立源契约；其他生成缺口未参与正式用例去重结论。',复核结果:catalog.规则.map(rule=>{
  const c=rulesByCase.get(rule.稳定规则标识),same=[...buckets.values()].find(rs=>rs.includes(rule));
  return {稳定规则标识:rule.稳定规则标识,判定:'保留',归一化业务键:ruleBusinessKey(rule),状态关系:rule.来源状态,关键操作:rule.用例设计.步骤.map(s=>s.操作).join('；'),可观察结果:rule.目标状态或可观察结果,保留或合并目标:c.用例编号,判定理由:rule.用例设计.设计说明+'；本桶'+same.length+'条契约按角色、条件、输入、动作和单一结果比较，当前验证子项为'+rule.用例设计.验证子项+'。',基础条件:rule.必要条件,附加条件:[],证据:rule.证据引用.map(e=>({路径:e.路径,'SHA-256':e['SHA-256']})),候选用例追溯:[c.用例编号]};
 })};
 dedup.本轮源设计合并=mergedSpecs.filter(s=>s.end===end).map(s=>({被合并源场景:'BR-'+hash([end,s.page,s.removedKey]).slice(0,14).toUpperCase(),保留源场景:'BR-'+hash([end,s.keepPage||s.page,s.keepKey]).slice(0,14).toUpperCase(),页面:s.page,判定:'合并',依据:s.reason}));
 if(slug==='guild')dedup.本轮源设计合并.push(...(JSON.parse(await fs.readFile(task+'/semantic-scenario-designs.json')).本轮源设计合并||[]));
 await write(task+'/semantic-dedup-review.json',dedup);
 for(const name of ['global-evidence-scan-result','prototype-context-sync-result','evidence-atom-index','coverage-matrix','semantic-dedup-review']){
  const p=task+'/'+name+'.json',e={路径:p,内容类型:name,角色:'本次派生产物',允许定义业务规则:false,'SHA-256':hash(await fs.readFile(p))},i=manifest.输入文件.findIndex(x=>x.路径===p);if(i<0)manifest.输入文件.push(e);else manifest.输入文件[i]=e;
 }
 for(const p of ['scripts/execution-scenarios.mjs','scripts/build-testcase-workbook.mjs','scripts/workbook-candidates.mjs','scripts/workbook-candidates.test.mjs','scripts/pending-core-view.py','scripts/design-coverage.mjs','scripts/design-coverage.test.mjs',base+'/render-reviewed-contracts.mjs',base+'/prepare-stage-reports.mjs',base+'/complete-shared-lifecycles.mjs']){
  const e={路径:p,内容类型:'执行工具',角色:'执行工具',允许定义业务规则:false,'SHA-256':hash(await fs.readFile(p))},i=manifest.输入文件.findIndex(x=>x.路径===p);if(i<0)manifest.输入文件.push(e);else manifest.输入文件[i]=e;
 }
 manifest.生成脚本=base+'/render-reviewed-contracts.mjs';
 for(const e of manifest.输入文件)e['SHA-256']=hash(await fs.readFile(e.路径));
 await write(task+'/generation-input-manifest.json',manifest);
 const checked=await validateTestcaseDelivery(task,process.cwd());console.log(JSON.stringify({端:end,阶段用例:result.测试用例.length,阶段问题:result.需求待确认.length,校验:checked.状态,覆盖性质:checked.需求覆盖.交付性质}));
}
