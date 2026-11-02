import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='views/live-room/fan-club-joined.html')return [];
 const pre=['普通用户U1本人正常登录，为H1粉丝团F1有效成员，有同步的F1群籍；U1个人粉丝等级3、亲密度100；U2为F1成员但个人等级5、亲密度200，作为非本人对照','H1普通房S1正在直播，U1当前观看S1；账号、团籍、群籍和服务正常，无拉黑、禁言、并发送礼或团籍变化；测量期间亲密度有效观看增量0分钟'];
 const make=(point,steps,result)=>({执行角色:'F1有效普通成员U1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证U1在H1当前直播间打开本人已加入粉丝团视图时的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['点击H1直播间粉丝团入口',...steps],预期结果:[result]}});
 if(r.条款==='用户在当前主播粉丝团内的社群身份等级')return [make('已加入视图采用本人个人粉丝等级',['查看已加入视图粉丝等级'],'U1本人粉丝等级为3')];
 if(r.条款==='用户与当前主播的一对一关系数值')return [make('已加入视图采用本人亲密度',['查看已加入视图亲密度'],'U1与H1亲密度为100')];
 if(r.条款==='有效团籍用户可进入粉丝群并展示对应灯牌和粉丝等级'){
  const proof=extraction.规则.filter(x=>x.页面[0]==='fan-group-chat.html'&&/粉丝团名称|仅有效团籍/.test(x.条款)).flatMap(x=>x.来源);
  return [{...make('有效成员粉丝群入口进入F1会话',['点击F1粉丝群入口','查看当前粉丝群名称'],'当前粉丝群为H1的F1'),页面:['fan-group-chat.html'],入口证据:proof}];
 }
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-member-observation-fields.mjs`)}));
