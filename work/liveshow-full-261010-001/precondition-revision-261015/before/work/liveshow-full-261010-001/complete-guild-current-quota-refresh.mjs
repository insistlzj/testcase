import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001',pageName='guild-operation-account-detail.html';
const admin=JSON.parse(await fs.readFile(`${family}/admin/source-rule-extraction.json`));
const adminProof=admin.规则.filter(r=>r.页面[0]==='admin-operation-guild-controls.html'&&r.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(r=>r.来源);assert.ok(adminProof.length);
function author(r,page,extraction,index){
 if(r.页面[0]!==pageName||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=[...extraction.规则.filter(x=>x.页面[0]===pageName&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),...adminProof];
 const joined=[...r.来源,...proof],citations=joined.map((e,i)=>adminProof.some(p=>p.位置===e.位置&&p.SHA256===e.SHA256)?i:-1).filter(i=>i>=0);
 const base=['公会长C1本人已使用有效会话管理启用公会G1；启用运营账号O1(ID1001)属于G1，平台未停用O1，公会管理权限开启；没有并发消费、其他发放或账号状态变化',
  '当前业务自然月为2026年10月；O1本月已成功发放20虚拟金币，当前余额40来自上月剩余20及本月发放20且未消费；G1本月累计已发放150，其中O1为20、其他账号130；原单账号月度额度100、公会月度额度200'];
 const item=(point,action,timing,steps,result)=>({执行角色:'公会长C1本人',目标端:'公会App',页面:[pageName],入口:page.file,验证子项:point,场景:'验证平台最新额度限制后续发放并保留此前成功发放金币',用例类型:'业务流程',入口证据:proof,
  外部配合:[{角色:'平台管理员A1本人',端:'管理后台',动作:action,时点:timing,共同对象:'G1运营账号月度额度及O1成功发放记录',证据:citations}],
  用例契约:{前置条件:[...base,`外部配合：平台管理员A1本人${action}；${timing}，配置保存及同步已完成`],操作步骤:steps,预期结果:[result]}});
 const opens=()=>[60,100,150].map(limit=>item(`最新账号额度${limit}开弹窗可发上限`, `在运营账号公会额度配置页将G1单账号月度额度保存为${limit}，公会月度额度保持200`, '公会长C1本条打开发放弹窗之前',
  ['进入运营账号O1详情','点击管理入口','点击发放金币入口','查看当前可发上限'],`当前可发上限计算结果为min(${limit}-20,200-150)=${Math.min(limit-20,50)}虚拟金币`));
 const history=()=>[10,150].flatMap(limit=>['账户余额','本月发放'].map(field=>item(`最新额度${limit}不改历史${field}`,`在运营账号公会额度配置页将G1单账号月度额度保存为${limit}，公会月度额度保持200`,'公会长C1本条刷新O1详情之前',
  ['进入运营账号O1详情','刷新O1详情',`查看O1${field}`],`O1${field}仍为${field==='账户余额'?40:20}虚拟金币`)));
 const confirms=()=>[19,20,21].flatMap(n=>['账户余额','本月发放'].map(field=>item(`弹窗最新剩余额度20发放${n}后${field}`,'在运营账号公会额度配置页将G1单账号月度额度从100保存为40，公会月度额度保持200','公会长C1打开发放弹窗后、点击确认发放之前',
  ['进入运营账号O1详情','点击管理入口','点击发放金币入口',`输入本次发放数量${n}`,'点击确认发放按钮',...(n>20?['点击取消发放按钮']:[]),'点击关闭管理弹层入口',`查看O1${field}`],
  n>20?`O1${field}仍为${field==='账户余额'?40:20}虚拟金币`:`O1${field}计算结果为${field==='账户余额'?40:20}+${n}=${(field==='账户余额'?40:20)+n}虚拟金币`)));
 if(['打开弹窗时按平台当前有效额度计算','打开发放弹窗时读取当前有效额度'].includes(r.条款))return opens();
 if(r.条款==='平台修改额度后立即按新额度限制后续发放，已成功发放的金币不受影响')return [...opens(),...history()];
 if(r.条款==='弹窗打开后平台调整额度，确认时按最新额度二次校验')return [...confirms(),item('弹窗最新剩余额度20拒绝21提示','在运营账号公会额度配置页将G1单账号月度额度从100保存为40，公会月度额度保持200','公会长C1打开发放弹窗后、点击确认发放之前',
  ['进入运营账号O1详情','点击管理入口','点击发放金币入口','输入本次发放数量21','点击确认发放按钮','查看当前发放提示'],'提示“限额已调整，请重新发放”')];
 if(r.条款==='状态修改或发放成功后刷新指标')return confirms().filter(p=>p.验证子项.includes('发放20后'));
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-current-quota-refresh.mjs`)));
