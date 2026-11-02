import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.规则标识!=='BR-D673BCB5F3CEF2')return [];
 const samples=[['跨月','2026年10月27日23:59:00','2026年10月28日10:00:00','11/03 23:59'],['跨年','2026年12月29日23:59:00','2026年12月30日10:00:00','01/05 23:59']];
 return samples.map(([kind,submitted,current,deadline])=>({执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,入口证据:currentPageEvidence(['auth-login-register.html','views/auth-login-register/deletion-cooling.html']),验证子项:`注销七日期限${kind}仍按规定日期格式显示`,场景:`验证本人注销冷静期的${kind}七日截止时间`,用例类型:'逻辑校验',用例契约:{前置条件:['U1(ID1001)是已注册普通用户，尚未最终删除，原Google账号授权有效；当前界面中文，账号和注销查询服务正常，无取消注销或重复申请',`U1本次注销申请已经于${submitted}成功提交；当前业务时点为${current}，当前处于七日冷静期`,`提交、当前业务时点和截止时间显示采用同一固定业务时区，无夏令时变化；时间为本条测试数据，不定义产品业务时区`,'当前在U1本次注销申请的冷静期可操作弹窗，不将其他账号或旧申请的期限混入'],操作步骤:['查看本次注销申请的可取消截止时间'],预期结果:[`可取消截止时间显示${deadline}`]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-deletion-deadline-calendar-boundaries.mjs`)));
