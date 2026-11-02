import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.规则标识!=='BR-D7A9445AA1CF38')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='views/live-room/profile-moderator.html'&&x.条款.includes('普通观众')||x.页面[0]==='views/live-room/profile-moderator-remove.html'&&x.条款.includes('立即退出')||x.页面[0]==='live-room.html'&&x.条款.includes('踢出后本场不可重进')||x.页面[0]==='profile.html'&&x.字段==='金币余额').flatMap(x=>x.来源);
 const action='在H1场次S1普通观众U1资料卡点击踢出并确认';
 const pre=['普通观众U1本人正常登录，非运营账号，账号正常；H1门票场次S1正在直播，后台有效票价20金币，未启用粉丝团限制，双方无拉黑关系',
 'U1已从100真实金币成功支付20金币购买本场门票T1一次并在线观看，余额80；没有其他收支、退款、账号限制或新场次变化',
 '外部配合：房管M1'+action+'，本次确认及客户端同步已完成；M1仍关注H1且具有本直播间有效房管授权，未被封禁或拉黑，U1为普通观众；S1未结束且主播未执行其他处置，U1保持原客户端接收踢出'];
 const state={共同业务对象:'本场门票观看资格',来源状态:'具备本场门票观看资格',触发动作:'有效房管M1确认将已购票普通观众U1踢出H1场次S1',执行角色:'房管M1本人',操作端:'用户App',目标状态:'U1本场门票观看资格失效且本场禁止重新进入',观察端:['用户App']};
 const ext={角色:'房管M1本人',端:'用户App',动作:action,时点:'U1成功购票并在线后，本条观众本人观察前；确认与同步已完成',共同对象:'H1门票场次S1、U1门票T1及M1本直播间房管授权',证据:[...r.来源,...proof].map((e,i)=>e.页面==='views/live-room/profile-moderator-remove.html'&&e.原文.includes('立即退出')?i:-1).filter(i=>i>=0)};
 return [
  {point:'房管踢出已购票普通观众立即离场',steps:['查看本人客户端当前页面'],result:'U1客户端已离开S1直播间',observe:'live-room.html'},
  {point:'房管踢出后旧门票不能重进本场',steps:['进入直播广场','点击仍在直播的S1直播卡片','查看本人房间准入结果'],result:'U1不能进入S1',observe:'live-room.html'},
  {point:'房管踢出已购票普通观众不退金币',steps:['进入本人我的页面','查看本人金币余额'],result:'U1真实金币余额仍为80',observe:'profile.html'}
 ].map(x=>({执行角色:'普通观众U1本人',目标端:'用户App',入口:page.file,页面:[x.observe],验证子项:x.point,场景:'验证房管处置后的本场门票资格及已付金币',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:x.steps,预期结果:[x.result]},入口证据:proof,外部配合:[ext],状态转换:state}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-paid-ticket-moderator-kick.mjs`)}));
