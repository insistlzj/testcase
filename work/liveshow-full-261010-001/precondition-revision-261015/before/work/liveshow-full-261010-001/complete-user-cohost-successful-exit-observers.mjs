import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='views/live-room-cohost-active/cohost-exit-confirm.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=currentPageEvidence(['live-room-cohost-active.html','live-room-host.html','live-records.html','live-end-host.html','views/live-room-cohost-active/cohost-exit-confirm.html']);
 const pre=['主播H1(ID3001)本人正常登录，正在普通房场次S1(ID7001)直播；H2(ID3002)正在独立普通房场次S2(ID7002)直播，双方账号和开播权限均有效、无拉黑，当前成功连麦K1连接有效','H1、H2各自直播开始时点、主题分别为2026年10月13日10:00场次甲、10:05场次乙；本次业务时点10:20，双方无结束直播或其他连麦操作；退出连麦服务成功响应且状态已同步'];
 const exit=['进入本人当前连麦直播页','点击退出主播连麦入口','点击退出连麦确认按钮'];
 const make=(point,role,steps,result,data=[],external=[])=>({执行角色:role,目标端:'用户App',页面:['live-room-host.html'],入口:index.页面['live-room-host.html'].file,入口证据:proof,外部配合:external,验证子项:point,场景:'验证成功退出连麦后本人单人直播与原场次持续性',用例类型:'业务流程',用例契约:{前置条件:[...pre,...data],操作步骤:steps,预期结果:[result]}});
 if(r.条款==='确认 -> 双方退出连麦画面并恢复各自单人直播')return [make('本人确认退出连麦恢复H1单人画面','主播H1本人',[...exit,'查看本人当前直播画面'],'本人当前直播恢复H1单人画面'),make('H1确认退出后H2恢复本人单人画面','主播H2本人',['进入H2本人当前连麦直播页','查看本次退出事件后的本人直播画面'],'H2本人直播恢复H2单人画面',['外部配合：主播H1本人在用户App点击退出主播连麦并确认；在H2本条观察前完成，退出K1已生效'],[{角色:'主播H1本人',端:'用户App',动作:'点击退出主播连麦并确认',时点:'H2本条观察之前，K1连接有效时',共同对象:'H1与H2当前连麦K1',证据:[0]}])];
 if(r.条款==='主动退出只结束双方连麦关系，不结束任何一方的直播场次')return [make('本人退出连麦后H1仍可发送本场公屏','主播H1本人',[...exit,'输入公屏消息退出后仍在场次甲','点击发送按钮','查看本人公屏消息'],'本人公屏包含本次消息退出后仍在场次甲',['S1公屏没有同文消息，H1本场未被禁言；消息服务正常，退出后没有其他消息操作']),make('本人退出连麦后S1未新增结束时间','主播H1本人',[...exit,'进入本人直播记录页','点击快捷日期入口','选择自定义','选择开始日期2026年10月13日','选择结束日期2026年10月13日','点击确定','查看10:00开播场次甲的结束时间'],'S1结束时间仍为空',['S1为H1当日唯一场次，直播记录服务实时同步，退出前该记录结束时间为空'])].map(p=>p.验证子项==='本人退出连麦后S1未新增结束时间'?{...p,页面:['live-records.html'],入口:index.页面['live-records.html'].file}:p);
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-cohost-successful-exit-observers.mjs`)}));
