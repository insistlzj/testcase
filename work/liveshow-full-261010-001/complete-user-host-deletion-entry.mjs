import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='settings.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const allow=r.条款==='0≤金币余额<100 时可进入确认流程';
 const deny=r.条款==='金币余额不少于 100 时不可注销';
 const submit=r.条款==='倒计时结束 -> 提交注销申请，记录七日后的最终删除时间，展示提交结果并退出到登录与注册页';
 if(!allow&&!deny&&!submit)return [];
 const proof=extraction.规则.filter(x=>['settings.html','profile.html','fan-club-settings.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 return (allow?[0,99]:deny?[100]:[0]).map(balance=>({执行角色:'主播H1本人',目标端:'用户App',页面:['settings.html'],入口:index.页面['settings.html'].file,入口证据:proof,
  验证子项:`持有粉丝团主播余额${balance}金币${submit?'提交注销后退出':'注销确认入口'}`,场景:'验证持有粉丝团的主播按金币余额进入账号注销流程',用例类型:'业务流程',
  用例契约:{前置条件:[`主播H1(ID1001)本人已登录，当前金币余额为${balance}；H1属于正常公会G1且拥有粉丝团F1，未主动退会或被移除；公会未停用`,
   'H1未直播或连麦、未被封禁且无待注销状态；注销所需账号及会话准备已完成；测试期间余额、身份、公会与粉丝团无并发变化'],
   操作步骤:['进入H1本人我的页','点击设置入口','点击注销账号入口',...(submit?['点击确认注销按钮','保持倒计时弹窗打开直到10秒倒计时结束，不点击取消','查看提交结果展示后的页面入口']:['查看当前弹窗是否提供确认注销按钮'])],
   预期结果:[submit?'当前页面为登录与注册页':allow?'当前弹窗提供可点击的确认注销按钮':'当前弹窗不提供确认注销按钮']}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-host-deletion-entry.mjs`)));
