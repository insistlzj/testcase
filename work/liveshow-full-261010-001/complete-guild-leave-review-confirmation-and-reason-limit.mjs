import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const out=[];
 const add=(point,pre,steps,result)=>out.push({执行角色:'公会长C1本人',目标端:'公会App',入口:page.file,入口证据:currentPageEvidence(['guild-leave-review-detail.html','guild-leave-review.html']),验证子项:point,场景:`验证本公会退会审核${point}`,用例类型:'业务流程',用例契约:{前置条件:['公会长C1本人正常登录且管理启用公会G1，有退会申请审核权限；H1(ID1001)是G1在会主播，当前不在直播；本次退会申请L1待审核，申请人和当前关系没有并发修改；审核及记录查询服务正常',...pre],操作步骤:['进入本公会退会申请列表','点击H1本次待审核退会申请L1',...steps],预期结果:[result]}});
 if(r.规则标识==='BR-4BA7D4A036836C'){
  add('退会通过先显示二次确认',[],['点击本次申请通过入口','查看当前确认弹层'],'本次通过二次确认弹层可见');
  add('退会通过取消二次确认保留待审核',[],['点击本次申请通过入口','点击二次确认弹层取消按钮','刷新本次申请详情','查看L1申请状态'],'L1申请状态仍为待审核');
  add('退会通过二次确认后显示已通过',[],['点击本次申请通过入口','点击二次确认通过按钮','刷新本次申请详情','查看L1申请状态'],'L1申请状态为已通过');
 }
 if(r.规则标识==='BR-3CA26973C3B167'){
  add('退会空驳回理由允许完成审核',[],['点击本次申请驳回入口','清空驳回理由输入框','点击确认驳回按钮','刷新本次申请详情','查看L1申请状态'],'L1申请状态为已驳回');
  add('退会201字符不会保存超长驳回理由',['L1尚无已保存驳回理由；本条只核对200字符保存约束，不预设输入截断方式、校验时点或提示文案'],['点击本次申请驳回入口','清空驳回理由输入框',`输入驳回理由“${'拒'.repeat(201)}”，共201字符`,'点击确认驳回按钮','刷新本次申请详情','查看L1当前记录的驳回理由保存结果，未保存的表单临时输入不作为记录'],'L1当前记录没有保存超过200字符的驳回理由');
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-leave-review-confirmation-and-reason-limit.mjs`)));
