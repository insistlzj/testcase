import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='group-manage-member.html'||r.条款!=='主动退出 -> 团籍和群籍同时解除，粉丝等级与亲密度清零')return [];
 const pre=['普通用户U1本人正常登录，为H1所属粉丝团F1的有效普通成员，非群主；U1仍关注H1，另有H2粉丝团F2的有效团籍与群籍，F1和F2名称不同','U1当前在F1群管理成员页，F1本次粉丝等级3、亲密度100；没有其他退出、踢出、拉黑、解散、账号或群管理变更'];
 const steps=['点击退出粉丝群按钮','点击退出二次确认的确认按钮'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='my-fan-clubs.html'&&x.条款.startsWith('一张卡片对应')||x.页面[0]==='message-center.html'&&x.条款.includes('有效粉丝团会话')).flatMap(x=>x.来源);
 const state={共同业务对象:'本人粉丝团及粉丝群成员资格',来源状态:'F1团籍与群籍均有效',触发动作:'普通成员本人二次确认主动退出F1',执行角色:'普通粉丝团成员本人',操作端:'用户App',目标状态:'F1团籍与群籍均解除',观察端:['用户App']};
 return [['确认退团移除本人F1卡片','my-fan-clubs.html',[...steps,'点击我的导航入口','点击粉丝团入口','查看本人的全部粉丝团卡片'],'本人的粉丝团卡片不包含F1'],['确认退团不移除其他F2团籍','my-fan-clubs.html',[...steps,'点击我的导航入口','点击粉丝团入口','查看本人的F2粉丝团卡片'],'本人的F2粉丝团卡片仍存在'],['确认退团移除本人F1群会话','message-center.html',[...steps,'选择消息中心的粉丝团分类','查看本人的粉丝团会话列表'],'本人的粉丝团会话列表不包含F1']].map(([point,key,actions,result])=>({执行角色:'粉丝团普通成员U1本人',目标端:'用户App',入口:page.file,页面:[key],验证子项:point,场景:`验证普通成员从F1二次确认退出后${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:actions,预期结果:[result]},入口证据:proof,状态转换:state}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-membership-exit-observations.mjs`)}));
