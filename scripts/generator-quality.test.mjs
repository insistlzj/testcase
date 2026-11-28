import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {buildExecutionScenarios,executionRows} from './execution-scenarios.mjs';
import {calculationIssues} from './calculation.mjs';
import {selectPreparation,assertPreparation,recordPreparationReview,preparationHash} from './execution-preparation.mjs';
import {loadPreparationInput,preparationEvidenceHash} from './validate-preparation-input.mjs';
import {prepareLiveRecord,prepareIssueRecord} from './projects/luma-live/record-preparation.mjs';
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
const example=()=>({用例编号:'CASE-1',功能模块:'收益',功能结构:'汇总',优先级:'P2',前置条件:['主播已登录'],操作步骤:['点击汇总入口','查看汇总'],预期结果:['收益计算结果为10+20=30金币'],备注:['测试数据：收入10金币和20金币','来源：需求第一行']});
const plan=()=>({场景标识:'SC-1',执行角色:'主播',目标端:'用户App',入口:'记录页',来源:[],优先级:'P2',优先级依据:'日期选择器错误会导致查询范围无法正确选择',优先级评估:{验证结果:'起止条件只使用日期',影响对应说明:'日期选择器粒度错误会使查询范围不能按日期选择',风险类型:'主要功能',冒烟:false,失败影响:'开始时间显示错误导致记录查询误判',发生条件:'管理员打开已结束场次记录详情',影响范围:'仅当前场次时间字段读取与核对',恢复方式:'可重新查询服务端记录进行核对'},用例契约:{前置条件:[],操作步骤:['查看日期选择器'],预期结果:['起止条件只使用日期']}});
const select=p=>selectPreparation(p,[{条件:'主播已登录',用途:'入口权限',必要性:'未登录不能进入本人记录入口，日期选择器无法打开',关联步骤:[1]}],{删去条件的影响:'未登录会阻断本人记录入口而非日期粒度行为',优先级判断:'只读日期条件不修改记录或金额'});

test('执行数据和准备方法不同必须拆分，来源说明不同可以共享',()=>{
 const a=example(),b={...example(),用例编号:'CASE-2',备注:['测试数据：收入40金币和50金币'],预期结果:['收益计算结果为40+50=90金币']};
 assert.equal(buildExecutionScenarios([a,b]).length,2);
 const c={...example(),用例编号:'CASE-3',备注:['来源：需求第二行','测试数据：收入10金币和20金币']};
 const groups=buildExecutionScenarios([a,c]);assert.equal(groups.length,1);assert.match(executionRows(groups)[0][4],/10金币和20金币/);
 for(const note of ['准备方法：工具A','环境准备：回调模式A','准备引用：fixtures.json#v2'])assert.equal(buildExecutionScenarios([a,{...c,备注:[...c.备注,note]}]).length,2);
});
test('准备输入中的空格是数据，不得归一化后错误合并',()=>{
 const a=example(),b={...a,用例编号:'CASE-2',备注:['测试数据：昵称为"A  B"']};a.备注=['测试数据：昵称为"A B"'];assert.equal(buildExecutionScenarios([a,b]).length,2);
});
test('金额复算拒绝ID冒充、错误结果和未提供的输入，保持字段展示不受影响',()=>{
 assert.deepEqual(calculationIssues(example()),[]);
 assert(calculationIssues({...example(),前置条件:['主播H1已登录，场次S2'],备注:[]}).some(s=>s.includes('具体测试数据')));
 assert(calculationIssues({...example(),预期结果:['收益计算结果为10+20=300金币']}).some(s=>s.includes('独立复算')));
 assert(calculationIssues({...example(),预期结果:['收益计算结果为10+90=100金币']}).some(s=>s.includes('缺少算式输入90')));
 assert.deepEqual(calculationIssues({...example(),预期结果:['RTP显示96%'],备注:[]}),[]);
 assert(calculationIssues({...example(),预期结果:['收益合计结果=30金币']}).some(s=>s.includes('缺少可独立复算')));
});
test('复杂计算复用命名变量，变量单位、复算值与正式预期必须一致',()=>{
 const proof={公式:'金额相加',数据范围:'本次两笔',结果单位:'金币',变量:[{名称:'a',业务含义:'首笔收入',单位:'金币',数值:10},{名称:'b',业务含义:'次笔收入',单位:'金币',数值:20}],表达式:{运算:'+',参数:[{变量:'a'},{变量:'b'}]},最终值:30};
 const a=example();a.备注.push('计算依据：'+JSON.stringify(proof));assert.deepEqual(calculationIssues(a),[]);
 proof.变量[0].数值=11;a.备注[a.备注.length-1]='计算依据：'+JSON.stringify(proof);assert(calculationIssues(a).some(s=>s.includes('独立复算')));
});
test('选择与结构完整不自动批准语义，修改必要性及外部准备也使记录失效',()=>{
 const p=select(plan());assert.throws(()=>assertPreparation(p),/语义复核未完成/);
 recordPreparationReview(p,'未登录会阻断记录入口，当前断言仅涉及日期选择器，不需要直播开关或收益样本');assert.match(assertPreparation(p),/结构校验通过/);
 p.执行准备设计.条件用途[0].必要性='另一个未经复核的解释';assert.throws(()=>assertPreparation(p),/记录已失效/);
 const q=select(plan());q.执行准备设计.条件用途[0].必要性='保证可执行';assert.throws(()=>recordPreparationReview(q,'保证可执行'),/必要性/);
});

