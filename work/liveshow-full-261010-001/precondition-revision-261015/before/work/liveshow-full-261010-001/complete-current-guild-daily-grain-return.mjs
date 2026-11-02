import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-guild-daily-grain-return.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,ex,index){
 if(r.规则标识!=='BR-E31C6F142EBBEF')return [];
 const pre=['公会长C1(ID4001)本人管理启用G1(ID3001)，有经营数据查看权限，当前在经营数据页，受控业务日期2026年10月13日；数据查询正常且同步，无并发场次、消费或关系变化',
  'H1(ID2001)和H2(ID2002)在以下全部场次发生时均有效属于G1：H1的9月11日S1(ID7001)已结束，普通礼物收益100金币；H1的10月11日S2(ID7002)已结束，普通礼物收益120金币；H2的10月12日S3(ID7003)已结束，普通礼物收益80金币',
  'H1在8月11日另有已结束S0(ID7000)，普通礼物收益900金币，作为未选日期对照；收益均为非运营账号真实金币成功赠送普通礼物，未发生门票、幸运、失败、撤销、转会或其他收入'];
 const steps=['点击月数据页签','点击月快捷日期入口','选择自定义','选择2026年9月至10月','点击确定按钮','点击日数据页签','点击日快捷日期入口','选择自定义','选择2026年10月11日至12日','点击确定按钮'];
 const observations=[['日汇总',['查看日数据中心公会收益'],'日范围公会收益为200金币'],['日列表',['查看2026年10月11日数据行的收益'],'十一日数据行收益为120金币'],['日趋势',['点击公会收益指标卡片','查看2026年10月11日收益趋势值'],'十一日收益趋势值为120金币']];
 return observations.map(([kind,observe,result])=>({执行角色:'公会长C1本人',目标端:'公会App',页面:['guild-income.html'],入口:index.页面['guild-income.html'].file,入口证据:currentPageEvidence(['guild-income.html']),验证子项:'经营从月范围返回日粒度更新'+kind,场景:'验证经营数据从月粒度返回日粒度后的独立观察结果',用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:[...steps,...observe],预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(family+'/guild',author,script)));
