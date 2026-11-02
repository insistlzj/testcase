import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001',pageName='guild-operation-account-detail.html';
const admin=JSON.parse(await fs.readFile(`${family}/admin/source-rule-extraction.json`));
const adminProof=admin.规则.filter(r=>r.页面[0]==='admin-operation-account-detail.html'&&r.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(r=>r.来源);assert.ok(adminProof.length);
function author(r,page,extraction,index){
 if(r.页面[0]!==pageName||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=[...extraction.规则.filter(x=>x.页面[0]===pageName&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),...adminProof],joined=[...r.来源,...proof];
 const citations=joined.map((e,i)=>adminProof.some(p=>p.位置===e.位置&&p.SHA256===e.SHA256)?i:-1).filter(i=>i>=0);
 const make=(before,closed,kind)=>{
  const action='在后台运营账号O1详情解除平台停用并确认';
  const field=kind==='status'?'账号启用状态':kind==='hint'?'管理权限锁定提示':'账号状态开关可操作性';
  return {执行角色:'公会长C1本人',目标端:'公会App',页面:[pageName],入口:page.file,验证子项:kind==='status'?`平台解除停用恢复原${before}状态`:kind==='hint'?`解除平台停用仍关闭管理权限显示锁定${before}`:`解除平台停用管理权限${closed?'关闭':'开启'}且原${before}开关`,场景:'验证平台解除停用后公会侧仍区分账号状态与管理权限',用例类型:'业务流程',入口证据:proof,
   外部配合:[{角色:'平台管理员A1本人',端:'管理后台',动作:action,时点:'公会长C1本条刷新O1详情之前',共同对象:'G1运营账号O1的平台停用及公会管理权限',证据:citations}],
   用例契约:{前置条件:[`公会长C1本人已使用有效会话管理启用公会G1；O1(ID1001)属于G1，平台停用前公会侧账号状态为${before}；当前平台已停用O1，期间公会未修改账号状态`,
    `O1的公会管理权限${closed?'仍由平台关闭':'保持开启'}，本条不修改该权限；无并发状态变更；账号与查询服务正常`,
    `外部配合：平台管理员A1本人${action}；在公会长C1本条刷新O1详情之前完成保存及同步`],操作步骤:['进入公会运营账号O1详情','刷新O1详情','点击管理入口',`查看O1${field}`],预期结果:[kind==='status'?`O1公会侧账号状态恢复为原${before}`:kind==='hint'?'开关左侧仍显示“权限已锁定”':`O1账号状态开关${closed?'不可修改':'可以修改'}`]}};
 };
 if(r.条款==='平台解除停用后恢复平台解除前的账号状态')return ['启用','禁用'].map(s=>make(s,false,'status'));
 if(r.字段==='账号状态开关'&&r.条款==='平台停用账号或关闭公会管理权限时不可修改，左侧显示“权限已锁定”')return ['启用','禁用'].flatMap(s=>[make(s,false,'control'),make(s,true,'control'),make(s,true,'hint')]);
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-platform-stop-release.mjs`)));
