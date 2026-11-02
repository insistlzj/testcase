# 管理后台 当前原型需求清单

来源策略：系统概要优先，当前原型及批注补充。示例数值、校对状态切换和实现代码不单独定义验收规则。


## admin-dashboard.html / 工作台

模块：工作台；物理页面：liveshow-proto/prototype/pages/admin/dashboard/admin-dashboard.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看最新经营指标、近 7 日趋势、被动退款和快捷入口。

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 场景 → 第 1.1 项。

[当前批注原文] 新用户 ARPU 按充值金额 / 充值人数计算，分母为 0 时记 0；显示时四舍五入，固定保留两位小数。

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 精度 → 第 2.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第 3.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第 3.2 项。

[当前批注原文] | 活跃用户 / 新增用户 | 最新自然日打开 App（启动或从后台切回前台）的去重登录用户数 / 完成注册的去重用户数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第 3.3 项。

[当前批注原文] | 总充值金额 / 人数 | 支付成功充值订单的实付金额合计 / 去重用户数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第 3.4 项。

[当前批注原文] | 新用户充值金额 | 最新自然日注册用户当日支付成功的充值金额合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第 3.5 项。

[当前批注原文] | 新用户 ARPU | 新用户充值金额 / 新用户充值人数；分母为 0 时记 0。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第 3.6 项。

[当前批注原文] | 达成有效天主播 | 最新自然日累计直播时长不少于 3 小时的去重主播数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第 3.7 项。

[当前批注原文] | 被动退款 | 除后台手动退款外的已完成充值退款，包括用户拒付及通过 Apple/Google 支付渠道退款成功的订单；按退款时间倒序。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第 3.8 项。

[当前批注原文] 1. 指标卡取最新自然日，趋势取截至该日最近 7 个自然日。

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 业务 → 第 4.1 项。

[当前批注原文] 2. 除运营账号、虚拟金币发放和消费明细外，所有业务统计、报表、榜单和汇总均排除运营账号及其行为数据。

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 业务 → 第 4.2 项。

[当前批注原文] 1. 点击指标卡 -> 切换趋势；刷新 -> 重新取数；点击退款记录或快捷入口 -> 进入对应页面。

来源：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 交互 → 第 5.1 项。

- 工作台›；a；a:source-21

- 用户管理›；a；a:source-24

- 主播管理›；a；a:source-27

- 公会管理›；a；a:source-30

- 礼物道具›；a；a:source-33

- 运营配置›；a；a:source-36

- 财务分成›；a；a:source-39

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 刷新数据；button；#refreshBtn

- 实时直播；a；a:source-81

- 内容告警；a；a:source-82

- 举报处理；a；a:source-83

- 主播审核；a；a:source-84

- 新建推送；a；a:source-85

- 配置展示位；a；a:source-86

- ${metric.label}；button；[data-metric="${metric.key}"][aria-label="${metric.label}"]

- 查看被动退款订单 ${item.orderNo}；a；[aria-label="查看被动退款订单 ${item.orderNo}"]


## admin-user-list.html / 用户列表

模块：用户管理；物理页面：liveshow-proto/prototype/pages/admin/user/admin-user-list.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询用户并查看详情、封禁或解封。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第 2.2 项。

[当前批注原文] | 用户信息 | 头像、昵称和全局唯一用户 ID。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第 2.3 项。

[当前批注原文] | 账号状态 | 仅正常、封禁。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第 2.4 项。

[当前批注原文] | 财富等级 | 当前等级；筛选上下限为非负整数且上限不得小于下限。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第 2.5 项。

[当前批注原文] | 累计充值 | 支付成功充值订单实付金额合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第 2.6 项。

[当前批注原文] | 累计消费 | 普通、定制、门票订单消费金币 + 幸运礼物订单净消费金币 + 购买装扮扣减金币；失败、撤销和虚拟金币不计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第 2.7 项。

[当前批注原文] | 金币余额 | 当前真实金币余额；充值退款可使其为负。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第 2.8 项。

[当前批注原文] | 所属公会 | 当前有效关系，无公会显示“-”。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第 2.9 项。

[当前批注原文] | 注册时间 | 首次注册时间；时间筛选首尾均包含。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第 2.10 项。

[当前批注原文] 1. 封禁后立即下线，正在直播时同时关播，未登录账号禁止登录；旧会话与尚未成功的操作拒绝，封禁前已成功的操作保留。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 封禁和解封按服务端成功顺序生效，旧页面提交时核验最新状态；结果未知先查原操作，同次重试不重复处置。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 查询 -> 条件取交集；导出 -> 当前筛选结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 封禁或解封 -> 填写原因并确认 -> 更新并留痕。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 交互 → 第 4.2 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置›；a；a:source-31

- 财务分成›；a；a:source-34

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 输入用户昵称或 ID；input；#userKey

- 输入手机号；input；#phone

- 输入公会名称；input；#guildFilter

- 最低；input；#levelMin

- 最高；input；#levelMax

- dateStart；input；#dateStart

- dateEnd；input；#dateEnd

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status-tab]

- 正常；button；[data-status-tab="normal"]

- 封禁；button；[data-status-tab="banned"]

- 上一页；button；[aria-label="上一页"]

- 1；button；button:source-120

- 下一页；button；[aria-label="下一页"]

- 关闭；button；[data-close="actionOverlay"][aria-label="关闭"]

- 取消；button；[data-close="actionOverlay"]

- 确认；button；#actionSubmit

- 详情；a；a:source-19

- ${user.status === "banned" ? "解封" : "封禁"}；button；[data-action="${user.status === "][data-user="${user.id}"]

- 基础资料；button；[data-detail-tab="profile"]

- 充值流水；button；[data-detail-tab="recharges"]

- 消费流水；button；[data-detail-tab="consumptions"]

- 登录设备；button；[data-detail-tab="devices"]

- 关注 / 粉丝；button；[data-detail-tab="relationships"]

- 违规记录；button；[data-detail-tab="violations"]

- 填写封禁原因；textarea；#banReason


## admin-user-detail.html / 用户详情

模块：用户管理；物理页面：liveshow-proto/prototype/pages/admin/user/admin-user-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员核对单个用户的资料、资产、设备、关系和违规记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 基础资料 | 用户 ID、昵称、手机号、地区、注册时间和账号状态取当前值。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 金币余额 | 当前真实金币余额；负数时禁止消费。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 充值流水 | 充值订单、基础金币、赠送金币、渠道和状态。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 消费流水 | 商品、数量、扣减金币、主播和直播场次，只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 登录设备 | 设备、系统、应用版本、最近登录时间和状态。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 关注 / 粉丝 | 当前有效关系。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第 2.8 项。

[当前批注原文] | 违规记录 | 举报或审核来源、结论、处置和时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第 2.9 项。

[当前批注原文] 1. 解封只恢复登录，不自动恢复直播权限。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 充值退款扣回原订单全部到账金币，但不撤销已完成消费。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 切换 Tab -> 加载明细；账号处置 -> 填写原因并确认 -> 更新并留痕。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置›；a；a:source-31

- 财务分成›；a；a:source-34

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回用户列表；a；a:source-53

- 消费流水；button；[data-tab="consumptions"]

- 充值流水；button；[data-tab="recharges"]

- 账号违规记录；button；[data-tab="violations"]

- 粉丝；button；[data-tab="followers"]

- 关注；button；[data-tab="following"]

- 关闭；button；[data-close="actionOverlay"][aria-label="关闭"]

- 取消；button；[data-close="actionOverlay"]

- 确认；button；#actionSubmit

- ${user.status === "banned" ? "解封" : "封禁"}；button；[data-action="${user.status === "]

- banReason；textarea；#banReason


## admin-host-list.html / 主播列表

模块：主播管理；物理页面：liveshow-proto/prototype/pages/admin/host/admin-host-list.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询主播并管理账号、直播权限和公会管理权限。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第 2.2 项。

[当前批注原文] | 主播 / 公会 | 主播身份来自认证通过；公会为当前有效关系。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第 2.3 项。

[当前批注原文] | 账号状态 | 仅正常、封禁，独立于直播权限。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第 2.4 项。

[当前批注原文] | 开播权限 | 最终权限 = 账号可用且公会有效且认证通过且平台开启且公会开启。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第 2.5 项。

[当前批注原文] | 金币收益 | 普通、定制和门票按实际消费；幸运礼物按礼物价值 × 配置比例；虚拟金币不计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第 2.6 项。

[当前批注原文] | 违规次数 | 已确认违规记录数，不含不成立或已作废。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 平台关闭直播权限时立即关播并禁止再次开播；开播请求在服务端创建场次时重验平台、公会权限，关闭先生效则拒绝创建，创建先成功再关闭则立即关播。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 直播权限关闭时，公会管理权限同步关闭且不可开启；重新开启直播权限后，公会管理权限需单独开启。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 锁定期间公会设置跟随平台且不可改；解锁后恢复锁定前设置并重算权限；最终权限变为关闭时立即结束当前场次，恢复开启仅允许后续开播，不自动重建场次。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 变更权限、警告、封禁或解封 -> 填写原因并确认 -> 记录前后值、操作人和时间；导出当前筛选结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理⌄；button；button:source-22

- 主播审核；a；a:source-26

- 主播列表；a；a:source-27

- 直播场次；a；a:source-28

- 内容审核；a；a:source-29

- 举报处理；a；a:source-30

- 公会管理›；a；a:source-31

- 礼物道具›；a；a:source-34

- 运营配置›；a；a:source-37

- 财务分成›；a；a:source-40

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 导出；button；#exportBtn

- 输入主播昵称或 ID；input；#hostKey

- 输入公会昵称或 ID；input；#guild

- 全部状态 正常 已封禁；select；#accountStatus

- 全部状态 已开通 已关闭；select；#permission

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status-tab]

- 直播中；button；[data-status-tab="live"]

- 未开播；button；[data-status-tab="offline"]

- ‹；button；button:source-120

- 1；button；button:source-121

- ›；button；button:source-122

- ×；button；[data-close="actionOverlay"]

- 取消；button；[data-close="actionOverlay"]

- 确认；button；#actionSubmit

- 详情；a；a:source-18

- 更多；button；[data-more="${host.id}"]

- 直播权限；button；[data-action="permission"][data-host="${host.id}"]

- 警告；button；[data-action="warn"][data-host="${host.id}"]

- platformPermission；input；#platformPermission

- platformLock；input；#platformLock

- permissionReason；textarea；#permissionReason

- warnReason；textarea；#warnReason

- banReason；textarea；#banReason

- unbanReason；textarea；#unbanReason


## admin-host-detail.html / 主播详情

模块：主播管理；物理页面：liveshow-proto/prototype/pages/admin/host/admin-host-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看主播身份、直播、收益、粉丝团和违规信息并执行处置。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 平台直播权限 | 平台控制项；关闭即结束当前直播。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 公会管理权限 | 关闭后公会不可修改；锁定期间保留公会原设置。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 直播记录 | 每次开播生成独立场次并保留房型、时长、消费、处置和收益。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 收益 | 普通、定制、门票按实际消费；幸运礼物 = 礼物价值 × 配置比例，默认 1%。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 违规记录 | 已确认处置及时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 封禁账号与关闭直播权限独立；解封不恢复直播权限。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 直播权限关闭时，公会管理权限同步关闭且不可开启；重新开启直播权限后，公会管理权限需单独开启。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 切换 Tab -> 加载记录；权限或账号处置 -> 填写原因并确认 -> 更新并留痕。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-20

- 主播管理⌄；button；button:source-23

- 主播审核；a；a:source-27

- 主播列表；a；a:source-28

- 直播场次；a；a:source-29

- 内容审核；a；a:source-30

- 举报处理；a；a:source-31

- 公会管理›；a；a:source-32

- 礼物道具›；a；a:source-35

- 运营配置›；a；a:source-38

- 财务分成›；a；a:source-41

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回主播列表；a；a:source-60

- 直播记录；button；[data-tab="lives"]

- 认证资料；button；[data-tab="cert"]

- 粉丝团；button；[data-tab="fanClub"]

- 直播间违规记录；button；[data-tab="violations"]

- ×；button；[data-close="actionOverlay"]

- 取消；button；[data-close="actionOverlay"]

- 确认；button；#actionSubmit

- 直播权限；input；[data-permission-toggle="live"][aria-label="直播权限"]

- 公会管理权限；input；[data-permission-toggle="guild"][aria-label="公会管理权限"]

- permissionReason；textarea；#permissionReason

- banReason；textarea；#banReason

- unbanReason；textarea；#unbanReason


## admin-host-review.html / 主播审核

模块：主播管理；物理页面：liveshow-proto/prototype/pages/admin/host/admin-host-review.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询公会初审通过后提交的平台主播认证申请。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第 2.2 项。

[当前批注原文] | 申请单号 | 每次提交生成唯一单号；重新申请生成新单。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第 2.3 项。

[当前批注原文] | 主播信息 | 通过前仍为用户。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第 2.4 项。

[当前批注原文] | 公会信息 | 本次申请目标公会及 ID。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第 2.5 项。

[当前批注原文] | 认证状态 | 待审核、已通过、已驳回、已失效；后三者为终态。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第 2.6 项。

[当前批注原文] | 提交时间 | 公会初审通过并提交平台的时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第 2.7 项。

[当前批注原文] | 失效原因 / 时间 | 已失效时在详情展示申请公会已停用及失效时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 平台通过前无主播身份；公会或平台驳回后本次申请单结束。用户修改材料并重新申请时生成新单，须由公会重新审核，通过后才提交平台；旧单结果只读保留，不继承到新单。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 公会停用时，该公会在公会初审或平台终审仍待审核的入会申请均自动变为已失效；本列表仅展示已提交平台的申请。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 状态、主播和公会筛选取交集；详情 -> 核验材料并处理。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理⌄；button；button:source-22

- 主播审核；a；a:source-26

- 主播列表；a；a:source-27

- 直播场次；a；a:source-28

- 内容审核；a；a:source-29

- 举报处理；a；a:source-30

- 公会管理›；a；a:source-31

- 礼物道具›；a；a:source-34

- 运营配置›；a；a:source-37

- 财务分成›；a；a:source-40

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 输入主播昵称或 ID；input；#reviewHost

- 输入公会昵称或 ID；input；#reviewGuild

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status-tab]

- 待审核；button；[data-status-tab="pending"]

- 已通过；button；[data-status-tab="approved"]

- 已驳回；button；[data-status-tab="rejected"]

- 已失效；button；[data-status-tab="invalid"]

- ‹；button；button:source-102

- 1；button；button:source-103

- ›；button；button:source-104

- 详情；a；a:source-15


## admin-host-review-detail.html / 审核详情

模块：主播管理；物理页面：liveshow-proto/prototype/pages/admin/host/admin-host-review-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员核验身份材料并完成主播认证终审。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 申请单 / 申请人 | 只读，与列表所选申请一致。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 认证材料 | 证件、实名、年龄和公会初审信息，按申请保留快照。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 审核结果 | 仅通过、驳回。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 直播权限 | 通过时设置平台权限初始值。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 公会管理权限 | 通过时设置公会是否可管理。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 驳回原因 | 驳回时必填并通知申请人。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 通过后加入申请公会并获得主播身份；开播仍需满足账号、公会和双重权限。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 关闭直播权限时，公会管理权限同步关闭且不可开启；重新开启直播权限后，公会管理权限需单独开启。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 公会停用时，公会初审和平台终审待审核的入会申请均失效；记录原因“申请公会已停用”及失效时间，旧单只读。用户可向其他启用公会提交新申请。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 仅待审核且公会仍启用可处理；提交时再次校验公会状态。已失效不可通过或驳回。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-20

- 主播管理⌄；button；button:source-23

- 主播审核；a；a:source-27

- 主播列表；a；a:source-28

- 直播场次；a；a:source-29

- 内容审核；a；a:source-30

- 举报处理；a；a:source-31

- 公会管理›；a；a:source-32

- 礼物道具›；a；a:source-35

- 运营配置›；a；a:source-38

- 财务分成›；a；a:source-41

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回主播审核；a；a:source-60

- 关闭；button；[data-close="auditOverlay"][aria-label="关闭"]

- auditResult；input；[name="auditResult"]

- auditResult；input；[name="auditResult"]

- livePermission；input；#livePermission

- permissionLock；input；#permissionLock

- 填写驳回原因；textarea；#rejectReason

- 取消；button；[data-close="auditOverlay"]

- 确认；button；button:source-115


## admin-live-management.html / 直播场次

模块：主播管理；物理页面：liveshow-proto/prototype/pages/admin/host/admin-live-management.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询直播中和已结束场次并执行处置。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第 2.2 项。

[当前批注原文] | 直播场次 ID | 每次开播唯一；主播直播间 ID 长期不变。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第 2.3 项。

[当前批注原文] | 房型 | 普通、密码、门票，取开播时快照。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第 2.4 项。

[当前批注原文] | 观众人数 | 本场次成功进入的去重非运营账号用户数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第 2.5 项。

[当前批注原文] | 消费金币 | 本场普通、定制、门票订单消费金币 + 幸运礼物订单净消费金币；运营账号及虚拟金币不计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第 2.6 项。

[当前批注原文] | 直播时长 | 已结束 = 结束时间 - 开播时间；直播中 = 当前时间 - 开播时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第 2.7 项。

[当前批注原文] | 收礼数量 | 非运营账号成功赠送数量合计；连送逐个计数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第 2.8 项。

[当前批注原文] | 主播收益 | 普通、定制、门票按实际消费；幸运礼物按礼物价值 × 配置比例；运营账号及虚拟金币不计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第 2.9 项。

[当前批注原文] 1. 结束后保留消息、消费、处置和收益，历史场次不可重开。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 条件取交集；警告、关播均须选择启用的违规类型并填写处置原因；警告 -> 直播继续；关播 -> 立即结束当前场次。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 确认处置后，将违规类型、处置类型、原因和时间写入主播详情的直播间违规记录，并计入违规次数；不区分举报与后台直接处置。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 交互 → 第 4.2 项。

- 用户管理›；a；a:source-19

- 主播管理⌄；button；button:source-22

- 主播审核；a；a:source-26

- 主播列表；a；a:source-27

- 直播场次；a；a:source-28

- 内容审核；a；a:source-29

- 举报处理；a；a:source-30

- 公会管理›；a；a:source-31

- 礼物道具›；a；a:source-34

- 运营配置›；a；a:source-37

- 财务分成›；a；a:source-40

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 输入主播昵称或 ID；input；#roomKey

- 输入场次 ID；input；#sessionKey

- 全部房型 普通房 密码房 门票房；select；#roomType

- startDate；input；#startDate

- endDate；input；#endDate

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status-tab]

- 直播中；button；[data-status-tab="live"]

- 已结束；button；[data-status-tab="ended"]

- ‹；button；button:source-99

- 1；button；button:source-100

- ›；button；button:source-101

- ×；button；[data-close="actionOverlay"]

- 请选择违规类型；select；#actionViolationType

- actionReason；textarea；#actionReason

