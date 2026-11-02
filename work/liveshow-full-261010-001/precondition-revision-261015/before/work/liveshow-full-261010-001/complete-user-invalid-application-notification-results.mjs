import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.规则标识!=='BR-A5D6DD2A7E2CA0'||page.endName!=='用户App')return [];
 const out=[];
 for(const [kind,id,actor,end,action,condition,cause,extra]of [
  ['入会','J1','平台管理员A1','管理后台','停用目标公会G1','触发前U1无主播身份或有效公会关系；J1已通过公会初审，当前待平台终审，是U1唯一处理中入会申请','申请公会已停用','平台管理员A1在管理后台公会列表停用G1，确认成功；J1自动失效，未执行终审通过或驳回'],
  ['退会','L1','公会长C1','公会App','从G1移除主播U1','触发前U1为G1有效在会主播；L1是U1唯一待公会审核的退会申请，原关系有效；C1是G1正常启用的公会长','主播已被公会移除','C1在公会App本会主播详情确认移除U1，移除成功；L1自动失效，未执行退会通过或驳回']
 ])for(const field of ['状态','原因']){
  const proof=currentPageEvidence(['system-notifications.html',kind==='入会'?'admin-guild-list.html':'guild-host-detail.html']);
  out.push({执行角色:'用户U1本人',目标端:'用户App',入口:page.file,入口证据:proof,验证子项:`${kind}申请自动失效通知采用本次${field}`,场景:'验证申请失效事件向申请人发送有依据的状态与原因',用例类型:'业务流程',外部配合:[{角色:actor,端:end,动作:action,时点:'U1查看本次系统通知之前',共同对象:`U1与G1的${kind}申请${id}`,证据:[...r.来源,...proof].map((_,i)=>i)}],用例契约:{前置条件:['U1(ID2001)本人正常登录用户App；G1(ID3001,公会甲)触发前启用，账号、事件处理与通知服务正常；没有其他管理员并发处理、申请或通知生成',condition,'触发前本人系统通知中没有本次申请失效事件；其他旧通知与本事件区分，本条只触发一次上述事件',extra,`外部配合：${action}`],操作步骤:['进入本人系统通知页',`查看本次${kind}申请失效通知的${field}`],预期结果:[field==='状态'?`本次${kind}申请失效通知说明申请状态为已失效`:`本次${kind}申请失效通知的原因为“${cause}”`]} });
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-invalid-application-notification-results.mjs`)));
