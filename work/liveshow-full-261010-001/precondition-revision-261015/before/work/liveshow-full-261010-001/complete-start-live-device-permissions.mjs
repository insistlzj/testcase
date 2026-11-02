import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],k=r.页面[0],t=r.条款;if(k!=='start-live-settings.html')return out;
 const add=(point,key,pre,steps,result)=>out.push({执行角色:'主播',目标端:'用户App',页面:[key],入口:index.页面[key].file,用例契约:{前置条件:['已认证主播H1本人正常登录，账号可用、公会G1有效，平台与公会的直播权限均开启，尚未开始当前场次','本次为普通房，分类为当前已启用的聊天，主题“新直播甲”合法且不超过40字符，封面沿用已有效保存图片；没有其他房型必填项或并发权限调整',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证开播设置在${point}场景下的系统权限流程`,用例类型:'业务流程',入口证据:extraction.规则.filter(x=>x.页面[0]===key&&/主播|直播|场次/.test(x.条款)).flatMap(x=>x.来源)});
 for(const os of ['iOS','Android']){
  if(t==='未申请时直接调用系统授权，已授权时创建新场次并显示 3 秒开播倒计时，倒计时结束后进入【直播间-主播视角】'){
   const pre=[`当前设备为${os}，相机与麦克风权限均已授权，网络及音视频采集设备可用，创建场次服务正常`];
   add(`${os}已授权开播显示三秒倒计时`,'start-live-settings.html',pre,['进入开播设置页','点击开始直播按钮','查看首次显示的开播倒计时'],'开播倒计时初始显示3秒');
   add(`${os}倒计时结束进入主播直播页`,'live-room-host.html',pre,['进入开播设置页','点击开始直播按钮','查看3秒开播倒计时直至结束','查看当前页面'],'当前页面为直播间主播视角');
  }
  if(t==='相机或麦克风权限被拒绝 -> 停留当前页，提示“权限未开启，请前往系统设置”，提供“取消、前往设置”')for(const denied of ['相机','麦克风'])add(`${os}${denied}拒绝提示系统设置`,'start-live-settings.html',[`当前设备为${os}，${denied}权限已被拒绝，另一项权限已授权；音视频设备及业务服务正常`],['进入开播设置页','点击开始直播按钮','查看当前权限提示'],'提示“权限未开启，请前往系统设置”');
  if(t==='不增加产品说明弹窗，首次使用时直接调用系统权限弹窗')add(`${os}首次开播直接请求系统授权`,'start-live-settings.html',[`当前设备为${os}，首次使用开播功能，相机及麦克风权限均未申请；业务服务及设备正常`],['进入开播设置页','点击开始直播按钮','查看首次权限请求弹窗'],'首次权限请求显示手机系统授权弹窗');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-start-live-device-permissions.mjs`)}));
