import fs from'node:fs/promises';import{refineContracts}from'./refine-source-contracts.mjs';
const file='work/liveshow-regenerate-261015-001/guild/independent-source-contracts.json',data=JSON.parse(await fs.readFile(file));
const plans=new Map(data.场景契约.map(p=>[p.场景标识,p]));
for(const [id,condition]of [
 ['SC-55B0C14DC16E8B','主播H1(ID1001)的退会申请L1已通过，H1当前已退出G1'],
 ['SC-805994548BA5F7','主播H1(ID1001)已被G1移除，其待审核退会申请L1因此失效']
]){const p=plans.get(id);p.用例契约.前置条件=[p.用例契约.前置条件[0],condition];}
const aliases=new Map([
 ['SC-57CFC22D1A93D7','SC-3C0F6A62226E72'],['SC-8AC8F81B086CA9','SC-1C81E699988B5D'],
 ['SC-3FA58820D80531','SC-55B0C14DC16E8B'],['SC-D477E88E826866','SC-2B6AC0B4E747A8'],
 ['SC-072489A602C35C','SC-805994548BA5F7']
]);
const notificationPairs=[['验证公会通知按生成时间倒序排列','验证公会公告按生成时间由近到远排列'],['验证已读公会通知的圆点标记','验证通知列表中的已读系统公告不显示未读圆点'],['验证未读公会通知的圆点标记','验证通知列表中的未读系统公告显示未读圆点']];
for(const[n,t]of notificationPairs){const source=[...plans.values()].find(p=>p.场景===n),target=[...plans.values()].find(p=>p.场景===t);if(!source||!target)throw Error('缺少本任务待合并通知契约');aliases.set(source.场景标识,target.场景标识);}
console.log(await refineContracts('guild',p=>{
 const target=aliases.get(p.场景标识)||([...aliases.values()].includes(p.场景标识)?p.场景标识:null);if(!target)return;
 p.用例契约=structuredClone(plans.get(target).用例契约);
 if(p.页面[0]==='guild-notifications.html'){p.优先级=plans.get(target).优先级;p.优先级依据=plans.get(target).优先级依据;return '逐对核对当前任务的公会系统公告：同一已读状态的圆点展示或同一生成时间排序只是措辞和样本名称不同，不构成独立覆盖。统一到现有同状态/同排序执行契约，保留两个来源绑定；未读与已读仍是不同用例。';}
 p.优先级='P1';p.优先级依据='已处理申请禁止再次审批是身份流程的核心状态保护；失效时也必须拒绝改变原处理结果';
 return '逐对比对本任务当前来源契约：同一公会长、同一申请终态、同一审核操作区域和同一不可处理结果属于重复观察，统一执行契约后由原渲染器合并，保留各自来源及覆盖绑定。已通过退会或因移除失效时不再把H1写成当前在会主播；用已退出/已移除的历史申请作准备。通过、驳回、失效三个不同终态分别保留，不合并不同状态分支。';
}));
