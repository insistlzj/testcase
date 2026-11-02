import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='admin-user-active-statistics.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['admin-user-active-statistics.html']),base=['平台管理员A1本人正常登录并有用户活跃统计查询和导出权限；统计服务已按平台统一自然日结算并同步，业务日期为2026年10月14日；以下账号均为非运营真实用户，排除其他登录、注册和并发数据变化；所选自然日的统计记录已准备并可查询，包括0新用户、0老用户的记录，本条不约定缺失日期是否补零行'];
 const add=(point,steps,result,data,calc)=>items.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-user-active-statistics.html'],入口:page.file,入口证据:proof,验证子项:point,场景:'验证每日成功登录的新老用户分层总数及当前查询和导出范围',用例类型:'逻辑校验',...(calc?{计算:calc}:{}),用例契约:{前置条件:[...base,...data],操作步骤:steps,预期结果:[result]}});
 if(r.条款==='登录用户 = 新用户 + 老用户')for(const [label,n,o]of [['新老混合',2,3],['只有新用户',2,0],['只有老用户',0,3],['无成功登录',0,0]]){
  const data=[`所选2026年10月12日，N1、N2为当日注册账号，O1、O2、O3均在10月11日之前注册；本日仅前${n}名新账号和前${o}名旧账号至少成功登录一次，成功登录账号各自再次成功登录两次；其他账号没有本日成功登录记录`,`10月11日另有X1、X2成功登录；10月13日X3、X4成功登录；10月12日另有F1仅登录失败，F2当日注册但没有成功登录，均不属于本日登录用户集合`];
  const calc={公式:'登录用户 = 新用户 + 老用户',数据范围:'平台统一自然日2026年10月12日成功登录的去重非运营用户',结果单位:'人',证据:[0],变量:[{名称:'N',业务含义:'本日注册且成功登录的去重用户',单位:'人',数值:n},{名称:'O',业务含义:'统计日前注册且本日成功登录的去重用户',单位:'人',数值:o}],表达式:{运算:'+',参数:[{变量:'N'},{变量:'O'}]},最终值:n+o};
  add(`登录用户${label}等于新老之和`,['进入用户活跃统计页','选择开始日期2026年10月12日','选择结束日期2026年10月12日','点击查询按钮','查看10月12日登录用户数'],`10月12日登录用户计算结果=${n+o}人`,data,calc);
 }
 const rangeData=['平台自然日2026年10月1日、4日、7日、10日、13日各有不同的普通用户U01、U04、U07、U10、U13成功登录；他们均在9月1日之前注册；每个自然日仅相应1人登录，其他日期登录计数均为0，数据已同步；只核对非零登录日期，不约定缺失日期是否补零行或端点零记录的展示'];
 if(r.条款==='查询 -> 按自然日范围过滤')for(const [label,start,end,dates]of [['小区间','2','9','2026年10月4日、2026年10月7日'],['大区间','2','12','2026年10月4日、2026年10月7日、2026年10月10日'],['改变原范围','5','12','2026年10月7日、2026年10月10日']]){
  add(`活跃查询${label}只返回所选自然日`,['进入用户活跃统计页','选择开始日期2026年9月30日','选择结束日期2026年10月2日','点击查询按钮',`选择开始日期2026年10月${start}日`,`选择结束日期2026年10月${end}日`,'点击查询按钮','查看返回记录中非零登录用户日期集合'],`非零登录用户日期集合为${dates}`,rangeData);
 }
 if(r.条款==='导出 -> 当前结果')for(const [label,start,end,dates]of [['小区间','2','9','2026年10月4日、2026年10月7日'],['大区间','2','12','2026年10月4日、2026年10月7日、2026年10月10日']])add(`活跃导出${label}使用最新查询范围`,['进入用户活跃统计页','选择开始日期2026年9月30日','选择结束日期2026年10月2日','点击查询按钮',`选择开始日期2026年10月${start}日`,`选择结束日期2026年10月${end}日`,'点击查询按钮','点击导出按钮','打开本次导出结果','查看导出中登录用户数非零的日期集合'],`导出的非零登录用户日期集合为${dates}`,rangeData);
 return items;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-login-user-sum-query-and-export.mjs`)}));
