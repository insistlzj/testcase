import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-platform-application-identifiers.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(!['BR-60F7B1B91552FF','BR-77DE8B69880CDB'].includes(r.规则标识))return [];
 const proof=currentPageEvidence(['admin-host-review.html','admin-host-review-detail.html','guild-application-form.html','host-center-pending.html','guild-join-review.html','guild-join-review-detail.html']);const out=[];
 for(const kind of ['首次申请','平台驳回后重新申请']){
  if(kind==='首次申请'&&r.规则标识==='BR-77DE8B69880CDB')continue;
  const extAction='在用户App本次G1入会申请表填写有效姓名、手机号及KTP三张照片后点击提交申请；由公会长C1在公会端找到U1本次新申请，选择通过并二次确认完成公会初审';
  const pre=['平台管理员P1(ID9001)本人已登录并有G1主播认证申请查询权限，使用实时查询；普通用户U1(ID1001，申请人甲)正常、无主播身份和在会关系，启用公会G1(ID3001)及其启用公会长C1(ID4001)可用',
   kind==='首次申请'?'U1原没有任何已提交入会申请，本次为首次申请；其他用户历史申请的实际单号已存在并保持不变':'U1原唯一旧申请J0的实际单号为OLD-7001，提交时间2026年10月11日09:00，已经平台驳回并结束；旧单保留，U1没有其他处理中申请，当前还未重新提交',
   '本条受控测试材料为姓名申请人甲、有效测试手机号+6281234567890、KTP本人甲.png和ktp正甲.png、ktp反甲.png；素材实际位于/Users/geekonup/testcase/work/liveshow-full-261010-001/user/test-fixtures/；这些测试素材只保证可准备，不证明真实身份已获平台审核',
   '外部配合：U1本人及C1依次'+extAction+'；用户提交业务时刻2026年10月14日10:00，公会通过时刻11:00，两次实际操作请求成功并已同步；新申请尚未经平台终审，不预设其生成单号，未再提交第三单或并发审批、公会停用'];
  const ext=[{角色:'普通用户U1本人',端:'用户App',动作:'在当前G1入会申请表填写申请人甲、+6281234567890、KTP三张本轮照片并点击提交申请',时点:'本轮10月14日10:00，在无其他处理中申请时执行；随后C1审核本次新单',共同对象:'U1本次提交给G1的入会申请',证据:[...r.来源,...proof].map((e,i)=>e.页面==='guild-application-form.html'&&/提交|KTP|姓名|手机号|本人/.test(e.原文)?i:-1).filter(i=>i>=0)},
   {角色:'公会长C1本人',端:'公会App',动作:'在公会入会审核中找到U1本次申请，选择通过并二次确认',时点:'U1本次10:00提交后，于11:00完成公会初审；平台尚未终审',共同对象:'U1本次提交给G1的入会申请',证据:[...r.来源,...proof].map((e,i)=>/guild-join-review/.test(e.页面)&&/通过|二次确认/.test(e.原文)?i:-1).filter(i=>i>=0)}];
  const steps=['进入后台主播审核列表','点击待审核状态筛选','输入申请用户ID1001','输入公会ID3001','点击查询按钮','查看本次11:00提交平台的申请单号'];
  for(const [point,result]of kind==='首次申请'?[['单号非空','本次首次申请单号非空']]:[['单号非空','本次重新申请单号非空'],['单号与旧单不同','本次重新申请单号不等于OLD-7001']])out.push({执行角色:'平台管理员P1本人',目标端:'管理后台',页面:['admin-host-review.html'],入口:page.file,验证子项:kind+'平台列表'+point,场景:'验证实际提交并公会初审后平台新申请编号独立生成',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},外部配合:ext});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/admin',author,script)));
