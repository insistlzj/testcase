import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.规则标识!=='BR-49C4621D187511'||page.endName!=='管理后台')return [];
 const base=['平台管理员P1已登录，具备用户列表和详情查看权限；目标为普通用户U1(ID1001，Alpha)，U2(ID1002，Beta)、U3(ID1003，Gamma)、U4(ID1004，Delta)、U5(ID1005，Epsilon)、U6(ID1006，Zeta)为彼此不同的账号，昵称唯一','关系查询已同步，没有并发关注、取关、账号注销、封禁或拉黑；本条仅从管理后台观察U1当前有效关系，不替用户执行社交操作'];
 const open=tab=>['进入用户列表','清空用户ID搜索框','输入用户ID1001','点击查询按钮','点击U1行的详情入口',`点击${tab}Tab`,`查看U1当前${tab}关系对象`];
 return [
  ['后台U1粉丝只包含两个当前有效对象','粉丝','U2与U3当前仍关注U1；U4已取消对U1的关注，U5只关注U6；U1没有其他当前粉丝关系','U1的粉丝关系集合仅为U2和U3'],
  ['后台U1关注只包含两个当前有效对象','关注','U1当前仍关注U2与U3；U1已取消对U4的关注，U5只被U6关注；U1没有其他当前关注关系','U1的关注关系集合仅为U2和U3'],
  ['后台U1已取关全部粉丝关系为空','粉丝','U1原粉丝U2与U3均已取消关注，U4只关注U5；当前没有任何账号仍关注U1','U1的粉丝关系为空'],
  ['后台U1取关全部后关注关系为空','关注','U1已取消对原关注对象U2与U3的关注，U4仍关注U5；U1当前没有有效关注对象','U1的关注关系为空']
 ].map(([point,tab,data,result])=>({执行角色:'平台管理员P1',目标端:'管理后台',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['admin-user-list.html','admin-user-detail.html']),验证子项:point,场景:'验证后台所选用户关系只采用当前有效对象',用例类型:'功能需求',用例契约:{前置条件:[...base,data],操作步骤:open(tab),预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-current-user-relations.mjs`)));
