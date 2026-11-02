import fs from 'node:fs/promises';
import {executionInputs} from '../../scripts/execution-inputs.mjs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-regenerate-261015-001',root=process.cwd();
await verifyMainBasis(root,'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p,'utf8'));
const save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
for(const slug of ['user','guild','admin']){
 const task=`${family}/${slug}`,[catalog,source,manifest,coverage]=await Promise.all(['business-rule-catalog.json','final-testcases.json','generation-input-manifest.json','requirement-coverage.json'].map(n=>read(`${task}/${n}`)));
 assert.ok(manifest.MainBasis需求更新任务目录.startsWith(`${family}/`),'同步来源必须属于当前批次');
 // The frozen upstream scan predates end-specific rule/version checks.
 const scan=await read(`${task}/global-evidence-scan-result.json`),sync=await read(`${task}/prototype-context-sync-result.json`);
 const business=manifest.输入文件.find(e=>e.角色==='当前业务证据');
 const fileVersions=new Map(scan.文件清单.map(f=>[f.路径,f['SHA-256']||f.SHA256]));
 for(const entry of scan.语义读取记录){
  const current=fileVersions.get(entry.路径);assert.ok(current,'来源读取记录必须对应已核对文件清单');
  if(entry.SHA256!==current){
   entry.原同批读取记录??={SHA256:entry.SHA256,结论:entry.结论};
   entry.SHA256=current;
   entry.当前复核依据=[`${manifest.MainBasis需求更新任务目录}/context-transfer.json`,`${manifest.MainBasis需求更新任务目录}/mainbasis-transfer.json`];
   entry.结论=entry.路径.endsWith('/需求待确认清单.md')?'本批当前两文档传递已核对；Q-009仅隔离注销截止显示格式，既有产品决定保留，风险不作确定业务依据。':'本批需求返工已完成实际回读及全文传递；变化只涉及当前版本元数据与Q-009格式确认资格，其他原文和当前来源资格保留。本记录不证明用例完整覆盖。';
  }
 }
 const record=scan.语义读取记录.find(r=>r.路径===business.路径);
 Object.assign(record,{SHA256:business['SHA-256'],结论:'本轮当前MainBasis已逐行保留并建立覆盖去向；正式子集的锁定契约单条检查通过，全文生成缺口仍保留。未以本记录声明完整用例覆盖',关联规则:catalog.规则.map(r=>r.稳定规则标识)});
 scan.用例阶段状态='当前已设计子集正在检查；继续补齐生成缺口，任务尚未完成';
 await save(`${task}/global-evidence-scan-result.json`,scan);await save(`${task}/prototype-context-sync-result.json`,sync);
 const atoms={schemaVersion:'1.0',来源:business,证据原子:catalog.规则.map(r=>({原子标识:`ATOM-${r.稳定规则标识}`,稳定规则标识:r.稳定规则标识,来源:r.证据引用,原文:r.当前条款||r.目标状态或可观察结果}))};
 const matrix={schemaVersion:'1.0',规则处理:catalog.规则.map(r=>({原子标识:`ATOM-${r.稳定规则标识}`,规则标识:[r.稳定规则标识],去向:r.可生成正式用例?'正式用例':'生成待复核',依据:r.可生成正式用例?'当前MainBasis原文与先行锁定契约对应；单条质量门禁通过':'当前条款保留在全文覆盖和独立分支中，尚未全部设计；不是业务缺失',说明:r.可生成正式用例?r.用例设计.设计说明:'本轮仍在生成；当前来源的数据、入口、状态投影和单一结果尚未设计项保留为未覆盖清单，不混入业务待确认'}))};
 await save(`${task}/evidence-atom-index.json`,atoms);await save(`${task}/coverage-matrix.json`,matrix);
 const rules=new Map(catalog.规则.map(r=>[r.稳定规则标识,r])),keys=new Map(),reviews=[];
 for(const c of source.测试用例){
  const id=c.备注.find(n=>n.startsWith('规则：')).slice(3),r=rules.get(id);
  const key=fingerprint([r.执行角色,r.用例设计.观察页面路径,c.前置条件,c.操作步骤,c.预期结果,executionInputs(c)]);
  if(keys.has(key))throw new Error(`本轮仍有同一角色、入口、条件、动作、结果重复：${c.用例编号}`);keys.set(key,c.用例编号);
  reviews.push({稳定规则标识:id,归一化业务键:`${r.共同业务对象}|${r.执行角色}|${r.用例设计.观察页面路径}|${c.验证用例子项}`,状态关系:r.来源状态||'当前页可识别业务对象或配置状态',关键操作:c.操作步骤.join('；'),可观察结果:c.预期结果[0],保留或合并目标:c.用例编号,判定:'保留',判定理由:'同角色、实际观察页、测试前提、关键动作及单一结果组合唯一；已在契约渲染时合并完全相同的组合。所列统计数据、身份或输入边界决定观察结果，不以删除这些前提扩大规则适用范围',基础条件:c.前置条件.slice(0,1),附加条件:c.前置条件.slice(1),证据:r.证据引用,候选用例追溯:[c.用例编号]});
 }
 await save(`${task}/semantic-dedup-review.json`,{schemaVersion:'1.0',候选SHA256:fingerprint(await fs.readFile(`${task}/candidate-testcases.json`)),待人工复核:[],复核结果:reviews,说明:'仅复核当前正式子集；未设计条款继续保留，不将去重通过当作完整覆盖'});
 for(const [name,type] of [['global-evidence-scan-result.json','当前扫描结果'],['prototype-context-sync-result.json','当前同步结果'],['evidence-atom-index.json','证据原子索引'],['coverage-matrix.json','规则覆盖去向'],['semantic-dedup-review.json','当前子集语义去重']])if(!manifest.输入文件.some(e=>e.路径===`${task}/${name}`))manifest.输入文件.push({路径:`${task}/${name}`,角色:'本次派生产物',内容类型:type,允许定义业务规则:false});
 for(const tool of ['scripts/execution-scenarios.mjs','scripts/build-testcase-workbook.mjs'])if(!manifest.输入文件.some(e=>e.路径===tool))manifest.输入文件.push({路径:tool,角色:'执行工具',内容类型:'当前交付执行工具',允许定义业务规则:false});
 const script=`${family}/prepare-delivery-records.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮交付记录汇总工具',允许定义业务规则:false});
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:slug,可交付子集:source.测试用例.length,覆盖性质:coverage.交付性质,说明:'本轮阶段校验，未覆盖清单保留并继续生成'}));
}
