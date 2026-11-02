import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(!['BR-937FC9B96AF836','BR-794FEEE22E39F3','BR-8DBDAF769E6632','BR-C4EC414640E5D4'].includes(r.规则标识))return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='live-end-viewer.html'&&['直播结束状态','返回首页'].includes(x.字段)||x.页面[0]==='live-room-host.html'&&x.条款.includes('二次确认后执行')||x.页面[0]==='views/live-room/ticket-room-restricted.html'&&x.字段==='门票价格').flatMap(x=>x.来源);
 const action='在本人S1直播间点击结束直播并二次确认结束';
 const base=['普通观众U1本人正常登录，非运营账号，账号正常；H1门票场次S1票价20金币，U1从100金币成功购买本场门票T1一次并进入观看，当前真实金币余额80；双方无拉黑，未启用粉丝团成员限制',
 '外部配合：所属主播H1'+action+'，S1结束及客户端状态同步已经完成；U1保持原在线客户端接收场次结束；没有退款、其他收支或账号处置'];
 const state={共同业务对象:'本场门票观看资格',来源状态:'具备本场门票观看资格',触发动作:'所属主播H1确认结束已购票观众U1所在门票场次S1',执行角色:'所属主播H1本人',操作端:'用户App',目标状态:'S1门票观看资格随本场结束失效，不能沿用至新场次',观察端:['用户App']};
 const dependency={角色:'所属主播H1本人',端:'用户App',动作:action,时点:'U1本场购票成功并在线后、观众本人观察前；结束与同步已完成',共同对象:'H1场次S1、U1及本场门票T1',证据:[...r.来源,...proof].map((e,i)=>e.页面==='live-room-host.html'?i:-1).filter(i=>i>=0)};
 return [
  {point:'已购票场次结束显示本场关闭状态',extra:['H1本场名称为主播甲；H1尚未开始其他场次，U1尚未离开结束页'],steps:['查看本人当前结束页的直播结束状态'],result:'结束页显示“主播甲 的直播已结束”',observe:'live-end-viewer.html'},
  {point:'本场结束旧门票不提供新场次准入',extra:['H1随后开始新门票场次S2，票价30金币为后台有效档位；本场配置没有粉丝团限制，U1未买S2门票也未进入S2；旧结束页仍对应S1，未切换为新场次'],steps:['点击返回首页入口','点击正在直播的S2直播卡片','查看S2购票弹窗门票价格'],result:'S2购票弹窗显示当前门票价格30金币',observe:'live-room.html'}
 ].map(x=>({执行角色:'普通观众U1本人',目标端:'用户App',入口:page.file,页面:[x.observe],验证子项:x.point,场景:`验证${x.point}`,用例类型:'业务流程',用例契约:{前置条件:[...base,...x.extra],操作步骤:x.steps,预期结果:[x.result]},入口证据:proof,外部配合:[dependency],状态转换:state}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-paid-ticket-session-ended.mjs`)}));
