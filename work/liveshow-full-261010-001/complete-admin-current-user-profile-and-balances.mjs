import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction){
 if(page.endName!=='管理后台')return [];
 const out=[],format=extraction.规则.filter(x=>/DD\/MM\/YYYY HH\.mm/.test(x.条款)).flatMap(x=>x.来源);
 const base=['执行角色为平台管理员P1，具备用户列表及详情查看权限并已登录管理后台；用户查询正常，没有并发资料或资产变更',
 '普通用户U1(ID1001)当前昵称Alpha新、手机号+60123456789、地区Kuala Lumpur、账号状态正常；此前昵称Alpha旧、手机号+628123456789、地区Jakarta，更新均已成功同步',
 'U1首次注册时间为2026年10月01日08时05分，最近登录时间为2026年10月13日09时30分；业务时钟与显示时区一致；另有U2(ID1002，Beta)作为非目标账号'];
 const steps=field=>['进入用户列表','清空用户ID搜索框','输入用户ID1001','点击查询按钮','点击U1行的详情入口',`查看${field}`];
 if(r.规则标识==='BR-02C90CFA30F7E7')for(const [field,value]of [['用户ID','1001'],['昵称','Alpha新'],['手机号','+60123456789'],['地区','Kuala Lumpur'],['注册时间','01/10/2026 08.05'],['账号状态','正常']])out.push({执行角色:'平台管理员P1',目标端:'管理后台',页面:['admin-user-detail.html'],入口:page.file,入口证据:[...currentPageEvidence(['admin-user-list.html','admin-user-detail.html']),...format],验证子项:`U1详情${field}采用本用户当前值`,场景:`验证单用户详情${field}不沿用旧资料或其他用户`,用例类型:'功能需求',用例契约:{前置条件:base,操作步骤:steps(field),预期结果:[`${field}显示“${value}”`]}});
 if(['BR-13BA291F60646D','BR-6AB0F89DA39F1F'].includes(r.规则标识))for(const amount of [0,120,-100]){
  const list=r.页面[0]==='admin-user-list.html';out.push({执行角色:'平台管理员P1',目标端:'管理后台',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['admin-user-list.html','admin-user-detail.html']),验证子项:`U1${list?'列表':'详情'}真实余额${amount}不混虚拟资产`,场景:'验证当前用户真实金币余额含零值及负值',用例类型:'功能需求',用例契约:{前置条件:[...base,`本条独立样本中U1当前真实金币余额为${amount}金币；另有运营账号O1虚拟余额900金币，U2真实余额500金币；所有流水已结算且查询已同步`],操作步骤:list?['进入用户列表','清空用户ID搜索框','输入用户ID1001','点击查询按钮','查看U1行的金币余额']:steps('金币余额'),预期结果:[`U1金币余额显示${amount}金币`]}});
 }
 if(r.规则标识==='BR-6B55E94552C9C9')out.push({执行角色:'平台管理员P1',目标端:'管理后台',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['admin-user-list.html']),验证子项:'充值退款后U1列表保留负一百真实余额',场景:'验证充值退款导致真实余额为负后的后台展示',用例类型:'业务流程',用例契约:{前置条件:[...base,'U1原真实金币余额20金币；充值订单R1的退款已完成，本次实际扣回120金币，当前真实余额为-100金币；退款前后的真实流水可核对，无其他收支；运营账号虚拟余额不参与'],操作步骤:['进入用户列表','清空用户ID搜索框','输入用户ID1001','点击查询按钮','查看U1金币余额'],预期结果:['U1金币余额显示-100金币']}});
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-current-user-profile-and-balances.mjs`)));
