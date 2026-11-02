import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='views/live-data/month.html'||r.条款!=='无数据月份展示 0，不沿用上一月份数据')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='live-data.html'&&x.条款.startsWith('数据范围：仅当前主播')||x.页面[0]==='views/live-data/month.html'&&x.条款==='无数据月份全部指标显示 0').flatMap(x=>x.来源);
 return ['收益','有效天','开播时长','观众人次','新增粉丝','送礼人数'].map(metric=>({执行角色:'主播',目标端:'用户App',页面:['live-data.html'],入口:index.页面['live-data.html'].file,验证子项:`空月${metric}归零`,场景:`验证主播数据的空月${metric}归零`,用例类型:'逻辑校验',用例契约:{前置条件:['执行角色为主播H1，当前归属公会G1并有权查看自己的主播数据','当前业务日期为2026年10月12日，H1在G1当前关系从2026年8月1日起有效；2026年8月有有效直播且对应指标大于0，当前自然月十月没有任何有效直播记录'],操作步骤:['进入主播数据页面','选择月数据','选择2026年8月','点击确定按钮','选择当前月份2026年10月','点击确定按钮',`查看${metric}`],预期结果:[`${metric}为0`]},入口证据:proof}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-host-empty-month-refresh-branches.mjs`)}));
