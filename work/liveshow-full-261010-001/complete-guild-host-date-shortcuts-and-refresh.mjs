import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-host-list.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const pre=['执行角色为公会长A1本人，正常登录，可管理启用公会G1；平台业务日期固定为2026年10月13日18:00，查询采用同一平台业务时区','G1当前三名主播为H1(1001)、H2(1002)、H3(1003)，三人的本公会关系在2026年9月1日前已生效且一直有效','仅有三场已完成普通直播：H1场次S1于10月13日10:00至13:00、成功普通礼物收益120金币；H2场次S2于10月12日10:00至12:00、成功普通礼物收益40金币；H3场次S3于9月30日10:00至13:00、成功普通礼物收益60金币；没有其他场次、收益、退款、运营行为或并发更新'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='guild-host-list.html'&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const make=(point,steps,result,key='guild-host-list.html')=>({执行角色:'查询本公会主播业绩的公会长A1本人',目标端:'公会App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:`验证公会业绩日期选择后${point}的当前数据`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:proof});
 const select=d=>['点击快捷日期选择按钮',`点击${d}快捷日期选项`];
 const options=['今日','昨日','本周','上周','本月','上月'];
 const dateRule=r.字段==='快捷日期'||r.章节==='日期筛选';
 if(dateRule)return [make('公会业绩快捷日期默认今日',['进入本公会主播列表','查看当前快捷日期选择'],'当前快捷日期为今日'),...options.map(d=>make(`公会业绩可切换${d}快捷日期`,select(d),`当前快捷日期为${d}`)),make('公会业绩自定义日期保存所选范围',[...select('自定义'),'选择日期2026年10月12日作为开始日','选择日期2026年10月13日作为结束日','点击日期范围确定按钮','查看当前日期范围'],'当前日期范围为2026年10月12日至2026年10月13日')];
 if(r.条款==='日期变化 -> 刷新指标与列表'){
  const out=[];
  for(const [d,income,count,qualified]of [['今日','120',1,1],['昨日','40',1,0],['本月','120+40=160',2,1],['上月','60',1,1]])for(const [field,result]of [['主播收益',`本期主播收益为${income}金币`],['开播人数',`本期开播人数为${count}人`],['达标人数',`本期达标人数为${qualified}人`]])out.push(make(`公会业绩${d}刷新${field}`,select(d).concat([`查看数据中心${field}`]),result));
  out.push(make('公会业绩今日列表采用H1当日收益',select('今日').concat(['查看H1主播行金币收益']),'H1主播行本期金币收益为120金币'),make('公会业绩上月列表采用H3九月收益',select('上月').concat(['查看H3主播行金币收益']),'H3主播行本期金币收益为60金币'));
  return out;
 }
 if(r.条款==='点击主播行 -> 进入「主播数据」')return [make('公会业绩主播行进入同一H1数据',[...select('今日'),'点击H1(ID1001)主播行','查看主播数据页的主播ID'],'主播数据页的主播ID为1001','guild-host-summary.html')];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-host-date-shortcuts-and-refresh.mjs`)}));
