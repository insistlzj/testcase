import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-report-expiry-lifecycle.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.规则标识!=='BR-14345E7FDA9A2C')return [];
 const proof=currentPageEvidence(['admin-report-detail.html','admin-report-handling.html','live-room-host.html','live-room-report.html']);
 const action='在S1主播直播页点击结束直播并完成二次确认';
 const ext={角色:'主播H1本人',端:'用户App',动作:action,时点:'R1仍为未处理的S1直播举报且S1仍在播时执行；管理员观察前S1结束和工单查询同步完成',共同对象:'H1普通房S1及本场未处理直播举报R1',证据:[...r.来源,...proof].map((e,i)=>e.页面==='live-room-host.html'&&/结束直播.*二次确认/.test(e.原文)?i:-1).filter(i=>i>=0)};
 return ['警告','强制关播','关闭直播权限'].map(kind=>({执行角色:'平台管理员P1本人',目标端:'管理后台',页面:['admin-report-detail.html'],入口:page.file,验证子项:'原待处理R1在S1实际结束后不能提交'+kind,场景:'验证实际场次结束使未处理举报不能继续提交直播处置',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:['平台管理员P1(ID9001)本人有效登录，具有举报处理与本条'+kind+'处置权限；正常已认证主播H1(ID3001)与有效公会关系正常、双重直播权限开启，原普通房S1(ID7001)正在直播',
   'U1(ID1001)在本次S1直播中已成功提交且仅提交R1(ID8001)，举报类型为有效其他、说明为本场测试举报；R1为直播场次举报而非账号举报，仍未处理、未忽略、无其他管理员提交；P1已从举报处理列表查看R1详情，确认关联S1且原处置权限有效',
   '外部配合：主播H1'+action+'，本条结束请求成功且业务查询已同步；不将R1预置为已作废，不执行平台先行关播、关权限或封禁；本次保持H1账号与权限原状态，无新场次举报替代R1；管理员本次读取为结束后的实时查询'],操作步骤:['刷新当前R1举报详情','查看当前工单是否允许提交'+kind+'处置'],预期结果:['R1当前不能提交'+kind+'处置']},外部配合:[ext],状态转换:{共同业务对象:'S1未处理直播场次举报工单R1',来源状态:'S1正在直播，R1已提交且未处理',触发动作:'主播H1二次确认结束S1',执行角色:'主播H1本人',操作端:'用户App',目标状态:'R1自动作废，不能再提交直播处置',观察端:['管理后台']}}));
}
console.log(JSON.stringify(await publishSourceContracts(family+'/admin',author,script)));
