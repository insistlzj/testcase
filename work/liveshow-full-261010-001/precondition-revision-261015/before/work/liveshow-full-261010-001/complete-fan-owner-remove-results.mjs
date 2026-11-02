import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='fan-club.html'||r.条款!=='左滑成员 -> 显示移除操作，确认移除后更新成员数、群聊权限和用户身份')return [];
 const pre=['粉丝团所属主播H1本人正常登录，当前在自己的F1成员页面；F1有3个有效普通成员U1(ID1001)、U2(ID1002)、U3(ID1003)，昵称成员甲、成员乙、成员丙，均有有效团籍及群籍','本条仅移除U2，U1和U3保持原团籍；H1有F1成员管理权限，移除服务及网络正常，无并发加入、退出、移除或粉丝团解散'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='fan-club.html'&&/有效团籍统计|有效成员|移除成员后/.test(x.条款)).flatMap(x=>x.来源);
 return [['确认移除U2后成员数减一','查看当前F1成员数','F1成员数为2人'],['确认移除U2后成员列表排除U2','查看当前F1成员列表','F1成员列表仅含U1和U3']].map(([point,observe,result])=>({执行角色:'粉丝团所属主播H1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证H1确认移除F1中U2后本人管理页面的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['滑动U2成员卡片，方向向左','点击U2移除入口','点击本次确认移除按钮',observe],预期结果:[result]},入口证据:proof}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-owner-remove-results.mjs`)}));
