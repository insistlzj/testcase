import fs from'node:fs/promises';import assert from'node:assert/strict';
import{fingerprint,readUnits,seedMainBasisCoverage,requirementBranchHash,sealCoverageBranches,reviewHash}from'../../scripts/requirement-traceability.mjs';
import{preparationHash,preparationIssues,recordPreparationReview}from'../../scripts/execution-preparation.mjs';
import{verifyMainBasis}from'../../scripts/mainbasis.mjs';
const b='work/liveshow-regenerate-261015-001',basis=b+'/basis-v4',read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const version=await verifyMainBasis(process.cwd(),'liveshow-proto');assert.equal(version.baseline.需求更新任务目录,basis);
const newUnits=await readUnits(process.cwd(),version.baseline.文档);for(const u of newUnits)if(u.路径.endsWith('需求待确认清单.md'))u.风险=true;
const oldUnits=await read(b+'/user/requirement-units.json'),oldToNew=new Map(),lineMap=new Map();let cursor=0;
for(const old of oldUnits){while(cursor<newUnits.length&&(newUnits[cursor].路径!==old.路径||newUnits[cursor].原文!==old.原文))cursor++;assert(cursor<newUnits.length,'既有正文变化或遗漏：'+old.路径+':'+old.行);const cur=newUnits[cursor++];oldToNew.set(old.标识,cur);if(!old.风险)lineMap.set(old.行,cur.行);}
const oldFormal=fingerprint(await fs.readFile(basis+'/统一需求文档.md.before.md')),newFormal=version.baseline.文档[0]['SHA-256'];
const oldFP=fingerprint(oldUnits),newFP=fingerprint(newUnits),newIDs=new Set(newUnits.map(x=>x.标识));
function shift(value,key=''){
 if(typeof value==='string'){
  if(value===oldFormal)return newFormal;
  if(oldToNew.has(value))return oldToNew.get(value).标识;
  return value.replace(/MainBasis统一需求文档\.md:(\d+)/gu,(m,n)=>{assert(lineMap.has(+n),'未知来源位置：'+m);return'MainBasis统一需求文档.md:'+lineMap.get(+n);});
 }
 if(Array.isArray(value))return value.map(x=>shift(x));
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,shift(v,k)]));
 return value;
}
const filenames=['source-rule-extraction.json','source-scenario-discovery.json','mainbasis-page-index.json','independent-source-contracts.json','semantic-scenario-designs.json','state-transition-baseline.json','business-rule-catalog.json','test-scenario-library.json','evidence-atom-index.json','coverage-matrix.json','semantic-dedup-review.json'];
for(const e of ['user','guild','admin']){
 const d=b+'/'+e,backup=basis+'/downstream-before/'+e;await fs.mkdir(backup,{recursive:true});
 for(const n of [...filenames,'requirement-units.json','requirement-coverage.json','generation-input-manifest.json','global-evidence-scan-result.json','prototype-context-sync-result.json'])await fs.copyFile(d+'/'+n,backup+'/'+n,fs.constants.COPYFILE_EXCL);
 const m=await read(d+'/generation-input-manifest.json');
 for(const n of filenames){
  const old=await read(d+'/'+n),x=shift(old);
  if(x.来源指纹===oldFP)x.来源指纹=newFP;
  if(n==='mainbasis-page-index.json'){
   x.来源=version.baseline.文档[0];for(const p of Object.values(x.页面)){p.sourceLine=lineMap.get(p.sourceLine);for(const entry of p.entryEvidence||[])entry.行=lineMap.get(entry.行);}
   for(const entry of x.条目){entry.sourceLine=lineMap.get(entry.sourceLine);assert(entry.sourceLine);}
  }
  if(n==='independent-source-contracts.json'){
   for(let i=0;i<x.场景契约.length;i++){const p=x.场景契约[i],before=old.场景契约[i];
    if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
    if(before.执行准备设计&&preparationIssues(before).length===0){
     assert.deepEqual(p.用例契约,before.用例契约);assert.equal(p.入口,before.入口);assert.equal(p.执行角色,before.执行角色);
     p.执行准备设计.契约SHA256=preparationHash(p);
     if(before.执行准备设计.语义复核?.状态==='已复核')recordPreparationReview(p,before.执行准备设计.语义复核.复核说明+'；本次只更新已逐原文核对的需求来源哈希及位置，准备内容、角色、动作和预期均未改变。');
    }
   }
  }
  if(n==='semantic-scenario-designs.json')x.MainBasis版本=version.baseline.文档;
  await save(d+'/'+n,x);
 }
 const extraction=await read(d+'/source-rule-extraction.json'),discovery=await read(d+'/source-scenario-discovery.json');discovery.规则库SHA256=fingerprint(extraction);await save(d+'/source-scenario-discovery.json',discovery);
 const contracts=await read(d+'/independent-source-contracts.json'),sem=await read(d+'/semantic-scenario-designs.json');
 for(const row of sem.语义设计){const p=contracts.场景契约.find(p=>p.场景标识===row.场景标识);assert(p);row.来源=p.来源;if(p.执行准备设计)row.执行准备设计=p.执行准备设计;if(p.字段设计复核)row.字段设计复核=p.字段设计复核;}
 await save(d+'/semantic-scenario-designs.json',sem);
 const oldCoverage=await read(d+'/requirement-coverage.json'),cov=shift(oldCoverage),seed=seedMainBasisCoverage(newUnits,m.目标范围.端名),rows=new Map(cov.逐项.map(r=>[r.来源标识,r]));
 cov.来源指纹=newFP;
 for(const u of newUnits){if(rows.has(u.标识))continue;const row=seed.逐项.find(r=>r.来源标识===u.标识);assert(row);if(e==='admin'&&/^\[(实现推导|证据边界)/u.test(u.原文))Object.assign(row,{状态:'不适用',说明:'实现推导的文件准备结构与证据资格，不独立定义业务规则；供当前批注已确认的导入场景准备引用，不以此断言每列必填或实际导入通过。',不适用依据:{来源片段:u.原文,原因:'仅供测试准备及证据资格说明，不作为确定业务预期'}});rows.set(u.标识,row);}
 cov.逐项=newUnits.map(u=>rows.get(u.标识));let relocked=0;
 for(const u of newUnits){const row=rows.get(u.标识);if(!row.分支基线?.length)continue;const digest=requirementBranchHash(u,row);
  if(digest!==row.分支基线锁定SHA256){for(const branch of row.分支){branch.状态='未覆盖';delete branch.用例编号;branch.说明='相同需求原文的位置变化后先重新锁定独立分支，再绑定既有同批源设计';}row.状态='未覆盖';row.分支基线复核={说明:'既有业务正文逐字未变；只新增模板准备说明引起位置移动。保留原先独立拆分与全部缺口，不依据候选重建分支。',内容SHA256:digest};relocked++;}
 }
 sealCoverageBranches(newUnits,cov);cov.语义复核={说明:'全部既有来源原文顺序不变；新增七个准备与定位单元保留资格去向。位置变化的既有独立分支返回锁定再渲染，不冒充新增覆盖。',内容SHA256:reviewHash(cov)};
 await save(d+'/requirement-units.json',newUnits);await save(d+'/requirement-coverage.json',cov);
 for(const n of ['global-evidence-scan-result.json','prototype-context-sync-result.json'])await fs.copyFile(basis+'/'+n,d+'/'+n);
 m.MainBasis需求更新任务目录=basis;m.MainBasis基线={路径:'work/liveshow-proto-mainbasis/latest.json','SHA-256':version.基线SHA256};
 for(const f of version.baseline.文档){const item=m.输入文件.find(x=>x.路径===f.路径);assert(item);Object.assign(item,f);}
 const tool=b+'/rebind-template-source-v4.mjs';m.输入文件.push({路径:tool,角色:'执行工具',内容类型:'本轮当前来源逐原文核对和版本衔接工具',允许定义业务规则:false});
 for(const item of m.输入文件)item['SHA-256']=fingerprint(await fs.readFile(item.路径));await save(d+'/generation-input-manifest.json',m);
 console.log(JSON.stringify({端:e,保留原文:oldUnits.length,新增单元:newUnits.length-oldUnits.length,重新锁定:relocked}));
}
for(const n of ['reviewed-state-transitions.json','shared-state-discovery.json']){await fs.copyFile(b+'/'+n,basis+'/'+n+'.before.json',fs.constants.COPYFILE_EXCL);await save(b+'/'+n,shift(await read(b+'/'+n)));}
