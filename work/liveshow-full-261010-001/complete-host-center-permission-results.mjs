import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],k=r.页面[0],t=r.条款;if(k!=='host-center.html')return out;
 const add=(point,key,pre,steps,result,extra={})=>out.push({执行角色:'主播',目标端:'用户App',页面:[key],入口:index.页面[key].file,用例契约:{前置条件:['已认证主播H1本人正常登录用户App，当前账号可用、公会G1有效，尚未开始直播；没有账号封禁、退会或认证撤销',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证主播中心在${point}场景下的权限结果`,用例类型:'业务流程',入口证据:extraction.规则.filter(x=>x.页面[0]==='host-center.html'&&/权限|开始直播/.test(x.条款)).flatMap(x=>x.来源),...extra});
 if(t==='权限关闭时弹窗提示「直播权限已关闭，请联系公会」，点击「知道了」关闭并留在当前页'){
  const pre=['H1当前有效直播权限关闭，但已认证主播身份及有效公会关系保留'];
  add('关闭直播权限阻止进入开播设置','host-center.html',pre,['进入本人主播中心','点击开始直播入口','查看当前权限提示'],'提示“直播权限已关闭，请联系公会”');
  add('关闭权限确认提示留在主播中心','host-center.html',pre,['进入本人主播中心','点击开始直播入口','点击知道了按钮','查看当前页面'],'当前仍位于本人主播中心');
 }
 if(t==='点击开始直播再次校验权限，通过后进入开播设置'){
  add('有效直播权限进入本场开播设置','start-live-settings.html',['平台和公会直播权限均开启，当前有效权限为开启，全部开播业务条件有效'],['进入本人主播中心','点击开始直播入口','查看当前页面'],'当前进入开播设置页');
  const action='关闭H1的平台直播权限';
  add('中心加载后关闭权限再次校验拦截','host-center.html',['H1加载主播中心时平台和公会直播权限均开启；页面加载后尚未点击开始直播',`外部配合平台管理员A1${action}，本条点击开始直播前调整已生效，H1已认证身份仍有效；当前页面没有主动刷新`],['点击开始直播入口','查看当前权限提示'],'提示“直播权限已关闭，请联系公会”',{外部配合:[{角色:'平台管理员',端:'管理后台',动作:action,时点:'H1主播中心加载后，本条点击开始直播之前',共同对象:'H1有效直播权限',证据:[0]}],入口证据:extraction.规则.filter(x=>x.页面[0]==='start-live-settings.html'&&/直播权限被关闭|平台、公会对主播开播权限/.test(x.条款)).flatMap(x=>x.来源)});
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-host-center-permission-results.mjs`)}));
