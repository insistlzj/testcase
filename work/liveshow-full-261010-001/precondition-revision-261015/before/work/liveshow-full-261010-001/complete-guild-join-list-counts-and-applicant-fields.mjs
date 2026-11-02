import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='公会App'||r.页面[0]!=='guild-join-review.html')return [];
 const base={执行角色:'公会长C1',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['guild-home.html','guild-join-review.html'])};
 const make=(point,pre,steps,result)=>({...base,验证子项:point,场景:'验证入会申请列表的状态数量和申请人账号资料',用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-7983746347F243')return [['审核中',2],['已通过',1],['已驳回',2],['已失效',1]].map(([status,count])=>make(`本公会入会${status}Tab数量`,['C1正常登录管理启用公会G1，申请查询正常，没有并发审批或新申请','G1恰有六笔申请：J1(U1)待公会审核、J2(U2)平台审核中、J3(U3)平台通过、J4(U4)公会驳回、J5(U5)平台驳回、J6(U6)因公会曾停用已失效；当前G1重新启用，J6未恢复；G2另有待审J7，G1结果不混入J7'],['进入公会首页','点击入会审核入口',`查看${status}Tab数量`],`${status}Tab数量为${count}`));
 if(r.规则标识==='BR-25F50CA9BC10A5')return [['头像','申请人U1头像为本轮P1.jpg'],['名称','申请人名称为Alpha2001'],['用户ID','申请人用户ID为2001']].map(([field,result])=>make(`入会J1卡片${field}采用申请人账号`,['C1正常登录管理启用公会G1(ID3001)，申请查询正常；本公会只有J1待初审，没有并发资料修改','J1申请人U1(ID2001，账号名称Alpha2001，头像为本轮test-fixtures/P1.jpg)，认证姓名为姓名甲；C1(ID4001)与公会G1的名称、头像均不同，其他用户U2(ID2002)没有本次申请'],['进入入会审核列表','点击审核中Tab',`查看J1申请卡片的${field}`],result));
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-join-list-counts-and-applicant-fields.mjs`)));
