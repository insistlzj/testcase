import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(!['BR-4F88CDDC3DE495','BR-03435DE1004FA9'].includes(r.规则标识))return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='views/live-room-host/cohost-hosts.html'&&x.字段==='邀请状态'||x.页面[0]==='views/live-room-host/cohost-invite-notice.html'&&/失效邀请立即关闭|接受 ->|当前待处理邀请数/.test(x.条款)).flatMap(x=>x.来源);
 const action='在本人S1主播直播间接受H2有效邀请I21并成功建立H1与H2连麦';
 const common=['H1至H6均为正常已认证主播，各自在有效公会关系及双重直播权限下主持普通房S1至S6，账号无相互拉黑，无其他处置、房型切换或断流；本条前六名均未连麦',
 '处置前有效待处理邀请仅有I13(H1发给H3)、I21(H2发给H1)、I41(H4发给H1)、I52(H5发给H2)、I62(H6发给H2)；每位发起者仅一条待处理发出邀请，接收者可多条；所有邀请均未超时或被拒绝，查询与通知同步正常',
 '外部配合：主播H1'+action+'，连麦成功及其他待处理邀请状态同步已完成；H1、H2各自场次继续，不执行结束或解除连麦；其他四名主播保持本人原页面'];
 const state={共同业务对象:'H1与H2建立连麦时双方其余待处理邀请I13、I41、I52、I62',来源状态:'四条其他邀请均有效待处理',触发动作:'H1接受有效I21并与H2建立连麦成功',执行角色:'主播H1本人',操作端:'用户App',目标状态:'I13、I41、I52、I62均失效，不能再用于建立连麦',观察端:['用户App']};
 const ext={角色:'主播H1本人',端:'用户App',动作:action,时点:'四条其他邀请仍有效待处理、本条各观察主播已停留指定本人页面之后；本人观察前连麦及状态同步已完成',共同对象:'H1与H2连麦及I13、I41、I52、I62待处理邀请',证据:[...r.来源,...proof].map((e,i)=>e.页面==='views/live-room-host/cohost-invite-notice.html'&&e.原文.includes('接受 ->')?i:-1).filter(i=>i>=0)};
 const result=[];
 for(const [host,session,invite,target]of [['H4','S4','I41','H1'],['H5','S5','I52','H2'],['H6','S6','I62','H2']])result.push({执行角色:`主播${host}本人`,目标端:'用户App',入口:page.file,页面:['views/live-room-host/cohost-hosts.html'],验证子项:`建立连麦后${host}发给${target}的${invite}失效`,场景:'验证双方建立连麦后其他待处理邀请的真实端侧失效结果',用例类型:'业务流程',用例契约:{前置条件:[`执行角色为主播${host}本人，已正常登录，当前本人${session}主播直播间的连麦邀请列表原已打开，并可见自己发给${target}的${invite}邀请中状态；本条不切换其他账号`,...common],操作步骤:[`查看当前邀请列表中${invite}的邀请状态`],预期结果:[`${invite}邀请状态显示已失效`]},入口证据:proof,外部配合:[ext],状态转换:state});
 result.push({执行角色:'主播H3本人',目标端:'用户App',入口:page.file,页面:['views/live-room-host/cohost-invite-notice.html'],验证子项:'建立连麦后H3收到的H1邀请I13关闭',场景:'验证双方建立连麦后其他待处理邀请的真实端侧失效结果',用例类型:'业务流程',用例契约:{前置条件:['执行角色为主播H3本人正常登录，当前本人S3主播直播间，来自H1的唯一邀请I13提示当前可见；H3尚未接受或拒绝；使用可控业务时钟，观察发生在提示自然四秒消失之前，排除仅超时关闭的反例',...common],操作步骤:['查看本人当前I13邀请提示'],预期结果:['I13邀请提示已关闭']},入口证据:proof,外部配合:[ext],状态转换:state});
 result.push({执行角色:'主播H1本人',目标端:'用户App',入口:page.file,页面:['views/live-room-host/cohost-invite-notice.html'],验证子项:'本人接受I21建立连麦后原邀请提示关闭',场景:'验证本人实际接受有效邀请后原待处理入口终止',用例类型:'业务流程',用例契约:{前置条件:[...common.slice(0,2),'执行角色为主播H1本人，已正常登录；本条触发前本人S1客户端正在展示来自H2的有效I21邀请，H1尚未处理；接受请求再次校验全部条件且成功，两场仍直播，状态和通知同步正常'],操作步骤:['点击来自H2的I21邀请接受按钮','查看原I21待处理邀请提示'],预期结果:['原I21待处理邀请提示已关闭']},入口证据:proof});
 return result;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-cohost-other-invitation-expiry.mjs`)}));
