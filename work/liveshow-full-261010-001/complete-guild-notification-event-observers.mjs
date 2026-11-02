import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',states=JSON.parse(await fs.readFile(`${family}/reviewed-state-transitions.json`)).状态转换;
function author(r,page){
 const definitions={
  'BR-2ED740C2A35456':[
   ['ST-ADBEC4FDA64C1AAB','首次入会J1产生本会待初审通知','U1原为未入会普通用户，无待处理申请；U1本人向G1提交首次申请J1，材料为姓名Alpha User、电话+6281234567890、本人照片及KTP正反测试图片，类型KTP且年龄26岁；公会及平台均尚未处理','本会通知列表包含关联J1的入会申请待初审通知'],
   ['ST-6E60D0959DC24A4E','平台通过J1产生本会终审通过通知','J1为U1向G1申请且公会已经初审通过的本单，当前待平台审核；P1在后台J1详情点击通过并确认，本条没有退会、移除或其他审核','本会通知列表包含关联J1的平台终审通过通知'],
  ],
  'BR-058B33C2600562':[
   ['ST-0346A351DFCFEEB7','主播提交L1产生本会退会待审通知','U1当前为G1有效在会主播，无待处理退会申请；U1本人在用户App退会页填写原因个人时间安排并提交，生成本单L1；C1尚未处理','本会通知列表包含关联L1的退会申请待审核通知'],
  ],
 };
 if(!definitions[r.规则标识])return [];
 const proof=currentPageEvidence(['guild-notifications.html','guild-application-form.html','guild-leave-application.html','admin-host-review-detail.html']);
 return definitions[r.规则标识].map(([id,point,trigger,result])=>{const s=states.find(s=>s.状态转换标识===id);return {执行角色:'公会长C1本人',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:proof,验证子项:point,场景:'验证当前申请事件产生属于本会的通知',用例类型:'业务流程',状态转换标识:id,状态转换:Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,s[k]])),外部配合:[{角色:s.执行角色,端:s.操作端,动作:s.触发动作,时点:'C1打开本条通知列表之前',共同对象:s.共同业务对象,证据:[...r.来源,...proof].map((_,i)=>i)}],用例契约:{前置条件:['C1为启用公会G1(ID3001，AlphaGuild)的正常公会长，已登录且当前选择G1；U1(ID1001，Alpha)账号正常；P1为有效认证审核管理员，事件与通知服务正常，没有并发申请、审核或通知生成','触发前G1通知列表没有本次J1或L1的对应事件通知；另有其他公会G2历史通知和无关申请J2，不能作为本条结果',trigger,`外部配合：${s.触发动作}`],操作步骤:['进入当前G1公会通知列表','查看本次申请事件的通知记录'],预期结果:[result]}};});
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-notification-event-observers.mjs`)));
