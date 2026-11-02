import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction){
 if(page.endName!=='公会App'||r.页面[0]!=='guild-notifications.html')return [];
 const fixtures=['公会长C1已正常登录并选择有效公会G1；通知查询服务正常，当前位于公会通知列表；没有并发新增、删除或标记通知',
 'G1已有通知N1：用户U1(ID1001，Alpha)入会申请J1待公会初审，通知生成时间为2026年10月13日09时15分；J1提交时间为当日09时00分',
 'G1已有通知N2：用户U2(ID1002，Beta)入会申请J2的平台终审通过结果，通知生成时间为2026年10月13日10时30分；平台处理时间为当日10时29分',
 'G1另有退会申请L3待审核通知N3，生成时间为2026年10月12日18时00分；输入记录返回顺序为N1、N3、N2，业务时钟与显示时区一致'];
 const defs={
  'BR-303AB0C521E165':[['待初审N1标题采用入会业务事件','N1的标题','标题说明入会申请待初审事件'],['终审通过N2标题采用实际处理结果','N2的标题','标题说明平台终审通过结果']],
  'BR-9C08FFBA3A190B':[['N1摘要采用申请对象U1','N1的摘要','摘要对应申请人U1的入会申请J1'],['N2摘要采用J2终审通过结果','N2的摘要','摘要说明J2平台终审通过']],
  'BR-FFCEB3643FEDF3':[['N2时间采用通知生成而非处理时点','N2的显示时间','N2显示时间为13/10/2026 10.30']],
  'BR-EB3D30306EB128':[['通知列表按生成时间降序','当前三条通知的上下顺序','通知顺序为N2→N1→N3']]
 };
 if(!defs[r.规则标识])return [];
 const format=extraction.规则.filter(x=>/DD\/MM\/YYYY HH\.mm/.test(x.条款)).flatMap(x=>x.来源);
 return defs[r.规则标识].map(([point,field,result])=>({执行角色:'公会长C1',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:[...currentPageEvidence(['guild-notifications.html']),...format],验证子项:point,场景:'验证当前公会通知标题、摘要、生成时间及排列',用例类型:'功能需求',用例契约:{前置条件:fixtures,操作步骤:['进入当前公会通知列表',`查看${field}`],预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-notification-list-fields.mjs`)));
