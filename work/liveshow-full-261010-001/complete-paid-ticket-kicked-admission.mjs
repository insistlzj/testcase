import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 const selected=['BR-937FC9B96AF836','BR-794FEEE22E39F3','BR-8DBDAF769E6632','BR-C4EC414640E5D4','BR-D7A9445AA1CF38'];
 if(!selected.includes(r.规则标识))return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='live-plaza.html'&&x.条款.includes('门票房')||x.页面[0]==='live-room.html'&&x.条款.includes('踢出后本场不可重进')||x.页面[0]==='views/live-room/profile-moderator-remove.html'&&x.条款.includes('立即退出')||x.页面[0]==='live-room-host.html'&&x.条款.includes('二次确认后执行')).flatMap(x=>x.来源);
 const base=['普通观众U1本人正常登录，账号正常，非运营账号；主播H1当前门票场次S1仍在直播，票价20金币来自后台有效档位，未开启粉丝团成员限制；双方无拉黑关系，U1非主播或房管',
 'U1从100真实金币成功购买本场门票T1一次并进入S1观看，当前余额80；没有其他门票、收支、退款、账号限制或新场次变化',
 '外部配合：所属主播H1在本场对在线U1二次确认踢出，处置已成功同步，S1继续直播；U1客户端保持原在线会话接收该处置，尚未执行其他操作'];
 const state={共同业务对象:'本场门票观看资格',来源状态:'具备本场门票观看资格',触发动作:'所属主播H1确认将已购票观众U1踢出S1',执行角色:'所属主播H1本人',操作端:'用户App',目标状态:'U1本场门票观看资格失效且本场禁止重新进入',观察端:['用户App']};
 const external=[{角色:'所属主播H1本人',端:'用户App',动作:'在本人S1直播间对在线观众U1二次确认踢出',时点:'U1成功购票并在线后，本条观众本人观察前；处置与同步已完成',共同对象:'H1门票场次S1、观众U1及门票T1'}];
 return [
  {point:'已购票观众被踢出离开本场直播',steps:['查看本人客户端当前页面'],result:'U1客户端已离开S1直播间'},
  {point:'已购票观众被踢出不能重进本场',steps:['进入直播广场','点击仍在直播的S1直播卡片','查看本人房间准入结果'],result:'U1不能进入S1'},
 ].map(x=>({执行角色:'普通观众U1本人',目标端:'用户App',入口:page.file,页面:['live-room.html'],验证子项:x.point,场景:`验证${x.point}`,用例类型:'状态转换',用例契约:{前置条件:base,操作步骤:x.steps,预期结果:[x.result]},入口证据:proof,外部配合:external,状态转换:state}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-paid-ticket-kicked-admission.mjs`)}));
