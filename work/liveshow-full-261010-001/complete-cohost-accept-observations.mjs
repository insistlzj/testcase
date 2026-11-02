import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='views/live-room-host/cohost-invite-notice.html'||r.条款!=='接受 -> 再次校验条件后建立连麦')return [];
 const pre=['H1(ID3001，主播甲)与H2(ID3002，主播乙)分别在普通房S1、S2直播，均未连麦，双方无账号拉黑；H2成功发送给H1的唯一邀请I1当前有效待处理，二者账号及直播权限正常','没有其他邀请、接受、结束直播或房型变化；连麦建立和同步服务正常，本次接受请求成功；H1收到I1提示且仍在4秒展示期间'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='live-room-cohost-active.html'&&/固定展示当前两位主播|双方在播/.test(x.条款)||x.页面[0]==='views/live-room-host/cohost-hosts.html'&&/须正在直播/.test(x.条款)).flatMap(x=>x.来源);
 const state={共同业务对象:'主播H1与H2连麦关系',来源状态:'H1与H2各自直播且未建立连麦，I1有效待处理',触发动作:'H1接受H2的有效邀请I1成功',执行角色:'接收邀请的主播H1本人',操作端:'用户App',目标状态:'H1与H2有效连麦中',观察端:['用户App']};
 const make=(actor,point,steps,extra={})=>({执行角色:actor,目标端:'用户App',页面:['live-room-cohost-active.html'],入口:page.file,验证子项:point,场景:`验证H1接受H2有效邀请后${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:[...pre,...(extra.pre||[])],操作步骤:steps,预期结果:['当前直播画面为H1主播甲与H2主播乙的双人连麦画面']},入口证据:proof,状态转换:state,...(extra.external?{外部配合:[extra.external]}:{})});
 const action='H1接受H2的有效邀请I1成功';
 return [make('接收邀请的主播H1本人','接受有效邀请后本人展示两位主播',['点击I1邀请提示的接受按钮','查看本人的当前直播画面']),make('发出邀请的主播H2本人','本人邀请被接受后展示两位主播',['查看本人的当前直播画面'],{pre:[`本条执行者为H2本人，仅观察S2原直播画面；外部配合${action}，连麦及同步完成后立即读取，不切换到H1账号执行接受`],external:{角色:'接收邀请的主播H1本人',端:'用户App',动作:action,时点:'H2读取画面之前，接受请求及连麦同步均完成',共同对象:'主播H1与H2连麦关系及邀请I1',证据:[0]}})];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-cohost-accept-observations.mjs`)}));