test('全部输入版本共用准备门槛，源文件改名或删除不能自动获得复核',async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'prep-gate-'));
 try{
  for(const schemaVersion of ['1.0','3.0','3.1','3.2']){
   const m={schemaVersion,项目目录:'project',任务工作目录:'work/current',输入文件:[]};
   await fs.mkdir(path.join(root,'work/current'),{recursive:true});
   const file='work/current/renamed-design.json',bytes=JSON.stringify({场景契约:[select(plan())]});await fs.writeFile(path.join(root,file),bytes);
   m.输入文件=[{路径:file,角色:'本次派生产物',内容类型:'独立源设计','SHA-256':digest(bytes)}];
   const blocked=await loadPreparationInput(root,m);assert.match(blocked.issues.get('SC-1'),/语义复核未完成/);await assert.rejects(blocked.check(blocked.plans.get('SC-1')),/语义复核未完成/);
   m.输入文件=[];const gate=await loadPreparationInput(root,m);await assert.rejects(gate.check(plan()),/缺少执行准备/);
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
});
test('兼容基线绑定任务、来源和冻结源快照，跨任务、来源变化和扩充均拒绝',async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'prep-migration-'));
 try{
  const p=plan(),m={项目目录:'project',任务工作目录:'work/current',执行准备模式:'既有交付迁移',输入文件:[]};
  await fs.mkdir(path.join(root,'work/current'),{recursive:true});
  const write=async(file,value)=>{const bytes=JSON.stringify(value);await fs.writeFile(path.join(root,file),bytes);const entry={路径:file,角色:'本次派生产物','SHA-256':digest(bytes)};m.输入文件=m.输入文件.filter(e=>e.路径!==file);m.输入文件.push(entry);};
  await write('work/current/snapshot.json',{场景契约:[p]});
  const b={项目目录:'project',任务工作目录:'work/current',来源基线SHA256:preparationEvidenceHash(m),源快照:'work/current/snapshot.json',源设计:{'SC-1':preparationHash(p)}};
  m.执行准备兼容基线='work/current/baseline.json';await write(m.执行准备兼容基线,b);
  assert.match(await (await loadPreparationInput(root,m)).check(p),/未重新语义复核/);
  m.任务工作目录='work/next';await assert.rejects(loadPreparationInput(root,m),/仅限同任务|当前任务目录/);m.任务工作目录='work/current';
  m.输入文件.push({路径:'project/changed.md',角色:'当前业务证据','SHA-256':'f'.repeat(64)});await assert.rejects(loadPreparationInput(root,m),/仅限同任务/);m.输入文件.pop();
  b.源设计['SC-NEW']='a'.repeat(64);await write(m.执行准备兼容基线,b);await assert.rejects(loadPreparationInput(root,m),/扩充/);
 }finally{await fs.rm(root,{recursive:true,force:true});}
});
test('共用项目设计按稳定标识选择，标题变化不改变准备，简单字段不复制收益数据',()=>{
 const p=plan();p.验证子项='任意新标题';assert(prepareLiveRecord(p,'date-granularity'));assert.equal(p.用例契约.前置条件.length,1);assert(!/公会|并发|金币|11月2日/.test(p.用例契约.前置条件.join('')));
 assert.throws(()=>assertPreparation(p),/语义复核未完成/);assert.equal(prepareLiveRecord(p,'unknown'),false);
 const q=plan();prepareIssueRecord(q,'issue-operator');assert(!/40虚拟金币|140|送礼/.test(q.用例契约.备注.join('')));
 const before=JSON.stringify(q);prepareIssueRecord(q,'issue-operator');assert.equal(JSON.stringify(q),before);
 const critical=plan();critical.优先级='P1';critical.优先级依据='可用余额错误影响本次消费决策，按重大资金风险复核';
 prepareLiveRecord(critical,'viewer-field');assert.equal(critical.执行准备设计.优先级判断,critical.优先级依据);
 prepareIssueRecord(critical,'issue-balance');assert.equal(critical.执行准备设计.优先级判断,critical.优先级依据);
});

test('准备引用必须登记、可读且内容与哈希一致，版本变化要求重做复核',async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'prep-reference-'));
 try{
  await fs.mkdir(path.join(root,'work/current'),{recursive:true});const file='work/current/data.json';await fs.writeFile(path.join(root,file),'[10,20]');
  const m={任务工作目录:'work/current',输入文件:[{路径:file,角色:'本次派生产物','SHA-256':digest('[10,20]')}]};
  const p=select(plan());p.准备引用=[{路径:file,SHA256:digest('[10,20]'),位置:'全文'}];
  // Preparation references are part of the contract hash, not a renderer note.
  p.执行准备设计.契约SHA256=preparationHash(p);recordPreparationReview(p,'数据文件是本条两笔收入样本，已核对当前版本及使用范围');
  const gate=await loadPreparationInput(root,m);await gate.check(p);
  await fs.writeFile(path.join(root,file),'[40,50]');await assert.rejects(gate.check(p),/内容已变化/);
  p.准备引用[0].SHA256=digest('[40,50]');assert.throws(()=>assertPreparation(p),/失效/);
  await assert.rejects(loadPreparationInput(root,m,path.join(root,'work/other')),/目录.*不一致/);
 }finally{await fs.rm(root,{recursive:true,force:true});}
});
