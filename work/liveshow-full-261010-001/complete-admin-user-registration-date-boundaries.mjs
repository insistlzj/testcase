import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.规则标识!=='BR-64B73EC0852A77'||page.endName!=='管理后台')return [];
 const pre=['平台管理员P1已登录并具有用户查询权限；用户列表、日期查询和注册信息服务正常，业务日期与查询时区一致，没有并发新增或资料变更',
 '独立样本中只有五个正常普通用户，财富等级均为0且无公会：U1(ID1001，StartUser)首次注册于2026年10月11日，U2(ID1002，MiddleUser)首次注册于10月12日，U3(ID1003，EndUser)首次注册于10月13日，U4(ID1004，BeforeUser)首次注册于10月10日，U5(ID1005，AfterUser)首次注册于10月14日；这些均是可控测试数据，其他筛选条件为空且状态为全部'];
 const steps=(from,to)=>['进入用户列表','清空用户昵称或ID、手机号和公会名称筛选框','清空财富等级上下限','选择全部账号状态','清空开始日期输入框',`输入开始日期2026-10-${from}`,'清空结束日期输入框',`输入结束日期2026-10-${to}`,'点击查询按钮','查看结果中的用户ID集合'];
 return [
  ['注册日期跨三日包含两端并排除外日','11','13','查询结果用户集合仅为U1、U2和U3'],
  ['注册日期同一天范围包含本日','12','12','查询结果用户集合仅为U2'],
  ['注册日期单日范围无匹配时不混其他日','15','15','查询结果用户集合为空']
 ].map(([point,from,to,result])=>({执行角色:'平台管理员P1',目标端:'管理后台',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['admin-user-list.html']),验证子项:point,场景:'验证用户首次注册日期筛选首尾包含',用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps(from,to),预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-user-registration-date-boundaries.mjs`)));
