import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='公会App'||r.规则标识!=='BR-0141AE3AD75D67')return [];
 const pre=['公会长C1本人具有G1申请详情访问权限；G1已重新启用，C1自身停用前为启用并已恢复，当前正常登录且选择G1','申请J1于2026年10月12日09:00已通过公会初审，平台终审仍待审核；10:00平台停用G1使J1失效，10:05平台重新启用G1；没有重新申请、其他审核或记录变更，旧单J1在已失效列表中可查，查询服务正常'];
 return [['停用公会旧申请保留实际失效时间','失效时间','J1失效时间为2026年10月12日10:00'],['停用公会失效申请不能再通过','审核操作','旧单J1没有可执行的公会通过审核操作'],['停用公会失效申请不能再驳回','审核操作','旧单J1没有可执行的公会驳回审核操作']].map(([point,field,result])=>({执行角色:'公会长C1本人',目标端:'公会App',入口:page.file,入口证据:currentPageEvidence(['guild-join-review.html',r.页面[0]]),验证子项:point,场景:'验证重新启用公会后旧失效入会单仍保留原终态',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:['进入G1入会申请列表','选择已失效状态','点击申请J1的详情入口',`查看J1${field}`],预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-invalid-join-terminal-readback.mjs`)));
