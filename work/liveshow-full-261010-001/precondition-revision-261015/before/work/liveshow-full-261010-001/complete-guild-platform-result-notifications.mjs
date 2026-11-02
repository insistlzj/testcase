import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.规则标识!=='BR-2ED740C2A35456')return [];
 const proof=currentPageEvidence(['guild-notifications.html','admin-host-review-detail.html']);
 return [{执行角色:'公会长C1本人',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:proof,验证子项:'平台驳回J1产生本会终审驳回通知',场景:'验证平台驳回本次入会申请后的本会通知',用例类型:'业务流程',外部配合:[{角色:'平台管理员P1本人',端:'管理后台',动作:'对J1执行平台终审驳回',时点:'C1打开公会通知列表之前',共同对象:'入会申请单J1',证据:[...r.来源,...proof].map((_,i)=>i)}],用例契约:{前置条件:['C1为启用公会G1(ID3001，AlphaGuild)的正常有效公会长，已登录且当前选择G1；U1(ID1001，Alpha)为正常普通用户，尚未入会；P1为具有认证审核权限的有效管理员','U1本次申请J1已通过公会审核并正在平台终审；P1在后台打开J1审核详情，点击驳回，填写原因证件材料需补充并确认；没有其他平台审核、申请或公会状态变化；事件及通知服务正常','触发前G1通知列表没有J1平台驳回结果通知，另有无关旧申请J0驳回通知，不能作为本次结果','外部配合：对J1执行平台终审驳回'],操作步骤:['进入当前G1公会通知列表','查看本次J1的审核结果通知'],预期结果:['本会通知列表包含关联J1的平台终审驳回通知']}}];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-platform-result-notifications.mjs`)));
