export function designAdminCore(add){
 const a=(page,title,point,pre,steps,result,refs,priority='P2')=>add({end:'管理后台',page,role:'平台管理员',title,point,pre,steps,result,refs,priority,priorityReason:priority==='P1'?'本条直接检查账号、直播或审批的关键状态和权限。':'本条检查表单约束、查询范围或处理记录展示。'});
 for(const [page,ref]of[['admin-user-list.html','SRC-cc7a5d0e0aaf2695'],['admin-user-detail.html','SRC-5e10141c64e8baa4']])for(const [action,initial,result]of[['封禁','正常','封禁'],['解封','封禁','正常']])a(page,`${page==='admin-user-list.html'?'列表':'详情'}${action}用户`,'用户账号处置状态',[`用户 U01 当前状态${initial}，本账号具备处置权限`],[`点击用户 U01 的${action}操作`,`输入原因 QA${action}验证`,'点击确认'],`用户 U01 账号状态显示${result}`,[ref,'SRC-5c933270522320e0'],'P1');
 a('admin-user-detail.html','解封账号不恢复关闭的直播权限','解封后直播权限隔离',['U01 账号封禁且直播权限关闭'],['点击解封','输入原因 QA解除封禁','点击确认','打开该用户对应主播详情','查看直播权限'],'主播直播权限保持关闭',['SRC-cc33ba610d2906e0','SRC-9703edb6d9d6b3b1'],'P1');
 const review='admin-host-review-detail.html';
 a(review,'平台终审通过建立主播身份','主播认证终审通过',['J01 已通过公会初审，当前待平台终审；申请公会 G01 有效'],['选择审核结果通过','选择平台直播权限关闭','点击确认','打开申请人主播详情'],'申请人成为公会 G01 的主播',['SRC-3da8e43b0335bf7b','SRC-da1fa6278111906a','SRC-78ab8f0a09ad6abe'],'P1');
 a(review,'平台终审驳回必须填写理由','认证驳回原因必填',['申请 J02 待平台终审'],['选择审核结果驳回','清空驳回原因','点击确认'],'不能提交空原因的驳回结果',['SRC-4c0958b4b8ccc646']);
 a(review,'平台终审驳回后申请结束','平台驳回终态',['申请 J02 待平台终审'],['选择审核结果驳回','输入驳回原因 证件信息无法核验','点击确认'],'申请 J02 状态显示已驳回',['SRC-c35acbbcbd12e78b','SRC-2a33fdf388d2be6f','SRC-78ab8f0a09ad6abe'],'P1');
 for(const state of ['已通过','已驳回'])a(review,`${state}认证申请不能重复审核`,'认证终态重复提交保护',[`申请 J01 当前为${state}`],['刷新审核详情','查看审核提交区域'],'审核结果只读，不能再次提交',['SRC-78ab8f0a09ad6abe'],'P1');
 a('admin-host-review.html','重新申请未通过公会初审不能进入平台审核','平台认证申请数据范围',['旧申请 J01 已平台驳回；新申请 J02 仍待公会初审'],['输入申请人 ID','点击查询'],'平台审核列表不出现待公会初审的新申请 J02',['SRC-2a33fdf388d2be6f','SRC-9a7ffef942538d6a'],'P1');
 for(const [platform,locked,guild,expected]of[['开启',false,'开启','开启'],['开启',false,'关闭','关闭'],['关闭',false,'开启','关闭'],['关闭',true,'开启','关闭'],['开启',true,'关闭','开启']])a('admin-host-list.html',`平台${platform}${locked?'锁定':'未锁定'}公会${guild}时最终权限`,'主播最终开播权限',[`H01 账号、公会、认证有效；平台${platform}，${locked?'锁定':'未锁定'}；公会原设置${guild}`],['查询主播 H01','查看直播权限'],`最终开播权限显示${expected}`,['SRC-a9e12057fef97c49'],'P1');
 a('admin-host-list.html','解锁后使用公会原关闭设置','解锁权限重算',['H01 平台开启且锁定，公会原设置关闭；当前没有开播'],['点击直播权限','取消勾选平台锁定','输入原因 恢复公会管理','点击确认'],'最终开播权限显示关闭',['SRC-cd2d718980d821a6','SRC-883084e725ef9620'],'P1');
 for(const [page,ref]of[['admin-live-management.html','SRC-238f32337fdab7b3'],['admin-live-detail.html','SRC-ec07d4e6110a75c6']])for(const [action,result]of[['警告','直播中'],['关播','已结束']])a(page,`${page==='admin-live-detail.html'?'详情':'列表'}执行${action}后的场次状态`,'直播场次处置结果',['场次 S01 直播中；本管理员具备处置权限'],[`点击${action}`,'输入处置原因 QA处置验证','点击确认'],`场次 S01 状态显示${result}`,[ref,'SRC-188aedf077cfb61f'],'P1');
 a('admin-live-detail.html','已结束场次不可即时处置','结束场次只读',['场次 S01 已结束'],['查看场次处置操作区域'],'不提供警告和关播即时处置',['SRC-2332ab301de892da','SRC-188aedf077cfb61f'],'P1');
 const schedule='admin-inspection-schedule-create.html';
 for(const [label,start,end]of[['相等','10:00','10:00'],['倒置','11:00','10:00']])a(schedule,`巡房时间${label}不能保存`,'巡房起止时间校验',['日期为明日，已选一个可用巡房账号'],[`输入开始时间 ${start}`,`输入结束时间 ${end}`,'点击保存'],'不接受结束时间不晚于开始时间的排班',['SRC-0ba1537bb69a6179']);
 a(schedule,'巡房日期不能早于当前日期','巡房日期下界',['已选可用人员，起止时间10:00至11:00'],['选择昨日作为排班日期','点击保存'],'不接受过去日期的排班',['SRC-3dce5fc17d888da1']);
 a(schedule,'无巡房人员不能创建排班','巡房人员必选',['日期为明日，时间10:00至11:00，未添加人员'],['点击保存'],'不能创建没有巡房人员的排班',['SRC-a7e7f32afe6c5db1']);
 a(schedule,'封禁账号不能加入巡房名单','巡房人员可用性',['用户 U01 已被平台封禁'],['点击添加','输入用户 ID U01','点击查询','查看人员选择结果'],'U01 不可加入巡房人员名单',['SRC-ad3ced20eea62056'],'P1');
 a(schedule,'巡房人员重复添加不重复计数','巡房人员去重',['名单已有 U01；U01 为正常账号'],['点击添加','选择用户 U01','点击确认添加'],'名单中 U01 仅保留一条',['SRC-a7e7f32afe6c5db1']);
 a(schedule,'有效日期时段及人员创建排班','巡房排班创建',['用户 U01 状态正常'],['选择明日作为排班日期','输入开始时间 10:00','输入结束时间 11:00','点击添加','选择用户 U01','点击确认添加','点击保存'],'返回列表并出现该巡房排班',['SRC-995934b26232bfcf'],'P1');
 for(const [now,result]of[['排班开始前','待生效'],['排班有效时间内','生效中'],['排班结束后','已结束']])a('admin-inspection-schedule.html',`${now}启用排班重算状态`,'排班启用后时间状态',[`排班已停用，当前处于${now}`],['点击启用'],'排班状态显示'+result,['SRC-fb50483ee157bd13','SRC-140cf016ddd1fbc6'],'P1');
 a('admin-inspection-schedule-detail.html','巡房人员后续封禁保留历史名单','历史排班人员保留',['历史排班包含 U01；U01 随后被平台封禁'],['刷新排班详情','查看巡房人员名单'],'名单仍保留 U01',['SRC-60f4e6569ea4bba5']);
 for(const [action,target]of[['忽略','已忽略'],['转人工复审','人工复审中']])a('admin-content-audit-detail.html',`内容告警${action}`,'机审告警处理状态',['告警 A01 当前待处理'],[`选择处置类型${action}`,'输入原因 QA复审验证','点击确认'],`告警 A01 状态显示${target}`,['SRC-0e54a50becb9773f','SRC-bcc396000549e66c']);
 a('admin-content-audit-detail.html','内容复审不填原因不可提交','复审处置原因必填',['告警 A01 待处理'],['选择处置类型转人工复审','清空处置原因','点击确认'],'不能提交空原因的处置',['SRC-5a4896d1fad66b38','SRC-bcc396000549e66c']);
 for(const state of ['已忽略','已处置'])a('admin-content-audit-detail.html',`内容告警${state}不可重处置`,'内容告警终态保护',[`告警 A01 当前${state}`],['刷新告警详情','查看处置提交区域'],'不提供再次提交处置的操作',['SRC-69bd30677d4e3d1d'],'P1');
 const report='admin-report-detail.html';
 for(const [kind,expected]of[['账号','不处置、封禁'],['直播','不处置、警告、关播、关闭直播权限']])a(report,`${kind}举报允许的处置类型`,`${kind}举报处置枚举`,[`工单 R01 为待处理${kind}举报`],['展开处置类型选项'],`可选处置仅包含${expected}`,['SRC-b35090e63133258a'],'P1');
 for(const action of ['封禁','警告','关播','关闭直播权限'])a(report,`举报执行${action}原因必填`,'举报处罚原因校验',[`工单 R01 待处理，类型支持${action}；若为直播举报则关联场次仍在直播`],[`选择处置类型${action}`,'清空处置原因','点击确认'],'不能执行未填写原因的处罚',['SRC-b2602d97ce7d9c6b','SRC-cbb4cfb5af4354ca']);
 for(const state of ['已处理','已作废'])a(report,`${state}直播举报不能重复提交`,'举报终态保护',[`直播举报 R01 状态${state}`],['刷新举报详情','查看处置操作区域'],'举报详情为只读，不能重复提交处置',['SRC-b640d62b0b65a1b5','SRC-cbb4cfb5af4354ca'],'P1');
 a(report,'直播结束后待处理举报自动作废','直播举报结束作废',['R01 原为待处理直播举报，关联场次已由主播结束'],['刷新举报详情'],'处理状态显示“已作废”',['SRC-9ad19dda7aae5627'],'P1');
 for(const action of ['不处置','警告','关播','关闭直播权限'])a(report,`直播举报执行${action}结单`,'直播举报处理终态',['直播举报 R01 待处理且关联场次直播中'],[`选择处置类型${action}`,'输入处置原因 QA结单验证','点击确认'],'举报 R01 状态变为已处理',['SRC-b35090e63133258a','SRC-cbb4cfb5af4354ca'],'P1');
 const violation='admin-violation-type-detail.html';
 for(const lang of ['中文','英语','印尼语','马来语']){
  a(violation,`${lang}违规名称必填`,`${lang}违规类型名称校验`,['其余语言名称唯一且非空，排序为1'],[`清空${lang}名称`,'点击保存'],`不能保存缺失${lang}名称的违规类型`,['SRC-e4f918932a7fcc7b','SRC-838963d369f58c83']);
  a(violation,`${lang}违规名称不能重复`,`${lang}违规类型唯一性`,[`已有类型T01的${lang}名称为QA类型；其余字段有效`],[`输入${lang}名称 QA类型`,'点击保存'],`不能保存同${lang}名称重复的新类型`,['SRC-e4f918932a7fcc7b','SRC-838963d369f58c83']);
 }
 for(const value of ['0','-1','1.5'])a(violation,`违规排序${value}无效`,'违规类型排序正整数校验',['四语名称唯一且已填写'],[`输入排序 ${value}`,'点击保存'],'不能保存非正整数排序',['SRC-fd5b602b0915e8f5']);
 a('admin-violation-types.html','系统预置违规类型禁止删除','预置举报类型保护',['类型 T01 为系统预置'],['查看类型 T01 的操作入口'],'T01 不提供可执行删除操作',['SRC-2211d067ff7e2715'],'P1');
 a(violation,'预置违规类型不可停用','预置类型启用保护',['当前编辑系统预置类型 T01'],['查看状态设置'],'状态固定启用，不能关闭',['SRC-0ff0c466c60081e1'],'P1');
 a('admin-account-violation.html','类型改名不改历史举报','历史举报类型快照',['举报 R01 提交时类型名称为旧名称；后台已将该类型改名为新名称'],['查询举报 R01','查看举报类型'],'R01 仍显示提交时旧名称',['SRC-27b6320be8db507f']);
 a('admin-guild-list.html','未结清收益禁止解散公会','公会解散前结清检查',['公会 G01 有主播未结收益100金币'],['点击公会 G01 的解散操作','点击确认'],'公会 G01 未被解散',['SRC-24899ab93370798f'],'P1');
 a('admin-guild-list.html','全部收益结清后解散公会','公会解散终态',['公会 G01 所有主播未结收益均为0'],['点击公会 G01 的解散操作','点击确认'],'公会 G01 状态显示已解散',['SRC-24899ab93370798f','SRC-68834a7974f0f924'],'P1');
 a('admin-guild-detail.html','停用公会不改管理账号自身状态','公会状态与账号状态隔离',['G01 当前启用；公会长账号 A01 自身启用；平台已停用公会 G01'],['刷新公会详情','查看管理账号 A01 状态'],'A01 自身状态仍显示启用',['SRC-b4b0bab3f928ddb5','SRC-9d62c568e295d137'],'P1');
 a('admin-guild-detail.html','停用公会长不改公会状态','公会长停用作用范围',['G01 当前启用且有在会主播 H01'],['切换公会长账号状态为停用','查看公会状态'],'G01 公会状态仍为启用',['SRC-04e869657177a1df','SRC-57374487112552d0'],'P1');
 for(const field of ['名称','Logo','公会长','管理账号','初始密码'])a('admin-guild-detail.html',`新建公会${field}必填`,`公会新建${field}校验`,['当前为新建编辑态，其余必填字段均有效'],[field==='Logo'?'点击删除公会 Logo':`清空${field}`,'点击保存'],`不能保存缺少${field}的新公会`,['SRC-0874c2785ffd92df','SRC-a89b757f821b2311','SRC-02d3edbf06259c0d']);
 a('admin-guild-detail.html','公会管理账号全局唯一','公会管理账号唯一性',['其他公会已存在管理账号 guild.qa；本次为新建公会且其余字段有效'],['输入管理账号 guild.qa','点击保存'],'不能创建同名管理账号',['SRC-a89b757f821b2311']);
}
