import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='views/start-live-settings/room-password.html'||r.条款!=='关闭抽屉或点击遮罩 -> 不保存修改')return [];
 const pre=['执行角色为主播H1本人，账号正常、公会有效、认证通过、平台与公会直播权限均开启；当前未直播','平台密码房功能开启，H1已创建有效粉丝团F1；上次已确认密码房密码1234、广场展示开启、成员限制关闭；本条没有其他确认保存或并发配置变更'];
 const proof=extraction.规则.filter(x=>['start-live-settings.html','views/start-live-settings/room-password.html'].includes(x.页面[0])&&/密码|默认|成员限制|抽屉|遮罩/.test(x.字段+' '+x.条款)).flatMap(x=>x.来源);
 const out=[];
 for(const close of ['关闭按钮','外遮罩'])for(const field of ['房间密码','成员限制']){
  const point=`${close}退出密码房不保存${field}`;
  out.push({执行角色:'主播',目标端:'用户App',页面:['start-live-settings.html'],入口:index.页面['start-live-settings.html'].file,验证子项:point,场景:`验证密码房未确认退出后${field}保持已确认值`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['进入开播设置页面','点击房型设置入口','选择密码房','输入房间密码5678','点击仅粉丝团成员可进入直播间开关使其开启',`点击房型抽屉${close==='关闭按钮'?'关闭按钮':'外遮罩'}`,'点击房型设置入口','选择密码房',field==='房间密码'?'查看房间密码输入框当前值':'查看仅粉丝团成员可进入直播间开关'],预期结果:[field==='房间密码'?'房间密码输入框仍为1234':'仅粉丝团成员可进入直播间开关仍为关闭']},入口证据:proof});
 }
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-password-room-dismissed-field-values.mjs`)}));