- 取消；button；[data-close="actionOverlay"]

- 确认；button；button:source-120

- 查看；a；a:source-20


## admin-live-detail.html / 直播详情

模块：主播管理；物理页面：liveshow-proto/prototype/pages/admin/host/admin-live-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看单场直播画面、场次数据并即时处置。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 场次信息 | 场次 ID、主播、房型、标题和时间取本场快照。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 观众人数 | 本场进入直播间的去重用户数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 金币收益 | 本场普通、定制、门票订单消费金币 + 幸运礼物订单净消费金币；虚拟金币不计。该字段是用户实际消费，不是主播结算收益。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 收礼数量 | 本场成功送出的礼物数量合计；门票不计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 直播状态 | 直播中、已结束；已结束只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 警告不改状态；关播只结束本场；关闭直播权限在举报处置或主播权限中执行。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 警告或关播 -> 选择启用的违规类型并填写原因 -> 通知主播，写入直播间违规记录并计入违规次数；已结束时无即时处置。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-20

- 主播管理⌄；button；button:source-23

- 主播审核；a；a:source-27

- 主播列表；a；a:source-28

- 直播场次；a；a:source-29

- 内容审核；a；a:source-30

- 举报处理；a；a:source-31

- 公会管理›；a；a:source-32

- 礼物道具›；a；a:source-35

- 运营配置›；a；a:source-38

- 财务分成›；a；a:source-41

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回直播场次；a；a:source-60

- ×；button；[data-close="actionOverlay"]

- 请选择违规类型；select；#actionViolationType

- actionReason；textarea；#actionReason

- 取消；button；[data-close="actionOverlay"]

- 确认；button；button:source-90


## admin-content-audit.html / 内容审核

模块：主播管理；物理页面：liveshow-proto/prototype/pages/admin/content/admin-content-audit.html；执行视角：平台管理员。

[当前批注原文] 平台管理员处理自动审核产生的直播内容告警。

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第 2.2 项。

[当前批注原文] | 审核单号 | 每条机审告警唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第 2.3 项。

[当前批注原文] | 命中类型 / 风险等级 | 机审结果，仅供人工判断，不直接处罚。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第 2.4 项。

[当前批注原文] | 告警截图 | 命中时证据快照。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第 2.5 项。

[当前批注原文] | 审核状态 | 待处理、人工复审中、已忽略、已处置。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第 2.6 项。

[当前批注原文] | 处置结果 | 未处理为“-”；处理后为最终动作。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 忽略表示误报；转人工复审保持处理中；其他动作按选择结果执行。

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 快捷忽略 -> 完成告警；处理 -> 选择动作并填写原因 -> 更新状态和记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理⌄；button；button:source-22

- 主播审核；a；a:source-26

- 主播列表；a；a:source-27

- 直播场次；a；a:source-28

- 内容审核；a；a:source-29

- 举报处理；a；a:source-30

- 公会管理›；a；a:source-31

- 礼物道具›；a；a:source-34

- 运营配置›；a；a:source-37

- 财务分成›；a；a:source-40

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 输入直播场次 ID；input；#sessionKey

- 输入主播 ID 或昵称；input；#hostKey

- 全部类型 疑似站外引流 敏感词命中 画面疑似违规 站外联系方式 疑似低俗内容；select；#hitType

- 全部等级 高风险 中风险 低风险；select；#riskLevel

- startDate；input；#startDate

- endDate；input；#endDate

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status-tab]

- 待处理；button；[data-status-tab="pending"]

- 人工复审中；button；[data-status-tab="reviewing"]

- 已忽略；button；[data-status-tab="ignored"]

- 已处置；button；[data-status-tab="resolved"]

- ‹；button；button:source-130

- 1；button；button:source-131

- ›；button；button:source-132

- ×；button；[data-close="reviewOverlay"]

- 误报 违规成立 轻微违规；select；#reviewResult

- 忽略 转人工复审 警告 强制关播 封禁 内容下架；select；#reviewAction

- reviewReason；textarea；#reviewReason

- 取消；button；[data-close="reviewOverlay"]

- 确认；button；button:source-161

- 详情；a；a:source-18

- 忽略；button；[data-quick="忽略"][data-id="${item.auditNo}"]

- ${item.status === "reviewing" ? "继续复审" : "处理"}；button；[data-review="${item.auditNo}"]


## admin-content-audit-detail.html / 内容审核详情

模块：主播管理；物理页面：liveshow-proto/prototype/pages/admin/content/admin-content-audit-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员核对告警材料并提交人工复审结论。

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 基础信息 | 审核单、场次、主播、命中类型、风险和时间只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 告警材料 | 机审截图或视频，处理后保留。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 处置类型 | 转人工复审、忽略及页面提供的处置项。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 处置原因 | 提交时必填，同时保存审核人和时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 忽略不改变直播或账号；已忽略、已处置为终态，复审中可继续处理。

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 提交 -> 校验动作和原因 -> 执行并固化复审记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理⌄；button；button:source-22

- 主播审核；a；a:source-26

- 主播列表；a；a:source-27

- 直播场次；a；a:source-28

- 内容审核；a；a:source-29

- 举报处理；a；a:source-30

- 公会管理›；a；a:source-31

- 礼物道具›；a；a:source-34

- 运营配置›；a；a:source-37

- 财务分成›；a；a:source-40

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回内容审核；a；a:source-59

- 告警材料；button；[data-tab="materials"]

- 复审与处置记录；button；[data-tab="review"]

- ×；button；[data-close="reviewOverlay"]

- 误报 违规成立 轻微违规；select；#reviewResult

- 忽略 转人工复审 警告 强制关播 封禁 内容下架；select；#reviewAction

- reviewReason；textarea；#reviewReason

- 取消；button；[data-close="reviewOverlay"]

- 确认；button；button:source-103

- 忽略；button；#ignoreBtn

- ${item.status === "reviewing" ? "继续复审" : "处理"}；button；#reviewBtn


## admin-account-violation.html / 账号违规

模块：举报处理；物理页面：liveshow-proto/prototype/pages/admin/content/admin-account-violation.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询用户或主播账号举报工单。

来源：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第 2.2 项。

[当前批注原文] | 被举报账号 | 昵称、账号 ID 和类型。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第 2.3 项。

[当前批注原文] | 举报类型 | 提交时快照；配置变更不改历史。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第 2.4 项。

[当前批注原文] | 账号状态 | 当前正常或封禁。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第 2.5 项。

[当前批注原文] | 处理状态 | 待处理、已处理；每单只处理一次。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第 2.6 项。

[当前批注原文] | 提交时间 | 工单生成时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 举报不直接改变账号；处置仅不处置或封禁账号。

来源：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 多次举报同一账号分别生成工单与证据，在后台关联展示；每张工单只处理一次，已封禁的账号不得因其他工单再次执行封禁。

来源：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 查询 -> 条件取交集；查看 -> 进入详情处理或查看结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；button；button:source-22

- 主播审核；a；a:source-26

- 主播列表；a；a:source-27

- 直播场次；a；a:source-28

- 内容审核；a；a:source-29

- 举报处理›；button；[data-menu="举报处理"]

- 公会管理›；a；a:source-33

- 礼物道具›；a；a:source-36

- 运营配置›；a；a:source-39

- 财务分成›；a；a:source-42

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 输入账号昵称或 ID；input；#accountKey

- 全部类型；select；#reportType

- startDate；input；#startDate

- endDate；input；#endDate

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status-tab]

- 待处理；button；[data-status-tab="pending"]

- 已处理；button；[data-status-tab="resolved"]

- ‹；button；button:source-111

- 1；button；button:source-112

- ›；button；button:source-113

- 查看；a；a:source-14


## admin-report-handling.html / 直播间违规

模块：举报处理；物理页面：liveshow-proto/prototype/pages/admin/content/admin-report-handling.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询直播场次举报工单。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第 2.2 项。

[当前批注原文] | 直播场次 ID | 关联被举报的单次场次。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第 2.3 项。

[当前批注原文] | 举报类型 | 提交时快照。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第 2.4 项。

[当前批注原文] | 直播状态 | 直播中、已结束。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第 2.5 项。

[当前批注原文] | 处理状态 | 待处理、已处理。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第 2.6 项。

[当前批注原文] | 提交时间 | 用户在直播中提交举报的时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 直播举报入口仅在直播中开放；场次结束后仍可处理，但不可强制关播。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查看 -> 进入详情处理或查看结果；已处理只读。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理⌄；button；button:source-22

- 主播审核；a；a:source-26

- 主播列表；a；a:source-27

- 直播场次；a；a:source-28

- 内容审核；a；a:source-29

- 举报处理；a；a:source-30

- 公会管理›；a；a:source-31

- 礼物道具›；a；a:source-34

- 运营配置›；a；a:source-37

- 财务分成›；a；a:source-40

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 输入场次 ID、主播昵称或 ID；input；#targetKey

- 全部类型；select；#reportType

- startDate；input；#startDate

- endDate；input；#endDate

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 待处理；button；[data-status-tab="pending"]

- 已处理；button；[data-status-tab="resolved"]

- ‹；button；button:source-108

- 1；button；button:source-109

- ›；button；button:source-110

- 查看；a；a:source-14


## admin-report-detail.html / 举报详情

模块：举报处理；物理页面：liveshow-proto/prototype/pages/admin/content/admin-report-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员核对举报对象、说明和证据并提交一次性处置。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 举报对象 | 账号举报关联账号；直播举报关联场次和主播。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 内容 / 证据 | 用户提交快照，处理后保留。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 处置类型 | 账号：不处置、封禁账号；直播：不处置、警告、强制关播、关闭直播权限、封禁账号。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 处置原因 | 执行处罚时必填并写入日志。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 通知 | 按结果通知举报人；直播处罚同时通知主播。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 警告继续直播；关播只结束本场；关闭直播权限同时关播并阻止再开播。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 直播已结束时强制关播不可选，警告仅发送主播通知；封禁账号立即下线并禁止登录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 机审、直播举报和账号举报各留独立记录并关联同一对象；一张工单处置后其他工单仍须分别审结，已无法重复执行的关播、封禁操作不可选，通知按各工单实际结果发送。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 处理 -> 选择合法处置并填写原因 -> 执行、通知并置为已处理；终态不可重复提交。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-20

- 主播管理⌄；button；button:source-23

- 主播审核；a；a:source-27

- 主播列表；a；a:source-28

- 直播场次；a；a:source-29

- 内容审核；a；a:source-30

- 举报处理；a；a:source-31

- 公会管理›；a；a:source-32

- 礼物道具›；a；a:source-35

- 运营配置›；a；a:source-38

- 财务分成›；a；a:source-41

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- backLink；a；#backLink

- ×；button；[data-close="processOverlay"]

- 请选择；select；#processAction

- processReason；textarea；#processReason

- 取消；button；[data-close="processOverlay"]

- 确认；button；button:source-97


## admin-violation-types.html / 违规类型

模块：举报处理；物理页面：liveshow-proto/prototype/pages/admin/content/admin-violation-types.html；执行视角：平台管理员。

[当前批注原文] 平台管理员维护用户举报入口和后台筛选共用的违规类型。

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第 2.2 项。

[当前批注原文] | 类型 ID | 系统生成，全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第 2.3 项。

[当前批注原文] | 排序 | 正整数，数值越小越靠前。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第 2.4 项。

[当前批注原文] | 多语言名称 | 列表中文，用户端按语言展示。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第 2.5 项。

[当前批注原文] | 类型属性 | 系统预置、自定义；预置不可删除。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第 2.6 项。

[当前批注原文] | 状态 | 预置固定启用；自定义可启停。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 停用或删除后不用于新举报，历史保留提交时名称。

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 上下移 -> 更新排序；删除自定义类型 -> 确认后移除；编辑 -> 进入详情。

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 交互 → 第 4.1 项。

- 新增违规类型；a；a:source-32

- ×；button；[data-close="deleteOverlay"]

- 取消；button；[data-close="deleteOverlay"]

- 确认删除；button；button:source-65

- 上移 ${item.name}；button；[aria-label="上移 ${item.name}"][data-move="-1"][data-id="${item.id}"]

- 下移 ${item.name}；button；[aria-label="下移 ${item.name}"][data-move="1"][data-id="${item.id}"]

- 编辑；a；a:source-17


## admin-violation-type-detail.html / 违规类型编辑

模块：举报处理；物理页面：liveshow-proto/prototype/pages/admin/content/admin-violation-type-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员新增或编辑违规类型。

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 类型 ID | 新建系统生成，编辑只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 四语名称 | 中文、英语、印尼语、马来语均必填，同语言不可重复。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 排序 | 必填正整数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 类型属性 | 创建后不可切换预置 / 自定义。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 状态 | 预置固定启用，自定义可调。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 保存 -> 校验四语、唯一性和排序 -> 用于新举报及筛选。

来源：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 交互 → 第 3.1 项。

- ‹ 返回违规类型；a；a:source-29

- typeNameZh；input；#typeNameZh

- typeNameEn；input；#typeNameEn

- typeNameId；input；#typeNameId

- typeNameMs；input；#typeNameMs

- sort；input；#sort

- enabled；input；#enabled

- 取消；a；a:source-67

- 保存；button；button:source-68


## admin-guild-list.html / 公会列表

模块：公会管理；物理页面：liveshow-proto/prototype/pages/admin/guild/admin-guild-list.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询、新建、启停公会。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第 2.2 项。

[当前批注原文] | 公会信息 | 全局唯一 ID、当前名称和 Logo。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第 2.3 项。

[当前批注原文] | 公会长 | 昵称和管理账号。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第 2.4 项。

[当前批注原文] | 主播人数 | 当前公会有效主播关系去重计数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第 2.5 项。

[当前批注原文] | 公会状态 | 启用、停用。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 新建 -> 详情编辑态；启用或停用 -> 校验并确认 -> 更新公会状态。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 交互 → 第 3.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理⌄；button；button:source-25

- 公会列表；a；a:source-29

- 礼物道具›；a；a:source-30

- 运营配置›；a；a:source-33

- 财务分成›；a；a:source-36

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 新建公会；button；#newGuildBtn

- 输入公会 ID；input；#guildId

- 输入公会名称；input；#guildName

- 输入公会长昵称或账号；input；#guildLeader

- guildStart；input；#guildStart

- guildEnd；input；#guildEnd

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status-tab]

- 正常；button；[data-status-tab="enabled"]

- 停用；button；[data-status-tab="disabled"]

- ‹；button；button:source-106

- 1；button；button:source-107

- ›；button；button:source-108

- ×；button；[data-close="guildActionOverlay"]

- 取消；button；[data-close="guildActionOverlay"]

- 确认；button；#guildActionSubmit

- 详情；a；a:source-12

- 基础信息；button；[data-tab="profile"]

- 主播列表；button；[data-tab="hosts"]

- 收益台账；button；[data-tab="income"]

- 分成记录；button；[data-tab="shares"]

- 分成记录；button；[data-tab="settlements"]


## admin-guild-detail.html / 公会详情

模块：公会管理；物理页面：liveshow-proto/prototype/pages/admin/guild/admin-guild-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看或编辑公会资料、主播和公会长账号。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 公会 ID | 系统生成，创建后不可改。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 名称 / Logo / 简介 | 名称和 Logo 必填。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 公会长 / 管理账号 | 新建必填；管理账号全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 公会长账号状态 | 启用、停用；与公会状态分别保存。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 初始密码 | 仅新建必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种；重置密码使用相同规则，保存后立即生效。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 主播列表 | 仅展示当前公会的主播。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第 2.8 项。

[当前批注原文] | 累计收益 | 旗下所有主播的收益汇总。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第 2.9 项。

[当前批注原文] 1. 公会仅管理本公会主播，平台权限优先。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 停用时，该公会处于公会初审或平台终审待审核的入会申请均转已失效；原因“申请公会已停用”，记录失效时间，恢复后不继续旧单。退会待审申请保留，恢复后由有权限公会长继续处理。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 该公会在用户端隐藏，且不可搜索。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 停用公会 → 第 4.1 项。

[当前批注原文] 2. 撤销管理账号对该公会的管理权限。账号仍有其他可管理公会时，可以登录；没有可管理公会时，禁止登录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 停用公会 → 第 4.2 项。

[当前批注原文] 3. 已登录账号当前所选公会被停用时，立即退出至登录页；重新登录时按上述规则判断。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 停用公会 → 第 4.3 项。

[当前批注原文] 4. 该公会下的主播、运营账号不受影响。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 停用公会 → 第 4.4 项。

[当前批注原文] 1. 公会状态与公会长账号状态分别操作；公会恢复后仍按管理账号自身最新状态判断。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 交互 → 第 5.1 项。

[当前批注原文] 2. 资料和管理账号分别保存；重置密码不改账号，但立即使旧会话失效并返回登录页。停用账号亦使旧会话失效；变更前已受理的请求继续处理，新操作拒绝。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 交互 → 第 5.2 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理⌄；button；button:source-25

- 公会列表；a；a:source-29

- 礼物道具›；a；a:source-30

- 运营配置›；a；a:source-33

- 财务分成›；a；a:source-36

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回公会列表；a；a:source-55

- 主播列表；button；[data-tab="hosts"]

- 管理账号；button；[data-tab="account"]

- ×；button；#guildEditorClose

- editGuildName；input；#editGuildName

- guildLogoPreview；button；#guildLogoPreview

- 删除公会 Logo；button；#deleteGuildLogo

- guildLogoFile；input；#guildLogoFile

- editGuildDescription；textarea；#editGuildDescription

- editGuildLeaderName；input；#editGuildLeaderName

- editGuildLeaderAccount；input；#editGuildLeaderAccount

- 至少 8 位；input；#editGuildInitialPassword

- 取消；button；[data-close="guildEditorOverlay"]

- 保存；button；button:source-113

- ×；button；[data-close="guildActionOverlay"]

- 取消；button；[data-close="guildActionOverlay"]

- 确认；button；#guildActionSubmit

- 详情；a；a:source-0

- 公会长账号状态；input；[data-leader-status-toggle][aria-label="公会长账号状态"]

- 编辑；button；[data-leader-action="edit"]

- 重置密码；button；[data-leader-action="password"]

- 编辑；a；a:source-0

- ${guild.status === "enabled" ? "停用公会" : "启用公会"}；button；[data-action="status"]

- leaderNameInput；input；#leaderNameInput

- leaderAccountInput；input；#leaderAccountInput

- 至少 8 位；input；#leaderPasswordInput


## admin-gift-list.html / 普通礼物

模块：礼物道具；物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-gift-list.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询、新增、编辑和上下架普通礼物。

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第 2.2 项。

[当前批注原文] | 礼物 ID | 全局唯一，创建后不可改。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第 2.3 项。

[当前批注原文] | 四语名称 | 中文、英语、印尼语、马来语均必填。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第 2.4 项。

[当前批注原文] | 单价 | 正整数金币，赠送扣减 = 单价 × 数量。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第 2.5 项。

