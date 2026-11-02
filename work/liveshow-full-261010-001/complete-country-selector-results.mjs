import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='auth-country-select.html')return [];
 const pre=['执行者为手机号登录用户U1本人；当前停留国家/地区选择页，尚未提交登录；受控地区服务提供印度尼西亚+62、马来西亚+60、新加坡+65三个支持手机号登录的地区，不提供中国大陆+86','本条页面语言为English，三个地区的本地化名称为Indonesia、Malaysia、Singapore；没有其他支持项或配置更新，查询正常'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源);
 const make=(point,steps,result,extra=[])=>({执行角色:'选择手机号登录区号的用户U1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证U1使用三地区受控配置时${point}的选择结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(['支持按国家或地区名称、国际区号搜索','输入名称或 +62 等区号 -> 实时过滤全部地区'].includes(r.条款))return [make('国家选择按名称实时匹配',['输入搜索词Indonesia','查看地区结果'],'地区结果仅包含Indonesia(+62)'),make('国家选择按区号实时匹配',['输入搜索词+62','查看地区结果'],'地区结果仅包含Indonesia(+62)')];
 if(r.条款==='无结果时显示空状态')return [make('国家选择无匹配显示空状态',['输入搜索词NoSuchCountry987','查看搜索结果区域'],'搜索结果区域显示空状态')];
 if(r.条款==='页面不设置常用地区分组，统一展示当前业务支持的国家或地区、国旗和国际区号')return [make('国家选择没有常用地区分组',['清空搜索输入框','查看全部地区分组'],'页面不设置常用地区分组'),make('国家选择展示受控支持地区名称',['清空搜索输入框','查看全部地区名单'],'全部地区名单为Indonesia、Malaysia、Singapore'),make('国家选择展示各支持地区区号',['清空搜索输入框','查看三地区对应区号'],'三地区区号分别为+62、+60、+65')];
 if(['中国大陆 +86 不在可选列表','可选范围覆盖多地区，不提供中国大陆 +86'].includes(r.条款))return [make('国家选择全列表排除中国大陆区号',['清空搜索输入框','查看可选地区名单'],'可选地区中不存在中国大陆+86')];
 if(r.条款==='使用勾选标识')return [make('国家选择当前地区显示勾选',['清空搜索输入框','查看Malaysia选中标记'],'Malaysia显示勾选标识',['本条进入页面前已选择Malaysia(+60)'])];
 if(r.条款==='未选择时按设备地区匹配，无法识别或设备地区为不支持项时使用印度尼西亚 +62')return [make('国家选择设备支持项默认匹配',['清空搜索输入框','查看当前选中地区'],'当前选中地区为Malaysia(+60)',['尚无已保存区号，设备地区为支持项Malaysia']),make('国家选择未知设备默认印尼',['清空搜索输入框','查看当前选中地区'],'当前选中地区为Indonesia(+62)',['尚无已保存区号，设备地区不能识别']),make('国家选择不支持设备默认印尼',['清空搜索输入框','查看当前选中地区'],'当前选中地区为Indonesia(+62)',['尚无已保存区号，设备地区为不支持项中国大陆'])];
 if(r.条款==='无法识别设备地区时默认选择印度尼西亚 +62')return [make('国家选择未知设备默认印尼',['清空搜索输入框','查看当前选中地区'],'当前选中地区为Indonesia(+62)',['尚无已保存区号，设备地区不能识别'])];
 if(r.条款==='数据范围：仅展示支持手机号登录的国家或地区')return [make('国家选择名单限定手机号支持地区',['清空搜索输入框','查看完整地区名单'],'完整地区名单仅包含Indonesia、Malaysia、Singapore')];
 if(r.条款==='搜索只在可选地区中匹配')return [make('国家选择搜索不能返回不支持区号',['输入搜索词+86','查看搜索结果'],'搜索结果中没有可选地区')];
 if(r.条款==='按本地化国家或地区名称排序')return [make('国家选择英文名称排序',['清空搜索输入框','查看全部地区顺序'],'全部地区顺序为Indonesia、Malaysia、Singapore')];
 if(r.条款==='清空搜索 -> 恢复全部地区')return [make('国家选择清空恢复全部支持项',['输入搜索词+62','清空搜索输入框','查看地区名单'],'地区名单恢复Indonesia、Malaysia、Singapore')];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-country-selector-results.mjs`)}));
