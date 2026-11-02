import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.规则标识!=='BR-5B04FBC688007C')return [];
 const proof=currentPageEvidence(['guild-join-review.html','guild-join-review-detail.html','guild-application-form.html']);
 const action='普通用户U1本人在用户App重新提交针对G1的入会申请';
 const items = ['公会驳回','平台驳回'].flatMap(old=>['新申请提交时间','新申请审核阶段'].map(field=>({执行角色:'公会长C1本人',目标端:'公会App',页面:field==='新申请提交时间'?['guild-join-review.html']:['guild-join-review-detail.html','guild-join-review.html'],入口:page.file,入口证据:proof,验证子项:`${old}后实际重新提交的${field}`,场景:`验证外部用户实际重新提交后本公会观察到${field}`,用例类型:'业务流程',外部配合:[{角色:'普通用户U1本人',端:'用户App',动作:action,时点:'C1重新进入审核中列表之前，业务时钟固定为2026年10月13日10:00',共同对象:'U1向G1重新提交的入会申请',证据:[...r.来源,...proof].map((_,i)=>i)}],用例契约:{前置条件:['公会长C1本人已登录启用公会G1(ID3001)，具有本公会入会申请查询权限；U1(ID2001，Alpha2001)为正常普通用户，尚未加入公会',`U1旧申请J1于2026年10月11日09:00提交，目前已${old}并结束；G1审核中列表初始没有U1申请，也没有U1其他处理中申请；无其他申请或并发审核`,'U1在用户App已重新选择G1，姓名Alpha User，电话+6281234567890，证件类型KTP；本人照片使用本轮guild/test-fixtures/photo.jpg，正反面测试图片使用本轮front.png及back.png；必填项完整，本次提交按钮可用','测试环境中申请提交时间和查询显示使用同一业务时钟，配合提交期间固定为2026年10月13日10:00；服务正常，配合成功后申请查询已同步',`外部配合：${action}`],操作步骤:['进入本公会入会审核列表','点击审核中Tab',...(field==='新申请提交时间'?['查看用户ID2001的本次新申请卡片提交时间']:['点击用户ID2001的本次新申请卡片','查看本次新申请的当前处理阶段'])],预期结果:[field==='新申请提交时间'?'U1本次新申请卡片提交时间为2026年10月13日10:00':'U1本次新申请当前阶段为待公会审核']}})));
 for(const old of ['公会驳回','平台驳回']){
  const reference=items.find(p=>p.验证子项===`${old}后实际重新提交的新申请提交时间`);
  const item=structuredClone(reference);
  item.验证子项=`${old}后实际重新提交仍保留旧申请提交时间`;
  item.场景='验证实际重新提交后已驳回旧申请仍保留原提交时间';
  item.用例契约.前置条件=item.用例契约.前置条件.map(x=>x.replaceAll('本轮front.png及back.png','本轮front.png及back.webp'));
  item.用例契约.操作步骤=['进入本公会入会审核列表','点击已驳回Tab','查看用户ID2001旧申请卡片的提交时间'];
  item.用例契约.预期结果=['U1旧申请卡片提交时间仍为2026年10月11日09:00'];
  items.push(item);
 }
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-new-application-arrival-after-resubmission.mjs`)));