[当前批注原文] | 图标 / 特效 | 图标必填；特效按资源要求上传。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第 2.6 项。

[当前批注原文] | 排序权重 | 整数，数值越大面板越靠前。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第 2.7 项。

[当前批注原文] | 状态 | 上架、下架；普通礼物由平台手动切换。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 主播收益 = 成功赠送实际消费金币；下架只阻止新赠送，历史消费和收益保留。

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 保存 -> 校验必填、ID 和价格 -> 更新列表；上下架或删除 -> 确认后执行。

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具⌄；button；button:source-28

- 普通礼物；a；a:source-32

- 定制礼物；a；a:source-33

- 幸运礼物；a；a:source-34

- 道具配置；a；a:source-35

- 运营配置›；a；a:source-36

- 财务分成›；a；a:source-39

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 新增普通礼物；button；#newGiftBtn

- 输入礼物 ID；input；#giftId

- 输入礼物名称；input；#giftName

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status-tab]

- 上架；button；[data-status-tab="online"]

- 下架；button；[data-status-tab="offline"]

- ‹；button；button:source-94

- 1；button；button:source-95

- ›；button；button:source-96

- ×；button；[data-close="giftEditorOverlay"]

- editIconPreview；button；#editIconPreview

- 删除图标；button；[data-delete-media="icon"][aria-label="删除图标"]

- iconFile；input；#iconFile

- editEffectPreview；button；#editEffectPreview

- 删除特效；button；[data-delete-media="effect"][aria-label="删除特效"]

- effectFile；input；#effectFile

- editGiftId；input；#editGiftId

- nameEn；input；#nameEn

- nameId；input；#nameId

- nameMs；input；#nameMs

- editPrice；input；#editPrice

- editSort；input；#editSort

- editStatus；input；#editStatus

- 取消；button；[data-close="giftEditorOverlay"]

- 保存；button；button:source-146

- ×；button；[data-close="mediaPreviewOverlay"]

- ×；button；[data-close="confirmOverlay"]

- 取消；button；[data-close="confirmOverlay"]

- 确认；button；#confirmSubmit

- ${item.names.id} 上下架状态；input；[data-status-toggle="${item.id}"][aria-label="${item.names.id} 上下架状态"]

- 编辑；a；a:source-16

- 删除；button；[data-action="delete"][data-id="${item.id}"]


## admin-gift-detail.html / 礼物详情

模块：礼物道具；物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-gift-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员新增或编辑普通、定制礼物的名称、资源、价格和状态。

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 礼物 ID | 新建时唯一，编辑时只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 四语名称 | 四项均必填，按客户端语言展示。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 图标 / 特效 | 图标必填；删除素材后保存前须重新上传必填资源。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 单价 | 正整数金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 排序权重 | 整数，数值越大越靠前。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 生效时间 | 仅定制礼物必填，失效时间晚于生效时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第 2.8 项。

[当前批注原文] | 操作记录 | 保存操作类型、说明、操作人和时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第 2.9 项。

[当前批注原文] 1. 定制礼物到时自动生效和失效，可提前下架；普通、定制收益均按实际消费金币 1:1 计入。

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 保存 -> 校验字段和时间 -> 留在当前详情；删除 -> 确认后返回列表。

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具⌄；button；button:source-28

- 普通礼物；a；[data-gift-page="admin-gift-list.html"]

- 定制礼物；a；[data-gift-page="admin-custom-gift.html"]

- 幸运礼物；a；[data-gift-page="admin-lucky-gift-config.html"]

- 道具配置；a；a:source-35

- 运营配置›；a；a:source-36

- 财务分成›；a；a:source-39

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回普通礼物；a；#backLink

- 多语言名称；button；[data-tab="names"]

- 特效信息；button；[data-tab="effect"]

- 操作记录；button；[data-tab="records"]

- ×；button；#editClose

- editGiftId；input；#editGiftId

- nameZh；input；#nameZh

- nameEn；input；#nameEn

- nameId；input；#nameId

- nameMs；input；#nameMs

- editSort；input；#editSort

- editStatus；input；#editStatus

- editIconPreview；button；#editIconPreview

- 删除礼物图标；button；[data-delete-media="icon"][aria-label="删除礼物图标"]

- iconFile；input；#iconFile

- editEffectPreview；button；#editEffectPreview

- 删除礼物特效；button；[data-delete-media="effect"][aria-label="删除礼物特效"]

- effectFile；input；#effectFile

- editPrice；input；#editPrice

- editEffective；input；#editEffective

- editExpired；input；#editExpired

- 取消；button；[data-close="editOverlay"]

- 保存；button；button:source-137

- ×；button；[data-close="mediaPreviewOverlay"]

- ×；button；[data-close="confirmOverlay"]

- 取消；button；[data-close="confirmOverlay"]

- 确认；button；#confirmSubmit

- ${displayName} 上下架状态；input；[data-detail-status-toggle][aria-label="${displayName} 上下架状态"]

- 编辑；a；a:source-0

- 删除；button；[data-action="delete"]


## admin-custom-gift.html / 定制礼物

模块：礼物道具；物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-custom-gift.html；执行视角：平台管理员。

[当前批注原文] 平台管理员维护有投放期限的定制礼物。

来源：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 字段 → 第 2.2 项。

[当前批注原文] | 名称 / 单价 / 资源 / 排序 | 与礼物详情同口径。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 字段 → 第 2.3 项。

[当前批注原文] | 生效 / 失效时间 | 均必填，失效晚于生效；状态按当前时间计算。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 字段 → 第 2.4 项。

[当前批注原文] | 上下架状态 | 未生效、上架中、已下架；提前下架覆盖自动排期。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 到生效时间自动上架，到失效时间自动下架；下架不改历史赠送快照。

来源：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 新增或编辑 -> 礼物详情；提前下架 -> 确认后停止新赠送。

来源：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具⌄；button；button:source-28

- 普通礼物；a；a:source-32

- 定制礼物；a；a:source-33

- 幸运礼物；a；a:source-34

- 道具配置；a；a:source-35

- 运营配置›；a；a:source-36

- 财务分成›；a；a:source-39

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 新增定制礼物；button；#newGiftBtn

- 输入礼物 ID；input；#giftId

- 输入礼物名称；input；#giftName

- giftStart；input；#giftStart

- giftEnd；input；#giftEnd

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status-tab]

- 上架；button；[data-status-tab="online"]

- 下架；button；[data-status-tab="offline"]

- ‹；button；button:source-102

- 1；button；button:source-103

- ›；button；button:source-104

- ×；button；[data-close="giftEditorOverlay"]

- editIconPreview；button；#editIconPreview

- 删除图标；button；[data-delete-media="icon"][aria-label="删除图标"]

- iconFile；input；#iconFile

- editEffectPreview；button；#editEffectPreview

- 删除特效；button；[data-delete-media="effect"][aria-label="删除特效"]

- effectFile；input；#effectFile

- editGiftId；input；#editGiftId

- nameEn；input；#nameEn

- nameId；input；#nameId

- nameMs；input；#nameMs

- editPrice；input；#editPrice

- editSort；input；#editSort

- editStatus；input；#editStatus

- editEffective；input；#editEffective

- editExpired；input；#editExpired

- 取消；button；[data-close="giftEditorOverlay"]

- 保存；button；button:source-159

- ×；button；[data-close="mediaPreviewOverlay"]

- ×；button；[data-close="confirmOverlay"]

- 取消；button；[data-close="confirmOverlay"]

- 确认；button；#confirmSubmit

- ${item.names.id} 上下架状态；input；[data-status-toggle="${item.id}"][aria-label="${item.names.id} 上下架状态"]

- 编辑；a；a:source-18

- 删除；button；[data-action="delete"][data-id="${item.id}"]


## admin-lucky-gift-config.html / 幸运礼物

模块：礼物道具；物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-lucky-gift-config.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询、上下架和维护幸运礼物开奖配置。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第 2.2 项。

[当前批注原文] | 幸运礼物收益比例 | 全部幸运礼物共用；默认 1%，可配置 0% 至 100%。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第 2.3 项。

[当前批注原文] | 单次消耗 | 每次独立开奖对应的礼物价值，不是即时扣款。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第 2.4 项。

[当前批注原文] | 开奖次数 | 单笔礼物包含的独立开奖次数，正整数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第 2.5 项。

[当前批注原文] | 单价 | 单次消耗 × 开奖次数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第 2.6 项。

[当前批注原文] | RTP | Σ（奖励金币 × 中奖概率）/ 单次消耗 × 100%；按概率配置实时计算，结果超过一位小数时向上取整至一位小数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第 2.7 项。

[当前批注原文] | 状态 | 单礼物上下架；功能总开关关闭时全部幸运礼物不可见。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 每次开奖独立；送出扣减礼物价值、返奖增加金币，两条流水使最终余额按净消耗 = 礼物价值－实际返还变化，净消耗为负时余额增加。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 主播收益 = 幸运礼物价值 × 赠送时收益比例，默认 1%，返还结果不影响主播收益；收益记录保存送出时比例快照，修改不重算历史。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 同笔从送出到开奖结束使用送出时已生效的收益比例、概率、奖档及 RTP 校验结果；新配置只用于后续送出。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 业务 → 第 3.3 项。

[当前批注原文] 4. 每次开奖分别留结果，同笔送出与返奖各只记一次；超时按原笔状态只补未完成步骤，不重复扣币、返奖或生成主播收益；下架不改已完成记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 业务 → 第 3.4 项。

[当前批注原文] 1. 点击编辑 -> 比例可输入、按钮变为保存；保存 -> 校验 0% 至 100% -> 对保存后的新赠送生效。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 礼物编辑 -> 进入配置详情；上下架或删除 -> 确认后执行。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 交互 → 第 4.2 项。

- 用户管理›；a；a:source-20

- 主播管理›；a；a:source-23

- 公会管理›；a；a:source-26

- 礼物道具⌄；button；button:source-29

- 普通礼物；a；a:source-33

- 定制礼物；a；a:source-34

- 幸运礼物；a；a:source-35

- 道具配置；a；a:source-36

- 运营配置›；a；a:source-37

- 财务分成›；a；a:source-40

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 新增幸运礼物；button；#newLuckyGiftBtn

- 幸运礼物收益比例；input；#luckyEarningRate

- 编辑；button；#saveLuckyEarningRate

- 输入礼物 ID；input；#giftId

- 输入礼物名称；input；#giftName

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status-tab]

- 上架；button；[data-status-tab="online"]

- 下架；button；[data-status-tab="offline"]

- ‹；button；button:source-106

- 1；button；button:source-107

- ›；button；button:source-108

- 关闭；button；#confirmClose

- 取消；button；#confirmCancel

- 确认；button；#confirmSubmit

- ${item.names.id} 当前${item.status === ；button；[aria-label="${item.names.id} 当前${item.status === "]

- ${item.status === "online" ? "下架" : "上架"}；button；[data-action="status"][data-id="${item.id}"]

- 编辑；a；a:source-19

- 删除；button；[data-action="delete"][data-id="${item.id}"]


## admin-lucky-gift-detail.html / 幸运礼物编辑

模块：礼物道具；物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-lucky-gift-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员配置幸运礼物价格、开奖次数、奖励档位和概率。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 礼物 ID / 四语名称 / 资源 | ID 唯一；四语和图标必填。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 单次消耗 | 单次开奖对应的礼物价值，不在开奖前扣款。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 开奖次数 | 正整数；礼物单价 = 单次消耗 × 开奖次数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 奖励金币 | 每档非负整数，可为 0；档位不可重复。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 中奖概率 | 每档 0% 至 100%，全部档位合计必须等于 100%。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | RTP | Σ（奖励金币 × 概率）/ 单次消耗 × 100%；结果超过一位小数时向上取整至一位小数，保存前自动校验。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 送出与返奖分别留扣减、增加两条流水，最终余额按礼物价值－实际返还变化；净消耗为负时余额增加。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 主播收益使用送出时已生效的全局比例，返奖不影响收益。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 概率合计非 100% 或 RTP 未验证不得生效；同笔开奖使用送出时已生效的奖档、概率及 RTP，后续修改只影响新送出。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 增删档位或修改概率 -> 实时重算 RTP；保存 -> 校验全部公式和必填项 -> 更新配置。

来源：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具⌄；button；button:source-28

- 普通礼物；a；a:source-32

- 定制礼物；a；a:source-33

- 幸运礼物；a；a:source-34

- 道具配置；a；a:source-35

- 运营配置›；a；a:source-36

- 财务分成›；a；a:source-39

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回幸运礼物；a；a:source-58

- 取消；button；#cancelBtn

- 保存；button；button:source-64

- editId；input；#editId

- nameZh；input；#nameZh

- nameEn；input；#nameEn

- nameId；input；#nameId

- nameMs；input；#nameMs

- editSort；input；#editSort

- editStatus；input；#editStatus

- editIconPreview；button；#editIconPreview

- 删除礼物图标；button；[data-delete-media="icon"][aria-label="删除礼物图标"]

- iconFile；input；#iconFile

- editEffectPreview；button；#editEffectPreview

- 删除礼物特效；button；[data-delete-media="effect"][aria-label="删除礼物特效"]

- effectFile；input；#effectFile

- editPrice；input；#editPrice

- editComboCount；input；#editComboCount

- ×；button；[data-close="mediaPreviewOverlay"]


## admin-prop-list.html / 道具配置

模块：礼物道具；物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-prop-list.html；执行视角：平台管理员。

[当前批注原文] 平台管理员按类型查询、新增、编辑和上下架道具。

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第 2.2 项。

[当前批注原文] | 道具类型 | 仅使用 APP 已支持的勋章、气泡、头像框，不支持新增；类型名称支持四语配置。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第 2.3 项。

[当前批注原文] | 道具 ID | 全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第 2.4 项。

[当前批注原文] | 道具名称 | 四语配置，按客户端语言展示。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第 2.5 项。

[当前批注原文] | 单价 | 用户通过金币购买道具时，每件道具扣减的金币数量，必须为正整数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第 2.6 项。

[当前批注原文] | 图标 / 排序 | 图标必填；排序权重越大越靠前。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第 2.7 项。

[当前批注原文] | 上下架状态 | 上架后，用户可通过活动或金币购买获得道具。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第 2.8 项。

[当前批注原文] | 可佩戴期限 | 获得道具用户期限内可佩戴，过期后不可佩戴，用户端显示已过期，修改配置只对未来用户生效。默认当天至当天后第 30 天；不限表示永久。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第 2.9 项。

[当前批注原文] 1. 上下架仅控制能否获得；下架不影响已获得道具。

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 当前日期处于可佩戴期限内才可佩戴；过期后不可佩戴，用户端显示已过期。

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 类型 Tab -> 切换列表；新增或编辑 -> 详情；删除道具 -> 校验引用后确认。

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-21

- 主播管理›；a；a:source-24

- 公会管理›；a；a:source-27

- 礼物道具⌄；button；button:source-30

- 普通礼物；a；a:source-34

- 定制礼物；a；a:source-35

- 幸运礼物；a；a:source-36

- 道具配置；a；a:source-37

- 运营配置›；a；a:source-38

- 财务分成›；a；a:source-41

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 新增道具；button；#newPropBtn

- 输入道具 ID；input；#propId

- 输入道具名称；input；#propName

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status-tab]

- 上架；button；[data-status-tab="online"]

- 下架；button；[data-status-tab="offline"]

- ‹；button；button:source-102

- 1；button；button:source-103

- ›；button；button:source-104

- ×；button；[data-close="typeEditorOverlay"]

- typeNameZh；input；#typeNameZh

- typeNameEn；input；#typeNameEn

- typeNameId；input；#typeNameId

- typeNameMs；input；#typeNameMs

- 取消；button；[data-close="typeEditorOverlay"]

- 保存；button；button:source-129

- ×；button；[data-close="editorOverlay"]

- editIconPreview；button；#editIconPreview

- 删除图标；button；[data-delete-media="icon"][aria-label="删除图标"]

- iconFile；input；#iconFile

- editMaterialPreview；button；#editMaterialPreview

- 删除素材；button；[data-delete-media="material"][aria-label="删除素材"]

- materialFile；input；#materialFile

- editId；input；#editId

- nameZh；input；#nameZh

- nameEn；input；#nameEn

- nameId；input；#nameId

- nameMs；input；#nameMs

- 勋章 气泡 头像框；select；#editType

- editSort；input；#editSort

- editStatus；input；#editStatus

- --→--；button；[data-range-trigger]

- 上一个月；button；[data-range-prev][aria-label="上一个月"]

- 下一个月；button；[data-range-next][aria-label="下一个月"]

- editWearableStart；input；#editWearableStart

- editWearableEnd；input；#editWearableEnd

- editWearableUnlimited；input；#editWearableUnlimited

- editPrice；input；#editPrice

- 取消；button；[data-close="editorOverlay"]

- 保存；button；button:source-207

- ×；button；[data-close="mediaPreviewOverlay"]

- ×；button；[data-close="confirmOverlay"]

- 取消；button；[data-close="confirmOverlay"]

- 确认；button；#confirmSubmit

- ${type.name}；button；[data-type-tab="${type.key}"]

- 修改${type.name}；button；[data-edit-type="${type.key}"][aria-label="修改${type.name}"]

- ${item.names.zh || item.names.id} 上下架状态；input；[data-status-toggle="${item.id}"][aria-label="${item.names.zh || item.names.id} 上下架状态"]

- 编辑；a；a:source-16

- 删除；button；[data-action="delete"][data-id="${item.id}"]


## admin-prop-detail.html / 道具详情

模块：礼物道具；物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-prop-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员新增或编辑道具名称、类型、资源和状态。

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 道具 ID | 新建唯一，编辑只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 四语名称 | 全部必填。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 道具类型 | 只能选择 APP 已支持的固定类型。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 单价 | 用户通过金币购买道具时，每件道具扣减的金币数量，必须为正整数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 图标 / 素材 | 均必填，符合对应资源格式。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 排序权重 | 整数，数值越大越靠前。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第 2.8 项。

[当前批注原文] | 上下架状态 | 上架后，用户可通过活动或金币购买获得道具。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第 2.9 项。

[当前批注原文] | 可佩戴期限 | 获得道具用户期限内可佩戴，过期后不可佩戴，用户端显示已过期，修改配置只对未来用户生效。默认当天至当天后第 30 天；开始日期不能早于当天，结束日期必须晚于开始日期；不限表示永久。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第 2.10 项。

[当前批注原文] | 操作记录 | 保存变更说明、操作人和时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第 2.11 项。

[当前批注原文] 1. 已获得道具仅在可佩戴期限内可佩戴；过期后不可佩戴，用户端显示已过期。

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 保存 -> 校验字段、资源和可佩戴期限 -> 留在详情并追加操作记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-20

- 主播管理›；a；a:source-23

- 公会管理›；a；a:source-26

- 礼物道具⌄；button；button:source-29

- 普通礼物；a；a:source-33

- 定制礼物；a；a:source-34

- 幸运礼物；a；a:source-35

- 道具配置；a；a:source-36

