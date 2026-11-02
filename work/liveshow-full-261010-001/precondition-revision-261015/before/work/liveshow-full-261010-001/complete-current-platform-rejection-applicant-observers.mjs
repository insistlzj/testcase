import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-platform-rejection-applicant-observers.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,ex,index){
 const detail=r.规则标识==='BR-4BD38DA781543D',notice=r.规则标识==='BR-8C7E1D74CE2834';if(!detail&&!notice)return [];
 const proof=currentPageEvidence(['guild-detail.html','message-center.html','system-notifications.html','admin-host-review.html','admin-host-review-detail.html']);
 const action='在后台主播审核中打开U1本次J1详情，选择驳回，填写驳回原因认证照片不清晰并点击确认提交终审';
 const pre=['普通用户U1(ID1001)本人正常登录，无主播身份及当前在会关系，本次唯一申请J1给启用公会G1(ID3001，公会甲)，公会初审已通过且平台终审待审核；申请材料实际可读取，资料不并发变化，U1不是运营账号',
  '平台管理员P1(ID9001)本人有本次J1终审权限；本条原J1尚未被平台处理，U1本次还没有J1终审结果通知，没有重提新单或其他同名原因通知；审批、申请查询及站内系统通知服务正常',
  '外部配合：平台管理员P1本人'+action+'，终审提交实际成功且本次J1结果与对应站内通知同步完成；U1不操作后台账号，不预设本人页面显示的审核结论和通知正文'];
 const ext=[{角色:'平台管理员P1本人',端:'管理后台',动作:action,时点:'J1仍待平台终审时实际提交，U1在审核结果和站内通知同步后观察',共同对象:'U1本次给G1的入会申请J1',证据:[...r.来源,...proof].map((e,i)=>e.页面==='admin-host-review-detail.html'&&/驳回|申请/.test(e.原文)?i:-1).filter(i=>i>=0)}];
 return [{执行角色:'普通用户U1本人',目标端:'用户App',页面:detail?['guild-detail.html']:['system-notifications.html'],入口:index.页面[detail?'guild-detail.html':'system-notifications.html'].file,验证子项:detail?'平台实际驳回后本人J1记录显示本次原因':'平台实际驳回后本人系统通知包含本次原因',场景:'验证平台实际驳回原因传达到申请人本人',用例类型:'业务流程',入口证据:proof,外部配合:ext,用例契约:{前置条件:[...pre,...(detail?['U1本人可通过当前入会申请记录打开G1详情，进入的共同对象为J1而非其他申请']:[])],操作步骤:detail?['进入本人当前入会申请对应G1详情','找到本次J1加入申请记录','查看J1驳回原因']:['进入本人消息中心','点击系统通知入口','找到本次J1平台终审驳回通知','查看该通知中传达的驳回原因'],预期结果:[detail?'J1记录显示驳回原因“认证照片不清晰”':'本次J1平台驳回通知包含原因“认证照片不清晰”']}}];
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
