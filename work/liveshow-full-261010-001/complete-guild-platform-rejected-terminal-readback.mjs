import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction){
 if(page.endName!=='公会App'||r.规则标识!=='BR-BD6A5544596A18')return [];
 const proof=extraction.规则.filter(x=>['guild-join-review.html','guild-join-review-detail.html'].includes(x.页面[0])&&['驳回区分公会驳回、平台驳回','已处理的旧单公会审核结果只读'].includes(x.条款)).flatMap(x=>x.来源);
 return [['平台驳回旧J1详情保留终审驳回状态','J1当前申请状态','J1申请状态为平台驳回'],['平台驳回旧J1不能重新公会审核','J1公会审核操作可用性','旧单J1不存在可执行的公会通过或驳回审核操作']].map(([point,field,result])=>({执行角色:'公会长C1本人',目标端:'公会App',入口:page.file,入口证据:[...currentPageEvidence(['guild-join-review.html',r.页面[0]]),...proof],验证子项:point,场景:'验证平台驳回后本次旧申请结束且只读保留',用例类型:'业务流程',用例契约:{前置条件:['C1本人正常登录管理启用公会G1(ID3001)，有本公会入会申请查询权限，列表与详情读取正常，无并发审核或申请变更','U1(ID2001)旧申请J1在2026年10月13日09:00通过公会初审，10:00被平台终审驳回，用户尚未入会；本条只查看J1，不进行重新申请，不以其他账号或新申请代替J1'],操作步骤:['进入G1入会申请列表','选择已驳回状态Tab','点击U1的申请J1进入详情',`查看${field}`],预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-platform-rejected-terminal-readback.mjs`)));
