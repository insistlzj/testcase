import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const definitions={
  'BR-9F6B7A53289C88':['本人粉丝数只计两个有效关注人','粉丝数','当前仅U2(ID1002)和U3(ID1003)仍关注U1；U4(ID1004)曾关注后已取消；U5(ID1005)只关注其他用户U6，不关注U1','粉丝数为2'],
  'BR-7A804E0D5599C4':['本人关注数只计三个有效关注目标','关注数','U1当前仍关注U2(ID1002)、U3(ID1003)、U4(ID1004)；U1已取消对U5(ID1005)的关注；U6(ID1006)只被其他用户U7关注，不被U1关注','关注数为3'],
  'BR-49BA760C8482E9':['本人好友数只计一个有效好友','好友数','U1当前唯一有效好友为U2(ID1002)；U3(ID1003)曾为好友但关系已解除；U4(ID1004)的好友申请处理中；U5(ID1005)仅与其他用户U6为好友','好友数为1'],
 };
 if(!definitions[r.规则标识])return [];
 const [point,field,data,result]=definitions[r.规则标识];
 return [{执行角色:'普通用户U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['profile.html']),验证子项:point,场景:'验证本人个人页当前有效社交关系计数',用例类型:'功能需求',用例契约:{前置条件:['U1(ID1001，Alpha)为正常已登录普通用户；社交关系和个人页查询服务正常，关系数据已同步；没有注销、账号封禁、拉黑或并发关系变更',data],操作步骤:['进入本人我的页面',`查看${field}`],预期结果:[result]}}];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-profile-current-social-counts.mjs`)));