- 运营配置›；a；a:source-37

- 财务分成›；a；a:source-40

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回道具配置；a；a:source-59

- 多语言名称；button；[data-tab="names"]

- 资源信息；button；[data-tab="resources"]

- 操作记录；button；[data-tab="records"]

- 取消；button；#cancelBtn

- 保存；button；button:source-80

- editId；input；#editId

- nameZh；input；#nameZh

- nameEn；input；#nameEn

- nameId；input；#nameId

- nameMs；input；#nameMs

- editType；select；#editType

- editSort；input；#editSort

- editStatus；input；#editStatus

- --→--；button；[data-range-trigger]

- 上一个月；button；[data-range-prev][aria-label="上一个月"]

- 下一个月；button；[data-range-next][aria-label="下一个月"]

- editWearableStart；input；#editWearableStart

- editWearableEnd；input；#editWearableEnd

- editWearableUnlimited；input；#editWearableUnlimited

- editPrice；input；#editPrice

- editIconPreview；button；#editIconPreview

- 删除道具图标；button；[data-delete-media="icon"][aria-label="删除道具图标"]

- iconFile；input；#iconFile

- editMaterialPreview；button；#editMaterialPreview

- 删除道具素材；button；[data-delete-media="material"][aria-label="删除道具素材"]

- materialFile；input；#materialFile

- ×；button；[data-close="mediaPreviewOverlay"]

- ×；button；[data-close="confirmOverlay"]

- 取消；button；[data-close="confirmOverlay"]

- 确认；button；#confirmSubmit

- ${item.names.zh || item.names.id} 上下架状态；input；[data-detail-status-toggle][aria-label="${item.names.zh || item.names.id} 上下架状态"]

- 编辑；a；a:source-0

- 删除；button；#deleteBtn


## admin-gift-send-count-rules.html / 购买份数配置

模块：礼物道具；物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-gift-send-count-rules.html；执行视角：平台管理员。

[当前批注原文] 平台管理员维护礼物面板的可选赠送数量及默认数量。

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第 2.2 项。

[当前批注原文] | 规则 ID | 系统生成，全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第 2.3 项。

[当前批注原文] | 赠送数量 | 一条规则包含多个互不重复的正整数，按配置顺序展示。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第 2.4 项。

[当前批注原文] | 默认数量 | 必须属于当前赠送数量列表。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第 2.5 项。

[当前批注原文] | 适用礼物 | 每个礼物只能关联一条启用规则。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第 2.6 项。

[当前批注原文] | 状态 | 启用、停用。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 礼物关联启用规则时，客户端初始选中该规则的默认数量；无启用规则时仅支持 ×1。提交时按最新规则重验，规则停用后旧面板选了多份须提示重选，不自动改为 ×1 或扣币；已完成赠送不变。

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 启用 -> 校验礼物冲突；编辑 -> 进入详情。

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-18

- 主播管理›；a；a:source-21

- 公会管理›；a；a:source-24

- 礼物道具⌄；button；button:source-27

- 普通礼物；a；a:source-31

- 定制礼物；a；a:source-32

- 幸运礼物；a；a:source-33

- 道具配置；a；a:source-34

- 购买份数配置；a；a:source-35

- 运营配置›；a；a:source-36

- 财务分成›；a；a:source-39

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 新建规则；a；a:source-61

- 输入规则ID；input；#keyword

- 全部类型 普通礼物 定制礼物 幸运礼物；select；#giftType

- 全部状态 启用 停用；select；#ruleStatus

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- ‹；button；button:source-101

- 1；button；button:source-102

- ›；button；button:source-103

- 编辑；a；a:source-10


## admin-gift-send-count-rule-detail.html / 购买份数配置详情

模块：礼物道具；物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-gift-send-count-rule-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员新增或编辑赠送数量、默认数量及适用礼物。

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 赠送数量 | 至少 1 个，均为互不重复的正整数，支持拖动排序。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 默认数量 | 从当前赠送数量列表中选择，必填。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 适用礼物 | 按礼物类型筛选和全选；至少 1 个；每个礼物只能关联一条启用规则。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 状态 | 启用前执行冲突校验。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 添加、删除或拖动数量 -> 更新数量列表及默认数量选项；保存 -> 校验数量、默认数量、礼物和启用冲突。

来源：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 交互 → 第 3.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具⌄；button；button:source-28

- 普通礼物；a；a:source-32

- 定制礼物；a；a:source-33

- 幸运礼物；a；a:source-34

- 道具配置；a；a:source-35

- 购买份数配置；a；a:source-36

- 运营配置›；a；a:source-37

- 财务分成›；a；a:source-40

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回购买份数配置；a；a:source-59

- 输入正整数；input；#newCount

- 添加；button；#addCountBtn

- defaultCount；select；#defaultCount

- ruleEnabled；input；#ruleEnabled

- 取消；a；a:source-95

- 保存；button；button:source-96

- 删除 ×${count}；button；[data-remove-count="${count}"][aria-label="删除 ×${count}"]

- 全选${label}；input；[data-select-all-type="${type}"][aria-label="全选${label}"]

- ${label}${selected}/${items.length}；button；[data-gift-type="${type}"]

- 选择 ${item.names.zh}；input；[data-gift-id="${item.id}"][aria-label="选择 ${item.names.zh}"]


## admin-placement-config.html / 展位配置

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-placement-config.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询客户端展示位及投放计划。

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第 2.2 项。

[当前批注原文] | 展示位置 | 仅直播广场运营位、福利中心轮播位。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第 2.3 项。

[当前批注原文] | 展示素材 | 显示当前配置内的轮播素材数量。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第 2.4 项。

[当前批注原文] | 展示周期 | 按日期配置，开始日和结束日均包含。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第 2.5 项。

[当前批注原文] | 状态 | 当前日期在展示周期内且配置启用时为展示，否则隐藏。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 同一展示位置的配置有效时间不得重叠；同一配置内的多项轮播内容共用排期、同时生效，不互相判定冲突。

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 位置、周期和状态取交集；编辑 -> 详情；删除 -> 确认后停止投放。

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置⌄；button；button:source-31

- 展位配置；a；a:source-35

- 推送管理；a；a:source-36

- 充值套餐；a；a:source-37

- 任务配置；a；a:source-38

- 公会推荐；a；a:source-39

- 直播类型；a；a:source-40

- 直播房型；a；a:source-41

- 敏感词库；a；a:source-42

- 财务分成›；a；a:source-43

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 新建展示素材；a；a:source-64

- 全部位置 直播广场运营位 福利中心轮播位；select；#placementPosition

- placementStart；input；#placementStart

- placementEnd；input；#placementEnd

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status]

- 展示；button；[data-status="shown"]

- 隐藏；button；[data-status="hidden"]

- ‹；button；button:source-101

- 1；button；button:source-102

- ›；button；button:source-103

- ×；button；[data-close="deleteOverlay"]

- 取消；button；[data-close="deleteOverlay"]

- 确认删除；button；button:source-114

- 编辑；a；a:source-16

- 删除；button；[data-delete="${item.id}"]


## admin-placement-detail.html / 展示素材编辑

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-placement-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员配置展示位素材、跳转目标和展示周期。

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 展示位置 / 状态 | 展示位置仅直播广场运营位、福利中心轮播位；状态关闭时不投放。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 轮播内容 | 最少 1 项、最多 5 项；每项包含展示素材、跳转类型及对应目标内容，左侧序号即轮播顺序。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 展示素材 | 每项必传图片；点击已上传素材预览，删除后可重新上传。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 跳转类型 | APP 已有页面或活动长图页面。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 目标内容 | APP 页面须选择目标页面；活动长图页面须上传详情长图。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 展示周期 | 按日期配置，开始日和结束日均包含；同一配置内各项共用。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 同一配置内允许多项内容同时生效，不判定排期冲突；不同配置按展示位置和展示周期校验冲突。

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 保存后按当前序号轮播。删除已保存项须确认，新添加未保存项直接删除；只剩 1 项时禁止删除。

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 添加 -> 新增轮播行；拖动手柄 -> 调整顺序并更新序号。

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 切换跳转类型 -> 在目标页面选择器和活动长图上传间切换。

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 保存 -> 逐行校验展示素材、跳转类型和目标内容，错误定位到对应行；通过后保留当前顺序。

来源：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 交互 → 第 4.3 项。

- 用户管理›；a；a:source-20

- 主播管理›；a；a:source-23

- 公会管理›；a；a:source-26

- 礼物道具›；a；a:source-29

- 运营配置⌄；button；button:source-32

- 展位配置；a；a:source-36

- 推送管理；a；a:source-37

- 充值套餐；a；a:source-38

- 任务配置；a；a:source-39

- 公会推荐；a；a:source-40

- 直播类型；a；a:source-41

- 直播房型；a；a:source-42

- 敏感词库；a；a:source-43

- 财务分成›；a；a:source-44

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回展位配置；a；a:source-62

- 直播广场运营位 福利中心轮播位；select；#position

- enabled；input；#enabled

- 添加轮播内容；button；#addCarouselItem

- 点击上传；button；#materialPreview

- 删除展示素材；button；#deleteMaterial

- materialFile；input；#materialFile

- APP 已有页面 活动长图页面；select；#jumpType

- 充值页面 福利中心 任务中心 直播广场 公会页面 个人中心；select；#targetPage

- 点击上传；button；#detailImagePreview

- 删除活动详情长图；button；#deleteDetailImage

- detailImageFile；input；#detailImageFile

- periodStart；input；#periodStart

- periodEnd；input；#periodEnd

- 取消；a；a:source-123

- 保存；button；button:source-124

- ×；button；[data-close="mediaPreviewOverlay"]

- ${escapeHtml(name === "未上传" ? "点击上传" : name)}；button；[data-preview-file="${kind}"]

- 拖动第 ${index + 1} 项；div；[aria-label="拖动第 ${index + 1} 项"]

- APP 已有页面 活动长图页面；select；[data-jump-type]

- 删除轮播内容 ${index + 1}；button；[data-remove-carousel][aria-label="删除轮播内容 ${index + 1}"]


## admin-push-management.html / 推送管理

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-push-management.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询、新建和查看推送记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第 2.2 项。

[当前批注原文] | 推送 ID / 标题 | ID 唯一；列表标题按后台中文展示。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第 2.3 项。

[当前批注原文] | 目标用户 | 用户端的全部用户或指定公会主播，公会端的全部公会账号。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第 2.4 项。

[当前批注原文] | 发送人数 | 服务端成功接受推送任务的去重账号数；不等于设备展示数，同一账号多设备只计一人。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第 2.5 项。

[当前批注原文] | 发送时间 | 实际发送时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 已发送推送及发送结果只读。

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 内容、目标和时间取交集；新建 -> 立即发送；查看 -> 已发送详情。

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置⌄；button；button:source-31

- 展位配置；a；a:source-35

- 推送管理；a；a:source-36

- 充值套餐；a；a:source-37

- 任务配置；a；a:source-38

- 公会推荐；a；a:source-39

- 直播类型；a；a:source-40

- 直播房型；a；a:source-41

- 敏感词库；a；a:source-42

- 财务分成›；a；a:source-43

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 新建推送；a；a:source-65

- 输入推送 ID、标题或内容；input；#pushKeyword

- 全部目标用户 全部用户 全部公会账号 公会主播（Aurora Agency） 公会主播（Star House） 公会主播（Blue Ocean） 公会主播（Moonlight）；select；#pushAudience

- pushStart；input；#pushStart

- pushEnd；input；#pushEnd

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- ‹；button；button:source-114

- 1；button；button:source-115

- ›；button；button:source-116

- 查看；a；a:source-10


## admin-push-detail.html / 推送配置

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-push-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员新建推送并立即发送，或查看已发送推送。

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 推送 ID | 新建系统生成，已存在只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 四语标题 / 内容 | 中文、英语、印尼语、马来语均必填。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 推送端口 | 用户端或公会端，新建时默认用户端。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 目标用户 | 用户端可选全部用户或指定公会主播，新建时默认全部用户；公会端仅可选全部公会账号。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 操作信息 | 记录最后操作人。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 全部用户包含用户端的观众、主播和运营账号。

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 公会主播（Star House）指 Star House 公会下的所有主播；其他公会选项同理。

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 全部公会账号（全部公会）指能够登录公会端的所有账号，不包含该公会的主播用户账号。

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 立即发送 -> 校验四语和目标用户 -> 模拟发送成功，状态变为已发送，当前页只读。

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 实际发送时每个目标账号同时生成一条站内系统通知；设备拒绝权限或站外推送失败不影响站内记录，送达与已读另行统计，不混入发送人数。

来源：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 交互 → 第 4.2 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置⌄；button；button:source-31

- 展位配置；a；a:source-35

- 推送管理；a；a:source-36

- 充值套餐；a；a:source-37

- 任务配置；a；a:source-38

- 公会推荐；a；a:source-39

- 直播类型；a；a:source-40

- 直播房型；a；a:source-41

- 敏感词库；a；a:source-42

- 财务分成›；a；a:source-43

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回推送管理；a；a:source-62

- pushTitleZh；input；#pushTitleZh

- pushTitleEn；input；#pushTitleEn

- pushTitleId；input；#pushTitleId

- pushTitleMs；input；#pushTitleMs

- 用户端 公会端；select；#pushPort

- 全部用户 公会主播（Aurora Agency） 公会主播（Star House） 公会主播（Blue Ocean） 公会主播（Moonlight）；select；#pushAudience

- pushContentZh；textarea；#pushContentZh

- pushContentEn；textarea；#pushContentEn

- pushContentId；textarea；#pushContentId

- pushContentMs；textarea；#pushContentMs

- 取消；a；a:source-119

- 立即发送；button；#saveBtn


## admin-recharge-package.html / 充值套餐

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-recharge-package.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询、新增、编辑和上下架充值套餐。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 字段 → 第 2.2 项。

[当前批注原文] | 套餐信息 | 列表展示套餐 ID、封面、类型、商店销售价格、上下架、排序和更新时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 字段 → 第 2.3 项。

[当前批注原文] | iOS / Android | 列表只展示两个平台的到账金币合计；商品和金币在新增或编辑页维护。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 配置变更只影响后续订单；下架套餐不删除历史订单。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 列表先按套餐类型排序：首充、活动、常规；同一类型内再按排序值从高到低排列，排序值相同时按套餐 ID 升序。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 新增或编辑 -> 套餐编辑页。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置⌄；button；button:source-31

- 展位配置；a；a:source-35

- 推送管理；a；a:source-36

- 充值套餐；a；a:source-37

- 任务配置；a；a:source-38

- 公会推荐；a；a:source-39

- 直播类型；a；a:source-40

- 直播房型；a；a:source-41

- 敏感词库；a；a:source-42

- 财务分成›；a；a:source-43

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 新增套餐；a；#createPackageBtn

- 输入套餐 ID；input；#packageKeyword

- 全部类型 首充 活动 常规；select；#packageType

- 输入 USD 价格；input；#packagePrice

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status]

- 上架；button；[data-status="online"]

- 下架；button；[data-status="offline"]

- ‹；button；button:source-118

- 1；button；button:source-119

- ›；button；button:source-120

- 编辑；a；a:source-19


## admin-recharge-package-detail.html / 充值套餐编辑

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-recharge-package-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员维护一个套餐的公共配置和双端商品配置。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 套餐 ID | 保存后由系统生成，只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 排序 | 整数；仅在同一套餐类型内比较，数值越大越靠前。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 套餐类型 | 首充、活动、常规。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 套餐封面 | 必传。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 销售价格 / 地区 | 选择商店商品后自动回显，不可手动修改。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 上下架 | 下架后不可新购。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.8 项。

[当前批注原文] | 单用户限购次数 / 有效时间 | 首充套餐按首充资格自动限购 1 次、有效时间不限；常规套餐均为不限；活动套餐均必填，默认限购 1 次，有效时间默认从当前时间起一个月。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.9 项。

[当前批注原文] | 更新时间 | 系统记录，只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.10 项。

[当前批注原文] | iOS / Android 商品 | 可选项来自开发者账号分别在 App Store Connect、Google Play Console 中创建的商品，包含商品 ID、名称、价格和地区。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.11 项。

[当前批注原文] | 充值金币 / 赠送金币 | 选择对应平台商品后由后台填写；充值金币为正整数，赠送金币为非负整数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第 2.12 项。

[当前批注原文] 1. 至少启用一个平台；启用平台必须选择商品并填写金币。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 同一个平台商品 ID 只能绑定一个套餐。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 同时启用 iOS 和 Android 时，所选商品档位、价格、币种和地区必须一致，否则不能保存；两端商品 ID 可以不同。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 业务 → 第 3.3 项。

[当前批注原文] 4. 配置变更只影响后续订单；下架套餐不删除历史订单。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 业务 → 第 3.4 项。

[当前批注原文] 1. 切换为首充套餐 -> 单用户限购显示 1 次，有效时间显示不限。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 切换为活动套餐 -> 限购默认为 1 次，有效时间默认为从当前时间起一个月。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 切换为常规套餐 -> 限购和有效时间显示不限。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 未选择商品 -> 金币输入不可用。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第 4.4 项。

[当前批注原文] 5. 选择商品 -> 回显销售价格和地区，开放充值金币、赠送金币输入。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第 4.5 项。

[当前批注原文] 6. 双平台商品不一致 -> 页面提示，保存时拦截。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第 4.6 项。

[当前批注原文] 7. 关闭平台 -> 商品及金币输入不可用，该平台不参与销售。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第 4.7 项。

[当前批注原文] 8. 保存成功后留在当前页。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第 4.8 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置⌄；button；button:source-31

- 展位配置；a；a:source-35

- 推送管理；a；a:source-36

- 充值套餐；a；a:source-37

- 任务配置；a；a:source-38

- 公会推荐；a；a:source-39

- 直播类型；a；a:source-40

- 直播房型；a；a:source-41

- 敏感词库；a；a:source-42

- 财务分成›；a；a:source-43

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回充值套餐；a；a:source-61

- sort；input；#sort

- 首充活动常规；select；#typeValue

- coverPreview；button；#coverPreview

- 删除套餐封面；button；#deleteCoverBtn

- coverFile；input；#coverFile

- enabled；input；#enabled

- purchaseLimit；input；#purchaseLimit

- startAt；input；#startAt

- endAt；input；#endAt

- iosEnabled；input；#iosEnabled

- iosProductId；select；#iosProductId

- iosBaseCoins；input；#iosBaseCoins

- iosBonus；input；#iosBonus

- androidEnabled；input；#androidEnabled

- androidProductId；select；#androidProductId

- androidBaseCoins；input；#androidBaseCoins

- androidBonus；input；#androidBonus

- 取消；a；a:source-150

- 保存；button；button:source-151


## admin-task-config.html / 任务配置

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-task-config.html；执行视角：平台管理员。

[当前批注原文] 平台管理员维护固定任务。

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-config.html → 场景 → 第 1.1 项。

