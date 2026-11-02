import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='my-fan-clubs.html')return [];
 const points={
  '重新入团后更新为本次入团日期':['重新加入后卡片使用本次加入日期','F1卡片加入日期为2026年10月13日'],
  '退团后清零，重新入团从 0 开始':['重新加入后卡片个人粉丝等级为零','F1卡片中U1个人粉丝等级为0'],
  '退出后重新加入，从 0 开始计算':['重新加入后卡片亲密度为零','F1卡片中U1亲密度为0'],
  '粉丝团按当前用户本次加入时间倒序排列，最新加入的排在最前':['重新加入后卡片按本次时间排序','粉丝团卡片顺序为F1、F2、F3']
 };
 const pair=points[r.条款];if(!pair)return [];
 const pre=['普通用户U1本人正常登录；曾于2026年9月1日加入H1粉丝团F1，退出前个人粉丝等级3、亲密度100；已主动退出F1，原团籍及群籍均解除，仍关注H1，无拉黑或踢出限制',
 'U1另有有效粉丝团F2和F3，本次加入时间分别为2026年10月12日10:00、2026年10月11日10:00；无其他团籍，F1、F2、F3名称不同且可唯一识别',
 '当前日期2026年10月13日；H1普通房S1正在直播，F1成员480人，加入条件仅为关注且U1满足；加入服务正常，无并发团籍或配置变更',
 '本次加入后立即查看卡片，期间没有新送礼及有效观看统计增量，增量0分钟；不恢复退出前的个人粉丝等级及亲密度'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='views/live-room/fan-club-not-joined.html'&&/加入|退出后重新加入/.test(x.条款)).flatMap(x=>x.来源);
 return [{执行角色:'退团后重新加入的普通用户U1本人',目标端:'用户App',入口:page.file,验证子项:pair[0],场景:`验证本人本次重新加入F1后我的粉丝团页面的${pair[0].replace('重新加入后卡片','')}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['点击H1当前直播间粉丝团入口','点击加入粉丝团按钮','点击直播间退出入口，离开S1','点击我的导航入口','点击粉丝团入口',`查看${r.条款.includes('倒序')?'粉丝团卡片排列顺序':'F1卡片对应字段'}`],预期结果:[pair[1]]},入口证据:proof}];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-rejoin-card.mjs`)}));
