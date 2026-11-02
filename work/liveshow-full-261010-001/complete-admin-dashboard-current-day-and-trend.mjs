import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.规则标识!=='BR-2ADF2BF6F1C12C')return [];
 const pre=['平台管理员A1本人正常登录并具备工作台访问权限，当前业务日期2026年10月12日，最新已统计自然日为10月11日；业务时区统一，统计服务已同步，无并发重算或登录事件','10月4日至11日的有效活跃用户数按日期依次为1、2、3、4、5、6、7、8；数据来自各日已登录非运营真实用户打开App（启动或从后台切回前台）的事件，去重统计值已经登记，没有未登录访客或其他账号行为；10月12日当前未纳入统计的活跃用户20人'];
 return [
  ['工作台活跃卡取最新统计自然日八人',['进入工作台','点击刷新数据按钮','查看活跃用户指标卡'],'活跃用户指标卡为8人'],
  ['工作台七日活跃趋势取对应自然日值',['进入工作台','点击刷新数据按钮','点击活跃用户指标卡','查看10月5日至11日各日期的趋势值'],'10月5日至11日趋势值按日期依次为2、3、4、5、6、7、8人']
 ].map(([point,steps,result])=>({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-dashboard.html'],入口:page.file,入口证据:currentPageEvidence(['admin-dashboard.html']),验证子项:point,场景:'验证工作台指标与趋势使用最新已统计自然日',用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-dashboard-current-day-and-trend.mjs`)));
