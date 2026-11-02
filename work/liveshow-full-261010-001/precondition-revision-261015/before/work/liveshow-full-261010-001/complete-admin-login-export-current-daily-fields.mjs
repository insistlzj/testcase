import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='admin-user-active-statistics.html'||r.条款!=='导出 -> 当前结果'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['admin-user-active-statistics.html']);
 const pre=['平台管理员A1本人正常登录，有用户活跃统计查询和导出权限；业务日期2026年10月14日，统计服务已完成各日结算并同步，没有并发注册、登录、充值或查询结果变更','2026年10月1日、4日、7日、10日、13日分别只有普通用户U01、U04、U07、U10、U13成功登录；他们均于9月1日之前注册，各自当日重复成功登录两次；所列账号均非运营账号，当日没有其他登录用户、注册或成功充值','这些自然日的登录用户均为1、新用户均为0、老用户均为1、付费用户均为0；其他日无成功登录；只核对指定的已有非零登录日期记录，不要求空日期补零行，也不约定导出文件类型'];
 for(const [label,start,end,days]of [['小区间','2','9','2026年10月4日、2026年10月7日'],['大区间','2','12','2026年10月4日、2026年10月7日、2026年10月10日']])for(const [field,value]of [['登录用户',1],['新用户',0],['老用户',1],['付费用户',0]])items.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-user-active-statistics.html'],入口:page.file,入口证据:proof,验证子项:`活跃导出${label}保留当前${field}`,场景:'验证活跃统计改变范围重新查询后导出对应自然日的单项指标',用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['进入用户活跃统计页','选择开始日期2026年9月30日','选择结束日期2026年10月2日','点击查询按钮',`选择开始日期2026年10月${start}日`,`选择结束日期2026年10月${end}日`,'点击查询按钮','点击导出按钮','打开本次导出结果',`查看${days}对应记录的${field}`],预期结果:[`${days}各记录的${field}均为${value}人`]}});
 return items;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-login-export-current-daily-fields.mjs`)}));