[当前批注原文] 1. 固定每日签到、观看直播、送出礼物、分享直播间四个任务，不支持新建或删除；四个任务默认全部开启。

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-config.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 每日签到的任务周期为“无周期（持续累计）”；其余三个任务为“每日刷新任务进度”。更新时间为该任务最近一次保存时间。

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-config.html → 业务 → 第 2.2 项。

[当前批注原文] 1. 状态开关 -> 立即生效；签到关闭后保留签到区域并禁用按钮，其余任务关闭后从用户端隐藏。编辑 -> 任务编辑页。

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-config.html → 交互 → 第 3.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 工会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置⌄；button；button:source-31

- 展位配置；a；a:source-35

- 推送管理；a；a:source-36

- 充值套餐；a；a:source-37

- 任务配置；a；a:source-38

- 公会推荐；a；a:source-39

- 直播类型；a；a:source-40

- 直播房型；a；a:source-41

- 敏感词库；a；a:source-42

- 财务分成›；a；a:source-43

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ${task.names.zh}状态；button；[data-toggle-task="${task.id}"][aria-label="${task.names.zh}状态"]

- 编辑；a；a:source-12


## admin-task-detail.html / 编辑任务

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-task-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员修改固定任务的名称、状态、条件和金币奖励。

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 任务 ID | 系统固定，只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 四语名称 | 中文、英语、印尼语、马来语全部必填。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 状态 | 开启或关闭，保存后立即生效。签到关闭后按钮禁用；其余任务关闭后用户端隐藏。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 用户动作 / 统计维度 / 任务周期 | 每个任务由系统固定，只读；签到为“无周期（持续累计）”，其余三个任务为“每日刷新任务进度”。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 达成条件 | 至少 1 条，添加数量不限；均为正整数，同一任务内不能重复。签到必须从第 1 天开始连续配置，其余任务保存后按条件数值升序排列。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 达成奖励 | 必须为大于 0 的整数金币；每个条件独立可领取一次。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 每日签到达到条件数值最大的层级后，次日继续签到仍领取该层级奖励，直至断签；断签后从第 1 天重新计算。签到关闭期间暂停累计且不视为断签，重新开启后继续累计原签到天数。

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 观看直播、送出礼物、分享直播间按平台业务时区的自然日累计，次日进度归零；跨日未领旧实例失效，不按新条件重算。关闭后立即隐藏，未领的奖励不可再领。

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 每日任务在次日刷新时使用新配置；签到按当日生效配置发奖。领取与关闭同时发生时按服务端先成功的结果处理，已领取奖励不重算。

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 业务 → 第 3.3 项。

[当前批注原文] 4. 任务名称、条件和奖励修改后按平台业务时区次日 00:00 生效；状态修改立即生效。

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 业务 → 第 3.4 项。

[当前批注原文] 1. 添加条件 -> 在末尾增加一项；删除 -> 至少保留一项；保存 -> 校验四语名称、签到天数连续、条件不重复和奖励金币大于 0，并按条件数值升序排列。

来源：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 工会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置⌄；button；button:source-31

- 展位配置；a；a:source-35

- 推送管理；a；a:source-36

- 充值套餐；a；a:source-37

- 任务配置；a；a:source-38

- 公会推荐；a；a:source-39

- 直播类型；a；a:source-40

- 直播房型；a；a:source-41

- 敏感词库；a；a:source-42

- 财务分成›；a；a:source-43

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回任务配置；a；a:source-62

- taskNameZh；input；#taskNameZh

- taskNameEn；input；#taskNameEn

- taskNameId；input；#taskNameId

- taskNameMs；input；#taskNameMs

- taskEnabled；input；#taskEnabled

- taskAction；input；#taskAction

- taskMetric；input；#taskMetric

- taskCycle；input；#taskCycle

- 添加条件；button；#addRuleBtn

- 取消；a；a:source-121

- 保存；button；button:source-122

- 删除；button；[data-remove-rule="${index}"]


## admin-guild-recommendation.html / 公会推荐

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-guild-recommendation.html；执行视角：平台管理员。

[当前批注原文] 平台管理员维护客户端公会推荐顺序。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 字段 → 第 2.2 项。

[当前批注原文] | 公会信息 | 仅有效公会；同一公会只能配置一次。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 字段 → 第 2.3 项。

[当前批注原文] | 排序权重 | 正整数，数值越大越靠前。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 字段 → 第 2.4 项。

[当前批注原文] | 更新时间 | 最近保存时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 仅启用公会可进入推荐列表。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 公会停用后自动从推荐列表移除，重新启用后不自动恢复推荐，需重新添加。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 手动移除推荐不改变公会状态。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 新增或编辑 -> 详情；移除 -> 确认后退出推荐。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-18

- 主播管理›；a；a:source-21

- 公会管理›；a；a:source-24

- 礼物道具›；a；a:source-27

- 运营配置⌄；button；button:source-30

- 展位配置；a；a:source-34

- 推送管理；a；a:source-35

- 充值套餐；a；a:source-36

- 任务配置；a；a:source-37

- 公会推荐；a；a:source-38

- 直播类型；a；a:source-39

- 直播房型；a；a:source-40

- 敏感词库；a；a:source-41

- 财务分成›；a；a:source-42

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 新增推荐公会；a；a:source-63

- ‹；button；button:source-84

- 1；button；button:source-85

- ›；button；button:source-86

- ×；button；[data-close="deleteOverlay"]

- 取消；button；[data-close="deleteOverlay"]

- 确认移除；button；button:source-97

- 移除；button；[data-delete="${item.id}"]


## admin-guild-recommendation-detail.html / 公会推荐编辑

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-guild-recommendation-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员选择公会并设置推荐权重。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 推荐公会 | 必选启用且未配置的公会；编辑时不可重复。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 排序权重 | 必填正整数；相同权重按最近更新时间倒序。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 保存 -> 校验公会有效性和重复配置 -> 更新推荐列表。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 交互 → 第 3.1 项。

- 用户管理›；a；a:source-18

- 主播管理›；a；a:source-21

- 公会管理›；a；a:source-24

- 礼物道具›；a；a:source-27

- 运营配置⌄；button；button:source-30

- 展位配置；a；a:source-34

- 推送管理；a；a:source-35

- 充值套餐；a；a:source-36

- 任务配置；a；a:source-37

- 公会推荐；a；a:source-38

- 直播类型；a；a:source-39

- 直播房型；a；a:source-40

- 敏感词库；a；a:source-41

- 财务分成›；a；a:source-42

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回公会推荐；a；a:source-61

- Aurora Agency（G100021） Star House（G100018） Blue Ocean（G100014） Moonlight（G100009） Sunrise Club（G100003）；select；#guild

- sort；input；#sort

- 取消；a；a:source-82

- 保存；button；button:source-83


## admin-level-config.html / 等级配置

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-level-config.html；执行视角：平台管理员。

[当前批注原文] | Tab | 统计对象 | 配置字段 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第 1.1 项。

[当前批注原文] | --- | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第 1.2 项。

[当前批注原文] | 主播等级 | 单个主播累计获得的收益。 | 等级、收益数值（金币）、勋章图。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第 1.3 项。

[当前批注原文] | 财富等级 | 单个用户向所有主播累计送礼的贡献。 | 等级、送礼贡献（金币）、勋章图。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第 1.4 项。

[当前批注原文] | 粉丝等级 | 单个用户对单个主播的送礼贡献，不同主播分别计算。 | 等级、对主播送礼贡献（金币）、灯牌图。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第 1.5 项。

[当前批注原文] | 粉丝团等级 | 当前有效成员向该主播成功送出的全部历史礼物累计金币；不按入团时间截断，成员退团、被移除或粉丝团解散后，其历史礼物不再计入。 | 等级、粉丝团累计收礼（金币）、勋章图。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第 1.6 项。

[当前批注原文] 1. 四类等级独立配置、独立计算；同一账号可同时具有主播等级、财富等级及面向不同主播的粉丝等级。粉丝团等级属于粉丝团，不等同于成员的粉丝等级。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第 2.1 项。

[当前批注原文] 2. 四类等级默认均为 1 级，1 级门槛固定为 0；每行配置一个等级对应的金币门槛及图片（粉丝等级为灯牌图，其余为勋章图），此处配置不直接增加收益、送礼贡献或钱包金币。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第 2.2 项。

[当前批注原文] 3. 已有粉丝团规则：用户退出或被移出后，粉丝等级与亲密度清零；主播的粉丝团解散后，成员团籍和群聊权限解除。粉丝等级统计需遵循该重置规则，不能直接用永久历史送礼总额恢复。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第 2.3 项。

[当前批注原文] 4. 主播等级的收益按分成前金币收益计入。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第 2.4 项。

[当前批注原文] 5. 已有门槛修改并保存后，立即按新配置重算对应类型的已有等级；等级编号由系统生成，不提供手动修改。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第 2.5 项。

[当前批注原文] 6. 填写的金币数值为达到该等级所需的累计门槛；累计值大于或等于门槛即达标，同时满足多档时取最高等级，允许一次跨越多级。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第 2.6 项。

[当前批注原文] 7. 运营账号的虚拟金币不计入主播等级收益、财富等级送礼贡献、粉丝等级对主播送礼贡献或粉丝团等级累计收礼。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第 2.7 项。

[当前批注原文] 1. 等级为从 1 开始连续递增的固定数字，不可编辑；四个 Tab 各自独立编号。1 级金币数值固定为 0 且不可修改；2 级及以上必填，并且必须大于上一级，否则禁止保存并定位到错误等级。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 配置校验与操作 → 第 3.1 项。

[当前批注原文] 2. 每次新增等级，当前 Tab 的等级编号自动加 1，金币数值留空待填写；当前页不提供删除入口。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 配置校验与操作 → 第 3.2 项。

[当前批注原文] 3. 切换 Tab 保留各自未保存的输入和图片。保存当前 Tab 的整组配置，全部成功或全部失败；无效数值或缺少对应图片阻止保存，失败保留输入，成功后留在当前 Tab。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 配置校验与操作 → 第 3.3 项。

[当前批注原文] 1. 每个等级单独上传或更换图片；粉丝等级上传灯牌图，其余等级上传勋章图。支持 JPG；选择后显示预览，预览不改变图片比例。缺少图片时提示对应等级并阻止保存。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 等级图片 → 第 4.1 项。

[当前批注原文] 2. 取消选择保留原图片；非图片或损坏图片提示重新选择，保留原有有效图片。上传及更换仅影响对应 Tab 的对应等级。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 等级图片 → 第 4.2 项。

[当前批注原文] 3. 粉丝等级对应的灯牌图随有效团籍和个人粉丝等级生效，不进入装扮穿戴流程；其他等级获得的勋章按各自装扮规则展示。

来源：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 等级图片 → 第 4.3 项。

- 主播等级；button；#tab-host

- 财富等级；button；#tab-wealth

- 粉丝等级；button；#tab-fan

- 粉丝团等级；button；#tab-fanClub

- 新增等级；button；#addLevel

- 保存；button；button:source-56

- ${row.badgeImage ? '更换图片' : '上传图片'}；button；[data-upload-badge="${index}"]

- 第 ${index + 1} 行${imageLabel}；input；[data-badge-file="${index}"][aria-label="第 ${index + 1} 行${imageLabel}"]


## admin-live-type.html / 直播类型

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-live-type.html；执行视角：平台管理员。

[当前批注原文] 平台管理员维护主播开播时可选的直播类型。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 字段 → 第 2.2 项。

[当前批注原文] | 类型 ID | 系统生成，全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 字段 → 第 2.3 项。

[当前批注原文] | 四语名称 | 全部必填，同语言不可重复。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 字段 → 第 2.4 项。

[当前批注原文] | 状态 | 启用、停用；停用后不可用于新开播。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 停用或删除不改变进行中和历史场次的类型快照；开播在服务端创建场次时重验最新类型，停用先生效则拒绝创建，场次先创建则保留快照。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 新建或编辑 -> 保存四语和状态；删除 -> 无新场次引用后确认。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置⌄；button；button:source-31

- 展位配置；a；a:source-35

- 推送管理；a；a:source-36

- 充值套餐；a；a:source-37

- 任务配置；a；a:source-38

- 公会推荐；a；a:source-39

- 直播类型；a；a:source-40

- 直播房型；a；a:source-41

- 敏感词库；a；a:source-42

- 财务分成›；a；a:source-43

- 数据分析›；button；button:source-46

- 系统配置›；button；button:source-49

- 新建直播类型；button；#createBtn

- ×；button；[data-close="typeOverlay"]

- typeNameZh；input；#typeNameZh

- typeNameEn；input；#typeNameEn

- typeNameId；input；#typeNameId

- typeNameMs；input；#typeNameMs

- typeEnabled；input；#typeEnabled

- 取消；button；[data-close="typeOverlay"]

- 保存；button；button:source-110

- ×；button；[data-close="deleteOverlay"]

- 取消；button；[data-close="deleteOverlay"]

- 确认删除；button；button:source-121

- 编辑；button；[data-edit="${item.id}"]


## admin-feature-switch.html / 直播房型

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-feature-switch.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看和控制门票房、密码房等直播房型的开放状态。

来源：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 字段 → 第 2.2 项。

[当前批注原文] | 房型名称 | 系统预置，不可新增或编辑。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 字段 → 第 2.3 项。

[当前批注原文] | 当前状态 | 通过列表开关控制。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 字段 → 第 2.4 项。

[当前批注原文] | 操作信息 | 最后操作人和修改时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 关闭房型后主播不可新建对应场次，不改变已开始或历史场次。

来源：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 切换开关 -> 立即更新房型状态；门票房价格配置 -> 进入价格档位列表。

来源：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-18

- 主播管理›；a；a:source-21

- 公会管理›；a；a:source-24

- 礼物道具›；a；a:source-27

- 运营配置⌄；button；button:source-30

- 展位配置；a；a:source-34

- 推送管理；a；a:source-35

- 充值套餐；a；a:source-36

- 任务配置；a；a:source-37

- 公会推荐；a；a:source-38

- 直播类型；a；a:source-39

- 直播房型；a；a:source-40

- 敏感词库；a；a:source-41

- 财务分成›；a；a:source-42

- 数据分析›；button；button:source-45

- 系统配置›；button；button:source-48

- 价格配置；a；a:source-12


## admin-ticket-price-level.html / 门票价格档位

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-ticket-price-level.html；执行视角：平台管理员。

[当前批注原文] 平台管理员维护付费直播间可选门票价格。

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第 2.2 项。

[当前批注原文] | 档位 ID | 系统生成，全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第 2.3 项。

[当前批注原文] | 门票价格 | 正整数金币且不得重复。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第 2.4 项。

[当前批注原文] | 状态 | 至少保留一个启用档位。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第 2.5 项。

[当前批注原文] | 排序 | 正整数，数值越小越靠前。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 停用后不可用于新场次，已开播场次沿用创建时价格；门票收益按实际支付金币 1:1 计入。

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 停用最后一个有效档位 -> 阻止并提示；编辑 -> 详情。

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-18

- 主播管理›；a；a:source-21

- 公会管理›；a；a:source-24

- 礼物道具›；a；a:source-27

- 运营配置⌄；button；button:source-30

- 展位配置；a；a:source-34

- 推送管理；a；a:source-35

- 充值套餐；a；a:source-36

- 任务配置；a；a:source-37

- 公会推荐；a；a:source-38

- 直播类型；a；a:source-39

- 直播房型；a；a:source-40

- 敏感词库；a；a:source-41

- 财务分成›；a；a:source-42

- 数据分析›；button；button:source-45

- 系统配置›；button；button:source-48

- ‹ 返回直播房型；a；a:source-61

- 新增价格档位；a；a:source-64

- 编辑；a；a:source-14


## admin-ticket-price-level-detail.html / 门票价格档位编辑

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-ticket-price-level-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员新增或编辑门票价格档位。

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 档位 ID | 新建系统生成，编辑只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 门票价格 | 必填正整数金币，全局不重复。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 排序 | 必填正整数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 启用状态 | 停用时须保证仍有其他启用档位。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 保存 -> 校验价格唯一、排序和至少一个启用档位 -> 更新。

来源：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 交互 → 第 3.1 项。

- 用户管理›；a；a:source-18

- 主播管理›；a；a:source-21

- 公会管理›；a；a:source-24

- 礼物道具›；a；a:source-27

- 运营配置⌄；button；button:source-30

- 展位配置；a；a:source-34

- 推送管理；a；a:source-35

- 充值套餐；a；a:source-36

- 任务配置；a；a:source-37

- 公会推荐；a；a:source-38

- 直播类型；a；a:source-39

- 直播房型；a；a:source-40

- 敏感词库；a；a:source-41

- 财务分成›；a；a:source-42

- 数据分析›；button；button:source-45

- 系统配置›；button；button:source-48

- ‹ 返回门票价格档位；a；a:source-61

- price；input；#price

- sort；input；#sort

- enabled；input；#enabled

- 取消；a；a:source-86

- 保存；button；button:source-87


## admin-sensitive-words.html / 敏感词库

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-sensitive-words.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询、导入和维护敏感词。

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第 2.2 项。

[当前批注原文] | 敏感词 / 分类 | 词条内容和违法违规、辱骂攻击、广告引流等分类。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第 2.3 项。

[当前批注原文] | 使用场景 | 公屏、私信、昵称、动态，可多选。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第 2.4 项。

[当前批注原文] | 匹配规则 | 包含匹配或精确匹配。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第 2.5 项。

[当前批注原文] | 替换内容 | 命中后用于替换展示。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第 2.6 项。

[当前批注原文] | 状态 | 启用、停用；停用后不拦截新内容。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 删除不影响历史命中和处置记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 导入 -> 校验必填和重复词；启停或删除 -> 更新后续审核规则。

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-18

- 主播管理›；a；a:source-21

- 公会管理›；a；a:source-24

- 礼物道具›；a；a:source-27

- 运营配置⌄；button；button:source-30

- 展位配置；a；a:source-34

- 推送管理；a；a:source-35

- 充值套餐；a；a:source-36

- 任务配置；a；a:source-37

- 公会推荐；a；a:source-38

- 直播类型；a；a:source-39

- 直播房型；a；a:source-40

- 敏感词库；a；a:source-41

- 财务分成›；a；a:source-42

- 数据分析›；button；button:source-45

- 系统配置›；button；button:source-48

- 批量导入；button；#importBtn

- 新增敏感词；a；a:source-64

- 输入敏感词；input；#keyword

- 全部分类 违法违规 辱骂攻击 广告引流；select；#category

- 全部场景 公屏 私信 昵称 动态；select；#scene

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- ‹；button；button:source-107

- 1；button；button:source-108

- ›；button；button:source-109

- 编辑；a；a:source-15

- 删除；button；[data-delete="${item.id}"]


## admin-sensitive-words-detail.html / 敏感词编辑

