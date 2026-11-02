import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='live-notifications.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['live-notifications.html','host-home.html','live-room.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const add=(point,target,pre,steps,result)=>items.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:[target],入口:index.页面[target].file,入口证据:proof,验证子项:point,场景:'验证点击开播提醒时使用通知关联场次的当前状态',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 const common=['U1已登录且不是运营账号，仍关注H1(ID1002，AlphaHost)并开启开播提醒；U1与H1没有封禁、拉黑、踢出或成员限制；本条页面、状态及跳转服务正常，无并发场次状态变化','U1开播提醒有10月13日10:00的H1通知N1，关联S1，标题OldAlpha；另有H2的通知N2，名称BetaHost且时间不同，不预设点击后的页面'];
 if(r.条款==='直播已结束 -> 不进入过期场次，打开主播主页')add('过期开播提醒进入原H1主页不进入新场','host-home.html',[...common,'S1已经结束；H1当前另有S2直播中，标题NewAlpha；通知N1仍关联S1，不改写为S2'],['进入本人开播提醒列表','点击10月13日10:00的AlphaHost开播提醒N1','查看当前页面的主播身份'],'当前页面为H1(ID1002，AlphaHost)的主播主页');
 if(r.条款==='点击直播中的记录 -> 按正常进房规则进入对应场次')add('有效开播提醒进入关联H1本场直播','live-room.html',[...common,'S1当前持续直播中，是普通房，无密码、门票及其他准入限制；H1没有其他当前场次；U1当前不在直播间'],['进入本人开播提醒列表','点击10月13日10:00的AlphaHost开播提醒N1','查看当前直播观看页面'],'当前显示H1的S1直播观看画面');
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-live-reminder-routing.mjs`)));
