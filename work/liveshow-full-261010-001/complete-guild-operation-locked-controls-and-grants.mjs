import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-operation-account-detail.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const labels=['平台停用','管理权限关闭'];
 const hint=r.字段==='管理权限锁定提示'||r.字段==='账号状态开关'||r.条款==='平台停用与管理权限关闭均显示“权限已锁定”，均不影响公会发放虚拟金币'||r.条款==='账号状态被锁定时，开关左侧显示红色“权限已锁定”，不可修改';
 const frozen=r.字段==='账号状态开关'||r.条款==='账号状态被锁定时，开关左侧显示红色“权限已锁定”，不可修改';
 const grant=r.条款==='不受账号停用或公会管理权限锁定影响'||r.条款==='平台停用与管理权限关闭均显示“权限已锁定”，均不影响公会发放虚拟金币';
 if(!hint&&!frozen&&!grant)return [];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')&&/权限|停用|发放|账户余额/.test(x.字段+' '+x.条款)).flatMap(x=>x.来源),out=[];
 for(const label of labels){
  const pre=['公会长A1本人正常登录公会App，可管理启用公会G1；O1(ID2001、运营甲)是G1的运营账号，公会配置的账号状态为启用',label==='平台停用'?'平台对O1停用已生效，G1运营账号管理权限仍开启；只有平台停用这一锁定因素':'平台关闭G1运营账号管理权限已生效，O1没有平台停用标记；只有公会管理权限关闭这一锁定因素','本业务月O1此前成功发放20虚拟金币、未消费，账户余额20；G1没有其他发放或消费；当前有效单账号月额度100、公会月额度200，没有并发收支或额度变化'];
  const make=(point,steps,result)=>out.push({执行角色:'管理本公会运营账号的公会长A1本人',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证${label}时${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:proof});
  if(hint)make(`运营${label}显示明确锁定提示`,['进入O1运营账号主页','点击管理按钮','查看账号状态开关左侧锁定提示'],'账号状态开关左侧显示“权限已锁定”');
  if(frozen)make(`运营${label}公会状态开关不可修改`,['进入O1运营账号主页','点击管理按钮','查看账号状态开关可操作状态'],'公会不能操作O1的账号状态开关');
  if(grant)make(`运营${label}仍可向O1发放五十`,['进入O1运营账号主页','点击管理按钮','点击发放金币按钮','输入发放数量50','点击确认发放按钮','查看O1账户余额'],'O1账户余额为20+50=70虚拟金币');
 }
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-operation-locked-controls-and-grants.mjs`)}));