模块：运营配置；物理页面：liveshow-proto/prototype/pages/admin/operations/admin-sensitive-words-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员新增或编辑敏感词规则。

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 词条 ID | 新建系统生成，编辑只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 敏感词 / 分类 | 必填；同匹配规则下词条不可重复。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 匹配规则 | 包含匹配或精确匹配。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 使用场景 | 至少选择 1 个。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 替换内容 | 必填。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 启用状态 | 启用后用于新内容检测。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 保存 -> 校验重复词、场景和替换内容 -> 更新规则。

来源：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 交互 → 第 3.1 项。

- 用户管理›；a；a:source-18

- 主播管理›；a；a:source-21

- 公会管理›；a；a:source-24

- 礼物道具›；a；a:source-27

- 运营配置⌄；button；button:source-30

- 展位配置；a；a:source-34

- 推送管理；a；a:source-35

- 充值套餐；a；a:source-36

- 任务配置；a；a:source-37

- 公会推荐；a；a:source-38

- 直播类型；a；a:source-39

- 直播房型；a；a:source-40

- 敏感词库；a；a:source-41

- 财务分成›；a；a:source-42

- ‹ 返回敏感词库；a；a:source-54

- word；input；#word

- 违法违规 辱骂攻击 广告引流；select；#category

- 包含匹配 精确匹配；select；#rule

- scene；input；[name="scene"]

- scene；input；[name="scene"]

- scene；input；[name="scene"]

- scene；input；[name="scene"]

- replace；input；#replace

- enabled；input；#enabled

- 取消；a；a:source-99

- 保存；button；button:source-100


## admin-recharge-order.html / 充值订单

模块：订单管理；物理页面：liveshow-proto/prototype/pages/admin/orders/admin-recharge-order.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询和导出充值订单，并进入详情核对到账或退款。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第 2.2 项。

[当前批注原文] | 订单号 / 渠道交易号 | 平台订单号全局唯一；渠道号用于渠道对账。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第 2.3 项。

[当前批注原文] | 充值金额 | 支付成功订单实付 USD 金额。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第 2.4 项。

[当前批注原文] | 基础 / 赠送金币 | 套餐购买金币 / 活动赠送金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第 2.5 项。

[当前批注原文] | 到账金币 | 基础金币 + 赠送金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第 2.6 项。

[当前批注原文] | 状态 | 充值成功、退款中、已退款；失败订单不发金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第 2.7 项。

[当前批注原文] | 成功时间 | 支付成功并完成金币入账的时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 只有充值订单产生主动或被动退款；礼物和门票消费不退款。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 条件取交集；导出当前结果，表头及顺序与列表一致（不含“操作”列），退款明细仅在退款订单中导出；详情 -> 核对支付、到账和退款。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置›；a；a:source-31

- 财务分成›；a；a:source-34

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 输入充值订单号；input；#orderKey

- 输入用户 ID 或昵称；input；#userKey

- 全部渠道 Google Play App Store DANA GoPay H5 · Airwallex PayerMax；select；#channelKey

- 全部状态 充值成功 退款中 已退款；select；#statusKey

- startDate；input；#startDate

- endDate；input；#endDate

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 导出；button；#exportBtn

- ‹；button；button:source-126

- 1；button；button:source-127

- ›；button；button:source-128

- 详情；a；a:source-17


## admin-recharge-order-detail.html / 充值订单详情

模块：订单管理；物理页面：liveshow-proto/prototype/pages/admin/orders/admin-recharge-order-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员核对单笔充值的用户、套餐、支付、到账和退款信息。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 订单 / 渠道信息 | 订单号、渠道交易号、支付渠道和时间只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 订单金额 / 实付金额 | 套餐标价 / 渠道实际支付金额，USD。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 总到账金币 | 充值金币 + 赠送金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 退款金额 | 仅整单全额退款，等于原实付金额。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 扣回金币 | 原订单充值金币 + 赠送金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 退款记录 | 退款单号、主动或被动类型、渠道、原因、操作人和时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 仅支付成功且未发起退款的订单可退，不支持部分或重复退款；原订单及渠道退款单号识别同一退款，重复回调只返回原结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 渠道确认退款完成后扣回原订单到账金币，用户余额可为负；后续充值先抵扣负余额。退款与消费按服务端成功顺序记账，已成功消费和收益不撤销。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 手动退款提交后订单和退款单先显示退款中，不可重复提交；渠道确认退款完成且扣币流水齐全后显示已退款。渠道已退款但内部扣币未完成时保持退款中，自动补齐并由财务核对；操作账号撤权不终止已受理退款。后台无法直接获知用户银行卡实际到账，需按渠道结果与对账确认，不把提交成功当到账。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 手动退款 -> 填写原因并确认 -> 发起原路全额退款、生成退款中记录；渠道确认完成后扣回金币并更新为已退款。被动退款成功后由系统记录退款单并扣回金币。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-20

- 主播管理›；a；a:source-23

- 公会管理›；a；a:source-26

- 礼物道具›；a；a:source-29

- 运营配置›；a；a:source-32

- 财务分成›；a；a:source-35

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回充值订单；a；a:source-54

- 手动退款；button；#refundBtn

- 关闭；button；[data-close="refundOverlay"][aria-label="关闭"]

- 请输入核对结果和退款原因；textarea；#refundReason

- 取消；button；[data-close="refundOverlay"]

- 确认；button；button:source-108


## admin-consumption-order.html / 消费订单

模块：订单管理；物理页面：liveshow-proto/prototype/pages/admin/orders/admin-consumption-order.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询和导出礼物、门票金币消费订单。

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第 2.2 项。

[当前批注原文] | 消费类型 | 普通礼物、定制礼物、幸运礼物、门票。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第 2.3 项。

[当前批注原文] | 数量 | 成功购买或赠送份数；连送逐个计数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第 2.4 项。

[当前批注原文] | 消费金币 | 普通、定制、门票按单价 × 数量扣减；幸运礼物为全部开奖后的送出价值－返奖，可为负。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第 2.5 项。

[当前批注原文] | 主播信息 | 礼物接收或门票所属主播。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 幸运礼物送出前仅按礼物价值校验余额，全部开奖后确定订单净消费；钱包分别记送出扣减和返奖增加。余额不足或条件失败不开奖、不生成成功订单。

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 消费订单不支持退款，充值退款也不撤销已完成消费。

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 查询 -> 条件取交集；导出当前结果，表头及顺序与列表一致（不含“操作”列）；详情 -> 进入只读订单。

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置›；a；a:source-31

- 财务分成›；a；a:source-34

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 输入消费订单号；input；#orderKey

- 输入用户 ID 或昵称；input；#userKey

- 全部类型 普通礼物 定制礼物 幸运礼物 门票；select；#typeKey

- 输入主播 ID 或昵称；input；#targetKey

- startDate；input；#startDate

- endDate；input；#endDate

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 导出；button；#exportBtn

- ‹；button；button:source-116

- 1；button；button:source-117

- ›；button；button:source-118

- 详情；a；a:source-17


## admin-refund-order.html / 退款订单

模块：订单管理；物理页面：liveshow-proto/prototype/pages/admin/orders/admin-refund-order.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询和导出充值退款订单及处理中异常。

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第 2.2 项。

[当前批注原文] | 退款单号 | 全局唯一，关联原充值订单及渠道退款单号。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第 2.3 项。

[当前批注原文] | 原充值订单 | 关联原支付成功的充值订单；退款中不可再次发起。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第 2.4 项。

[当前批注原文] | 类型 | 后台「手动退款」为主动退款；拒付或 Apple/Google 渠道退款为被动退款。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第 2.5 项。

[当前批注原文] | 退款金额 | 原充值订单实付金额，全额退款。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第 2.6 项。

[当前批注原文] | 状态 / 时间 | 提交后显示退款中；渠道确认完成且内部扣回与流水齐全后显示已退款，记录完成时间。表内时间为提交或完成时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 退款只从用户余额扣回原订单基础金币和赠送金币；余额不足可为负，后续充值先抵扣。

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 渠道退款成功但内部未扣回时保持处理中，按原退款单补扣和补流水，由财务核对；不得再次向渠道退款或重复扣币。

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 已送出的礼物、已完成的门票消费及主播收益和分成不变。

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 查询 -> 条件取交集；导出当前结果，表头及顺序与列表一致（不含“操作”列）；查看 -> 进入原充值订单详情。

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 交互 → 第 4.1 项。

- 输入退款单号；input；#refundKey

- 输入原充值订单号；input；#orderKey

- 输入用户 ID 或昵称；input；#userKey

- 全部类型 手动退款 被动退款；select；#typeKey

- 全部渠道 Google Play App Store DANA；select；#channelKey

- 全部状态 退款中 已退款；select；#statusKey

- startDate；input；#startDate

- endDate；input；#endDate

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 导出；button；#exportBtn

- ‹；button；button:source-103

- 1；button；button:source-104

- ›；button；button:source-105

- 详情；a；a:source-16


## admin-settlement-record.html / 主播分成记录

模块：财务分成；物理页面：liveshow-proto/prototype/pages/admin/finance/admin-settlement-record.html；执行视角：平台管理员。

[当前批注原文] 平台管理员上传和查询财务线下核算的主播分成结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第 2.2 项。

[当前批注原文] | 分成备注 | 必填，最长 100 字。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第 2.3 项。

[当前批注原文] | 主播人数 | 导入文件中有效且去重的主播明细行数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第 2.4 项。

[当前批注原文] | 分成总金额 | Σ 主播分成明细金额，USD。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第 2.5 项。

[当前批注原文] | 上传文件 | XLSX、XLS 或 CSV，字段按模板校验。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第 2.6 项。

[当前批注原文] | 错误数据 | 以可复制纯文本返回失败行号和主播 ID，格式为“第8行，未查询到主播ID77219999”。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第 2.7 项。

[当前批注原文] | 上传人 / 时间 | 当前后台账号和确认导入时间，系统记录。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 系统不计算具体分成，不提供线上申请或审批；财务线下核算后上传。

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 校验文件内全部主播 ID 是否存在于“主播账户余额”；全部通过才可上传。

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 任意一行校验失败，则整批上传失败，不写入分成记录，也不增加主播账户余额。

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 业务 → 第 3.3 项。

[当前批注原文] 4. 导入成功后记录锁定，不可编辑或删除；主播退会、注销后仍可按原快照查询。批次编号及来源明细用于拒绝重复文件或跨文件重复明细；超时先查原批次，同次重传不重复增加余额。分成与修正逐笔叠加。

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 业务 → 第 3.4 项。

[当前批注原文] 1. 确认上传 -> 解析文件并校验全部主播 ID，不经过数据预览。

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 校验失败 -> 在弹窗内显示“上传失败，存在 N 个主播ID无法查询”和可复制的纯文本错误数据。

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 重新上传 -> 留在上传弹窗，保留分成备注，清空文件和错误结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 校验通过 -> 直接生成锁定记录并增加对应主播账户余额。

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 交互 → 第 4.4 项。


## admin-settlement-record-detail.html / 主播分成记录详情

模块：财务分成；物理页面：liveshow-proto/prototype/pages/admin/finance/admin-settlement-record-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员只读核对一批主播分成上传结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 批次信息 | 备注、记录 ID、上传人和上传时间取导入快照。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 主播人数 | 去重主播明细数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 主播明细 | 主播、所属公会和分成金额。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 分成总金额 | Σ 全部主播明细金额，必须与批次总额一致。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 详情是线下核算结果快照，只读且不承担审批；主播身份、公会归属或账号状态变化不改写历史明细。

来源：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 业务 → 第 3.1 项。


## admin-host-account-balance.html / 主播账户余额

模块：财务分成；物理页面：liveshow-proto/prototype/pages/admin/finance/admin-host-account-balance.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询主播线下结算账户及筛选范围汇总。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 字段 → 第 2.2 项。

[当前批注原文] | 账户余额 | 已上传分成入账 + 正向修正 - 负向修正，USD。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 字段 → 第 2.3 项。

[当前批注原文] | 汇总卡 | Σ 当前筛选结果的账户余额。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 查询 -> 更新列表和余额汇总；点击余额或变更记录 -> 进入该主播流水。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 交互 → 第 3.1 项。


## admin-host-balance-change-record.html / 余额变更记录

模块：财务分成；物理页面：liveshow-proto/prototype/pages/admin/finance/admin-host-balance-change-record.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询并修正单个主播账户余额。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第 2.2 项。

[当前批注原文] | 变更类型 | 收益分成、分成修正。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第 2.3 项。

[当前批注原文] | 变更金额 | 正数增加、负数扣减；不得为 0，最多两位小数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第 2.4 项。

[当前批注原文] | 变更后余额 | 变更前余额 + 有符号变更金额。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第 2.5 项。

[当前批注原文] | 备注 | 分成修正必填，最长 100 字。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第 2.6 项。

[当前批注原文] | 操作信息 | 记录编号、操作人和时间系统生成。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 余额变更 -> 输入金额和原因 -> 校验 -> 生成不可修改的修正流水并更新余额；与分成导入逐笔叠加，后写入者不覆盖先前余额。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 交互 → 第 3.1 项。

[当前批注原文] 2. 超时先按本次修正编号查询，相同编号重试只返回原结果；有意再次修正须新建编号并重新确认。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 交互 → 第 3.2 项。


## admin-guild-settlement-record.html / 公会分成记录

模块：财务分成；物理页面：liveshow-proto/prototype/pages/admin/finance/admin-guild-settlement-record.html；执行视角：平台管理员。

[当前批注原文] 平台管理员上传和查询财务线下核算的公会分成结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第 2.2 项。

[当前批注原文] | 分成备注 | 必填，最长 100 字。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第 2.3 项。

[当前批注原文] | 公会数量 | 导入文件中有效且去重的公会明细数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第 2.4 项。

[当前批注原文] | 分成总金额 | Σ 公会分成明细金额，USD。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第 2.5 项。

[当前批注原文] | 上传文件 | XLSX、XLS 或 CSV，按模板校验。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第 2.6 项。

[当前批注原文] | 错误数据 | 可复制的失败行号、公会 ID 和原因。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第 2.7 项。

[当前批注原文] | 上传人 / 时间 | 当前后台账号和确认导入时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 结果由财务线下核算；校验全部公会 ID 是否存在于“公会账户余额”。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 任一行校验失败则整批不导入、不增加公会账户余额；成功后记录锁定，不可编辑或删除。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 同批文件或来源明细不可重复导入；结果未知先查原批次，成功只返回原记录。分成与修正逐笔叠加，公会停用不影响历史和财务记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 确认上传 -> 逐行校验公会 ID，不经过数据预览；失败 -> 显示行号、ID 和原因，支持复制。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 重新上传 -> 保留分成备注，清空文件和错误结果；全部通过 -> 生成锁定记录并增加对应公会账户余额。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 交互 → 第 4.2 项。


## admin-guild-settlement-record-detail.html / 公会分成记录详情

模块：财务分成；物理页面：liveshow-proto/prototype/pages/admin/finance/admin-guild-settlement-record-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员只读核对一批公会分成上传结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 批次信息 | 备注、记录 ID、上传人和上传时间取导入快照。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 公会数量 | 去重公会明细数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 公会明细 | 公会名称、ID 和分成金额。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 分成总金额 | Σ 全部公会明细金额，必须等于批次总额。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 详情只读，不承担线上审批；始终保留导入时的名称、ID 和金额。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 业务 → 第 3.1 项。


## admin-guild-account-balance.html / 公会账户余额

模块：财务分成；物理页面：liveshow-proto/prototype/pages/admin/finance/admin-guild-account-balance.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询公会线下结算账户及筛选范围汇总。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 字段 → 第 2.2 项。

[当前批注原文] | 账户余额 | 已上传分成入账 + 正向修正 - 负向修正，USD。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 字段 → 第 2.3 项。

[当前批注原文] | 汇总卡 | Σ 当前筛选结果的账户余额。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 查询 -> 更新列表和汇总；点击行或余额 -> 进入公会变更流水。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 交互 → 第 3.1 项。


## admin-guild-balance-change-record.html / 余额变更记录

模块：财务分成；物理页面：liveshow-proto/prototype/pages/admin/finance/admin-guild-balance-change-record.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询并修正单个公会账户余额。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第 2.2 项。

[当前批注原文] | 变更类型 | 收益分成、分成修正。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第 2.3 项。

[当前批注原文] | 变更金额 | 正数增加、负数扣减；不得为 0，最多两位小数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第 2.4 项。

[当前批注原文] | 变更后余额 | 变更前余额 + 有符号变更金额。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第 2.5 项。

[当前批注原文] | 备注 | 分成修正必填。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第 2.6 项。

[当前批注原文] | 操作信息 | 记录编号、操作人和时间系统生成。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 余额变更 -> 输入金额和原因 -> 校验 -> 生成不可修改流水并更新余额；与分成导入逐笔叠加。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 交互 → 第 3.1 项。

[当前批注原文] 2. 超时先按修正编号查原结果，相同编号不重复记账；有意再次修正须新建编号。

来源：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 交互 → 第 3.2 项。


## admin-report-center.html / 报表中心

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-report-center.html；执行视角：平台管理员。

[当前批注原文] 平台管理员从统一入口进入基础数据和财务对账报表。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 字段 → 第 2.2 项。

[当前批注原文] | 基础数据 | 每日统计、用户活跃、主播活跃、直播互动、充值消费和充值用户分层。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 字段 → 第 2.3 项。

[当前批注原文] | 财务对账 | 月度汇总、直播记录、主播业绩、礼物及订单明细。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 仅展示当前角色有权查看的入口；报表权限同时控制查询和导出。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 报表提供数据口径，不在系统内计算具体分成或执行结算审批。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 点击入口 -> 进入对应报表。

来源：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-18

- 主播管理›；a；a:source-21

- 公会管理›；a；a:source-24

- 礼物道具›；a；a:source-27

- 运营配置›；a；a:source-30

- 财务分成›；a；a:source-33

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- 日每日统计›；a；[data-report="每日统计"]

- 活用户活跃汇总（每日）›；a；[data-report="用户活跃汇总（每日）"]

- 播主播活跃汇总（每日）›；a；[data-report="主播活跃汇总（每日）"]

- 互直播间互动汇总（每日）›；a；[data-report="直播间互动汇总（每日）"]

- 充充值消费汇总（每日）›；a；[data-report="充值消费汇总（每日）"]

- 统充值用户分层汇总（每日）›；a；[data-report="充值用户分层汇总（每日）"]

- 汇月度收益支出汇总›；a；[data-report="月度收益支出汇总"]

- 录直播记录明细报表›；a；[data-report="直播记录明细报表"]

- 绩主播业绩分成报表›；a；[data-report="主播业绩分成报表"]

- 赏主播礼物打赏明细报表›；a；[data-report="主播礼物打赏明细报表"]

- 消用户消费汇总报表›；a；[data-report="用户消费汇总报表"]

- 礼礼物消费汇总报表›；a；[data-report="礼物消费汇总报表"]

- 单消费订单明细›；a；[data-report="消费订单明细"]

- 退退款订单明细›；a；[data-report="退款订单明细"]

- 充充值订单明细›；a；[data-report="充值订单明细"]


