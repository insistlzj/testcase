import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction){
 if(page.endName!=='公会App'||r.规则标识!=='BR-29FD9612A3D80C')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&['账号本月成功发放虚拟金币总和','状态修改或发放成功后刷新指标'].includes(x.条款)).flatMap(x=>x.来源);
 return ['平台停用','管理权限关闭'].map(label=>({执行角色:'管理本公会运营账号的公会长A1本人',目标端:'公会App',入口:page.file,入口证据:[...currentPageEvidence(r.页面),...proof],验证子项:`运营${label}发放五十刷新本月发放`,场景:'验证锁定状态下合法发放计入本月成功发放',用例类型:'业务流程',用例契约:{前置条件:['公会长A1本人正常登录公会App，可管理启用公会G1；O1(ID2001、运营甲)是G1的运营账号，公会配置的账号状态为启用',label==='平台停用'?'平台对O1停用已生效，G1运营账号管理权限仍开启；只有平台停用这一锁定因素':'平台关闭G1运营账号管理权限已生效，O1没有平台停用标记；只有公会管理权限关闭这一锁定因素','本业务月O1此前成功发放20虚拟金币、未消费，账户余额20；G1没有其他发放或消费；当前有效单账号月额度100、公会月额度200，发放及详情服务正常，没有并发收支或额度变化'],操作步骤:['进入O1运营账号主页','点击管理按钮','点击发放金币按钮','输入发放数量50','点击确认发放按钮','点击关闭管理弹层入口','查看O1本月发放指标'],预期结果:['O1本月发放计算结果为20+50=70虚拟金币']}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-locked-grant-monthly-refresh.mjs`)));
