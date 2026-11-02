import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview,assertPreparation} from '../../scripts/execution-preparation.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';

const base='work/liveshow-regenerate-261015-001',repair=base+'/precondition-repair-261016';
const read=async p=>JSON.parse(await fs.readFile(p,'utf8'));
const save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const check=await runGeneratorPreflight(process.cwd());
await verifyMainBasis(process.cwd(),'liveshow-proto');
const staged=[];
for(const end of ['user','guild','admin']){
 const dir=base+'/'+end,original=await read(repair+'/'+end+'/independent-source-contracts.json');
 const [source,cov,units,semantic,manifest,drafts]=await Promise.all([
  read(dir+'/independent-source-contracts.json'),read(dir+'/requirement-coverage.json'),read(dir+'/requirement-units.json'),
  read(dir+'/semantic-scenario-designs.json'),read(dir+'/generation-input-manifest.json'),read(repair+'/'+end+'/draft.json')]);
 assert.deepEqual(source,original,'暂停后源设计已变化，须重新核对草稿');
 const byScene=new Map(source.场景契约.map(p=>[p.场景标识,p])),changed=new Map();
 for(const d of drafts.filter(d=>d.修改)){
  const p=byScene.get(d.场景标识),old=structuredClone(p),steps=p.用例契约.操作步骤,last=steps.length;
  assert.equal(fingerprint(p.用例契约),d.原契约SHA256,'草稿所绑定的原契约已失效');
  assert.deepEqual(steps,d.操作步骤);assert.deepEqual(p.用例契约.预期结果,d.预期结果);
  assert(Array.isArray(d.条件用途),'缺少逐项人工判断，不能从旧条件或数组位置生成必要性');
  assert.deepEqual(d.条件用途.map(u=>u.条件),d.前置条件,'条件用途须逐项对应修订条件');
  const selections=structuredClone(d.条件用途);
  p.用例契约.前置条件=structuredClone(d.前置条件);
  const extra=[...(d.测试数据||[]).map(x=>'测试数据：'+x),...d.准备方法.map(x=>'准备方法：'+x)];
  p.用例契约.备注=[...new Set([...(p.用例契约.备注||[]),...extra])];
  assert(d.必要性判断&&d.语义复核说明,'缺少本场景的具体复核，不能自动补写通过说明');
  const reason=d.必要性判断,review=d.语义复核说明;
  selectPreparation(p,selections,{删去条件的影响:reason,优先级判断:old.执行准备设计.优先级判断,
   ...(old.执行准备设计.受控准备?{受控准备:old.执行准备设计.受控准备}:{})});
  recordPreparationReview(p,review);assertPreparation(p);
  if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
  p.前置分层复核={原契约SHA256:d.原契约SHA256,删减依据:reason,原条件到现条件:d.逐项变更.map(x=>({原条件:x.原条件,现条件:x.精简条件}))};
  p.说明=review;
  assert.deepEqual(p.用例契约.操作步骤,old.用例契约.操作步骤);assert.deepEqual(p.用例契约.预期结果,old.用例契约.预期结果);
  changed.set(p.场景标识,p);
 }
 for(const row of cov.逐项){
  let touched=false;
  for(const b of row.分支基线||[])if(changed.has(b.源场景标识)){
   const p=changed.get(b.源场景标识);Object.assign(b,{用例契约:p.用例契约,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,尚缺内容:p.尚缺内容});touched=true;
  }
  if(touched){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;b.说明='前置源设计已修复，返回本轮契约计划和渲染；原独立分支保留';}
   row.分支基线复核={说明:'只修复本轮已交付子集的准备分层，不增加来源分支或修改业务结果',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};
  }
 }
 sealCoverageBranches(units,cov);cov.语义复核={说明:'前置分层源修复；其他未生成内容继续保留，不声明全量业务覆盖',内容SHA256:reviewHash(cov)};
 for(const p of changed.values()){
  const index=semantic.语义设计.findIndex(s=>s.场景标识===p.场景标识);assert(index>=0);
  Object.assign(semantic.语义设计[index],{前置条件:p.用例契约.前置条件,测试数据:p.用例契约.备注,
   执行准备设计:p.执行准备设计,说明:p.说明,...p.字段设计复核?{字段设计复核:p.字段设计复核}:{}});
 }
 assert.equal(source.场景契约.length,original.场景契约.length);
 staged.push({end,dir,source,cov,semantic,manifest,changed:changed.size,cases:new Set(drafts.filter(d=>d.修改).map(d=>d.用例编号)).size});
}
// Validate every end before publishing the first mutation.
await assertGeneratorPreflightCurrent(process.cwd(),check);
for(const x of staged){
 await save(x.dir+'/independent-source-contracts.json',x.source);await save(x.dir+'/requirement-coverage.json',x.cov);await save(x.dir+'/semantic-scenario-designs.json',x.semantic);
 for(const file of [base+'/apply-precondition-repair.mjs',base+'/build-precondition-repair-draft.mjs'])
  if(!x.manifest.输入文件.some(e=>e.路径===file))x.manifest.输入文件.push({路径:file,角色:'执行工具',内容类型:'本轮前置分层修复工具，不定义业务规则',允许定义业务规则:false});
 for(const entry of x.manifest.输入文件)entry['SHA-256']=fingerprint(await fs.readFile(entry.路径));
 await save(x.dir+'/generation-input-manifest.json',x.manifest);
 console.log({端:x.end,修改源场景:x.changed,修改既有用例:x.cases,新增业务场景:0});
}
await save(repair+'/application-check.json',{状态:'源设计修复已应用，尚待重新导出',生成前检查:check,步骤与结果变化:0,端:staged.map(x=>({端:x.end,修改场景:x.changed,修改既有用例:x.cases}))});
