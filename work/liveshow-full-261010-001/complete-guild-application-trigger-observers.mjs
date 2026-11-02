import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
const states=JSON.parse(await fs.readFile(`${family}/reviewed-state-transitions.json`)).状态转换;
function author(r,page){
 if(r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const definitions={
  'BR-2B699C04D4ADA4':[['ST-ADBEC4FDA64C1AAB','首次提交入会申请进入公会审核中','审核中','U1原先未提交入会申请；由U1本人在用户App向G1填写并提交下述有效认证材料；C1及平台尚未审核本单','申请J1的状态为待公会审核']],
  'BR-5B04FBC688007C':[['ST-4F1C8B354DE8319B','平台驳回后新单重新进入公会审核','审核中','旧申请J0已由平台驳回且保留；U1修正材料后在用户App向G1重新提交，新单J1不同于J0；本条公会和平台都未审核J1','新申请J1的状态为待公会审核']],
  'BR-7983746347F243':[['ST-6E60D0959DC24A4E','平台通过本单后公会已通过列表保留J1','已通过','J1的公会审核已通过且正在等待平台终审；P1在后台打开J1审核详情，点击通过并二次确认；没有其他申请或取消关系操作','已通过申请列表包含本次申请J1']],
  'BR-80E9B63DB6828C':[['ST-0346A351DFCFEEB7','主播提交退会申请进入公会审核中','审核中','U1已为G1有效在会主播，没有待处理退会申请；U1本人在用户App退会申请页面填写原因个人时间安排并点击提交；C1尚未处理本单','退会申请L1的状态为待公会处理']],
 };
 const configs=definitions[r.规则标识];if(!configs)return [];
 const proof=currentPageEvidence(['guild-join-review.html','guild-join-review-detail.html','guild-leave-review.html','guild-leave-review-detail.html','guild-application-form.html','guild-leave-application.html','admin-host-review-detail.html']);
 return configs.map(([id,point,tab,before,result])=>{
  const state=states.find(s=>s.状态转换标识===id),leave=r.页面[0]==='guild-leave-review.html';
  return {执行角色:'公会长C1本人',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:proof,验证子项:point,场景:'验证当前申请动作在公会审核列表中的对应结果',用例类型:'业务流程',状态转换标识:id,状态转换:Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,state[k]])),外部配合:[{角色:state.执行角色,端:state.操作端,动作:state.触发动作,时点:'C1执行本条公会列表观察之前',共同对象:state.共同业务对象,证据:[...r.来源,...proof].map((_,i)=>i)}],用例契约:{前置条件:['C1为启用公会G1(ID3001，AlphaGuild)的有效公会长，已登录且当前选择G1；U1(ID1001，Alpha)账号正常；P1为可审核J1的有效平台管理员；申请、审核及查询服务正常，无并发申请、审核或公会停用','入会材料为U1本人有效测试材料：姓名Alpha User、联系电话+6281234567890、本人照片及KTP证件正反两张可读取测试图片；证件类型选择KTP且年龄为26岁，U1不是运营账号',before,`外部配合：${state.触发动作}`],操作步骤:[`进入${leave?'退会':'入会'}申请列表`,`点击${tab}状态按钮`,`点击${leave?'L1':'J1'}申请卡片`,'查看本单当前审核状态'],预期结果:[result.replace('已通过申请列表包含本次申请J1','本次申请J1的状态为已通过')]} };
 });
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-application-trigger-observers.mjs`)));
