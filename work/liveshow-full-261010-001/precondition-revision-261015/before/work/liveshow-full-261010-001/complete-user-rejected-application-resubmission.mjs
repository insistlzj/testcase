import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['BR-7E35F46FBC8E33','BR-5A7092AD1DFE59'].includes(r.规则标识))return [];
 const platform=r.规则标识==='BR-5A7092AD1DFE59',kind=platform?'平台驳回':'公会驳回';
 const proof=extraction.规则.filter(x=>['host-center-pending.html','guild-selection.html','guild-application-form.html','guild-detail.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 proof.push(...currentPageEvidence(['host-center-pending.html','guild-selection.html','guild-application-form.html','guild-detail.html']));
 const pre=['普通用户U1(ID1001)本人正常登录，无主播身份及当前在会关系；启用公会G1(ID3001，公会甲)可选；U1没有其他处理中入会申请，所有查询和提交服务正常，无并发审批、公会状态或关系修改',`U1旧申请J0于2026年10月11日09:00提交给G1，当前${platform?'公会已通过、平台终审已驳回':'公会初审已驳回'}并结束；原处理结果和提交时间保留，本条尚未重新申请`,
 '本轮仅验证申请提交及时间轴，不将测试图片视为真实身份审核通过；准备姓名申请人甲、受控有效测试手机号+6281234567890、KTP本人及正反面可读取测试图片：/Users/geekonup/testcase/work/liveshow-full-261010-001/user/test-fixtures/本人甲.png、/Users/geekonup/testcase/work/liveshow-full-261010-001/user/test-fixtures/ktp正甲.png、/Users/geekonup/testcase/work/liveshow-full-261010-001/user/test-fixtures/ktp反甲.png',
 '提交服务与页面采用统一业务时钟；本次点击提交时固定为2026年10月14日10:00，之后仅查询不执行公会初审或平台终审'];
 const steps=['进入本人我的页','点击开始直播入口','点击当前申请页重新申请入口','在公会选择页选择公会甲G1','输入姓名申请人甲','输入手机号+6281234567890','选择KTP证件类型','上传本人照片本人甲.png','上传证件正面ktp正甲.png','上传证件反面ktp反甲.png','点击提交申请按钮'];
 return [
  ['本次新申请待公会审核','查看提交后G1详情中本次10月14日10:00新申请的处理状态','本次10月14日10:00新申请为待公会审核'],
  ['本次新申请提交时间','查看G1详情中本次新申请提交时间','本次新申请提交时间为2026年10月14日10:00'],
  ['旧单处理结果仍保留','查看G1详情中10月11日09:00旧申请J0的处理状态',`旧申请J0的处理状态仍为${kind}`],
  ['旧单提交时间仍保留','查看G1详情中旧申请J0的提交时间','旧申请J0提交时间仍为2026年10月11日09:00']
 ].map(([point,observe,result])=>({执行角色:'普通用户U1本人',目标端:'用户App',入口:index.页面['guild-detail.html'].file,页面:['guild-detail.html'],验证子项:`${kind}后本人重新提交${point}`,场景:'验证驳回后本人重新提交与原申请历史独立保留',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:pre,操作步骤:[...steps,observe],预期结果:[result]},
  ...(point==='本次新申请待公会审核'?{状态转换:{共同业务对象:'U1重新提交给G1的本次新入会申请',来源状态:`旧申请J0${kind}已结束，本次新申请未提交`,触发动作:`U1在${kind}后重新填写并提交有效入会申请`,执行角色:'普通用户U1本人',操作端:'用户App',目标状态:'本次新申请待公会审核，不沿用旧单结果',观察端:['用户App','公会App']}}:{})}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-rejected-application-resubmission.mjs`)));
