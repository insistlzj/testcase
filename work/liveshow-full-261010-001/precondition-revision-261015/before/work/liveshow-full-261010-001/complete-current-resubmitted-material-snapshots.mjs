import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-resubmitted-material-snapshots.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(!['BR-862E0C6ACAF4AF','BR-EA3F95D49DE93C'].includes(r.规则标识))return [];
 const proof=currentPageEvidence(['host-center-pending.html','guild-selection.html','guild-application-form.html','guild-detail.html','admin-host-review.html']);
 const out=[];
 for(const kind of ['公会驳回','平台驳回']){
  const pre=['普通用户U1(ID1001)本人正常登录、无主播身份及当前在会关系，启用公会G1(ID3001，公会甲)可选；没有其他处理中申请，提交和查询服务正常，无并发审批、公会停用或材料修改',
   'U1唯一旧申请J0于2026年10月11日09:00提交给G1，提交姓名旧申请甲、电话+6281234567890、证件类型KTP及本人照片和KTP正反面；本条旧姓名为待纠正测试值，当前账号昵称保持用户甲，不借昵称变化修改申请',
   '旧申请J0已经'+kind+'并结束；本条尚未重新提交，新申请不得沿用旧单材料或审核结果',
   '本次准备更正姓名申请人甲、新有效受控测试手机号+6281234567891、证件类型SIM及可读取测试图片本人甲.png、sim正甲.png、sim反甲.png，位于/Users/geekonup/testcase/work/liveshow-full-261010-001/user/test-fixtures/；图片只用于提交与材料类型验证，不证明真实身份审核通过',
   '提交业务时钟固定2026年10月14日10:00，提交后仅查询本人申请资料，不进行公会或平台审核；各申请资料快照独立'];
  const steps=['进入本人我的页','点击开始直播入口','点击当前申请页重新申请入口','在公会选择页选择公会甲G1','输入更正姓名申请人甲','输入新手机号+6281234567891','选择SIM证件类型','上传本人照片本人甲.png','上传证件正面sim正甲.png','上传证件反面sim反甲.png','点击提交申请按钮'];
  const fields=r.规则标识==='BR-862E0C6ACAF4AF'?[['姓名','申请人甲','旧申请甲'],['电话','+6281234567891','+6281234567890']]:[['证件类型','SIM','KTP']];
  for(const [field,newValue,oldValue]of fields)for(const old of [false,true]){
   const target=old?'10月11日09:00旧申请J0':'本次10月14日10:00新申请';
   out.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:['guild-detail.html'],入口:page.file,验证子项:kind+'后修改资料重新提交'+(old?'旧单':'新单')+field,场景:'验证修改认证资料重新申请后各申请快照独立保存',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:pre,操作步骤:[...steps,'在提交后公会G1详情中找到'+target,'点击该申请单的申请资料展开入口','查看该申请单的'+field],预期结果:[target+'的'+field+'为'+(old?oldValue:newValue)]}});
  }
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
