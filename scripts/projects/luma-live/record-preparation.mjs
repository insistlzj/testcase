import {selectPreparationProfile} from '../../preparation-design.mjs';
// Current-source data, decomposed by what each observation needs. These are
// authored dependencies; the shared selector never guesses from field names.
const live = {
 identity:['主播H1本人已登录并具备本人直播记录查看权限','入口权限','没有本人记录查看权限无法进入本条查询入口'],
 s1:['H1在当前G1关系内有S1(ID900001)：2026年10月11日09:00开始、10:30结束，全程有效90分钟，门票房','操作输入','提供本次查询的S1及服务端开始、结束和有效时长'],
 s2:['H1在当前G1关系内有S2(ID900002)：10月12日10:00开始、11:00结束，全程有效60分钟，普通房','操作输入','提供同月另一场有效直播记录S2'],
 s3:['H1的S3(ID900003)于11月2日09:00开始，当前仍在直播且结束时间未生成','范围对照','区分进行中场次与有结束时间的历史场次'],
 s4:['H1的S4(ID900004)于11月1日已结束','范围对照','十一月已结束记录不应混入十月查询'],
 relation:['H1另有2026年9月29日G2关系内已结束S5，以及2026年8月1日更早一次G1关系内已结束S7；G1其他主播H2有10月11日已结束S6；所选范围无其他记录','范围对照','排除其他公会、较早关系及其他主播的场次'],
 s0:['同一关系及日期内另有仅创建但未实际开始的S0，尚无有效开播时间','范围对照','区分已创建记录和实际开始场次，不能仅依赖有记录就计数'],
 money1:['S1只有非运营账号成功普通礼物R1单价100金币数量1、定制礼物R2单价10金币数量2，以及成功门票支付50金币','结果计算','S1礼物100+20及门票50形成170，礼物明细只有R1与R2'],
 money2:['S2只有成功幸运礼物价值1000金币，后台当前主播收益比例1%，返奖900金币','结果计算','区分按送出价值1%得到10与按返奖后净消费计算'],
 exclusions:['本条所选场次各有运营账号虚拟消费500金币、失败真实消费100金币和已撤销真实消费200金币；没有其他收入或消费','范围对照','与成功真实消费对照，防止将虚拟、失败或撤销金额计入收益'],
 viewers:['S1场次观众统计值为3','操作输入','提供本场观众字段的确定期望值，不能用其他场次或累计人数代替'],
 clock:['本条设备本机时钟比统一业务时钟快2小时，时区相同；服务端已登记时间不变','范围对照','设备时间与服务端时间不相同，才能区分采用哪个时钟'],
};
const liveSelections = {
 'start-time':['identity','s1','clock'], 'end-time':['identity','s1','clock'],
 'running-end':['identity','s3'], 'duration':['identity','s1'],
 'viewer-field':['identity','s1','viewers'], 'viewer-scope':['identity','s1','s2','viewers'],
 'session-income':['identity','s1','money1','exclusions'], 'session-income-no-share':['identity','s1','money1','exclusions'],
 'lucky-income':['identity','s2','money2','exclusions'], 'lucky-exclusions':['identity','s2','money2','exclusions'],
 'month-income':['identity','s1','s2','money1','money2','exclusions','s4','relation'],
 'month-duration':['identity','s1','s2','s3','s4','relation'],
 'month-count':['identity','s1','s2','s3','s4','relation','s0'],
 'time-format':['identity','s1'], 'date-granularity':['identity'],
 'month-scope':['identity','s1','s2','s3','s4','relation','s0'],
 'relation-history':['identity','s1','s2','relation'],
 'gift-record-scope':['identity','s1','s2','money1','money2','exclusions'],
 'gift-income':['identity','s1','money1','exclusions'],
};
export function prepareLiveRecord(plan, profileId = plan.准备设计标识) {
 const keys=liveSelections[profileId];if(!keys)return false;
 selectPreparationProfile(plan,{标识:profileId,数据池:live,选用:keys,
  删去条件的影响:'进入本人记录需要相应查看权限；各观察点只选其依赖的场次、时间、金额及范围对照，未选择的数据不得影响该断言',
  优先级判断:plan.优先级依据});
 return true;
}
export function prepareIssueRecord(plan, profileId = plan.准备设计标识) {
 if(!['issue-amount','issue-balance','issue-operator','issue-time','issue-intersection'].includes(profileId))return false;
 const pool={
  identity:['平台管理员已登录并具备发放记录查看权限','入口权限','缺少查看权限不能进入后台记录查询入口'],
  record:['已存在公会G1名下运营账号O1(ID5001)的成功发放记录I1','操作输入','查询步骤按公会、账号与发放记录定位本次观察对象'],
  amount:['I1本次成功发放100虚拟金币','操作输入','本条观察本次发放数量，需要确定的100虚拟金币作为预期输入'],
  balance:['I1发放前余额40虚拟金币，本次发放100虚拟金币','结果计算','40与100决定发放后余额140的独立复算'],
  operator:['I1实际发放者为公会长C1(ID1001)，登录账号Chief123','操作输入','发放者身份决定操作人字段的预期，不由后台查询者代替'],
  time:['I1于2026年10月12日10:00成功发放','操作输入','成功时间决定日期筛选及发放时间字段的预期'],
  contrasts:['同时存在G1/O2当日成功发放I2、G2/O3当日成功发放I3及G1/O1于10月11日成功发放I0；范围内无其他发放','范围对照','账号、公会、日期各自不同的记录区分三条件交集与并集'],
 };
 const picks={'issue-amount':['identity','record','time','amount'],'issue-balance':['identity','record','time','balance'],
  'issue-operator':['identity','record','time','operator'],'issue-time':['identity','record','time'],
  'issue-intersection':['identity','record','time','contrasts']}[profileId];
 selectPreparationProfile(plan,{标识:profileId,数据池:pool,选用:picks,
  删去条件的影响:'保留本次发放对象及查询日期；仅余额核对保留金额运算输入，仅交集筛选保留范围对照，其他字段不参与本条判断',
  优先级判断:plan.优先级依据});return true;
}
