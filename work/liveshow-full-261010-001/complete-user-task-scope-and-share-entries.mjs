import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const make=(point,pre,steps,result,pages)=>({执行角色:'普通用户U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(pages),验证子项:point,场景:'验证当前账号在实际入口看到的业务集合',用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.页面[0]==='all-tasks.html'){
  const pre=['U1(ID1001，Alpha)为已登录正常普通用户，不是运营账号；任务查询服务正常，本日三项任务均未开始且未领奖','当前任务中心仅配置观看直播30分钟、送出任意1个礼物、分享1个直播间；本页配置顺序为分享、观看直播、送出礼物，三项分别奖励40、20、30金币；福利页没有其他适用于本页的任务，无并发配置变更'];
  if(r.条款==='数据范围：展示当前任务中心的观看直播、送礼和分享任务')return [make('全部任务数据范围仅为本页三项',pre,['进入全部任务页面','查看本页任务目标集合'],'本页任务目标集合仅包含观看直播30分钟、送出任意1个礼物、分享1个直播间',['all-tasks.html'])];
  if(r.条款==='按页面配置顺序排列')return [make('全部任务采用本页配置顺序',pre,['进入充值福利页','点击所有任务入口','查看任务自上而下的顺序'],'任务顺序为分享1个直播间→观看直播30分钟→送出任意1个礼物',['all-tasks.html','recharge-welfare.html'])];
 }
 if(r.页面[0]==='invite-friends.html'&&r.条款==='点击邀请好友 -> 打开复制链接、发送给好友和保存图片选项')return [make('邀请好友打开三种分享选项',['U1(ID1001，Alpha)已登录正常普通用户账号，当前可访问邀请好友页；邀请链接与邀请图片已生成，分享入口服务正常且没有已打开的其他弹窗'],['进入邀请好友页面','点击邀请好友按钮','查看本次打开的分享选项'],'本次分享选项集合包含复制链接、发送给好友、保存图片',['invite-friends.html'])];
 if(r.页面[0]==='message-center.html'&&r.条款==='包括系统通知、互动通知、开播提醒、私信和粉丝团群聊')return [make('本人消息中心承载五种会话分类',['U1(ID1001，Alpha)为已登录正常普通用户；消息查询服务正常；U1与U2(ID1002，Beta)为好友，U1为主播H1粉丝团F1(名称AlphaFans)的有效成员','U1已有本人的系统通知、互动通知及开播提醒记录；U1与U2已成功产生私信，F1已有群消息且本人的会话权限有效；没有其他私信或粉丝群会话'],['进入本人消息中心','查看当前消息入口和会话集合'],'本人消息中心包含系统通知、互动通知、开播提醒入口以及U2私信和F1粉丝团群聊会话',['message-center.html','direct-message.html','fan-group-chat.html'])];
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-task-scope-and-share-entries.mjs`)));
