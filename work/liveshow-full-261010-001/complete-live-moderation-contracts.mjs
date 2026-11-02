import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const transition=(object,from,action,role,to)=>({共同业务对象:object,来源状态:from,触发动作:action,执行角色:role,操作端:'用户App',目标状态:to,观察端:['用户App']});
function author(rule,page,extraction,index){
 const key=rule.页面[0],t=rule.条款,items=[];
 if(!key.startsWith('views/live-room/profile-moderator'))return items;
 const physical=index.页面['live-room.html'];
 const add=(point,pre,steps,result,state)=>items.push({执行角色:'房管',目标端:'用户App',入口:physical.file,页面:['live-room.html'],用例契约:{前置条件:['执行角色为主播H1的有效房管M1，仍关注H1；当前在H1直播场次S1中',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证房管操作的${point}`,用例类型:'业务流程',...(state?{状态转换:state}:{})});
 const profile=['点击观众U1的头像','点击更多操作'];
 if(key.endsWith('/profile-moderator-mute.html')&&t.startsWith('确认 -> 写入本场禁言状态')){
  add('确认本场禁言',['普通观众U1当前可以发言，尚未被本场禁言'],[...profile,'点击禁言入口','点击禁言确认按钮','查看U1资料卡发言状态'],'U1资料卡发言状态为已禁言',transition('直播场次观众发言权限','本场可发言','房管确认禁言','房管','本场已禁言'));
 }
 if(key.endsWith('/profile-moderator-mute.html')&&t==='取消或关闭 -> 不改变状态')for(const action of ['点击禁言取消按钮','点击禁言确认视图关闭按钮'])add(`${action}保留发言权限`,['普通观众U1当前可以发言，尚未被本场禁言'],[...profile,'点击禁言入口',action,'查看U1资料卡发言状态'],'U1资料卡仍为可发言',transition('直播场次观众发言权限','本场可发言',action,'房管','本场可发言'));
 if(key.endsWith('/profile-moderator-remove.html')&&t.startsWith('确认 -> 用户立即退出、写入本场踢出状态'))add('确认踢出移除在线观众',['普通观众U1当前在S1在线且尚未被踢出'],[...profile,'点击踢出直播间入口','点击踢出确认按钮','点击观众列表入口','查看当前在线观众U1'],'在线观众列表不包含U1',transition('直播场次观众准入资格','本场已进入','房管确认踢出','房管','本场禁止重进'));
 if(key.endsWith('/profile-moderator-remove.html')&&t==='取消或关闭 -> 不改变状态')for(const action of ['点击踢出取消按钮','点击踢出确认视图关闭按钮'])add(`${action}保留在线观众`,['普通观众U1当前在S1在线且尚未被踢出'],[...profile,'点击踢出直播间入口',action,'点击观众列表入口','查看当前在线观众U1'],'在线观众列表仍包含U1',transition('直播场次观众准入资格','本场已进入',action,'房管','本场已进入'));
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-live-moderation-contracts.mjs`)}));
