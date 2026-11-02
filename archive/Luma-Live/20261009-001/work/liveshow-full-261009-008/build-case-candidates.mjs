import fs from 'node:fs/promises';
import path from 'node:path';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';

const task=process.argv[2]||'work/liveshow-full-261008-001';
const preview=JSON.parse(await fs.readFile(path.join(task,'mainbasis-discovery-preview.json'),'utf8'));
const formal=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8');
const directory=readModuleDirectory(formal);
const pages=new Map(preview.页面.map(page=>[`${page.file}::${page.role}`,page]));
const ends=[['用户App','USER'],['公会App','GUILD'],['管理后台','ADMIN']];
function priority(scene,testcase){
 const body=`${scene.场景类型} ${scene.条件?.触发||scene.条件?.condition||''} ${testcase.验证用例子项} ${testcase.预期结果.join(' ')}`;
 if(/输入边界|异常\/失败|重复操作|中断\/取消/u.test(scene.维度.join(' '))||/无效|失败|不足|超时|拒绝|重试|边界/u.test(body))return ['P3','该验证点属于异常输入、失败处理、重复操作或恢复健壮性。'];
 if(/(?:金币余额|真实金币|虚拟金币|扣款|退款|支付|门票购买|收益到账|审核结果|封禁|解封|直播权限|主播身份|公会关系|好友关系|粉丝团关系|禁言状态|踢出状态|权限生效|权限失效|资金流水)/u.test(body))return ['P1','该验证点直接影响资产、权限或业务状态。'];
 if(/(?:核心登录|注册成功|完成充值|赠送礼物成功|购买门票成功|开始直播成功)/u.test(body))return ['P0','该验证点属于不可绕过的核心入口或主交易冒烟步骤。'];
 if(/(?:说明文案|辅助提示|非关键空状态|帮助说明)/u.test(body))return ['P4','该验证点为低风险辅助说明或体验补充。'];
 return ['P2','该验证点属于普通功能、列表/字段展示或常规表单校验。'];
}
const output=[];
for(const [end,prefix]of ends){
 const moduleOrder=[...new Set(directory.页面.filter(page=>page.端名===end).map(page=>page.功能模块))];
 const records=preview.场景库.场景.flatMap(scene=>{
  const page=pages.get(scene.页面[0]);
  if(!page||page.endName!==end||!scene.设计)return [];
  const testcase=structuredClone(scene.设计);
  testcase.功能模块=page.module;
  const [level,basis]=priority(scene,testcase);testcase.优先级=level;
  testcase.备注=testcase.备注.filter(note=>!note.startsWith('优先级依据：'));
  testcase.备注.push(`优先级依据：${basis}`);
  return [{scene,testcase,page}];
 }).sort((a,b)=>moduleOrder.indexOf(a.page.module)-moduleOrder.indexOf(b.page.module)||a.page.name.localeCompare(b.page.name,'zh-CN')||a.scene.场景标识.localeCompare(b.scene.场景标识));
 const counters=new Map(),cases=records.map(({testcase,page},index)=>{
  const moduleIndex=moduleOrder.indexOf(page.module)+1;
  const next=(counters.get(page.module)||0)+1;counters.set(page.module,next);
  testcase.序号=index+1;testcase.用例编号=`${prefix}-${String(moduleIndex).padStart(2,'0')}-${String(next).padStart(4,'0')}`;
  testcase.测试结果='未测';testcase.测试人员='';
  return testcase;
 });
 const file=path.join(task,`${end==='用户App'?'user':end==='公会App'?'guild':'admin'}-candidate-rough.json`);
 await fs.writeFile(file,JSON.stringify({测试用例:cases,需求待确认:[]},null,2)+'\n',{flag:'wx'});
 output.push({端:end,模块数:moduleOrder.length,场景数:records.length,用例数:cases.length,文件:file});
}
console.log(JSON.stringify(output));
