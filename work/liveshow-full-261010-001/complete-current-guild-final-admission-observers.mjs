import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-guild-final-admission-observers.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,ex,index){
 if(!['BR-67144DC2412B8D','BR-0B5B905C25817D'].includes(r.规则标识))return [];
 const final=r.规则标识==='BR-0B5B905C25817D';
 const proof=currentPageEvidence(['guild-member-list.html','guild-join-review.html','guild-join-review-detail.html','admin-host-review.html','admin-host-review-detail.html']);
 const pre=['启用公会G1(ID3001，公会甲)有效公会长C1(ID4001)本人登录、当前选择G1，有入会审核及本会主播列表查看权限；普通用户U1(ID1001，申请人甲)账号正常，无主播身份或在会关系，唯一入会申请J1已提交给G1且待公会初审',
  'J1有可读取的有效受控姓名、+62电话及KTP本人和正反面测试材料，查询与审核服务正常；材料只用于可准备申请，不证明真实身份已通过审核；G1原在会仅H2(ID1002)，U1不在原列表，无其他入会、退会、移除或公会停用',
  final?'C1已在J1申请详情选择通过并二次确认，J1当前待平台终审；平台管理员P1(ID9001)有J1终审权限，本条尚未处理平台终审':'C1尚未处理公会初审；本条由C1实际通过J1，平台终审随后保持未处理，不预设最终公会关系'];
 const action='在后台主播审核中查询并打开U1本次J1，选择通过并确认完成平台终审';
 const ext=final?[{角色:'平台管理员P1本人',端:'管理后台',动作:action,时点:'C1已通过J1后实际完成平台终审，C1在终审结果与成员查询同步后观察',共同对象:'U1提交给G1的本次入会申请J1',证据:[...r.来源,...proof].map((e,i)=>e.页面==='admin-host-review-detail.html'&&/通过|审核/.test(e.原文)?i:-1).filter(i=>i>=0)}]:[];
 if(final)pre.push('外部配合：平台管理员P1本人'+action+'，终审请求成功且申请及成员查询同步完成；C1不操作后台账号，不预设本端列表和处理阶段');
 const operate=final?[]:['进入公会入会审核列表','打开U1本次待审核J1申请详情','选择通过','完成公会审核二次确认'];
 const observations=[['本会成员关系', 'guild-member-list.html',['进入本会主播列表','选择在会Tab','输入完整用户ID1001并等待实时查询'],final?'在会列表包含U1(ID1001)':'在会列表不包含U1(ID1001)'],['当前处理阶段','guild-join-review-detail.html',['进入公会入会审核列表','打开U1本次J1申请详情','查看当前处理阶段'],final?'J1当前处理阶段为成为主播':'J1当前处理阶段为平台审核']];
 return observations.map(([part,p,steps,result])=>({执行角色:'公会长C1本人',目标端:'公会App',页面:[p],入口:index.页面[p].file,验证子项:(final?'平台实际终审通过':'公会实际初审通过')+'后公会观察'+part,场景:'验证公会初审与平台终审的成员关系和主播阶段分开变化',用例类型:'业务流程',入口证据:proof,...(final?{外部配合:ext}:{}),用例契约:{前置条件:pre,操作步骤:[...operate,...steps],预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(family+'/guild',author,script)));