## admin-data-overview.html / 数据概览

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-data-overview.html；执行视角：平台管理员。

[当前批注原文] 平台管理员按日期范围查看核心指标汇总和每日趋势。

来源：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 场景 → 第 1.1 项。

[当前批注原文] 新用户 ARPU 先按汇总金额 / 汇总人数计算，再四舍五入，固定保留两位小数；分母为 0 时记 0。

来源：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 精度 → 第 2.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第 3.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第 3.2 项。

[当前批注原文] | 活跃 / 新增用户 | 范围内各日打开 App（启动或从后台切回前台）的去重登录用户数之和 / 注册去重人数之和。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第 3.3 项。

[当前批注原文] | 总充值金额 / 人数 | 支付成功实付金额合计 / 各日充值去重人数之和。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第 3.4 项。

[当前批注原文] | 新用户充值金额 | 注册当日支付成功的新用户充值金额合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第 3.5 项。

[当前批注原文] | 新用户 ARPU | 新用户充值金额合计 / 新用户充值人数合计；分母为 0 时记 0。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第 3.6 项。

[当前批注原文] | 达成有效天主播 | 每日累计直播时长满 3 小时的主播计 1 人；所选日期范围内将每日人数相加，同一主播两日达标计 2 人次。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第 3.7 项。

[当前批注原文] 1. 指标卡按日期范围汇总，趋势逐自然日展示；起止同日为单日。

来源：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 业务 → 第 4.1 项。

[当前批注原文] 1. 点击指标卡 -> 切换趋势；查询 -> 校验结束日期不早于开始日期后取数。

来源：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 交互 → 第 5.1 项。

- startDate；input；#startDate

- endDate；input；#endDate

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- ${metric.label}；button；[data-metric="${metric.key}"][aria-label="${metric.label}"]


## admin-daily-statistics.html / 每日统计

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-daily-statistics.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看每日用户、充值、直播和退款指标。

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 场景 → 第 1.1 项。

[当前批注原文] 新用户 ARPU 按当日充值金额 / 充值人数计算，分母为 0 时记 0；显示时四舍五入，固定保留两位小数。

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 精度 → 第 2.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第 3.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第 3.2 项。

[当前批注原文] | 活跃 / 新增用户 | 当日打开 App（启动或从后台切回前台）的去重登录用户数 / 注册的去重用户数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第 3.3 项。

[当前批注原文] | 总充值金额 / 人数 | 当日支付成功实付金额合计 / 去重充值用户数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第 3.4 项。

[当前批注原文] | 新用户充值人数 / 金额 | 当日注册且充值成功的去重人数 / 实付金额合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第 3.5 项。

[当前批注原文] | 新用户 ARPU | 新用户充值金额 / 新用户充值人数；分母为 0 时记 0。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第 3.6 项。

[当前批注原文] | 开播人数 | 当日有实际直播时长的去重主播数；跨天主播在两天各计 1 人。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第 3.7 项。

[当前批注原文] | 达成有效天主播 | 跨天直播时长按业务日拆分，主播当日累计直播时长满 3 小时计 1 人。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第 3.8 项。

[当前批注原文] | 开播时长中位数 | 以各场直播在当天的直播时长为样本求中位数；偶数取中间两项平均，无数据记 0。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第 3.9 项。

[当前批注原文] | 退款订单数 / 金额 | 当日完成的充值退款单数 / 退款金额合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第 3.10 项。

[当前批注原文] 1. 日期按平台统一自然日；主动和被动退款均按完成日统计。

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 业务 → 第 4.1 项。

[当前批注原文] 1. 查询 -> 日期首尾均包含；导出 -> 当前筛选结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 交互 → 第 5.1 项。

- 导出报表；button；#exportBtn

- startDate；input；#startDate

- endDate；input；#endDate

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- ‹；button；button:source-65

- 1；button；button:source-66

- ›；button；button:source-67


## admin-user-active-statistics.html / 用户活跃汇总（每日）

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-user-active-statistics.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看每日登录用户的新老分层和付费规模。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 场景 → 第 1.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第 2.2 项。

[当前批注原文] | 登录用户 | 当日至少成功登录 1 次的去重用户。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第 2.3 项。

[当前批注原文] | 新用户 | 登录用户中当日注册的去重用户。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第 2.4 项。

[当前批注原文] | 老用户 | 登录用户中统计日前已注册的去重用户；登录用户 = 新用户 + 老用户。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第 2.5 项。

[当前批注原文] | 付费用户 | 当日至少 1 笔支付成功充值订单的去重用户。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第 2.6 项。

[当前批注原文] | 汇总卡 | 各日指标求和，不做跨日再次去重。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 查询 -> 按自然日范围过滤；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 交互 → 第 3.1 项。


## admin-host-statistics.html / 主播活跃汇总（每日）

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-host-statistics.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看每日主播认证、开播、有效天、连麦和违规数据。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 场景 → 第 1.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第 2.2 项。

[当前批注原文] | 新增主播 | 当日平台认证通过的去重主播数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第 2.3 项。

[当前批注原文] | 开播人数 | 所选日期范围内有直播时长的去重主播数；本报表逐日计算，跨天主播在两天各计 1 人。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第 2.4 项。

[当前批注原文] | 开播场次 | 当日有实际直播时长的去重直播场次 ID 数；同一场跨天两日各计 1，原始场次仍只有一条。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第 2.5 项。

[当前批注原文] | 开播率 | 当日开播人数 / 当日有效主播总数 × 100%，四舍五入到整数；分母为 0 时记 0，不累加每日比率。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第 2.6 项。

[当前批注原文] | 有效天达标人数 | 主播当日累计直播时长满 3 小时计 1 人；跨天时长分别归日。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第 2.7 项。

[当前批注原文] | 开播时长中位数 | 以各直播场次在当天的直播时长求中位数；偶数取中间两项平均，不重复使用整场时长。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第 2.8 项。

[当前批注原文] | 连麦场次 | 按当日实际发生有效连麦的去重直播场次 ID 统计；直播跨天但连麦未跨天，只计入连麦发生日；连麦跨天则两日各计 1。同一场次同一天多次连麦仍计 1。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第 2.9 项。

[当前批注原文] | 违规主播人数 | 仅统计已确认且未作废的违规记录，按主播 ID 每日去重。用户举报以提交举报时间归日；机审、人工巡查分别以告警时间、巡查记录时间归日，审核确认后回填对应日期，不按审核时间归日。直播跨天不自动在两天计入；两天各有确认违规记录时才分别计入。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第 2.10 项。

[当前批注原文] | 违规场次 | 仅统计已确认且未作废、并关联直播场次的违规记录，按场次 ID 每日去重；归日时间与违规主播人数一致。直播跨天不自动在两天计入；未关联直播场次的账号违规不计入。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第 2.11 项。

[当前批注原文] 1. 查询 -> 更新每日明细和汇总；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 交互 → 第 3.1 项。


## admin-live-statistics.html / 直播间互动汇总（每日）

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-live-statistics.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看每日直播间观看和访问数据。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 场景 → 第 1.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第 2.2 项。

[当前批注原文] | 观众人数 | 当日实际观看直播的去重非运营账号用户数；观看跨天且两天均有观看时，两天各计 1 人。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第 2.3 项。

[当前批注原文] | 观看时长 | 有效观看区间按业务日零点拆分，各日仅累计当天非运营账号实际观看秒数，合计后换算为分钟。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第 2.4 项。

[当前批注原文] | 人均观看时长 | 当日观看总时长 / 当日去重观众人数，四舍五入到分钟；分母为 0 时记 0。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第 2.5 项。

[当前批注原文] | 直播间访问率 | 当日实际成功进入直播间的去重非运营账号用户数 / 截至当日结束累计注册的非运营账号用户总数 × 100%，四舍五入到整数；分母为 0 时记 0。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 查询 -> 按自然日过滤；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 交互 → 第 3.1 项。


## admin-host-live-record-report.html / 直播记录明细报表

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-host-live-record-report.html；执行视角：平台管理员。

[当前批注原文] 平台管理员按开播时间和主播查询直播场次明细。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第 2.2 项。

[当前批注原文] | 主播 / 直播间 ID | 主播 ID 唯一；直播间 ID 长期归属主播。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第 2.3 项。

[当前批注原文] | 房型 | 本场创建时快照。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第 2.4 项。

[当前批注原文] | 时长 | 已结束为结束时间 - 开播时间；直播中为当前时间 - 开播时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第 2.5 项。

[当前批注原文] | 是否达标 | 分别判断本场涉及的各自然日中，主播当日累计直播时长是否满 3 小时；至少有一日达标则本场记为达标。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第 2.6 项。

[当前批注原文] | 观众人数 | 本场成功进入的去重真实用户数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第 2.7 项。

[当前批注原文] | 消费金币 | 本场普通、定制、门票订单消费金币 + 幸运礼物订单净消费金币；虚拟金币不计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 每次开播一条场次；结束后保留消费、处置和收益。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 以开播日期和主播 ID 过滤；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 交互 → 第 4.1 项。

- 导出报表；button；#exportBtn

- startDate；input；#startDate

- endDate；input；#endDate

- 请输入主播 id；input；#hostId

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- ‹；button；button:source-63

- 1；button；button:source-64

- ›；button；button:source-65


## admin-recharge-statistics.html / 充值消费汇总（每日）

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-recharge-statistics.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看每日充值、金币发行和消费汇总。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 场景 → 第 1.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第 2.2 项。

[当前批注原文] | 总充值金额 / 人数 / 订单 | 支付成功实付金额合计 / 去重用户数 / 订单数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第 2.3 项。

[当前批注原文] | 客单价 | 总充值金额 / 充值人数，四舍五入并固定保留两位小数；分母为 0 时记 0。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第 2.4 项。

[当前批注原文] | 充值金币 | 支付成功订单基础金币合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第 2.5 项。

[当前批注原文] | 充值赠送 / 系统赠送金币 | 套餐赠送 / 签到、任务、活动等发放合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第 2.6 项。

[当前批注原文] | 消费金币 | 普通、定制、门票订单消费金币 + 幸运礼物订单净消费金币 + 购买装扮扣减金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第 2.7 项。

[当前批注原文] | 金币净增量 | 充值金币 + 充值赠送金币 + 系统赠送金币 - 消费金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 退款扣回金币按退款资产流水单列，不并入消费金币。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 更新明细和汇总；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 交互 → 第 4.1 项。


## admin-user-activity-statistics.html / 充值用户分层汇总（每日）

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-user-activity-statistics.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看每日新老用户充值分层。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 场景 → 第 1.1 项。

[当前批注原文] 新、老用户 ARPU 分别按各自充值金额 / 充值人数计算，分母为 0 时记 0；显示时四舍五入，固定保留两位小数。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 精度 → 第 2.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第 3.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第 3.2 项。

[当前批注原文] | 总充值金额 | 新用户充值金额 + 老用户充值金额。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第 3.3 项。

[当前批注原文] | 总充值人数 | 新用户充值人数 + 老用户充值人数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第 3.4 项。

[当前批注原文] | 新 / 老用户 | 当日注册 / 统计日前注册且当日充值成功的去重用户。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第 3.5 项。

[当前批注原文] | 新用户 ARPU | 新用户充值金额 / 新用户充值人数；分母为 0 时记 0。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第 3.6 项。

[当前批注原文] | 老用户 ARPU | 老用户充值金额 / 老用户充值人数；分母为 0 时记 0。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第 3.7 项。

[当前批注原文] 1. 查询 -> 按自然日过滤；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 交互 → 第 4.1 项。


## admin-monthly-income-expense.html / 月度收益支出汇总

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-monthly-income-expense.html；执行视角：平台管理员。

[当前批注原文] 平台管理员按自然月核对收益、累计充值和累计退款。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 场景 → 第 1.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 字段 → 第 2.2 项。

[当前批注原文] | 收益 | 当月普通、定制、幸运礼物和门票形成的主播收益金币合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 字段 → 第 2.3 项。

[当前批注原文] | 累计充值 | 当月支付成功充值实付金额合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 字段 → 第 2.4 项。

[当前批注原文] | 累计退款 | 当月完成充值退款金额合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 充值退款不撤销已完成消费和收益。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 列表展示全部月份；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 交互 → 第 4.1 项。


## admin-monthly-host-share.html / 主播业绩分成报表

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-monthly-host-share.html；执行视角：平台管理员。

[当前批注原文] 平台管理员按日期范围核对主播有效天、场次和各类收益。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 场景 → 第 1.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第 2.2 项。

[当前批注原文] | 统计天数 | 结束日期 - 开始日期 + 1。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第 2.3 项。

[当前批注原文] | 达标天数 | 单日累计直播时长不少于 3 小时的自然日数，每日最多 1 天。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第 2.4 项。

[当前批注原文] | 直播场次 | 场次只要与所选日期范围有实际直播时间交集就纳入，包括查询开始日前开播、查询期内仍在播的场次；范围内按场次 ID 去重，同一场跨两天仍计 1 场。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第 2.5 项。

[当前批注原文] | 普通 / 定制 / 门票收益 | 对应成功真实金币消费合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第 2.6 项。

[当前批注原文] | 幸运礼物收益 | Σ（礼物价值 × 当时配置比例），默认 1%。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第 2.7 项。

[当前批注原文] | 主播收益 | 普通 + 定制 + 幸运 + 门票收益。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 虚拟金币、失败或撤销消费不计；报表不计算具体分成。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 按日期、主播或公会聚合；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 交互 → 第 4.1 项。


## admin-monthly-host-earnings.html / 主播礼物打赏明细报表

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-monthly-host-earnings.html；执行视角：平台管理员。

[当前批注原文] 平台管理员按主播和礼物核对打赏数量及主播收益。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 场景 → 第 1.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第 2.2 项。

[当前批注原文] | 单价 / 份数 | 赠送时礼物单价快照 / 成功赠送数量合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第 2.3 项。

[当前批注原文] | 普通 / 定制收益 | 单价 × 份数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第 2.4 项。

[当前批注原文] | 幸运礼物收益 | 单价 × 份数 × 赠送时配置比例，默认 1%；返奖不影响。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第 2.5 项。

[当前批注原文] | 虚拟金币记录 | 不进入本报表。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 查询 -> 按日期、主播、礼物和类型聚合；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 交互 → 第 3.1 项。


## admin-monthly-viewer-consumption.html / 用户消费汇总报表

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-monthly-viewer-consumption.html；执行视角：平台管理员。

[当前批注原文] 平台管理员按用户核对各类真实金币净消耗。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 场景 → 第 1.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 字段 → 第 2.2 项。

[当前批注原文] | 普通 / 定制 / 门票 | 成功订单扣减金币合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 字段 → 第 2.3 项。

[当前批注原文] | 幸运礼物 | 全部开奖后一次结算的送出价值－返奖金币，可为负。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 字段 → 第 2.4 项。

[当前批注原文] | 购买装扮 | 成功购买装扮扣减的真实金币合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 字段 → 第 2.5 项。

[当前批注原文] | 累计消费 | 普通 + 定制 + 幸运礼物净消耗 + 门票 + 购买装扮。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 失败、撤销和虚拟金币不计；充值退款不回滚已完成消费。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 按日期和用户聚合；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 交互 → 第 4.1 项。


## admin-monthly-gift-sales.html / 礼物消费汇总报表

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-monthly-gift-sales.html；执行视角：平台管理员。

[当前批注原文] 平台管理员按礼物核对成功赠送数量和礼物价值。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 场景 → 第 1.1 项。

[当前批注原文] | 指标 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 字段 → 第 2.2 项。

[当前批注原文] | 单价 | 赠送时商品金币单价快照。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 字段 → 第 2.3 项。

[当前批注原文] | 销量 | 成功赠送份数合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 字段 → 第 2.4 项。

[当前批注原文] | 销售额 | Σ（单价 × 份数），表示礼物价值；幸运礼物不减返奖。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 仅真实金币成功消费，虚拟金币送礼不计。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 按日期、礼物和类型聚合；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 交互 → 第 4.1 项。


## admin-consumption-order-detail-report.html / 消费订单明细

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-consumption-order-detail-report.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询真实金币消费订单明细。

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第 2.2 项。

[当前批注原文] | 礼物单价 / 份数 | 消费时单价快照 / 成功数量。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第 2.3 项。

[当前批注原文] | 消费金币 | 普通、定制、门票为单价 × 份数；幸运礼物为全部开奖后的送出价值－返奖，可为负。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第 2.4 项。

[当前批注原文] | 主播收益 | 普通、定制、门票 = 消费金币；幸运礼物 = 礼物价值 × 配置比例。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第 2.5 项。

[当前批注原文] | 场次 ID | 消费发生的直播场次。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 只统计成功真实金币消费；消费订单只读且不可退款。

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 时间和关键字取交集；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 交互 → 第 4.1 项。


## admin-refund-order-detail-report.html / 退款订单明细

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-refund-order-detail-report.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询已完成充值退款明细。

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 字段 → 第 2.2 项。

[当前批注原文] | 退款时间 | 主动或被动退款的完成时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 字段 → 第 2.3 项。

[当前批注原文] | 退款用户 / 商品 | 原充值订单用户和套餐。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 字段 → 第 2.4 项。

[当前批注原文] | 退款金额 | 原订单实付金额，全额退款，USD。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 仅充值退款，不包含礼物或门票消费退款。

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 时间和用户取交集；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 交互 → 第 4.1 项。


## admin-recharge-order-detail-report.html / 充值订单明细

模块：数据分析；物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-recharge-order-detail-report.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询支付成功的充值订单明细。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第 2.2 项。

[当前批注原文] | 充值时间 | 支付成功时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第 2.3 项。

[当前批注原文] | 充值用户 / 套餐 | 原订单用户和套餐快照。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第 2.4 项。

[当前批注原文] | 支付渠道 | 实际完成支付的渠道。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第 2.5 项。

[当前批注原文] | 充值金额 | 实付金额，USD。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 仅支付成功订单；退款在退款报表单列。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 查询 -> 时间和用户取交集；导出 -> 当前结果。

来源：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 交互 → 第 4.1 项。


## admin-operation-accounts.html / 账号列表

模块：运营账号；物理页面：liveshow-proto/prototype/pages/admin/accounts/admin-operation-accounts.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查询公会创建的运营账号，并执行平台允许的启停或权限锁定。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第 2.2 项。

[当前批注原文] | 运营账号 / 公会 | 账号由所属公会创建，登录账号全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第 2.3 项。

[当前批注原文] | 累计 / 本月消费 | 虚拟金币成功送礼消耗合计 / 当月合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第 2.4 项。

[当前批注原文] | 账户余额 | 虚拟金币发放合计 - 虚拟金币消费合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第 2.5 项。

[当前批注原文] | 本月发放 | 当月公会发放虚拟金币合计。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第 2.6 项。

