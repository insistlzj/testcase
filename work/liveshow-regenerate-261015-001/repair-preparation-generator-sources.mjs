import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview,assertPreparation} from '../../scripts/execution-preparation.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';

const base='work/liveshow-regenerate-261015-001',out=`${base}/preparation-generator-repair-261016`;
const read=async p=>JSON.parse(await fs.readFile(p,'utf8'));
const save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const preflight=await runGeneratorPreflight(process.cwd());
const drafts=(await read(`${base}/preparation-samples-review-261016/source-design-drafts.json`)).场景契约;
const comparison=await fs.readFile(`${base}/preparation-samples-review-261016/前置条件修复-3条样例对照.md`,'utf8');
const ids=['USER-03-0009','GUILD-03-0105','ADMIN-10-0066'];
const related=new Set(['SC-326FA2B4C7F740','SC-B512D8A44C48CB','SC-13FAF755A7A370','SC-26DD6556957D4A']);
const staged=[],changes=[];
for(const [i,end]of ['user','guild','admin'].entries()){
 const dir=`${base}/${end}`;
 await fs.mkdir(`${out}/${end}`,{recursive:true});
 const names=['independent-source-contracts.json','semantic-scenario-designs.json','requirement-coverage.json','generation-input-manifest.json','final-testcases.json','candidate-testcases.json','business-rule-catalog.json','test-scenario-library.json'];
 for(const name of names)await fs.copyFile(`${dir}/${name}`,`${out}/${end}/${name}`,fs.constants.COPYFILE_EXCL);
 const [source,semantic,cov,units,manifest,oldCases]=await Promise.all(['independent-source-contracts.json','semantic-scenario-designs.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json','final-testcases.json'].map(n=>read(`${dir}/${n}`)));
 const draft=drafts[i],changed=new Map();
 const body=comparison.split(`### ${ids[i]} 数据与准备\n\n`)[1].split('\n## ')[0];
 const dataFile=`${dir}/test-data/preparation-repair-261016.md`;
 await fs.writeFile(dataFile,`# ${ids[i]} 测试数据与准备\n\n全部为待执行的数据设计，实际账号、记录和时间需在执行时核对填写。\n\n${body}\n`);
 const ref={路径:dataFile,SHA256:fingerprint(await fs.readFile(dataFile)),位置:`${ids[i]} 测试数据与准备`,用途:'本轮已审查的样本与正常准备方法；不定义业务规则'};
 for(const p of source.场景契约){
  if(p.场景标识!==draft.场景标识&&!(end==='admin'&&related.has(p.场景标识)))continue;
  const old=structuredClone(p),uses=structuredClone(draft.执行准备设计.条件用途);
  // The four two-day observations share events, but count different objects/days.
  if(end==='admin'){
   assert(p.用例契约.前置条件.some(c=>c.includes('两天无其他违规')));
   const nextDay=p.用例契约.操作步骤[2].includes('+1'),session=p.验证子项.includes('场')||p.用例契约.预期结果[0].startsWith('违规场次');
   uses[1].必要性='两张工单须分别来自两日且均已确认未作废，否则无法判断同一跨日业务对象是否在各提交日分别计入；提交和确认的时点对照见本条时间表';
   uses[2].条件=`${nextDay?'统计日次日':'统计日'}查询范围内无其他违规${session?'场次':'主播'}`;
   uses[2].必要性=`本条查询的是${nextDay?'次日':'当日'}全部违规${session?'场次':'主播'}，有其他应计对象时就不能断言去重总数为1${session?'场':'人'}`;
  }
  p.用例契约.备注=[`测试数据：${dataFile}；${ids[i]} 测试数据与准备。执行前按表核对样本，实际标识和时间尚未填写`];
  p.准备引用=[ref];
  const reason=end==='admin'?uses.map(u=>u.必要性).join('；')+'。具体时刻保留在时间表中作为样本，跨日和提交早于确认的关系不得删去；不是产品时间阈值。':draft.执行准备设计.语义复核.复核说明;
  selectPreparation(p,uses,{删去条件的影响:uses.map(u=>u.必要性).join('；'),优先级判断:p.优先级依据});
  recordPreparationReview(p,reason);assertPreparation(p);
  p.说明=reason;p.前置分层复核={原契约SHA256:fingerprint(old.用例契约),删减依据:reason,逐项判断:draft.逐项删移依据};
  if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
  const s=semantic.语义设计.find(s=>s.场景标识===p.场景标识);assert(s);
  Object.assign(s,{前置条件:p.用例契约.前置条件,测试数据:p.用例契约.备注,执行准备设计:p.执行准备设计,准备引用:p.准备引用,说明:p.说明});
  assert.deepEqual(old.用例契约.操作步骤,p.用例契约.操作步骤);assert.deepEqual(old.用例契约.预期结果,p.用例契约.预期结果);
  const c=oldCases.测试用例.find(c=>c.备注.some(n=>n===`场景：${p.场景标识}`));assert(c);
  p.固定用例编号=c.用例编号;
  changed.set(p.场景标识,p);changes.push({端:end,场景标识:p.场景标识,用例编号:c.用例编号,原前置:old.用例契约.前置条件,现前置:p.用例契约.前置条件,数据说明:dataFile});
 }
 for(const row of cov.逐项){
  let touched=false;
  for(const b of row.分支基线||[])if(changed.has(b.源场景标识)){b.用例契约=changed.get(b.源场景标识).用例契约;touched=true;}
  if(touched){for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.状态='未覆盖';row.分支基线复核={说明:'只修复已批准场景的准备分层，保留独立分支、角色、被测动作和预期；返回契约渲染验证',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 }
 sealCoverageBranches(units,cov);cov.语义复核={说明:'局部准备修复；不代表其余场景已重新审查或完整覆盖',内容SHA256:reviewHash(cov)};
 const entries=[[dataFile,'本次派生产物','测试样本与准备说明，不定义业务规则'],[`${base}/repair-preparation-generator-sources.mjs`,'执行工具','已批准源设计修复'],...['execution-preparation.mjs','precondition-quality.mjs','preparation-design.mjs','execution-preparation.test.mjs','precondition-quality.test.mjs','generator-preflight.mjs'].map(n=>[`scripts/${n}`,'执行工具','准备分层与复核检查实现'])];
 for(const [路径,角色,内容类型]of entries)if(!manifest.输入文件.some(e=>e.路径===路径))manifest.输入文件.push({路径,角色,内容类型,允许定义业务规则:false});
 staged.push({dir,source,semantic,cov,manifest});
}
await assertGeneratorPreflightCurrent(process.cwd(),preflight);
for(const x of staged){
 await save(`${x.dir}/independent-source-contracts.json`,x.source);await save(`${x.dir}/semantic-scenario-designs.json`,x.semantic);await save(`${x.dir}/requirement-coverage.json`,x.cov);
 for(const e of x.manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${x.dir}/generation-input-manifest.json`,x.manifest);
}
await save(`${out}/source-repair-check.json`,{状态:'局部源设计修复已应用，待下游渲染及导出',生成前检查:preflight,修改:changes});
console.log(JSON.stringify(changes.map(c=>({端:c.端,用例:c.用例编号})),null,2));
