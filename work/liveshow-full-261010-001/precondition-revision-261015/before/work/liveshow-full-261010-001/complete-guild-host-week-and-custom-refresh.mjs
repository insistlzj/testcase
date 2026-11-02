import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-host-list.html'||r.条款!=='日期变化 -> 刷新指标与列表')return [];
 const common=['公会长A1本人正常登录，可管理启用公会G1；H1(ID1001)、H2(ID1002)均从2026年9月1日前持续在会，账号正常，查询正常且没有并发数据变更','平台业务日期固定为2026年10月13日18:00，所有记录的日期均以同一平台业务时区准备；只有本条明确列出的已完成普通直播和成功普通礼物收益，没有运营行为或其他场次'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='guild-host-list.html'&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const make=(point,data,steps,result)=>({执行角色:'查询本公会业绩的公会长A1本人',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证日期切换后${point}的本期数据`,用例类型:'逻辑校验',用例契约:{前置条件:[...common,...data],操作步骤:steps,预期结果:[result]},入口证据:proof});
 const out=[];
 const week=['仅两场记录：H1在2026年10月13日10:00至13:00完成S1，成功普通礼物收益120金币；H2在正好七天前2026年10月6日10:00至12:00完成S2，成功普通礼物收益40金币','周场景分别用当前业务日与正好七天前的同一星期日期，避免把未指定的周起始日写成业务规则；两条记录位于不同的连续七日周期间'];
 for(const [d,income,qualified]of [['本周',120,1],['上周',40,0]])for(const [field,result]of [['主播收益',`本期主播收益为${income}金币`],['开播人数','本期开播人数为1人'],['达标人数',`本期达标人数为${qualified}人`]])out.push(make(`公会业绩${d}样本刷新${field}`,week,['点击快捷日期选择按钮',`点击${d}快捷日期选项`,`查看数据中心${field}`],result));
 const custom=['仅三场记录：H1在2026年10月13日10:00至13:00完成S1、成功普通礼物收益120金币；H2在10月12日10:00至12:00完成S2、收益40金币；H1在10月11日10:00至13:00完成S0、收益90金币，后者位于本条范围外'];
 const select=['点击快捷日期选择按钮','点击自定义快捷日期选项','选择日期2026年10月12日作为开始日','选择日期2026年10月13日作为结束日','点击日期范围确定按钮'];
 for(const [field,result]of [['主播收益','本期主播收益为120+40=160金币'],['开播人数','本期开播人数为2人'],['达标人数','本期达标人数为1人']])out.push(make(`公会业绩自定义刷新${field}`,custom,[...select,`查看数据中心${field}`],result));
 out.push(make('公会业绩自定义H1列表不计范围外收益',custom,[...select,'查看H1主播行金币收益'],'H1主播行本期金币收益为120金币'));
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-host-week-and-custom-refresh.mjs`)}));
