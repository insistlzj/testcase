import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['BR-74C9FBDD7B5A16','BR-F3F115EC0EEA46','BR-97765575EAC7E5'].includes(r.规则标识))return [];
 const proof=extraction.规则.filter(x=>['live-room-host.html','live-room-cohost-active.html','views/live-room-host/cohost-hosts.html','views/live-room-host/cohost-invite-notice.html'].includes(x.页面[0])&&/结束直播|邀请状态|失效邀请立即关闭|连麦状态/.test(x.条款)&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 proof.push(...currentPageEvidence(['live-room-host.html','live-room-cohost-active.html']));
 const out=[];for(const ending of ['H1','H2']){
  const other=ending==='H1'?'H2':'H1',session=other==='H1'?'S1':'S2',action=`在本人${ending==='H1'?'S1':'S2'}主播直播页面点击结束直播并二次确认结束本场`;
  const common=['H1(ID3001，主播甲)和H2(ID3002，主播乙)均为正常已认证主播，所属启用公会关系有效且双重直播权限开启；触发前各自普通房S1(ID7001)和S2(ID7002)正在直播；彼此无拉黑，查询与状态通知同步正常，没有断流、权限关闭、平台关播、房型切换或其他场次',`外部配合：主播${ending}${action}，本场成功结束和邀请或连麦状态变化同步完成；${other}没有结束本人${session}，不接受其他邀请、不主动退出连麦且不创建新场次`];
  const ext={角色:`主播${ending}本人`,端:'用户App',动作:action,时点:'两场均正在直播且本人已打开指定原页面之后执行；本人观察前结束通知与状态同步完成',共同对象:'H1的S1、H2的S2及其原邀请或连麦关系',证据:[...r.来源,...proof].map((e,i)=>e.页面==='live-room-host.html'&&e.原文.includes('二次确认后执行')?i:-1).filter(i=>i>=0)};
  if(r.规则标识!=='BR-F3F115EC0EEA46'){
   const received=ending==='H1',target=received?'views/live-room-host/cohost-invite-notice.html':'views/live-room-host/cohost-hosts.html';
   out.push({执行角色:`主播${other}本人`,目标端:'用户App',入口:index.页面[target].file,页面:[target],验证子项:received?'发起H1结束后H2原I12提示关闭':'接收H2结束后H1发出I12已失效',场景:'验证邀请任一参与方结束本场后的原待处理结果',用例类型:'业务流程',入口证据:proof,
    用例契约:{前置条件:[`执行角色为主播${other}本人；触发前双方尚未连麦，唯一有效待处理邀请I12由H1发给H2，尚未接受、拒绝、取消或超时；本条不切换其他账号`,received?'触发前H2本人S2页面当前显示唯一I12邀请提示；使用可控业务时钟，在四秒自然消失之前结束及观察，排除仅超时关闭':'触发前H1本人S1的连麦邀请列表已打开，I12邀请状态为邀请中',...common],操作步骤:[received?'查看本人当前I12邀请提示':'查看本人原邀请列表中I12状态'],预期结果:[received?'I12邀请提示已关闭':'I12邀请状态显示已失效']},外部配合:[ext],
    状态转换:{共同业务对象:'H1发给H2的待处理连麦邀请I12',来源状态:'I12有效待处理，双方普通房正在直播且均未连麦',触发动作:`${ending}二次确认结束本人当前场次`,执行角色:`主播${ending}本人`,操作端:'用户App',目标状态:'I12已失效',观察端:['用户App']}});
  }
  if(r.规则标识!=='BR-97765575EAC7E5')out.push({执行角色:`主播${other}本人`,目标端:'用户App',入口:index.页面['live-room-cohost-active.html'].file,页面:['live-room-cohost-active.html'],验证子项:`${ending}结束后${other}原连麦已终止`,场景:'验证当前两位主播之一结束后原连麦关系终止',用例类型:'业务流程',入口证据:proof,
   用例契约:{前置条件:[`执行角色为主播${other}本人；触发前H1与H2连麦关系K1已建立且连接有效，自己客户端可观察K1连麦中状态，两个场次持续直播；没有其他待处理邀请或其他连接`,...common],操作步骤:['查看本人当前K1连麦状态'],预期结果:['原K1不再处于连麦中']},外部配合:[ext],
   状态转换:{共同业务对象:'H1的S1与H2的S2连麦关系K1',来源状态:'K1连麦中，两场正在直播',触发动作:`${ending}二次确认结束本人当前场次`,执行角色:`主播${ending}本人`,操作端:'用户App',目标状态:'K1连麦结束',观察端:['用户App']}});
  if(r.规则标识==='BR-F3F115EC0EEA46')out.push({执行角色:`普通观众U1本人（${other}场次${session}观众视角）`,目标端:'用户App',入口:index.页面['live-room.html'].file,页面:['live-room.html'],验证子项:`${ending}结束后${other}原场次仍可播放`,场景:'验证另一主播结束连麦后当前仍直播的场次继续播放',用例类型:'业务流程',入口证据:[...proof,...currentPageEvidence(['live-room.html'])],
   用例契约:{前置条件:['普通观众U1(ID1001)本人正常登录且非运营账号；触发前已在普通房'+session+'持续正常观看，原H1与H2连麦K1有效；U1未被踢出、禁言或拉黑，前台可见、网络正常；触发后'+other+'原场次仍持续推送可区分于触发前的实时画面，不使用本地主播预览或缓存片段',...common],操作步骤:[`查看当前${session}中${other}触发后持续推送的实时画面`],预期结果:[`${other}原场次${session}的实时画面继续正常播放`]},外部配合:[ext],
   状态转换:{共同业务对象:`${other}仍在播的普通房场次${session}`,来源状态:`${session}直播中且与另一主播连麦`,触发动作:`${ending}二次确认结束本人当前场次`,执行角色:`主播${ending}本人`,操作端:'用户App',目标状态:`${session}仍在直播，原连麦已结束`,观察端:['用户App']}});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-cohost-party-ending-results.mjs`)));
