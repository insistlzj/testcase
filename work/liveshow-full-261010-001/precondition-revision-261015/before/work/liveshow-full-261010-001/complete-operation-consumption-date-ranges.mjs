import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='guild-operation-account-detail.html'||!['今日、昨日、本周、上周、本月、上月、自定义，默认本月','按当前筛选起止日期统计，包含开始日和结束日','随快捷日期或自定义日期更新'].includes(r.条款))return [];
 const out=[],base=['公会长C1正常登录，当前管理启用公会G1，并查看所属运营账号O1(ID1001)详情；没有并发发放、送礼、账号或关系变化','按测试环境当前业务时区TZ固定日期为2026年10月12日周一，所有成功记录日期均以TZ存储和显示；本条不采用设备本地时区重算','O1成功普通礼物消费记录仅有：9月1日300、9月28日280、9月30日30、10月1日10、10月10日50、10月11日110、10月12日120虚拟金币；每笔单价10、数量分别30、28、3、1、5、11、12，均已完成','O1上月成功发放1500、本月成功发放500虚拟金币，无其他发放或成功消费；本月单账号月额度2000、公会月额度10000；另有O1当日失败送礼999虚拟金币及同公会O2当日成功送礼888，两者不计入O1当前成功消费'];
 const periods=[['今日','12/10/2026','12/10/2026',[120]],['昨日','11/10/2026','11/10/2026',[110]],['本周','01/10/2026','01/10/2026',[10]],['上周','10/10/2026','11/10/2026',[50,110]],['本月','01/10/2026','12/10/2026',[10,50,110,120]],['上月','01/09/2026','30/09/2026',[300,280,30]],['自定义','30/09/2026','01/10/2026',[30,10]]];
 const add=(point,steps,result,extra={})=>out.push({执行角色:'公会长',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证运营账号详情${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:base,操作步骤:steps,预期结果:[result]},...extra});
 if(r.条款==='今日、昨日、本周、上周、本月、上月、自定义，默认本月'){
  add('运营账号快捷日期默认本月',['进入运营账号O1详情','查看当前默认快捷日期'],'当前默认快捷日期为本月');
  for(const [name]of periods)add('运营账号快捷日期提供'+name+'选项',['进入运营账号O1详情','点击快捷日期选择按钮','查看'+name+'选项'],'快捷日期提供'+name+'选项');
 }
 if(r.条款==='按当前筛选起止日期统计，包含开始日和结束日'||r.条款==='随快捷日期或自定义日期更新')for(const [name,start,end,rawValues]of periods){
  const values=rawValues.length===1?[...rawValues,0]:rawValues;
  const steps=['进入运营账号O1详情','点击快捷日期选择按钮','选择自定义','选择开始日期'+start,'选择结束日期'+end,'确认日期范围','查看当前消费明细各日期金额'];
  const total=values.reduce((a,b)=>a+b,0),calc={公式:'当前范围成功消费合计 = 各纳入日期的本人成功消费之和',数据范围:`O1在${start}至${end}包含首尾日期的成功送礼`,结果单位:'虚拟金币',证据:[0],变量:values.map((v,i)=>({名称:'D'+i,数值:v,单位:'虚拟金币',业务含义:'本条所选范围内第'+(i+1)+'笔成功消费'})),表达式:{运算:'+',参数:values.map((v,i)=>({变量:'D'+i}))},最终值:total};
  const shortDate=d=>d.split('/').slice(0,2).reverse().join('-');
  add(`运营消费${shortDate(start)}至${shortDate(end)}含首尾`,steps,`当前消费明细各日期金额合计为${values.join('+')}=${total}虚拟金币`,{计算:calc});
 }
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-operation-consumption-date-ranges.mjs`)}));
