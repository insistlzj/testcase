import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='views/live-data/month.html'||r.条款!=='默认当前自然月，可切换有数据的历史月份')return [];
 const pre=['主播H1本人正常登录用户App，当前公会G1最近有效关系从2026年8月1日起持续生效；账号、认证及直播权限正常，可查看自己的主播数据','平台业务日期固定为2026年10月13日18:00，本次首次打开月数据视图，没有历史筛选条件；全部记录采用同一平台业务时区','H1在G1有效关系期间仅有三场已完成普通直播：S1在9月12日成功普通礼物收益100金币，S2在9月13日收益50金币，S3在10月12日收益30金币；没有其他礼物、门票、幸运收益、失败或撤销消费、运营行为或并发更新'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='live-data.html'&&(/数据范围：仅当前主播/.test(x.条款)||x.条款==='普通/定制礼物及门票按成功支付金币汇总')||x.页面[0]==='views/live-data/month.html'&&(x.字段==='收益'||x.条款.startsWith('数据范围：当前主播'))).flatMap(x=>x.来源);
 const make=(point,steps,result)=>({执行角色:'查看本人主播数据的主播H1本人',目标端:'用户App',页面:['live-data.html'],入口:index.页面['live-data.html'].file,验证子项:point,场景:`验证月数据${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:proof});
 return [make('主播月数据首次默认当前十月',['进入主播数据页面','选择月数据','查看当前月份'],'当前选择月份为2026年10月'),make('主播月数据可切换有记录九月',['进入主播数据页面','选择月数据','选择2026年9月','点击确定按钮','查看当前月份'],'当前选择月份为2026年9月'),make('主播月数据九月收益不沿用十月',['进入主播数据页面','选择月数据','选择2026年9月','点击确定按钮','查看收益'],'收益为100+50=150金币')];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-host-month-default-and-history-results.mjs`)}));
