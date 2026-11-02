import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {pathToFileURL} from 'node:url';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {designCurrentSourceContracts} from '../../scripts/design-source-contracts.mjs';
import {designSourceContracts} from '../../scripts/source-contract-design.mjs';
import {granularityReviewHash} from '../../scripts/source-granularity.mjs';
import {loadTestcaseLanguageRules} from '../../scripts/validate-testcase-json.mjs';

const family='work/liveshow-regenerate-261015-001', output='work/generator-granularity-261015/final';
const root=await fs.mkdtemp(path.join(os.tmpdir(),'source-granularity-current-'));
const copy=async file=>{
  await fs.mkdir(path.dirname(path.join(root,file)),{recursive:true});
  await fs.copyFile(file,path.join(root,file));
};
const save=async(file,data)=>{
  await fs.mkdir(path.dirname(file),{recursive:true});
  await fs.writeFile(file,JSON.stringify(data,null,2)+'\n');
};
try {
  const manifests=[];
  for(const end of ['user','guild','admin']) {
    const task=`${family}/${end}`, manifestFile=`${task}/generation-input-manifest.json`;
    const manifest=JSON.parse(await fs.readFile(manifestFile));
    const baseline=JSON.parse(await fs.readFile(manifest.MainBasis基线.路径));
    for(const file of new Set([manifestFile,manifest.MainBasis基线.路径,
      `${baseline.需求更新任务目录}/mainbasis-start.json`,...manifest.输入文件.map(e=>e.路径),
      ...baseline.上游.map(e=>e.路径),...baseline.同步记录.map(e=>e.路径)])) await copy(file);
    manifests.push({end,task,manifest});
  }
  await fs.cp('scripts',path.join(root,'scripts'),{recursive:true});
  await copy('AGENTS.md');
  // Only the isolated fixture's declared tools change. Business inputs and
  // source libraries are copied byte-for-byte, never edited or re-approved.
  for(const {task,manifest} of manifests) {
    for(const entry of manifest.输入文件.filter(e=>e.角色==='执行工具'))
      entry['SHA-256']=hash(await fs.readFile(path.join(root,entry.路径)));
    await save(path.join(root,task,'generation-input-manifest.json'),manifest);
  }
  const language=await loadTestcaseLanguageRules();
  const results=[];
  for(const {end,task} of manifests) {
    const start=performance.now();
    const result=await designCurrentSourceContracts(root,task,`${task}/granularity/auto-source-contracts.json`);
    const library=JSON.parse(await fs.readFile(`${task}/source-scenario-discovery.json`));
    const index=JSON.parse(await fs.readFile(`${task}/mainbasis-page-index.json`));
    const catalog=JSON.parse(await fs.readFile(`${task}/source-rule-extraction.json`));
    const scenes=new Map(library.场景.map(s=>[s.场景标识,s]));
    const ruleMap=new Map(catalog.规则.map(r=>[r.规则标识,r]));
    assert.deepEqual(result.场景契约.map(p=>p.场景标识),library.场景.map(s=>s.场景标识));
    assert.deepEqual(result.粒度设计.来源承接.map(p=>p.场景标识),library.场景.map(s=>s.场景标识));
    assert(result.粒度设计.来源承接.every(p=>scenes.has(p.共用设计场景)));
    assert.equal(result.粒度设计.验证点数,result.汇总.契约草稿);
    assert.equal(result.汇总.正式用例,0);
    assert.equal(result.汇总.已语义复核,0);
    const ids=result.粒度设计.共享执行草稿.flatMap(s=>s.检查点.map(p=>p.用例编号));
    assert.equal(new Set(ids).size,ids.length);
    assert.deepEqual(new Set(ids),new Set(result.场景契约.filter(p=>p.用例契约).map(p=>p.场景标识)));
    assert(result.粒度设计.共享执行草稿.every(s=>s.检查点.every(p=>{
      const plan=result.场景契约.find(r=>r.场景标识===p.用例编号);
      return plan.执行角色===s.执行角色 && plan.目标端===s.目标端 && plan.入口===s.入口;
    })));
    await save(`${output}/current/${end}/auto-source-contracts.json`,result);
    // Simulate one duplicate of a supported current scene in memory only.
    // No new business rule, source file, coverage baseline or active task write.
    const representative=result.场景契约.find(p=>p.用例契约);
    const simulation=structuredClone(library);
    simulation.场景.push({...structuredClone(scenes.get(representative.场景标识)),场景标识:'ZZ-SIM-DUPLICATE'});
    const simulated=designSourceContracts(simulation,index.页面,ruleMap,language);
    assert.equal(simulated.粒度设计.共用设计来源数,result.粒度设计.共用设计来源数+1);
    assert.equal(simulated.粒度设计.实际调用设计器,result.粒度设计.实际调用设计器);
    assert.equal(simulated.场景契约.length,library.场景.length+1);
    assert(simulated.场景契约.at(-1).用例契约.备注.includes('场景：ZZ-SIM-DUPLICATE'));
    const entry={路径:`${task}/granularity/auto-source-contracts.json`,角色:'本次派生产物',允许定义业务规则:false,
      内容类型:'自动草稿缓存','SHA-256':hash(await fs.readFile(path.join(root,task,'granularity/auto-source-contracts.json')))};
    const isolatedManifest=JSON.parse(await fs.readFile(path.join(root,task,'generation-input-manifest.json')));
    isolatedManifest.输入文件.push(entry);
    await save(path.join(root,task,'generation-input-manifest.json'),isolatedManifest);
    const reused=await designCurrentSourceContracts(root,task,`${task}/reuse/auto-source-contracts.json`,{reuse:entry.路径});
    assert.equal(reused.增量设计.复用草稿,library.场景.length);
    assert.deepEqual(reused.场景契约,result.场景契约);
    assert.deepEqual(reused.粒度设计.来源承接,result.粒度设计.来源承接);
    assert.deepEqual(reused.粒度设计.共享执行草稿,result.粒度设计.共享执行草稿);
    let semanticHashRejected=null, crossTaskReviewRejected=null;
    if(end==='user') {
      const relative=`${task}/semantic-scenario-designs.json`, file=path.join(root,relative);
      const semantic=JSON.parse(await fs.readFile(file));
      const inputs=library.场景.filter(s=>s.场景类型==='输入范围');
      const target=inputs[0], source=inputs[1];
      const review={任务目录:'work/another/user',场景标识:source.场景标识,共用设计场景:target.场景标识,
        状态:'已复核',判定:'合并',输入等价类:'普通有效值',判定理由:'隔离反例：故意提交跨任务决定，必须拒绝',证据:source.证据};
      review.绑定SHA256=granularityReviewHash(review,source,target,index.页面,ruleMap);
      semantic.粒度复核=[review];await save(file,semantic);
      await assert.rejects(designCurrentSourceContracts(root,task,`${task}/bad-semantic/auto-source-contracts.json`),/哈希不一致/);
      await assert.rejects(fs.access(path.join(root,task,'bad-semantic/auto-source-contracts.json')));
      semanticHashRejected=true;
      isolatedManifest.输入文件.find(e=>e.路径===relative)['SHA-256']=hash(await fs.readFile(file));
      await save(path.join(root,task,'generation-input-manifest.json'),isolatedManifest);
      const invalidReview=await designCurrentSourceContracts(root,task,`${task}/cross-task/auto-source-contracts.json`);
      assert.equal(invalidReview.粒度设计.待复核.length,1);
      assert.match(invalidReview.粒度设计.待复核[0].原因,/跨任务/);
      assert.deepEqual(invalidReview.场景契约,result.场景契约);
      crossTaskReviewRejected=true;
    }
    results.push({端:end,...result.汇总,设计调用:result.粒度设计.实际调用设计器,
      共用设计来源:result.粒度设计.共用设计来源数,执行场景:result.粒度设计.执行场景数,
      共享准备和操作减少次数:result.粒度设计.验证点数-result.粒度设计.执行场景数,
      未复核合并决定:result.粒度设计.待复核.length,
      公共反例数:result.生成前检查.公共反例检查.测试数,
      同任务全量复用通过:true,新增重复来源不增加设计调用:true,来源集合完整:true,
      语义文件哈希拒绝:semanticHashRejected,跨任务复核拒绝:crossTaskReviewRejected,
      完整入口及复用经过毫秒:Math.round(performance.now()-start)});
  }
  await save(`${output}/verification.json`,{说明:'临时独立根目录中复制当前证据和来源库，仅重新登记新版执行工具哈希；公共入口真实执行pre-generate和保存前版本检查。草稿不代表业务语义通过。模拟重复仅在内存，未读取旧业务用例。',三端结果:results});
  console.log(JSON.stringify(results));
}finally {await fs.rm(root,{recursive:true,force:true});}
