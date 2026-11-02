import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-host-summary.html')return [];
 const base=['公会长A1本人正常登录公会App，当前管理启用G1，可查看本会主播H1(ID1001，主播甲)与H2(ID1002，主播乙)的主播数据；H1在G1关系从2026年8月1日起持续有效，无并发身份、资料或权限变化',
 '平台业务日期为2026年10月13日18:00；本条查看H1，历史数据已同步，查询服务正常；未打开H2详情'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='guild-host-summary.html'&&['日数据 / 月数据','主播 ID','退会标记 / 主页'].includes(x.字段)).flatMap(x=>x.来源);
 const make=(point,pre,steps,result,key='guild-host-summary.html',extra=[])=>({执行角色:'查看本会H1主播数据的公会长A1本人',目标端:'公会App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:`验证H1主播数据的${point}`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:['进入H1(ID1001)主播数据页',...steps],预期结果:[result]},入口证据:[...proof,...extra]});
 if(r.条款==='日数据可选本周、上周、本月、上月、自定义，默认本月')return [
  make('主播数据日视图首次默认本月',['A1首次进入H1日数据视图，尚未设置本条日期筛选'],['点击日数据页签','查看当前日期快捷选项'],'当前日期快捷选项为本月'),
  ...['本周','上周','本月','上月'].map(value=>make(`主播数据日视图可选择${value}`,['当前日数据视图已选择自定义2026年10月11日至12日，与本条目标快捷选项不同'],['点击日数据页签','点击快捷日期入口',`点击${value}快捷选项`,'查看当前日期快捷选项'],`当前日期快捷选项为${value}`)),
  make('主播数据日视图可选自定义范围',['当前日数据视图已经选择本月'],['点击日数据页签','点击快捷日期入口','点击自定义选项','选择开始日期2026年10月11日','选择结束日期2026年10月12日','点击日期范围确定按钮','查看当前日期范围'],'当前日期范围为2026年10月11日至12日')
 ];
 if(r.条款==='主页入口进入主播详情')return [make('主播数据主页入口保留H1ID',[],['点击主页入口','查看主播详情的主播ID'],'主播详情的主播ID为1001','guild-host-detail.html',extraction.规则.filter(x=>x.页面[0]==='guild-host-detail.html'&&x.字段==='主播 ID').flatMap(x=>x.来源))];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-host-summary-date-and-home-entry.mjs`)}));
