import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='start-live-settings.html')return [];
 const out=[],t=r.条款;
 const base=['已认证主播H1本人已登录，账号正常、公会G1有效，平台与公会直播权限开启，当前没有直播场次','普通房已选择启用分类聊天、合法主题新直播甲；当前封面为已保存的图片甲，场次字段有效'];
 const add=(point,pre,steps,result)=>out.push({执行角色:'主播',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证开播设置的${point}`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 if(t==='相机或麦克风权限被拒绝 -> 停留当前页，提示“权限未开启，请前往系统设置”，提供“取消、前往设置”')for(const os of ['iOS','Android'])for(const denied of ['相机','麦克风']){
  const pre=[`设备系统为${os}，${denied}权限已拒绝，另一项权限已授权；业务服务及设备可用`];
  add(`${os}${denied}拒绝后保留开播设置页`,pre,['进入开播设置页','点击开始直播','查看权限提示背后的当前页面'],'权限提示背后的当前页面仍为开播设置页');
  add(`${os}${denied}拒绝提示取消`,pre,['进入开播设置页','点击开始直播','在权限未开启提示中点击取消','查看当前页面'],'当前页面仍为开播设置页');
  add(`${os}${denied}拒绝提示前往设置`,pre,['进入开播设置页','点击开始直播','在权限未开启提示中点击前往设置','查看打开的系统页面'],'打开手机系统设置页面');
 }
 if(t==='点击修改封面 -> 直接打开系统照片选择器')for(const os of ['iOS','Android'])add(`${os}修改封面打开系统照片选择器`,[`设备系统为${os}，系统照片中存在可选择图片乙`],['进入开播设置页','点击修改封面','查看打开的图片选择界面'],'打开手机系统照片选择器');
 if(t==='取消选择时保留原封面')for(const os of ['iOS','Android'])add(`${os}取消照片选择保留原封面`,[`设备系统为${os}，当前封面内容为图片甲`],['进入开播设置页','点击修改封面','在系统照片选择器中取消选择','查看当前封面内容'],'当前封面内容仍为图片甲');
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-device-denial-and-cover-selection.mjs`)}));
