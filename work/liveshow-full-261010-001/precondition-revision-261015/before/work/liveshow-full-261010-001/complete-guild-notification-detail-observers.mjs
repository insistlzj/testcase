import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction){
 if(page.endName!=='公会App'||r.页面[0]!=='guild-notification-detail.html')return [];
 const base=['公会长C1已正常登录并选择公会G1，具备通知和本会入会申请详情查看权限；页面查询正常，没有并发通知或审核操作',
 'G1未读通知N1关联用户U1(ID1001，Alpha)的入会申请J1，事件为平台终审通过；列表中N1的实际标题已记录为T1，生成时间为2026年10月13日10时30分；J1平台审核处理时间为10时29分；业务时钟与显示时区一致',
 'J1的实际处理结果平台终审通过；N1生成时保存的业务处理信息已经从本单事件核对并记录为I1，用于对照详情正文；另有其他申请J2和通知N2作为非目标记录'];
 const format=extraction.规则.filter(x=>/DD\/MM\/YYYY HH\.mm/.test(x.条款)).flatMap(x=>x.来源);
 const out=[],add=(point,pre,steps,result,type='功能需求')=>out.push({执行角色:'公会长C1',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:[...currentPageEvidence(['guild-notifications.html','guild-notification-detail.html','guild-join-review-detail.html']),...format],验证子项:point,场景:'验证所选公会通知详情与实际关联业务一致',用例类型:type,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 const open=['进入当前公会通知列表','点击N1通知'];
 if(r.规则标识==='BR-D818592944A389')add('N1详情标题对应所选列表标题',base,[...open,'查看详情标题'],'详情标题与N1的列表标题T1一致');
 if(r.规则标识==='BR-2FBBFBB0F50565')add('N1详情时间采用通知生成时点',base,[...open,'查看发送时间'],'发送时间显示13/10/2026 10.30');
 if(r.规则标识==='BR-FCAC4EF967692D'){
  add('N1正文采用申请J1业务对象',base,[...open,'查看正文业务对象'],'正文对应U1入会申请J1');
  add('N1正文采用J1平台终审通过变化',base,[...open,'查看正文状态变化'],'正文说明J1平台终审通过');
  add('N1正文采用J1实际处理信息',base,[...open,'查看正文处理信息'],'正文处理信息与N1生成时保存的业务处理信息I1一致');
 }
 if(r.规则标识==='BR-BB91D411667371'){
  add('N1关联记录有权限时显示业务入口',base,[...open,'查看业务入口'],'显示J1对应的业务入口');
  add('N1关联记录无权限时不显示业务入口',['公会长C1当前正常登录G1且可查看通知详情；可控测试服务仅在通知N1的关联业务查询中返回申请J1无查看权限的判定，通知详情查询仍正常；无并发权限变化','G1通知N1关联已存在申请J1，N1未读；本条不通过未定义的后台权限开关准备数据'],[...open,'查看业务入口'],'不显示J1业务记录入口');
  add('无关联记录通知不显示业务入口',['公会长C1当前正常登录G1并具备通知详情查看权限；通知N1为公会账号管理权限变更事件，无关联业务记录；通知服务正常'],[...open,'查看业务入口'],'不显示业务记录入口');
 }
 if(r.规则标识==='BR-37F83EBA8BB06D')add('进入N1详情后原未读标记消失',base,[...open,'点击返回入口','查看N1未读标记'],'N1不再显示未读圆点');
 if(r.规则标识==='BR-27DBEBF749BE44')add('N1详情业务入口打开原申请J1',base,[...open,'点击J1业务入口','查看申请详情的申请人和本单关联'],'进入通知N1关联的U1入会申请J1详情');
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-notification-detail-observers.mjs`)));
