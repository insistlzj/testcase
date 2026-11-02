import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(page.endName!=='用户App'||r.页面[0]!=='profile.html')return [];
 const specs={
  'BR-B5F24442E586D2':['编辑资料','profile-edit.html','编辑资料'],
  'BR-16DB6BC46F76EE':['设置','settings.html','设置'],
  'BR-FFCE5DF3F56672':['充值','recharge.html','充值'],
  'BR-69AE1AEC32CFB0':['充值','recharge.html','充值'],
  'BR-F176BB4BB43B63':['我的装扮','my-decoration.html','我的装扮'],
  'BR-3E6685FA4C46CC':['粉丝团','my-fan-clubs.html','我的粉丝团'],
  'BR-E0F2C0883A6E7E':['邀请奖励','invite-friends.html','邀请奖励'],
  'BR-9EF666C8081C65':['公会中心','guild-management.html','公会管理'],
  'BR-F1E84D12AC733D':['黑名单','blacklist-management.html','黑名单'],
  'BR-5876384C31BDD5':['联系客服','customer-service.html','客服联系方式']
 };
 const out=[];
 function add(control,key,title,host,point){
  out.push({执行角色:host?'已认证主播U1本人':'普通用户U1本人',目标端:'用户App',页面:['profile.html',key],入口:index.页面['profile.html'].file,入口证据:currentPageEvidence(['profile.html',key]),验证子项:point,场景:`验证我的页${control}入口的实际目标页面`,用例类型:'功能需求',用例契约:{前置条件:[`U1(ID1001)账号正常并已登录用户App；${host?'已获得主播身份且当前未开播':'没有主播身份，且没有处理中主播申请'}；当前位于本人我的页面，页面查询与跳转服务正常`],操作步骤:[`点击${control}入口`,`查看当前页面`],预期结果:[`进入${title}页面`]}});
 }
 if(specs[r.规则标识]){const [control,key,title]=specs[r.规则标识];add(control,key,title,false,`本人我的页${control}打开${title}`);}
 if(['BR-645B6E62974991','BR-FC6994B41DB0F5','BR-88FC9AB9E825ED','BR-929542CD3C168B'].includes(r.规则标识)){
  const controls=r.规则标识==='BR-88FC9AB9E825ED'?['开始直播']:r.规则标识==='BR-645B6E62974991'?['主播中心','开始直播']:['主播中心'];
  for(const control of controls){add(control,'host-center-pending.html','申请成为主播',false,`无主播身份从${control}进入申请页`);if(r.规则标识!=='BR-645B6E62974991')add(control,'host-center.html','主播中心',true,`已有主播身份从${control}进入主播中心`);}
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-profile-entry-routing.mjs`)));
