import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(!['live-plaza.html','live-room.html','views/live-room/ticket-room-restricted.html'].includes(r.页面[0]))return [];
 const out=[],base=['执行角色为普通观众U1本人，非运营账号，已登录且账号正常，H1与U1不存在拉黑关系；U1不是主播或房管，未被踢出，没有粉丝团成员准入限制','H1当前门票场次S1仍在直播，金币票价20来自有效后台档位；U1已从100真实金币成功购买S1门票T1且只扣20，已成功进入一次并主动退出，当前余额80；本条无充值、返奖、奖励、其他消费或权限变更'],enter=['进入直播广场','点击S1直播卡片'],proof=extraction.规则.filter(x=>x.页面[0]==='views/live-room/ticket-room-restricted.html'&&['金币余额','门票价格'].includes(x.字段)||x.页面[0]==='profile.html'&&['金币余额','充值'].includes(x.字段)||x.页面[0]==='recharge.html'&&x.字段==='明细'||x.页面[0]==='live-room.html'&&x.条款.includes('门票仅对当前场次有效')).flatMap(x=>x.来源);
 const add=(point,steps,result,pre=base,observe='live-room.html')=>out.push({执行角色:'观众',目标端:'用户App',入口:page.file,页面:[observe],验证子项:point,场景:`验证本人已购门票${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(r.条款==='门票房购票后本场可重复进入')add('本场门票已购重新进入可观看',[...enter,'查看S1直播内容'],'S1直播内容可以观看');
 if(['门票仅对当前场次有效，同场重复进入不收费','门票仅对当前直播场次有效，同场重复进入不重复收费'].includes(r.条款)){
  add('本场已购门票重进不再次扣金币',[...enter,'查看S1直播内容','点击退出直播间入口','点击我的导航入口','查看本人金币余额'],'本人真实金币余额仍为80金币',base,'profile.html');
  add('本场已购门票重进不增门票流水',[...enter,'查看S1直播内容','点击退出直播间入口','点击我的导航入口','点击充值入口','点击明细入口','查看购买门票类型的流水'],'购买门票类型的支出仍只有S1原门票T1一笔',[...base,'U1金币流水只有原充值R1和成功购买S1门票T1，无其他门票订单或其他流水'],'balance-detail.html');
  const next=['执行角色为普通观众U1本人，非运营账号，正常登录；与主播H1无拉黑关系、当前无踢出限制，H1公会及直播权限有效','H1上一场S1门票20金币，U1曾从100金币购买门票T1并进入；S1随后已正常结束，U1当前余额80，没有退款或其他金币变动','H1新门票场次S2当前正在直播，票价30来自当前有效后台档位；U1从未购买S2门票且尚未进入S2，未开启粉丝团成员限制；本条只进入购票视图，不确认购买'];
  add('新场次不能沿用上场门票',['进入直播广场','点击S2直播卡片','查看S2购票弹窗价格'],'S2购票弹窗显示当前门票价格30金币',next);
  add('新场次未确认购票余额不扣',['进入直播广场','点击S2直播卡片','查看S2购票弹窗实时金币余额'],'本人实时真实金币余额为80金币',next);
 }
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-ticket-repeat-entry-and-new-session.mjs`)}));
