import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-platform-rejection-execution.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,ex,index){
 if(!['BR-4690AEB900F7CC','BR-83C7078590DB8C'].includes(r.规则标识))return [];
 const empty=r.规则标识==='BR-4690AEB900F7CC',proof=currentPageEvidence(['admin-host-review.html','admin-host-review-detail.html']);
 return [{执行角色:'平台管理员P1本人',目标端:'管理后台',页面:['admin-host-review.html','admin-host-review-detail.html'],入口:index.页面['admin-host-review-detail.html'].file,验证子项:empty?'平台驳回原因为空不能结束本次申请':'平台实际驳回后J1认证申请列表显示已驳回',场景:'验证平台实际终审驳回的必填检查与终态保存',用例类型:empty?'异常用例':'业务流程',入口证据:proof,用例契约:{前置条件:['平台管理员P1(ID9001)本人正常登录，有启用公会G1(ID3001)主播认证申请J1查询及终审权限；申请人U1(ID1001)正常用户、没有主播身份及在会关系，不是运营账号',
  'U1仅有本次给G1的有效材料入会申请J1，公会初审已通过且自动提交平台，平台当前待审核；本条平台尚未处理，G1和管理账号保持启用，无并发审批、公会停用或重复申请',
  '审批、通知与列表查询服务正常；本条逐场景独立准备J1，不沿用其他已通过或已驳回样本；材料仅支持流程可准备，不由测试材料推定真实认证审核结论'],操作步骤:['进入后台主播审核列表','点击待审核状态','输入申请用户ID1001','输入公会ID3001','点击查询按钮','打开本次J1详情','打开审核弹窗','选择驳回','清空驳回原因',...(empty?[]:['输入驳回原因认证照片不清晰']),'点击确认提交终审',...(empty?['点击审核弹窗取消按钮']:[]),'返回主播审核列表','选择全部状态','输入申请用户ID1001','输入公会ID3001','点击查询按钮','查看本次J1认证状态'],预期结果:[empty?'J1认证状态仍为待审核':'J1认证状态为已驳回']}}];
}
console.log(JSON.stringify(await publishSourceContracts(family+'/admin',author,script)));
