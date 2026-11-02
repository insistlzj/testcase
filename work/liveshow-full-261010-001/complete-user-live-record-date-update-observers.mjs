import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='live-records.html'||!['BR-8BBF438E23904D','BR-37810AEC74FD24'].includes(r.规则标识))return [];
 const out=[],pre=[
  '主播H1本人已正常登录，G1公会及账号可用，当前公会最近一段关系自2026年10月1日起持续有效；当前业务日期2026年11月2日，统一业务时区；本次没有并发场次、消费或关系变化',
  'H1当前关系内只有已实际开始并有效结束的S1(10月11日09:00至10:30，普通礼物成功收益100金币)、S2(10月12日10:00至11:00，普通礼物成功收益200金币)、S3(11月1日10:00至10:30，普通礼物成功收益50金币)、S4(11月2日10:00至11:00，普通礼物成功收益80金币)；没有其他礼物、门票、幸运、虚拟、失败或撤销消费',
  'G1其他主播H2有10月12日收益999金币场次，不属于H1；H1更早G2关系有9月30日收益888金币场次，不属于当前最近一段G1关系'
 ];
 const start=['进入本人主播中心','点击直播记录入口'];
 const select=(kind,dates=[])=>['点击快捷日期入口',`选择${kind}`,...dates,...(kind==='自定义'?['点击日期确定按钮']:[])];
 const baseline=[...start,...select('自定义',['选择起始日期2026年10月11日和结束日期2026年10月12日'])];
 const configs=[
  {name:'本月',steps:select('本月'),ids:'S3、S4',income:130,duration:90,count:2},
  {name:'上月',steps:select('上月'),ids:'S1、S2',income:300,duration:150,count:2},
  {name:'单日',steps:select('自定义',['选择起止日期均为2026年10月12日']),ids:'S2',income:200,duration:60,count:1},
  {name:'连续两日',steps:select('自定义',['选择起始日期2026年10月11日和结束日期2026年10月12日']),ids:'S1、S2',income:300,duration:150,count:2}
 ];
 const add=(point,steps,result)=>out.push({执行角色:'主播H1本人',目标端:'用户App',页面:['live-records.html'],入口:page.file,入口证据:currentPageEvidence(['live-records.html','host-center.html']),验证子项:point,场景:'验证本人直播记录选定日期后展示对应场次与汇总',用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-8BBF438E23904D'){
  for(const x of configs)add(`直播记录选择${x.name}范围`,[...start,...x.steps,'查看当前场次集合'],`当前场次集合仅为${x.ids}`);
  add('直播记录快捷菜单提供本周选择',[...start,'点击快捷日期入口','查看快捷日期菜单'],'快捷日期菜单提供本周选项');
 }else for(const x of configs){
  const from=x.name==='连续两日'?[...start,...select('本月')]:baseline;
  const base=[...from,...x.steps];
  for(const [field,value]of [['场次集合',`仅为${x.ids}`],['收益汇总',`为${x.income}金币`],['总时长汇总',`对应${x.duration}分钟`],['直播场次汇总',`为${x.count}`]])add(`切换${x.name}后同步更新${field}`,[...base,`查看当前${field}`],`当前${field}${value}`);
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-live-record-date-update-observers.mjs`)));