[当前批注原文] | 状态 | 启用、停用；平台可独立停用账号或关闭公会管理权限。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 运营账号没有真实金币，只有虚拟金币；只能由所属公会发放，不能通过充值或任务获得，平台不创建运营账号也不发币。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 平台停用运营账号使其旧会话失效、不可送礼，公会不可修改其启停状态；关闭运营账号管理权限也只限制公会修改其状态。两者不影响有权限且未停用的公会发币；公会自身停用时，当前选择该公会的管理账号退出登录，不能新发币。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 运营账号可以赠送普通、定制礼物；运营账号功能白名单见「系统概要」。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 查询 -> 条件取交集；详情 -> 查看账号、发放和送礼记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 交互 → 第 4.1 项。

- 名称或账号；input；#keyword

- 全部公会；select；#guildFilter

- 全部状态启用禁用；select；#statusFilter

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- ‹；button；button:source-76

- 1；button；button:source-77

- ›；button；button:source-78

- 详情；a；a:source-17


## admin-operation-account-detail.html / 运营账号主页

模块：运营账号；物理页面：liveshow-proto/prototype/pages/admin/accounts/admin-operation-account-detail.html；执行视角：平台管理员。

[当前批注原文] 平台管理员查看运营账号资料、虚拟金币发放和送礼记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 账号资料 | 头像、名称、登录账号和所属公会，由公会维护。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 虚拟金币余额 | Σ 发放金币 - Σ 成功消费金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 发放记录 | 发放后余额 = 发放前余额 + 发放金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 送礼记录 | 消费金币 = 礼物单价 × 数量。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 公会管理权限 | 开启或关闭；关闭时公会端账号状态开关显示“权限已锁定”。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 运营账号没有真实金币；虚拟金币只能由所属公会发放，不能充值或通过任务获得。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 平台停用账号或关闭公会管理权限时，公会均不可修改账号状态；两种状态均不影响有权限且未停用的公会发币。公会自身停用时，当前选择该公会的管理账号退出登录，不能新发币。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 账号可免票、免密码进入直播间；虚拟金币仅可用于赠送普通礼物和定制礼物，不能赠送幸运礼物，不能购买装扮、门票或用于其他消费；运营账号不能加入粉丝团。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 业务 → 第 3.3 项。

[当前批注原文] 4. 平台当前只查看、启停或锁定；页面“编辑资料、重置密码”属于公会权限，平台不得执行。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 业务 → 第 3.4 项。

[当前批注原文] 1. 切换 Tab -> 加载记录；平台启停或锁定 -> 确认后留痕。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 交互 → 第 4.1 项。

- ‹ 返回账号列表；a；a:source-28

- 编辑资料；button；#editBtn

- 重置密码；button；#passwordBtn

- statusToggle；input；#statusToggle

- managementToggle；input；#managementToggle

- 发放记录；button；[data-record-tab="issue"]

- 送礼记录；button；[data-record-tab="gift"]

- ×；button；[data-close="editOverlay"]

- 上传头像；button；#editAvatarBtn

- editAvatarInput；input；#editAvatarInput

- nameInput；input；#nameInput

- accountInput；input；#accountInput

- guildInput；select；#guildInput

- 取消；button；[data-close="editOverlay"]

- 保存；button；button:source-108

- ×；button；[data-close="passwordOverlay"]

- 取消；button；[data-close="passwordOverlay"]

- 确认重置；button；#passwordConfirm


## admin-operation-issue-records.html / 发放记录

模块：运营账号；物理页面：liveshow-proto/prototype/pages/admin/accounts/admin-operation-issue-records.html；执行视角：平台管理员。

[当前批注原文] 平台管理员只读查询公会向运营账号发放虚拟金币的记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第 2.2 项。

[当前批注原文] | 发放金币 | 本次公会发放的正整数虚拟金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第 2.3 项。

[当前批注原文] | 发放后余额 | 发放前余额 + 发放金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第 2.4 项。

[当前批注原文] | 操作人 | 实际执行发放的公会账号。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第 2.5 项。

[当前批注原文] | 发放时间 | 发放成功时间，计入对应自然月额度。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 虚拟金币只能由所属公会发放，不能通过充值或任务获得；平台不执行发放。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 运营账号没有真实金币，虚拟金币与真实金币隔离且不可转换。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 查询 -> 公会、账号和时间取交集。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 交互 → 第 4.1 项。

- 全部公会；select；#guildFilter

- 输入名称或 ID；input；#accountKeyword

- startDate；input；#startDate

- endDate；input；#endDate

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- ‹；button；button:source-66

- 1；button；button:source-67

- ›；button；button:source-68


## admin-operation-gift-records.html / 送礼记录

模块：运营账号；物理页面：liveshow-proto/prototype/pages/admin/accounts/admin-operation-gift-records.html；执行视角：平台管理员。

[当前批注原文] 平台管理员只读查询运营账号虚拟金币送礼记录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 字段 → 第 2.2 项。

[当前批注原文] | 礼物 / 主播 | 赠送时普通或定制礼物及接收主播快照。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 字段 → 第 2.3 项。

[当前批注原文] | 消费金币 | 礼物单价 × 赠送数量，从虚拟金币账户扣减。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 字段 → 第 2.4 项。

[当前批注原文] | 赠送时间 | 成功扣减和送礼完成时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 虚拟金币仅可用于赠送普通礼物和定制礼物，不能赠送幸运礼物，不能购买装扮、门票或用于其他消费。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 运营账号贡献值始终为 0，不进入任何榜单或排行；虚拟送礼仅计入公屏消息和礼物效果，不计入真实消费、主播收益或分成。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 输入运营账号昵称或账号 ID，忽略大小写进行模糊搜索；与所属公会、赠送时间条件取交集。登录账号不作为搜索字段。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 详情 -> 查看完整快照。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 交互 → 第 4.2 项。

- 全部公会；select；#guildFilter

- 输入运营账号昵称或 ID；input；#accountFilter

- startDate；input；#startDate

- endDate；input；#endDate

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- ‹；button；button:source-65

- 1；button；button:source-66

- ›；button；button:source-67

- ×；button；[data-close="detailOverlay"]

- 关闭；button；[data-close="detailOverlay"]

- 详情；button；[data-detail="${record.id}"]


## admin-operation-guild-controls.html / 额度限制

模块：运营账号；物理页面：liveshow-proto/prototype/pages/admin/accounts/admin-operation-guild-controls.html；执行视角：平台管理员。

[当前批注原文] 平台管理员配置公会运营账号的月度虚拟金币额度。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 计算方式 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第 2.2 项。

[当前批注原文] | 单账号月度额度 | 单个运营账号自然月累计可获虚拟金币上限。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第 2.3 项。

[当前批注原文] | 公会月度额度 | 公会全部运营账号自然月累计发放上限。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第 2.4 项。

[当前批注原文] | 本月累计已发放 | Σ 本月该公会成功发放金币。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第 2.5 项。

[当前批注原文] | 账户余额累计 | Σ 该公会全部运营账号当前虚拟金币余额。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第 2.6 项。

[当前批注原文] | 本月累计消费 | Σ 本月虚拟金币成功送礼消费。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第 2.7 项。

[当前批注原文] | 本月剩余额度 | max（公会月度额度 - 本月累计已发放，0）。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 额度只控制所属公会向运营账号发放的虚拟金币；运营账号不能通过充值或任务获得金币。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 两项月额度均可调低至本月已发放量以下，保存后立即生效，不追回已成功发币；后续发币按最新额度同时校验并占用公会与账号剩余额度，多笔请求按服务端成功顺序扣减。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 单月累计上限必须大于单月单账号上限，两者相等时不可保存。发币结果不明先查原编号，同次重试不得再次占用额度。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 配置额度 -> 单月累计上限小于或等于单月单账号上限时不保存，并提示“单月累计上限须大于单月单账号上限”；校验通过后保存并立即按新额度限制公会后续发放。

来源：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 交互 → 第 4.1 项。

- 公会名称或 ID；input；#guildKeyword

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- ×；button；[data-close="quotaOverlay"]

- singleLimitValue；input；#singleLimitValue

- monthlyLimitValue；input；#monthlyLimitValue

- 取消；button；[data-close="quotaOverlay"]

- 保存；button；button:source-70

- 配置额度；button；[data-quota="${guild.id}"]


## admin-system-account.html / 后台账号

模块：系统配置；物理页面：liveshow-proto/prototype/pages/admin/system/admin-system-account.html；执行视角：平台管理员。

[当前批注原文] 超级管理员查询、新建、编辑和启停后台账号。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第 2.2 项。

[当前批注原文] | 账号 ID | 系统生成，全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第 2.3 项。

[当前批注原文] | 后台账号 | 登录名全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第 2.4 项。

[当前批注原文] | 姓名 / 角色 | 姓名必填；角色决定菜单权限。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第 2.5 项。

[当前批注原文] | 状态 | 启用、停用；停用立即禁止登录。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第 2.6 项。

[当前批注原文] | 登录 / 更新时间 | 最近成功登录时间 / 最近资料或状态变更时间。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 系统内置超级管理员账号不可停用。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 所有后台账号仅支持单设备登录；新设备登录成功后旧会话立即失效，登录失败不影响原会话；旧设备检测到会话失效后提示“账号已在其他设备登录”，确认后清除本地会话并返回后台登录页。后续新增后台登录页沿用本规则。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 后台账号停用或重置密码后，目标账号当前会话立即失效并返回登录页；旧页面不能发起新操作。变更前已提交的请求按原请求继续处理。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 启停 -> 填写原因并确认 -> 立即生效并留痕；编辑 -> 账号详情。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置›；a；a:source-31

- 财务分成›；a；a:source-34

- 数据分析›；a；a:source-37

- 系统配置›；button；[data-menu="系统配置"]

- 新建账号；a；a:source-56

- 输入账号或姓名；input；#accountKey

- 全部角色；select；#roleFilter

- 全部状态 启用 停用；select；#statusFilter

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- 全部；button；[data-status]

- 启用；button；[data-status="enabled"]

- 停用；button；[data-status="disabled"]

- ‹；button；button:source-97

- 1；button；button:source-98

- ›；button；button:source-99

- ×；button；[data-close="statusOverlay"]

- statusReason；textarea；#statusReason

- 取消；button；[data-close="statusOverlay"]

- 确认；button；#statusConfirm

- ${x.username} 账号状态；input；[data-status-toggle="${x.id}"][aria-label="${x.username} 账号状态"]

- 编辑；a；a:source-15


## admin-system-account-detail.html / 账号编辑

模块：系统配置；物理页面：liveshow-proto/prototype/pages/admin/system/admin-system-account-detail.html；执行视角：平台管理员。

[当前批注原文] 超级管理员新增或编辑后台账号及所属角色。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 账号 ID | 新建系统生成，编辑只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 后台账号 / 姓名 | 均必填；登录账号全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 所属角色 | 必选启用角色，权限继承角色配置。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 初始密码 | 新建必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 新密码 / 确认 | 两次一致；新密码须为 8-20 位，至少包含字母、数字、符号中的 2 种，保存后立即生效。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 状态 | 启用、停用。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 超级管理员内置账号的账号、角色和状态不可修改。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 1. 保存 -> 校验唯一性和角色 -> 更新；重置密码 -> 校验两次输入 -> 替换旧密码，目标账号当前会话立即失效并返回登录页。重置前已提交的请求继续处理，之后须重新登录。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置›；a；a:source-31

- 财务分成›；a；a:source-34

- 数据分析›；a；a:source-37

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回后台账号；a；a:source-53

- 取消；a；a:source-58

- 保存；button；button:source-59

- username；input；#username

- displayName；input；#displayName

- roleId；select；#roleId

- 至少 8 位字符；input；#password

- 重置密码；button；#resetPasswordBtn

- enabled；input；#enabled

- 关闭；button；#closeResetPasswordBtn

- 8-32 位字符；input；#newPassword

- 再次输入新密码；input；#confirmPassword

- 取消；button；#cancelResetPasswordBtn

- 确认重置；button；button:source-111


## admin-system-role.html / 角色管理

模块：系统配置；物理页面：liveshow-proto/prototype/pages/admin/system/admin-system-role.html；执行视角：平台管理员。

[当前批注原文] 超级管理员查询、新建、编辑和启停后台角色。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第 2.2 项。

[当前批注原文] | 角色 ID | 系统生成，全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第 2.3 项。

[当前批注原文] | 角色名称 | 全局不可重复。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第 2.4 项。

[当前批注原文] | 关联账号 | 当前绑定该角色的后台账号数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第 2.5 项。

[当前批注原文] | 状态 | 启用、停用；停用后关联账号立即失去该角色权限。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 内置超级管理员角色拥有全部权限，不可修改或停用。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 角色停用或撤权后按当前所有有效角色重新计算账号权限；旧页面即使可见，封禁等高权限操作也须在执行时重新校验，已撤销权限的请求拒绝。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 启停 -> 确认影响账号后执行；编辑 -> 角色详情。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置›；a；a:source-31

- 财务分成›；a；a:source-34

- 数据分析›；a；a:source-37

- 系统配置›；button；[data-menu="系统配置"]

- 新建角色；a；a:source-56

- 输入角色名称；input；#roleKey

- 全部状态 启用 停用；select；#statusFilter

- 重置；button；#resetBtn

- 查询；button；#searchBtn

- ‹；button；button:source-88

- 1；button；button:source-89

- ›；button；button:source-90

- ×；button；[data-close="statusOverlay"]

- 取消；button；[data-close="statusOverlay"]

- 确认；button；#statusConfirm

- ${x.name} 角色状态；input；[data-status-toggle="${x.id}"][aria-label="${x.name} 角色状态"]

- 编辑；a；a:source-14


## admin-system-role-detail.html / 角色编辑

模块：系统配置；物理页面：liveshow-proto/prototype/pages/admin/system/admin-system-role-detail.html；执行视角：平台管理员。

[当前批注原文] 超级管理员新增或编辑角色及菜单权限。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 角色 ID | 新建系统生成，编辑只读。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 角色名称 | 必填且全局唯一。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 角色状态 | 启用、停用。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 菜单权限 | 与后台一级、二级菜单一致；已选择数 = 勾选叶子权限数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 勾选父级联动全部子级；取消全部子级同步取消父级。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 内置超级管理员默认全部权限且不可修改。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 业务 → 第 3.2 项。

[当前批注原文] 1. 全选或全不选 -> 更新权限树；保存 -> 校验名称和权限 -> 对关联账号立即生效。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 交互 → 第 4.1 项。

- 用户管理›；a；a:source-19

- 主播管理›；a；a:source-22

- 公会管理›；a；a:source-25

- 礼物道具›；a；a:source-28

- 运营配置›；a；a:source-31

- 财务分成›；a；a:source-34

- 数据分析›；a；a:source-37

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回角色管理；a；a:source-53

- 取消；a；a:source-58

- 保存；button；button:source-59

- roleName；input；#roleName

- enabled；input；#enabled

- 全部展开；button；[data-tree-action="expand"]

- 全部收起；button；[data-tree-action="collapse"]

- 全选；button；[data-tree-action="select"]

- 全不选；button；[data-tree-action="clear"]


## admin-system-parameter.html / 入口待确认

[入口待确认] 当前查看器没有登记可操作的物理入口；仅保留业务证据，不生成虚构入口用例。

[当前批注原文] 1. 参数仅影响生效时间之后创建的业务记录；历史记录保留原参数版本。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-parameter.html → 业务 → 第 1.1 项。

[当前批注原文] 2. 仅具备系统参数权限的后台账号可编辑、启用或停用参数。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-parameter.html → 业务 → 第 1.2 项。


## admin-system-parameter-detail.html / 入口待确认

[入口待确认] 当前查看器没有登记可操作的物理入口；仅保留业务证据，不生成虚构入口用例。

[当前批注原文] 1. 参数支持立即或未来生效；同一参数以生效时间最近且已启用的配置为准。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-parameter-detail.html → 业务 → 第 1.1 项。

[当前批注原文] 2. 保存参数不覆盖历史值，系统保留变更前后内容、操作人和时间。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-parameter-detail.html → 业务 → 第 1.2 项。


## admin-system-audit.html / 入口待确认

[入口待确认] 当前查看器没有登记可操作的物理入口；仅保留业务证据，不生成虚构入口用例。

[当前批注原文] 1. 账号、角色、参数及其他关键业务操作自动写入审计日志。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-audit.html → 业务 → 第 1.1 项。

[当前批注原文] 2. 审计日志仅支持查询和查看，不允许编辑或删除。

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-audit.html → 业务 → 第 1.2 项。


## admin-system-audit-detail.html / 入口待确认

[入口待确认] 当前查看器没有登记可操作的物理入口；仅保留业务证据，不生成虚构入口用例。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-audit-detail.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-audit-detail.html → 字段 → 第 1.2 项。

[当前批注原文] | 字段变更 | 展示业务对象关键字段的变更前后值；未变更字段不重复展示。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-system-audit-detail.html → 字段 → 第 1.3 项。


## admin-consumption-order-detail.html / 消费订单详情

模块：订单管理；物理页面：liveshow-proto/prototype/pages/admin/orders/admin-consumption-order-detail.html；执行视角：平台管理员。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第 1.2 项。

[当前批注原文] | 消费类型 | 普通礼物、定制礼物、幸运礼物、门票。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第 1.3 项。

[当前批注原文] | 数量 | 成功购买或赠送份数；连送逐个计数。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第 1.4 项。

[当前批注原文] | 消费金币 | 普通、定制、门票按单价 × 数量扣减；幸运礼物为全部开奖后的送出价值－返奖，可为负。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第 1.5 项。

[当前批注原文] | 主播信息 | 礼物接收或门票所属主播。 |

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第 1.6 项。

[当前批注原文] 1. 幸运礼物送出前仅按礼物价值校验余额，全部开奖后确定订单净消费；钱包分别记送出扣减和返奖增加。余额不足或条件失败不开奖、不生成成功订单。

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 消费订单不支持退款，充值退款也不撤销已完成消费。

来源：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 业务 → 第 2.2 项。

- 用户管理›；a；a:source-20

- 主播管理›；a；a:source-23

- 公会管理›；a；a:source-26

- 礼物道具›；a；a:source-29

- 运营配置›；a；a:source-32

- 财务分成›；a；a:source-35

- 数据分析›；button；[data-menu="数据分析"]

- 系统配置›；button；[data-menu="系统配置"]

- ‹ 返回消费订单；a；a:source-54

- 消费去向；button；button:source-67


## 已确认专项结论

## 1. 原始输入

分成规则包含主播、公会、平台比例，合计 100%，展示编辑日期。保存后立即生效；每个礼物 SKU 绑定一条分成规则。

## 7. 已确认结论

| 结论 | 来源 | 状态 | PRD处理方式 |
|---|---|---|---|
| 分成规则含三方比例和编辑日期，保存后立即生效 | 用户确认 | 已确认 | 必写 |
| 礼物 SKU 各绑定一条分成规则 | 用户确认 | 已确认 | 必写 |

来源：liveshow-proto/workspace/2026-08/REQ-002-商品SKU分成规则/需求梳理-商品SKU分成规则.md；其余整体方案和补充规则未因本次重建升级为已确认要求。
