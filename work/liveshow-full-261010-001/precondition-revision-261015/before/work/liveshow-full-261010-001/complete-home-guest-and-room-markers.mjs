import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='live-plaza.html')return [];
 const out=[],add=(point,role,pre,steps,result,extra={})=>out.push({执行角色:role,目标端:'用户App',入口:page.file,验证子项:point,场景:`验证首页${point}的结果`,用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},...extra});
 const guest=['执行者为未登录游客，当前以游客身份进入首页，未建立账号会话；本条期间不登录、不注册','当前首页有正在直播的H1普通房S1卡片，已有非运营账号访问次数5次；本条期间没有其他人进入或场次结束'];
 if(r.条款==='游客点击直播间、搜索、消息、我的或其他账号动作时不执行原操作，直接跳转登录页'){
  for(const [point,button]of [['游客点击直播间转登录','S1直播卡片'],['游客点击搜索转登录','搜索按钮'],['游客点击消息转登录','消息导航入口'],['游客点击我的转登录','我的导航入口']])add(point,'游客',guest,[`点击${button}`,'查看当前页面'],'当前页面为登录与注册页',{页面:['auth-login-register.html'],入口:index.页面['auth-login-register.html'].file,入口证据:extraction.规则.filter(x=>x.页面[0]==='auth-login-register.html').slice(0,1).flatMap(x=>x.来源)});
 }
 if(r.条款==='游客可查看主播榜、贡献榜和不同分类下的主播，并可进入福利页、邀请好友页'){
  const targets=[['主播榜','host-ranking.html',['点击主播榜入口']],['贡献榜','contribution-ranking.html',['点击贡献榜入口']],['福利','welfare-center.html',['点击福利导航入口']],['邀请好友','invite-friends.html',['点击福利导航入口','点击邀请好友入口']]];
  for(const [name,key,steps]of targets)add(`游客可以浏览${name}页`,'游客',guest,[...steps,'查看当前页面'],`当前页面为${index.页面[key].name}`,{页面:[key],入口:index.页面[key].file,入口证据:extraction.规则.filter(x=>x.页面[0]===key||(name==='邀请好友'&&x.页面[0]==='welfare-center.html')).slice(0,2).flatMap(x=>x.来源)});
  add('游客可以浏览分类主播','游客',[...guest,'平台当前直播分类配置含唱歌和舞蹈，H1的S1分类为唱歌，H2的S2为舞蹈；两场正在直播且分类配置有效，无其他场次'],['点击唱歌分类按钮','查看当前分类直播列表'],'当前分类直播列表仅包含S1');
 }
 if(r.条款==='普通房无准入标识')add('普通房卡片没有准入标识','普通用户',['U1普通账号正常登录并在首页；首页当前有正在直播的普通房场次S1，H1与U1无拉黑关系'],['查看S1直播卡片的准入标识'],'S1直播卡片没有门票或密码准入标识');
 if(r.条款==='门票房展示金币价格')add('门票房卡片采用本场金币票价','普通用户',['U1普通账号正常登录并在首页；首页当前门票房S2票价为10金币，当前后台其他启用门票档位为100金币，S2未改价或结束'],['查看S2直播卡片的门票价格'],'S2直播卡片门票价格为10金币');
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-home-guest-and-room-markers.mjs`)}));
