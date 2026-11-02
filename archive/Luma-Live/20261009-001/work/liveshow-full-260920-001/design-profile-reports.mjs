export function designProfileReports(add){
 const u=(page,title,point,pre,steps,result,refs)=>add({page,title,point,pre,steps,result,refs});
 for(const channel of ['WhatsApp','官方客服邮箱'])u('customer-service.html',`复制${channel}`,'客服联系方式复制',[`${channel}已配置并显示`],[`点击${channel}`],`对应${channel}内容已复制并显示“已复制”`,['d90fce78fe99d614']);
 for(const type of ['头像框','聊天气泡']){
  u('my-decoration.html',`佩戴新的${type}替换旧道具`,`${type}唯一佩戴`,[`已拥有有效${type}A、B；A已佩戴，B未佩戴`],[`点击已拥有列表中的${type}B`],`${type}B佩戴成功，A自动卸下`,['225dafdafaf3506e','70dd8eb618a6c046']);
  u('my-decoration.html',`卸下${type}`,`${type}卸下`,[`已拥有有效${type}A且已佩戴`],[`点击已拥有列表中的${type}A`],`${type}A切换为未佩戴状态`,['f4134b455003e924','70dd8eb618a6c046']);
 }
 for(const count of [4,5])u('my-decoration.html',`已佩戴${count}枚勋章后佩戴另一枚`,'勋章佩戴上限',[`当前已佩戴${count}枚有效勋章，另有一枚有效未佩戴勋章B`],['点击勋章B'],count===4?'勋章B佩戴成功，佩戴数量变为5':'勋章B不能佩戴，须先卸下一枚',['225dafdafaf3506e','70dd8eb618a6c046']);
 u('my-decoration.html','到期道具不能佩戴','过期道具状态',['账号已拥有一个已到结束日期之后的道具'],['查看已拥有列表中的该道具'],'道具显示“已过期”且不可点击',['0bf0bf9c736841d6','70dd8eb618a6c046']);
 u('my-decoration.html','下架后已持有道具仍能佩戴','下架与持有使用分离',['已拥有可佩戴期限内的头像框A，后台已下架该头像框'],['点击已拥有列表中的头像框A'],'头像框A可以佩戴',['c3a40eb587e1e5aa','f4b3ed6887805730']);
 for(const kind of ['身份','等级','活动'])u('my-decoration.html',`${kind}专属勋章不可购买`,'专属勋章商城排除',[`平台有${kind}专属勋章A`],['点击装扮商城','点击勋章分类'],`${kind}专属勋章A不作为可购买商品展示`,['815416aefa2148ce']);
 for(const owned of ['永久','限时'])u('my-decoration.html',`已拥有${owned}道具不重复购买`,'已获得商品限制',[`已拥有商城中的${owned}道具A`],['点击装扮商城','查看道具A'],'道具A显示“已获得”且不可重复购买',['e070dc7c8308c221','c555704c1014fc25']);
 u('my-decoration.html','取消购买道具','购买取消',['普通用户；已打开未持有商品购买确认弹窗；余额足够'],['点击取消'],'弹窗关闭且未购买该道具',['57d7b79879144535']);
 for(const target of ['继续购买','去佩戴'])u('my-decoration.html',`购买成功后${target}`,'购买成功后去向',['普通用户；刚成功购买一个头像框；成功弹窗已显示'],[`点击${target}`],target==='继续购买'?'关闭弹窗并停留装扮商城':'返回已拥有并选中头像框分类',['57d7b79879144535']);
 u('my-decoration.html','购买确认时复核已持有状态','防止重复购买',['普通用户已打开商品A购买确认弹窗；另一设备已成功购买A；当前余额足够'],['点击购买'],'本次不重复购买已持有商品A',['57d7b79879144535','c555704c1014fc25']);
 for(const state of ['失败','撤销'])u('host-gift-gallery.html',`${state}赠送不计入展馆`,'礼物展馆有效记录',[`当前主播礼物A只有一笔${state}赠送，无成功记录`],['查看礼物A的收到数量'],'礼物A显示未收到',['b7fb64758b8825ca','28245a39d42084fa']);
 u('host-gift-gallery.html','下架礼物保留历史数量','展馆历史记录保留',['主播曾成功收到礼物A三件，随后礼物A下架'],['查看礼物A的收到数量'],'礼物A历史收到数量仍为3',['b10390f6b485f9ed']);
 u('host-gift-gallery.html','未收到礼物也展示','展馆未收到礼物',['平台目录存在礼物A，当前主播从未收到A'],['查看礼物展馆'],'礼物A仍显示并标记未收到',['7a0f6dc99def72fa','28245a39d42084fa']);
 for(const state of ['未开播','直播中'])u('host-home.html',`主播${state}时直播入口`,'主播当前场次入口',[`被查看主播当前${state}`],['查看主播主页的直播入口'],state==='直播中'?'提供当前直播场次入口':'不提供当前直播场次入口',['684f5bc31a0fd6cd']);
 u('my-fan-clubs.html','没有有效团籍','我的粉丝团空态',['当前用户无有效团籍'],['查看粉丝团列表'],'显示“暂未加入粉丝团”，不显示粉丝团卡片',['b92d5b15ccb11629']);
 for(const state of ['切后台','锁屏','暂停','断网'])u('my-fan-clubs.html',`${state}期间亲密度停止累计`,'亲密度有效观看限制',[`当前用户有效团籍；已正常观看该主播直播；记录当前亲密度；环境准备要求：可控制观看状态为${state}并恢复，且可准备相同起止数据`],['查看准备数据中该状态持续5分钟后恢复播放对应的亲密度'],'该5分钟未增加亲密度',['7df43fc2a387a034']);
 u('my-fan-clubs.html','重新入团更新本次加入日期','本次入团日期',['用户已退出粉丝团，随后在今天重新入团'],['查看对应粉丝团卡片的加入日期'],'加入日期为今天本次重新入团日期',['a162f5102aa80f48']);
 u('fan-contribution-ranking.html','贡献榜限制99人','粉丝榜人数上限',['当前主播粉丝团有100名有效成员且各自贡献值不同'],['查看累计贡献榜'],'仅展示排序后的前99名',['48fc4cb314c44c99']);
 for(const [key,pre,result] of [
  ['粉丝等级','A、B贡献均100，粉丝等级分别3和2，财富等级相同','A排在B之前'],
  ['财富等级','A、B贡献均100且粉丝等级相同，财富等级分别3和2','A排在B之前'],
  ['用户ID','A、B贡献、粉丝等级、财富等级相同，用户ID数字部分分别10和20','A排在B之前且不并列']])u('fan-contribution-ranking.html',`同贡献按${key}排序`,'粉丝榜同分排序',[`A、B均为有效团籍成员；${pre}`],['查看累计榜A与B的位置'],result,['54ebe2780e5b2eb7']);
 const a=(page,title,point,pre,steps,result,refs)=>add({end:'管理后台',role:'平台管理员',page,title,point,pre,steps,result,refs});
 for(const [source,snippet,page,title,field,setup,result]of reportResultSpecs)a(page,title,field,[setup],['点击查询',`查看${field}`],result,[source]);
 for(const [page,ref] of [['admin-daily-statistics.html','7fd5515420dad000'],['admin-user-active-statistics.html','71ad1770fc60551e'],['admin-host-statistics.html','ec1742c498d17989'],['admin-live-statistics.html','186776a143de7eca'],['admin-host-live-record-report.html','3ccd8235bd761380'],['admin-recharge-statistics.html','f9b105f502b9efbc'],['admin-user-activity-statistics.html','8443e973fcdc47d4'],['admin-monthly-income-expense.html','6b320c210520e23b'],['admin-monthly-host-share.html','19b8f41e75ed1978'],['admin-monthly-host-earnings.html','78390555e950cc82'],['admin-monthly-viewer-consumption.html','6af63f9419c28b63'],['admin-monthly-gift-sales.html','7c98a8a1bbd49703'],['admin-consumption-order-detail-report.html','9ede90375a52c059'],['admin-refund-order-detail-report.html','49dcb9d4fce50e9b'],['admin-recharge-order-detail-report.html','dc11361b62d207b5']])a(page,'导出当前查询结果','报表导出范围',['当前查询结果已加载且有记录；另有不在当前结果范围内的记录'],['点击导出报表','查看导出文件'],'导出记录与当前查询结果一致，不包含范围外记录',[ref]);
 for(const [page,ref,field] of [['admin-data-overview.html','dc0d51587da2b8f9','新用户ARPU'],['admin-daily-statistics.html','75d5df9f763d990f','新用户ARPU'],['admin-host-statistics.html','87c0bac6f1acc6ea','开播率'],['admin-live-statistics.html','db18ab8f6636861d','人均观看时长'],['admin-live-statistics.html','968f8a03907630bb','直播间访问率'],['admin-recharge-statistics.html','f5c37f96a7fcb8fe','客单价'],['admin-user-activity-statistics.html','70d6d66acc0c2a2a','新用户ARPU'],['admin-user-activity-statistics.html','4cb9e0a18717ee2f','老用户ARPU']])a(page,`${field}分母为零`,`${field}零分母`,[`所选统计期间没有该指标对应的用户或访问记录，分子和分母均为0`],['点击查询',`查看${field}`],`${field}显示0`,[ref]);
 a('admin-user-active-statistics.html','用户一天多次登录只计一次','日登录人数去重',['所选自然日仅用户A成功登录三次；用户B登录失败'],['点击查询'],'当日登录用户数为1',['16d911ea34df1deb']);
 a('admin-user-active-statistics.html','汇总不做跨日去重','跨日汇总范围',['用户A在所选连续两个自然日各登录一次，无其他登录用户'],['点击查询'],'汇总登录用户数为2',['1e9c5f2cafee6979']);
 a('admin-daily-statistics.html','打开App与登录事件分别统计','日活跃用户条件',['所选自然日仅用户A已登录并三次从后台切回App前台，无新登录事件'],['点击查询'],'该日活跃用户数为1',['206e455c251c9e43']);
 a('admin-live-statistics.html','同日多次进房只计一个观众','真实观众去重',['所选日仅真实用户A三次成功进入不同直播间'],['点击查询'],'当日观众人数为1',['5fc63d92c3a80b12']);
 a('admin-host-statistics.html','一个场次多次连麦只计一场','连麦场次去重',['所选日仅场次S发生三次有效连麦，另一场次仅邀请未连麦'],['点击查询'],'当日连麦场次为1',['495e3562aed6cf0d']);
 a('admin-data-overview.html','结束日期早于开始日期','日期范围拒绝',['可访问数据概览'],['选择开始日期2026-09-20和结束日期2026-09-19','点击查询'],'不按倒置日期范围取数',['ce7a33c0a0052944']);
 for(const [page,ref] of [['admin-monthly-host-earnings.html','0264fafd09f7322b'],['admin-monthly-gift-sales.html','036e2bcf213bc1c7']])a(page,'虚拟金币赠礼不计入真实报表','真实虚拟金币隔离',['当前范围仅有一笔运营账号成功赠礼，使用虚拟金币'],['点击查询'],'该笔虚拟金币赠礼不进入报表统计',[ref]);
 for(const [page,ref] of [['admin-monthly-viewer-consumption.html','f1b6bfdbf15b6f6f'],['admin-monthly-host-share.html','58bbf4441475a6dd']])for(const state of ['失败','撤销'])a(page,`${state}消费不计入报表`,'报表有效订单限制',[`当前范围仅有一笔${state}真实金币消费订单`],['点击查询'],'该笔订单不进入消费或收益统计',[ref]);
 a('admin-recharge-order-detail-report.html','仅支付成功充值订单进入明细','充值报表状态范围',['当前范围有支付成功A、支付失败B、支付取消C三个充值订单'],['点击查询'],'充值订单明细仅包含A',['d206337cecd28d3d']);
 a('admin-refund-order-detail-report.html','退款金额使用原订单实付金额','退款金额快照',['原充值订单实付5 USD，现套餐价格改为6 USD；该订单已完成全额退款'],['点击查询','查看该退款订单'],'该退款金额显示5 USD',['d076f63cafa867d5']);
 const g=(page,title,point,pre,steps,result,refs)=>add({end:'公会App',role:'公会长',page,title,point,pre,steps,result,refs});
 g('guild-host-data.html','重复进入同场次观众去重','场次观众去重',['当前公会主播场次S仅用户A进入三次'],['查看场次S的观众人数'],'场次S观众数为1',['4f9b330976dbb324']);
 g('guild-income.html','跨日开播人数按主播去重','公会跨日开播人数',['当前公会A主播在两日均开播，B仅第一日开播，C仅第二日开播；无其他主播开播'],['选择包含这两日的日期范围','查看开播人数'],'开播人数为3',['1cf968ab51be30c7','024f8f36e810cf31']);
 for(const minutes of [179,180,360])g('guild-income-day-detail.html',`单日有效直播${minutes}分钟的达标统计`,'公会有效天边界',[`所选日当前公会仅主播A开播，有效时长${minutes}分钟`],['查看达成有效天人数'],`达成有效天人数为${minutes>=180?1:0}`,['f24885176749fa6e']);
 g('guild-live-gift-detail.html','送礼人数按用户去重','送礼人数与件数区分',['当前场次仅用户A成功赠礼三笔，每笔2件'],['查看送礼观众'],'送礼观众为1',['7d068e0752068bb5']);
 g('guild-live-gift-detail.html','礼物件数按成功件数合计','收到礼物件数',['当前场次仅用户A成功赠礼三笔，每笔2件'],['查看礼物数量'],'礼物数量为6',['f6239cd9ae7b26e2']);
 g('guild-share-ledger.html','跨月分成按入账时间筛选','分成时间与收益周期',['主播A的8月收益在9月2日入账；当前公会包含A'],['选择9月日期范围'],'列表包含该笔9月2日入账记录',['e9c530534e0b8fc0','bc96b41ae0a27b42']);
 g('guild-share-income.html','公会分成不能查看其他公会','公会分成数据隔离',['账号有当前公会A权限；公会A、B均有财务上传结果'],['查看公会分成记录'],'仅展示当前公会A的分成记录',['1afa9bbb787dad64']);
 g('guild-all-violations.html','未处置违规显示占位','违规处理结果空态',['当前公会存在尚无处置结果的违规记录'],['查看该记录处理结果'],'处理结果显示“-”',['fbc17ab917b7324a']);
}
export const reportResultSpecs=[
 ['627fabc2f986387b','当日平台认证通过的去重主播数','admin-host-statistics.html','每日新增主播按平台通过统计','新增主播','当日H1平台通过；H2只有公会通过；H3昨日平台通过；无其他认证','新增主播为1人'],
 ['483bfd749324978b','成功开播的去重主播数','admin-host-statistics.html','每日开播人数不按场次数累加','开播人数','所选日H1成功开播2场，H2成功开播1场仍进行中，H3创建失败','开播人数为2人'],
 ['483bfd749324978b','新建场次数','admin-host-statistics.html','每日成功开播场次包括仍在播场次','开播场次','所选日H1成功开播2场，H2成功开播1场仍进行中，H3创建失败','开播场次为3场'],
 ['87c0bac6f1acc6ea','开播人数 / 当日有效主播总数 × 100%','admin-host-statistics.html','开播率采用有效主播而非全部账号','开播率','所选日有效主播8人，其中2人成功开播；其他普通账号不计入','开播率为25%'],
 ['d701d2509d3afd5e','有效场次时长中位值','admin-host-statistics.html','奇数场次时长中位数取排序中项','开播时长中位数','所选日三场有效直播时长为40、10、20分钟，无其他有效场次','中位数为20分钟'],
 ['d701d2509d3afd5e','偶数取中间两项平均','admin-host-statistics.html','偶数场次时长中位数取中项平均','开播时长中位数','所选日四场有效直播时长为80、10、40、20分钟，无其他有效场次','中位数为30分钟'],
 ['b300b08422de9371','确认违规的去重主播数','admin-host-statistics.html','违规主播数排除未确认并按账号去重','违规主播数','H1在S1有两条确认违规，在S2有一条；H2在S3有一条确认违规；H3仅有未成立举报','违规主播数为2人'],
 ['b300b08422de9371','去重场次数','admin-host-statistics.html','违规场次数排除重复处置记录','违规场次数','H1在S1有两条确认违规，在S2有一条；H2在S3有一条确认违规；S4仅有未成立举报','违规场次数为3场'],
 ['68bed920abc4505e','支付成功实付金额合计','admin-recharge-statistics.html','每日充值实付汇总排除失败待支付','总充值金额','所选日同币种成功实付100和200，失败300、待支付400，范围外成功500','总充值金额为300，币种与订单一致'],
 ['68bed920abc4505e','去重用户数','admin-recharge-statistics.html','每日充值人数不重复计入同用户','总充值人数','所选日A成功2单，B成功1单，C只有失败单','总充值人数为2'],
 ['68bed920abc4505e','订单数','admin-recharge-statistics.html','每日充值订单数按成功订单累计','总充值订单数','所选日A成功2单，B成功1单，C只有失败单','总充值订单数为3'],
 ['f5c37f96a7fcb8fe','总充值金额 / 充值人数','admin-recharge-statistics.html','充值客单价采用人数而非订单数','客单价','当前日实付金额300，同币种成功订单3单，成功充值用户2人','客单价为150，币种与订单一致'],
 ['8a8b6f9e95836446','支付成功订单基础金币合计','admin-recharge-statistics.html','充值金币不混入套餐赠送','充值金币','成功订单基础金币100、200，分别赠送20、30；另有失败基础300金币','充值金币为300'],
 ['f7ae4d900984c9f5','套餐赠送','admin-recharge-statistics.html','充值赠送金币不混入系统奖励','充值赠送金币','成功套餐赠送20、30金币，签到奖励10、任务奖励15金币','充值赠送金币为50'],
 ['f7ae4d900984c9f5','签到、任务、活动等发放合计','admin-recharge-statistics.html','系统赠送金币不混入套餐赠送','系统赠送金币','当前日签到10、任务15、活动5金币成功发放，套餐赠送50金币','系统赠送金币为30'],
 ['0a5c42134a5ccd4e','当日注册','admin-user-activity-statistics.html','新用户充值分层采用注册自然日','新用户充值人数','A当日注册并成功充值2单；B前日注册且当日成功充值；C当日注册但无成功充值','新用户充值人数为1'],
 ['0a5c42134a5ccd4e','统计日前注册且当日充值成功的去重用户','admin-user-activity-statistics.html','老用户充值分层按注册日并去重','老用户充值人数','A前日注册且当日成功充值2单；B当日注册并充值；C前日注册但当日充值失败','老用户充值人数为1'],
 ['b83ebf5af569e31b','当月支付成功充值实付金额合计','admin-monthly-income-expense.html','月累计充值不包含其他月份和失败','累计充值','所选自然月同币种成功实付100、200，失败300；上月成功400','累计充值为300，币种与订单一致'],
 ['e7118ae8d4af2b0b','当月完成充值退款金额合计','admin-monthly-income-expense.html','月累计退款按完成月份统计','累计退款','本月完成退款100、200，处理中300，前月完成400；同币种','累计退款为300，币种与订单一致'],
 ['b903a10731de9e11','结束日期 - 开始日期 + 1','admin-monthly-host-share.html','业绩统计天数包含起止两日','统计天数','当前筛选2026年9月1日至9月3日','统计天数为3天'],
 ['6666e34d0ec57e59','每日最多 1 天','admin-monthly-host-share.html','同日多场达标不重复累计有效天','达标天数','H1第一天两场各180分钟，第二天累计180分钟，第三天179分钟','达标天数为2天'],
 ['b44171ee0ae3cf49','范围内成功开播场次数','admin-monthly-host-share.html','业绩场次按成功创建并受日期过滤','直播场次','范围内H1成功创建3场，其中1场仍直播，另有1次创建失败；范围外2场','直播场次为3场'],
 ['744fac9c5a062400','赠送时礼物单价快照','admin-monthly-host-earnings.html','主播打赏报表保留赠送时单价','单价','G1在本次赠送时单价10金币，现价20金币','该记录单价为10金币'],
 ['744fac9c5a062400','成功赠送数量合计','admin-monthly-host-earnings.html','主播打赏份数排除失败赠送','份数','所选主播与G1范围内成功赠送2件和3件，失败4件','份数为5件'],
 ['fe952eefa3117108','成功赠送份数合计','admin-monthly-gift-sales.html','礼物销量按成功件数而非笔数','销量','G1范围内成功赠送两笔分别2件和3件，失败赠送4件','销量为5件']
];
for(const [seconds,minutes]of[[29,0],[30,1],[89,1],[90,2]])reportResultSpecs.push(['d794e7a7e58864e0','有效观看秒数合计 / 60，四舍五入到分钟','admin-live-statistics.html',`有效观看${seconds}秒的分钟舍入`,'观看时长',`所选日有效观看合计${seconds}秒，无其他观看` ,`观看时长为${minutes}分钟`]);
for(const [seconds,minutes]of[[178,1],[180,2]])reportResultSpecs.push(['db18ab8f6636861d','有效观看秒数 / 观众人数 / 60，四舍五入到分钟','admin-live-statistics.html',`两名观众合计${seconds}秒的人均舍入`,'人均观看时长',`所选日2名真实观众，有效观看合计${seconds}秒` ,`人均观看时长为${minutes}分钟`]);
