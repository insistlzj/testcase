import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='live-room-host.html'||r.条款!=='平台执行警告 -> 居中弹窗提示“直播间存在违规，请及时调整”，关闭后继续直播')return [];
 const admin='平台管理员A1在S1直播详情填写原因并确认警告处置成功',host='主播H1点击警告提示的知道了按钮';
 return [{执行角色:'正在S1观看直播的普通观众U1本人',目标端:'用户App',入口:index.页面['live-room.html'].file,页面:['live-room.html'],验证子项:'警告关闭后既有观众继续观看S1',场景:'验证平台警告本场且主播关闭提示后，已在场普通观众仍能观看连续直播画面',用例类型:'业务流程',用例契约:{前置条件:['普通观众U1(ID1001)本人正常登录，当前在H1(ID3001)的普通房直播场次S1(ID9101)观看实时画面；非运营账号、非黑名单，没有门票或密码限制','H1已认证，在启用公会G1且直播权限有效，摄像头正对持续变化的现场画面；本条可由观众客户端区分实时画面更新与冻结，不使用主播本地摄像头预览作为观察','除一次警告外没有平台关播、权限关闭、账号封禁、主播退出、断流或踢出；推流、播放与通知服务正常',`外部配合动作：${admin}；U1观察前已成功，只处理S1`, `外部配合动作：${host}；平台警告送达后、U1本条观察之前完成`],操作步骤:['查看U1当前S1直播画面的连续播放结果'],预期结果:['S1直播画面持续更新']},入口证据:extraction.规则.filter(x=>x.页面[0]==='live-room.html'&&x.来源级别===2).flatMap(x=>x.来源),外部配合:[{执行角色:'平台管理员A1本人',动作:admin,时点:'U1观察前，且主播关闭警告提示之前'},{执行角色:'直播场次S1的主播H1本人',动作:host,时点:'平台警告送达后、U1观察之前'}]}];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-viewer-warning-continuity.mjs`)}));
