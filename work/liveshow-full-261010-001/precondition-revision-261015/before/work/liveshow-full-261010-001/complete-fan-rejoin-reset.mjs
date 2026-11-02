import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='views/live-room/fan-club-not-joined.html'||r.条款!=='退出后重新加入，粉丝等级和亲密度均从 0 开始')return [];
 const pre=['普通用户U1本人正常登录，原为H1粉丝团F1普通成员，退团前粉丝等级3、亲密度100，现已主动退出且团籍和群籍已解除；U1仍关注H1，无拉黑或本场踢出限制','H1的普通房S1正在直播，U1当前在S1；F1当前成员480人，加入条件仅为已关注，U1满足全部条件；业务及风控服务正常，没有并发加入、移除或配置变更','本条重新加入后立即观察；测量期间不产生新送礼或有效观看增量，当前亲密度的有效观看统计增量为0分钟，不将退团前100亲密度重新计入'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='views/live-room/fan-club-joined.html'&&['粉丝等级','亲密度'].includes(x.字段)).flatMap(x=>x.来源);
 const state={共同业务对象:'本人粉丝团及粉丝群成员资格',来源状态:'主动退出后的F1团籍与群籍均解除',触发动作:'本人满足当前加入条件后重新加入F1',执行角色:'普通用户本人',操作端:'用户App',目标状态:'F1新团籍与群籍均有效',观察端:['用户App']};
 return ['粉丝等级','亲密度'].map(field=>({执行角色:'退团后重新加入的普通用户U1本人',目标端:'用户App',入口:page.file,验证子项:`本人重新入团${field}从零开始`,场景:`验证U1主动退团后重新加入F1的${field}不恢复历史值`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['点击H1当前直播间粉丝团入口','点击加入粉丝团按钮',`查看本次已加入视图的${field}`],预期结果:[`U1本次F1的${field}为0`]},入口证据:proof,状态转换:state}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-rejoin-reset.mjs`)}));
