import {pathToFileURL} from 'node:url';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {prepareLiveRecord} from '../../scripts/projects/luma-live/record-preparation.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
export function author(r,page,extraction,index){
 if(r.页面[0]!=='live-records.html')return [];
 const out=[];
 const october=['进入本人主播中心','点击直播记录入口','点击快捷日期入口','选择自定义','选择起始日期2026年10月1日和结束日期2026年10月31日','点击日期确定按钮'];
 const add=(profileId,point,steps,result,pre=[],target='live-records.html')=>{const plan={来源:r.来源,执行角色:'主播H1本人',目标端:'用户App',页面:[target,'live-records.html'],入口:index.页面[target].file,入口证据:currentPageEvidence(['live-records.html','live-session-detail.html','host-center.html']),验证子项:point,场景:'验证本人直播记录按当前关系与所选场次统计实际数据',用例类型:'逻辑校验',优先级:'P2',优先级依据:'查询本人历史记录的字段、聚合或范围，不执行结算、资产或场次状态变更',用例契约:{前置条件:[],操作步骤:steps,预期结果:[result]}};if(!prepareLiveRecord(plan,profileId))throw new Error('缺少当前源分支准备设计');out.push(plan);};
 const fields={
  'BR-54FB764E313161':[
   ['start-time','S1开播采用服务端时间',[...october,'查看S1开播时间'],'S1开播时间对应2026年10月11日09:00',['本条设备本机时钟比统一业务时钟快2小时，时区相同；服务端已登记时间不变']],
   ['end-time','S1结束采用服务端时间',[...october,'查看S1结束时间'],'S1结束时间对应2026年10月11日10:30',['本条设备本机时钟比统一业务时钟快2小时，时区相同；服务端已登记时间不变']]],
  'BR-B6D72CF63B61D5':[['running-end','本人正在直播S3结束时间为空',['进入本人主播中心','点击直播记录入口','点击快捷日期入口','选择自定义','选择起止日期均为2026年11月2日','点击日期确定按钮','查看S3结束时间'],'S3结束时间为空']],
  'BR-798A7075160C69':[['duration','S1时长采用本场有效90分钟',[...october,'查看S1直播时长'],'S1直播时长对应90分钟']],
  'BR-43F832530B35EA':[['viewer-field','S1观众取本场统计三人',[...october,'查看S1观众人数'],'S1观众人数为3']],
  'BR-1B307D26A929AF':[
   ['session-income','S1收益包含礼物及门票170金币',[...october,'查看S1收益'],'S1收益为170金币'],
   ['lucky-income','S2收益按幸运价值比例而非净消费',[...october,'查看S2收益'],'S2收益为10金币']],
  'BR-E7F95074BF544C':[['month-income','本人十月收益逐场累加180',[...october,'查看当前收益汇总'],'当前收益汇总为180金币']],
  'BR-5B8F3243AFA289':[
   ['session-income-no-share','记录普通定制门票收益不取分成',[...october,'查看S1收益'],'S1收益为170金币'],
   ['lucky-exclusions','记录幸运收益排除返奖及虚拟消费',[...october,'查看S2收益'],'S2收益为10金币']],
  'BR-5B8C21122A1D72':[['month-duration','本人十月总时长逐场累加150分钟',[...october,'查看总时长汇总'],'总时长对应150分钟']],
  'BR-87F90022532199':[['month-count','本人十月场次仅计实际开始两场',[...october,'查看直播场次汇总'],'直播场次汇总为2',['同一关系及日期内另有仅创建但未实际开始的S0，尚无有效开播时间，不计入本条实际开始场次']]],
  'BR-382AE790146D99':[['viewer-scope','当前场次观众不混入其他场次',[...october,'查看S1观众人数'],'S1观众人数为3']],
  'BR-786E1C1295C2F9':[['time-format','记录开播时间采用规定日月格式',[...october,'查看S1开播时间文字'],'S1开播时间文字为11/10/2026 09.00']],
  'BR-75193FF8574238':[['date-granularity','记录筛选起止日期不附加时分',[...october,'点击日期范围入口','查看已选择的起始和结束日期粒度'],'筛选起止条件均只使用日期']],
  'BR-A0C797A242B805':[['month-scope','本人十月记录仅当前关系实际开始场次',[...october,'查看当前场次集合'],'当前场次集合仅为S1、S2',['同一关系及日期内另有仅创建但未实际开始的S0，尚无有效开播时间']]],
  'BR-F47D2617E746AF':[['relation-history','本人记录不合并更早G1履历',['进入本人主播中心','点击直播记录入口','点击快捷日期入口','选择自定义','选择起始日期2026年7月1日和结束日期2026年10月31日','点击日期确定按钮','查看当前场次集合'],'当前场次集合仅为S1、S2']],
  'BR-8FED1E2FE19B96':[
   ['gift-record-scope','从S1记录只查看本场真实送礼明细',[...october,'点击S1直播场次记录','查看当前成功送礼明细集合'],'当前成功送礼明细集合仅为R1、R2',[],'live-session-detail.html'],
   ['gift-income','从S1记录查看礼物收益不含门票',[...october,'点击S1直播场次记录','查看本场礼物收益'],'本场礼物收益为120金币',[],'live-session-detail.html']]
 };
 for(const [profileId,point,steps,result,pre,target]of fields[r.规则标识]||[])add(profileId,point,steps,result,pre||[],target);
 return out;
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-live-record-current-fields-and-sums.mjs`)));
