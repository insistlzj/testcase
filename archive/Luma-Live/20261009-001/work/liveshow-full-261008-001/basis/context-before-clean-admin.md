# 管理后台项目需求清单

> 本轮重建中：当前验收依据以系统概要和下方当前原型批注为准。展开末尾“同步前派生内容”仅用于逐项追溯，不定义本轮业务预期。

## 当前原型结构化批注（待逐项与系统概要核对）

本节仅保存当前原型的页面、视图、条件及操作原文；同一业务事项以系统概要优先，待确认或实现缺口不自动转为正式验收结论。

### admin-dashboard.html（工作台）

物理页面：liveshow-proto/prototype/pages/admin/dashboard/admin-dashboard.html；查看器节点：admin-dashboard.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看最新经营指标、近 7 日趋势、被动退款和快捷入口。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第2项。

[来源原文] | 活跃用户 / 新增用户 | 最新自然日打开 App（启动或从后台切回前台）的去重登录用户数 / 完成注册的去重用户数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第3项。

[来源原文] | 总充值金额 / 人数 | 支付成功充值订单的实付金额合计 / 去重用户数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第4项。

[来源原文] | 新用户充值金额 | 最新自然日注册用户当日支付成功的充值金额合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第5项。

[来源原文] | 新用户 ARPU | 新用户充值金额 / 新用户充值人数；分母为 0 时记 0。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第6项。

[来源原文] | 达成有效天主播 | 最新自然日累计有效直播不少于 3 小时的去重主播数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第7项。

[来源原文] | 被动退款 | 除后台手动退款外的已完成充值退款，包括用户拒付及通过 Apple/Google 支付渠道退款成功的订单；按退款时间倒序。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 指标卡取最新自然日，趋势取截至该日最近 7 个自然日。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 业务 → 第1项。

[来源原文] 2. 除运营账号、虚拟金币发放和消费明细外，所有业务统计、报表、榜单和汇总均排除运营账号及其行为数据。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 点击指标卡 -> 切换趋势；刷新 -> 重新取数；点击退款记录或快捷入口 -> 进入对应页面。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-dashboard.html → 交互 → 第1项。

### admin-user-list.html（用户管理）

物理页面：liveshow-proto/prototype/pages/admin/user/admin-user-list.html；查看器节点：admin-user-list.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询用户并查看详情、封禁或解封。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第2项。

[来源原文] | 用户信息 | 头像、昵称和全局唯一用户 ID。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第3项。

[来源原文] | 账号状态 | 仅正常、封禁。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第4项。

[来源原文] | 财富等级 | 当前等级；筛选上下限为非负整数且上限不得小于下限。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第5项。

[来源原文] | 累计充值 | 支付成功充值订单实付金额合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第6项。

[来源原文] | 累计消费 | 普通、定制、门票扣减金币 + 幸运礼物扣减金币 - 幸运礼物返奖；失败、撤销和虚拟金币不计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第7项。

[来源原文] | 金币余额 | 当前真实金币余额；充值退款可使其为负。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第8项。

[来源原文] | 所属公会 | 当前有效关系，无公会显示“-”。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第9项。

[来源原文] | 注册时间 | 首次注册时间；时间筛选首尾均包含。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 字段 → 第10项。

#### 业务

[来源原文] 1. 封禁后立即下线，正在直播时同时关播，未登录账号禁止登录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 条件取交集；导出 -> 当前筛选结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 交互 → 第1项。

[来源原文] 2. 封禁或解封 -> 填写原因并确认 -> 更新并留痕。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-list.html → 交互 → 第2项。

### admin-user-detail.html（用户管理）

物理页面：liveshow-proto/prototype/pages/admin/user/admin-user-detail.html；查看器节点：admin-user-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员核对单个用户的资料、资产、设备、关系和违规记录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第2项。

[来源原文] | 基础资料 | 用户 ID、昵称、手机号、地区、注册时间和账号状态取当前值。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第3项。

[来源原文] | 金币余额 | 当前真实金币余额；负数时禁止消费。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第4项。

[来源原文] | 充值流水 | 充值订单、基础金币、赠送金币、渠道和状态。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第5项。

[来源原文] | 消费流水 | 商品、数量、扣减金币、主播和直播场次，只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第6项。

[来源原文] | 登录设备 | 设备、系统、应用版本、最近登录时间和状态。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第7项。

[来源原文] | 关注 / 粉丝 | 当前有效关系。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第8项。

[来源原文] | 违规记录 | 举报或审核来源、结论、处置和时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 字段 → 第9项。

#### 业务

[来源原文] 1. 解封只恢复登录，不自动恢复直播权限。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 业务 → 第1项。

[来源原文] 2. 充值退款扣回原订单全部到账金币，但不撤销已完成消费。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 切换 Tab -> 加载明细；账号处置 -> 填写原因并确认 -> 更新并留痕。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-detail.html → 交互 → 第1项。

### admin-host-list.html（主播管理）

物理页面：liveshow-proto/prototype/pages/admin/host/admin-host-list.html；查看器节点：admin-host-list.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询主播并管理账号、直播权限和公会管理权限。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第2项。

[来源原文] | 主播 / 公会 | 主播身份来自认证通过；公会为当前有效关系。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第3项。

[来源原文] | 账号状态 | 仅正常、封禁，独立于直播权限。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第4项。

[来源原文] | 开播权限 | 最终权限 = 账号可用且公会有效且认证通过且平台开启且公会开启。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第5项。

[来源原文] | 金币收益 | 普通、定制和门票按实际消费；幸运礼物按礼物价值 × 配置比例；虚拟金币不计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第6项。

[来源原文] | 违规次数 | 已确认违规记录数，不含不成立或已作废。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 平台关闭直播权限时立即关播并禁止再次开播。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 业务 → 第1项。

[来源原文] 2. 锁定期间公会设置跟随平台且不可改；解锁后恢复锁定前设置并重算权限。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 变更权限、警告、封禁或解封 -> 填写原因并确认 -> 记录前后值、操作人和时间；导出当前筛选结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-list.html → 交互 → 第1项。

### admin-host-detail.html（主播管理）

物理页面：liveshow-proto/prototype/pages/admin/host/admin-host-detail.html；查看器节点：admin-host-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看主播身份、直播、收益、粉丝团和违规信息并执行处置。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第2项。

[来源原文] | 平台直播权限 | 平台控制项；关闭即结束当前直播。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第3项。

[来源原文] | 公会管理权限 | 关闭后公会不可修改；锁定期间保留公会原设置。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第4项。

[来源原文] | 直播记录 | 每次开播生成独立场次并保留房型、时长、消费、处置和收益。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第5项。

[来源原文] | 收益 | 普通、定制、门票按实际消费；幸运礼物 = 礼物价值 × 配置比例，默认 1%。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第6项。

[来源原文] | 违规记录 | 已确认处置及时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 封禁账号与关闭直播权限独立；解封不恢复直播权限。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 切换 Tab -> 加载记录；权限或账号处置 -> 填写原因并确认 -> 更新并留痕。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-detail.html → 交互 → 第1项。

### admin-host-review.html（主播管理）

物理页面：liveshow-proto/prototype/pages/admin/host/admin-host-review.html；查看器节点：admin-host-review.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询公会初审通过后提交的平台主播认证申请。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第2项。

[来源原文] | 申请单号 | 每次提交生成唯一单号；重新申请生成新单。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第3项。

[来源原文] | 主播信息 | 通过前仍为用户。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第4项。

[来源原文] | 公会信息 | 本次申请目标公会及 ID。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第5项。

[来源原文] | 认证状态 | 待审核、已通过、已驳回、已失效；后三者为终态。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第6项。

[来源原文] | 提交时间 | 公会初审通过并提交平台的时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第7项。

[来源原文] | 失效原因 / 时间 | 已失效时在详情展示申请公会已停用及失效时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 平台通过前无主播身份；公会或平台驳回后本次申请单结束。用户修改材料并重新申请时生成新单，须由公会重新审核，通过后才提交平台；旧单结果只读保留，不继承到新单。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 业务 → 第1项。

[来源原文] 2. 公会停用时，该公会已进入平台终审且仍待审核的申请自动变为已失效；公会初审阶段的申请不适用此触发规则。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 状态、主播和公会筛选取交集；详情 -> 核验材料并处理。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review.html → 交互 → 第1项。

### admin-host-review-detail.html（主播管理）

物理页面：liveshow-proto/prototype/pages/admin/host/admin-host-review-detail.html；查看器节点：admin-host-review-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员核验身份材料并完成主播认证终审。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第2项。

[来源原文] | 申请单 / 申请人 | 只读，与列表所选申请一致。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第3项。

[来源原文] | 认证材料 | 证件、实名、年龄和公会初审信息，按申请保留快照。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第4项。

[来源原文] | 审核结果 | 仅通过、驳回。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第5项。

[来源原文] | 直播权限 | 通过时设置平台权限初始值。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第6项。

[来源原文] | 公会管理权限 | 通过时设置公会是否可管理。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第7项。

[来源原文] | 驳回原因 | 驳回时必填并通知申请人。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 通过后加入申请公会并获得主播身份；开播仍需满足账号、公会和双重权限。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 业务 → 第1项。

[来源原文] 2. 终审待审核期间若申请公会被停用，申请转已失效；记录原因“申请公会已停用”及失效时间，旧单只读。用户可向其他启用公会提交新申请。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 仅待审核且公会仍启用可处理；提交时再次校验公会状态。已失效不可通过或驳回。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-review-detail.html → 交互 → 第1项。

### admin-live-management.html（主播管理）

物理页面：liveshow-proto/prototype/pages/admin/host/admin-live-management.html；查看器节点：admin-live-management.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询直播中和已结束场次并执行处置。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第2项。

[来源原文] | 直播场次 ID | 每次开播唯一；主播直播间 ID 长期不变。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第3项。

[来源原文] | 房型 | 普通、密码、门票，取开播时快照。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第4项。

[来源原文] | 观众人数 | 本场次成功进入的去重非运营账号用户数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第5项。

[来源原文] | 消费金币 | 本场普通、定制、门票扣减金币 + 幸运礼物扣减金币 - 返奖；运营账号及虚拟金币不计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第6项。

[来源原文] | 直播时长 | 已结束 = 结束时间 - 开播时间；直播中 = 当前时间 - 开播时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第7项。

[来源原文] | 收礼数量 | 非运营账号成功赠送数量合计；连送逐个计数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第8项。

[来源原文] | 主播收益 | 普通、定制、门票按实际消费；幸运礼物按礼物价值 × 配置比例；运营账号及虚拟金币不计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 字段 → 第9项。

#### 业务

[来源原文] 1. 结束后保留消息、消费、处置和收益，历史场次不可重开。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 条件取交集；警告 -> 直播继续；关播 -> 立即结束当前场次。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-management.html → 交互 → 第1项。

### admin-live-detail.html（主播管理）

物理页面：liveshow-proto/prototype/pages/admin/host/admin-live-detail.html；查看器节点：admin-live-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看单场直播画面、场次数据并即时处置。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第2项。

[来源原文] | 场次信息 | 场次 ID、主播、房型、标题和时间取本场快照。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第3项。

[来源原文] | 观众人数 | 本场进入直播间的去重用户数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第4项。

[来源原文] | 金币收益 | 本场普通礼物、定制礼物和门票扣减金币 + 幸运礼物扣减金币 - 幸运礼物返还金币；虚拟金币不计。该字段是用户实际消费，不是主播结算收益。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第5项。

[来源原文] | 收礼数量 | 本场成功送出的礼物数量合计；门票不计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第6项。

[来源原文] | 直播状态 | 直播中、已结束；已结束只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 警告不改状态；关播只结束本场；关闭直播权限在举报处置或主播权限中执行。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 警告或关播 -> 填写原因并确认 -> 通知主播并留痕；已结束时无即时处置。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-detail.html → 交互 → 第1项。

### admin-content-audit.html（主播管理）

物理页面：liveshow-proto/prototype/pages/admin/content/admin-content-audit.html；查看器节点：admin-content-audit.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员处理自动审核产生的直播内容告警。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第2项。

[来源原文] | 审核单号 | 每条机审告警唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第3项。

[来源原文] | 命中类型 / 风险等级 | 机审结果，仅供人工判断，不直接处罚。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第4项。

[来源原文] | 告警截图 | 命中时证据快照。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第5项。

[来源原文] | 审核状态 | 待处理、人工复审中、已忽略、已处置。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第6项。

[来源原文] | 处置结果 | 未处理为“-”；处理后为最终动作。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 忽略表示误报；转人工复审保持处理中；其他动作按选择结果执行。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 快捷忽略 -> 完成告警；处理 -> 选择动作并填写原因 -> 更新状态和记录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit.html → 交互 → 第1项。

### admin-content-audit-detail.html（主播管理）

物理页面：liveshow-proto/prototype/pages/admin/content/admin-content-audit-detail.html；查看器节点：admin-content-audit-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员核对告警材料并提交人工复审结论。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第2项。

[来源原文] | 基础信息 | 审核单、场次、主播、命中类型、风险和时间只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第3项。

[来源原文] | 告警材料 | 机审截图或视频，处理后保留。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第4项。

[来源原文] | 处置类型 | 转人工复审、忽略及页面提供的处置项。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第5项。

[来源原文] | 处置原因 | 提交时必填，同时保存审核人和时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 忽略不改变直播或账号；已忽略、已处置为终态，复审中可继续处理。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 提交 -> 校验动作和原因 -> 执行并固化复审记录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-content-audit-detail.html → 交互 → 第1项。

### admin-account-violation.html（举报处理）

物理页面：liveshow-proto/prototype/pages/admin/content/admin-account-violation.html；查看器节点：admin-account-violation.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询用户或主播账号举报工单。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第2项。

[来源原文] | 被举报账号 | 昵称、账号 ID 和类型。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第3项。

[来源原文] | 举报类型 | 提交时快照；配置变更不改历史。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第4项。

[来源原文] | 账号状态 | 当前正常或封禁。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第5项。

[来源原文] | 处理状态 | 待处理、已处理；每单只处理一次。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第6项。

[来源原文] | 提交时间 | 工单生成时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 举报不直接改变账号；处置仅不处置或封禁账号。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 条件取交集；查看 -> 进入详情处理或查看结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-account-violation.html → 交互 → 第1项。

### admin-report-handling.html（举报处理）

物理页面：liveshow-proto/prototype/pages/admin/content/admin-report-handling.html；查看器节点：admin-report-handling.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询直播场次举报工单。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第2项。

[来源原文] | 直播场次 ID | 关联被举报的单次场次。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第3项。

[来源原文] | 举报类型 | 提交时快照。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第4项。

[来源原文] | 直播状态 | 直播中、已结束。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第5项。

[来源原文] | 处理状态 | 待处理、已处理。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第6项。

[来源原文] | 提交时间 | 用户在直播中提交举报的时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 直播举报入口仅在直播中开放；场次结束后仍可处理，但不可强制关播。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查看 -> 进入详情处理或查看结果；已处理只读。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-handling.html → 交互 → 第1项。

### admin-report-detail.html（举报处理）

物理页面：liveshow-proto/prototype/pages/admin/content/admin-report-detail.html；查看器节点：admin-report-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员核对举报对象、说明和证据并提交一次性处置。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第2项。

[来源原文] | 举报对象 | 账号举报关联账号；直播举报关联场次和主播。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第3项。

[来源原文] | 内容 / 证据 | 用户提交快照，处理后保留。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第4项。

[来源原文] | 处置类型 | 账号：不处置、封禁账号；直播：不处置、警告、强制关播、关闭直播权限、封禁账号。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第5项。

[来源原文] | 处置原因 | 执行处罚时必填并写入日志。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第6项。

[来源原文] | 通知 | 按结果通知举报人；直播处罚同时通知主播。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 警告继续直播；关播只结束本场；关闭直播权限同时关播并阻止再开播。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 业务 → 第1项。

[来源原文] 2. 直播已结束时强制关播不可选，警告仅发送主播通知；封禁账号立即下线并禁止登录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 处理 -> 选择合法处置并填写原因 -> 执行、通知并置为已处理；终态不可重复提交。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-detail.html → 交互 → 第1项。

### admin-violation-types.html（举报处理）

物理页面：liveshow-proto/prototype/pages/admin/content/admin-violation-types.html；查看器节点：admin-violation-types.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员维护用户举报入口和后台筛选共用的违规类型。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第2项。

[来源原文] | 类型 ID | 系统生成，全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第3项。

[来源原文] | 排序 | 正整数，数值越小越靠前。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第4项。

[来源原文] | 多语言名称 | 列表中文，用户端按语言展示。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第5项。

[来源原文] | 类型属性 | 系统预置、自定义；预置不可删除。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第6项。

[来源原文] | 状态 | 预置固定启用；自定义可启停。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 停用或删除后不用于新举报，历史保留提交时名称。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 上下移 -> 更新排序；删除自定义类型 -> 确认后移除；编辑 -> 进入详情。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-types.html → 交互 → 第1项。

### admin-violation-type-detail.html（举报处理）

物理页面：liveshow-proto/prototype/pages/admin/content/admin-violation-type-detail.html；查看器节点：admin-violation-type-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员新增或编辑违规类型。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第2项。

[来源原文] | 类型 ID | 新建系统生成，编辑只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第3项。

[来源原文] | 四语名称 | 中文、英语、印尼语、马来语均必填，同语言不可重复。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第4项。

[来源原文] | 排序 | 必填正整数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第5项。

[来源原文] | 类型属性 | 创建后不可切换预置 / 自定义。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第6项。

[来源原文] | 状态 | 预置固定启用，自定义可调。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 字段 → 第7项。

#### 交互

[来源原文] 1. 保存 -> 校验四语、唯一性和排序 -> 用于新举报及筛选。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-violation-type-detail.html → 交互 → 第1项。

### admin-guild-list.html（公会管理）

物理页面：liveshow-proto/prototype/pages/admin/guild/admin-guild-list.html；查看器节点：admin-guild-list.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询、新建、启停公会。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第2项。

[来源原文] | 公会信息 | 全局唯一 ID、当前名称和 Logo。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第3项。

[来源原文] | 公会长 | 昵称和管理账号。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第4项。

[来源原文] | 主播人数 | 当前公会有效主播关系去重计数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第5项。

[来源原文] | 公会状态 | 启用、停用。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 公会停用时，该公会所有管理账号均置为停用；账号自身原状态需保留，公会启用后恢复原状态。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 业务 → 第1项。

[来源原文] 2. 公会停用不影响已有主播关系、主播身份、直播权限、正在进行的直播、运营账号和虚拟金币；公会在用户端隐藏且不可搜索。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 业务 → 第2项。

[来源原文] 3. 该公会已进入平台终审且待审核的主播申请自动变为已失效，记录原因和时间；不影响已有主播。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 业务 → 第3项。

#### 交互

[来源原文] 1. 新建 -> 详情编辑态；启用或停用 -> 校验并确认 -> 更新公会状态和管理账号状态。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-list.html → 交互 → 第1项。

### admin-guild-detail.html（公会管理）

物理页面：liveshow-proto/prototype/pages/admin/guild/admin-guild-detail.html；查看器节点：admin-guild-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看或编辑公会资料、主播和公会长账号。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第2项。

[来源原文] | 公会 ID | 系统生成，创建后不可改。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第3项。

[来源原文] | 名称 / Logo / 简介 | 名称和 Logo 必填。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第4项。

[来源原文] | 公会长 / 管理账号 | 新建必填；管理账号全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第5项。

[来源原文] | 公会长账号状态 | 启用、停用；与公会状态分别保存。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第6项。

[来源原文] | 初始密码 | 仅新建必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种；重置密码使用相同规则，保存后立即生效。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第7项。

[来源原文] | 主播列表 | 仅展示当前公会的主播。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第8项。

[来源原文] | 累计收益 | 旗下所有主播的收益汇总。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 字段 → 第9项。

#### 业务

[来源原文] 1. 公会仅管理本公会主播，平台权限优先。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 业务 → 第1项。

[来源原文] 2. 登录须同时满足公会启用和管理账号自身启用。公会停用会拦截全部管理账号；公会长账号停用只拦截该账号。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 业务 → 第2项。

[来源原文] 3. 停用时，该公会处于平台终审待审核的入会申请自动转已失效；原因“申请公会已停用”，记录失效时间。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 业务 → 第3项。

#### 交互

[来源原文] 1. 公会状态与公会长账号状态分别操作；公会停用会将所有管理账号置为停用，公会启用后恢复停用前状态。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 交互 → 第1项。

[来源原文] 2. 资料和管理账号分别保存；重置密码不改账号。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-detail.html → 交互 → 第2项。

### admin-gift-list.html（礼物道具）

物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-gift-list.html；查看器节点：admin-gift-list.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询、新增、编辑和上下架普通礼物。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第2项。

[来源原文] | 礼物 ID | 全局唯一，创建后不可改。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第3项。

[来源原文] | 四语名称 | 中文、英语、印尼语、马来语均必填。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第4项。

[来源原文] | 单价 | 正整数金币，赠送扣减 = 单价 × 数量。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第5项。

[来源原文] | 图标 / 特效 | 图标必填；特效按资源要求上传。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第6项。

[来源原文] | 排序权重 | 整数，数值越大面板越靠前。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第7项。

[来源原文] | 状态 | 上架、下架；普通礼物由平台手动切换。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 主播收益 = 成功赠送实际消费金币；下架只阻止新赠送，历史消费和收益保留。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 保存 -> 校验必填、ID 和价格 -> 更新列表；上下架或删除 -> 确认后执行。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-list.html → 交互 → 第1项。

### admin-gift-detail.html（礼物道具）

物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-gift-detail.html；查看器节点：admin-gift-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员新增或编辑普通、定制礼物的名称、资源、价格和状态。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第2项。

[来源原文] | 礼物 ID | 新建时唯一，编辑时只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第3项。

[来源原文] | 四语名称 | 四项均必填，按客户端语言展示。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第4项。

[来源原文] | 图标 / 特效 | 图标必填；删除素材后保存前须重新上传必填资源。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第5项。

[来源原文] | 单价 | 正整数金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第6项。

[来源原文] | 排序权重 | 整数，数值越大越靠前。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第7项。

[来源原文] | 生效时间 | 仅定制礼物必填，失效时间晚于生效时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第8项。

[来源原文] | 操作记录 | 保存操作类型、说明、操作人和时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 字段 → 第9项。

#### 业务

[来源原文] 1. 定制礼物到时自动生效和失效，可提前下架；普通、定制收益均按实际消费金币 1:1 计入。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 保存 -> 校验字段和时间 -> 留在当前详情；删除 -> 确认后返回列表。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-detail.html → 交互 → 第1项。

### admin-custom-gift.html（礼物道具）

物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-custom-gift.html；查看器节点：admin-custom-gift.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员维护有投放期限的定制礼物。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 字段 → 第2项。

[来源原文] | 名称 / 单价 / 资源 / 排序 | 与礼物详情同口径。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 字段 → 第3项。

[来源原文] | 生效 / 失效时间 | 均必填，失效晚于生效；状态按当前时间计算。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 字段 → 第4项。

[来源原文] | 上下架状态 | 未生效、上架中、已下架；提前下架覆盖自动排期。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 字段 → 第5项。

#### 业务

[来源原文] 1. 到生效时间自动上架，到失效时间自动下架；下架不改历史赠送快照。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 新增或编辑 -> 礼物详情；提前下架 -> 确认后停止新赠送。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-custom-gift.html → 交互 → 第1项。

### admin-lucky-gift-config.html（礼物道具）

物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-lucky-gift-config.html；查看器节点：admin-lucky-gift-config.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询、上下架和维护幸运礼物开奖配置。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第2项。

[来源原文] | 幸运礼物收益比例 | 全部幸运礼物共用；默认 1%，可配置 0% 至 100%。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第3项。

[来源原文] | 单次消耗 | 每次独立开奖对应的礼物价值，不是即时扣款。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第4项。

[来源原文] | 开奖次数 | 单笔礼物包含的独立开奖次数，正整数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第5项。

[来源原文] | 单价 | 单次消耗 × 开奖次数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第6项。

[来源原文] | RTP | Σ（奖励金币 × 中奖概率）/ 单次消耗 × 100%；按概率配置实时计算，结果超过一位小数时向上取整至一位小数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第7项。

[来源原文] | 状态 | 单礼物上下架；功能总开关关闭时全部幸运礼物不可见。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 每次开奖独立；全部开奖结束后一次结算用户余额，净消耗 = 礼物价值－实际返还，不先扣全额再返奖；净消耗为负时余额增加。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 业务 → 第1项。

[来源原文] 2. 主播收益 = 幸运礼物价值 × 赠送时收益比例，默认 1%，返还结果不影响主播收益。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 业务 → 第2项。

[来源原文] 3. 收益记录保存赠送时的比例快照，修改比例不重算历史收益。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 业务 → 第3项。

[来源原文] 4. 下架不影响已完成开奖、消费和结算记录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 业务 → 第4项。

#### 交互

[来源原文] 1. 点击编辑 -> 比例可输入、按钮变为保存；保存 -> 校验 0% 至 100% -> 对保存后的新赠送生效。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 交互 → 第1项。

[来源原文] 2. 礼物编辑 -> 进入配置详情；上下架或删除 -> 确认后执行。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-config.html → 交互 → 第2项。

### admin-lucky-gift-detail.html（礼物道具）

物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-lucky-gift-detail.html；查看器节点：admin-lucky-gift-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员配置幸运礼物价格、开奖次数、奖励档位和概率。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第2项。

[来源原文] | 礼物 ID / 四语名称 / 资源 | ID 唯一；四语和图标必填。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第3项。

[来源原文] | 单次消耗 | 单次开奖对应的礼物价值，不在开奖前扣款。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第4项。

[来源原文] | 开奖次数 | 正整数；礼物单价 = 单次消耗 × 开奖次数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第5项。

[来源原文] | 奖励金币 | 每档非负整数，可为 0；档位不可重复。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第6项。

[来源原文] | 中奖概率 | 每档 0% 至 100%，全部档位合计必须等于 100%。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第7项。

[来源原文] | RTP | Σ（奖励金币 × 概率）/ 单次消耗 × 100%；结果超过一位小数时向上取整至一位小数，保存前自动校验。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 全部开奖完成后一次结算净消耗 = 礼物价值－实际返还；负数增加用户余额，不另记返奖入账。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 业务 → 第1项。

[来源原文] 2. 主播收益使用幸运礼物列表页的全局比例，返奖不影响收益。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 业务 → 第2项。

[来源原文] 3. 概率合计非 100% 或 RTP 未验证时不得生效。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 业务 → 第3项。

#### 交互

[来源原文] 1. 增删档位或修改概率 -> 实时重算 RTP；保存 -> 校验全部公式和必填项 -> 更新配置。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-lucky-gift-detail.html → 交互 → 第1项。

### admin-prop-list.html（礼物道具）

物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-prop-list.html；查看器节点：admin-prop-list.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员按类型查询、新增、编辑和上下架道具。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第2项。

[来源原文] | 道具类型 | 仅使用 APP 已支持的勋章、气泡、头像框，不支持新增；类型名称支持四语配置。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第3项。

[来源原文] | 道具 ID | 全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第4项。

[来源原文] | 道具名称 | 四语配置，按客户端语言展示。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第5项。

[来源原文] | 单价 | 用户通过金币购买道具时，每件道具扣减的金币数量，必须为正整数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第6项。

[来源原文] | 图标 / 排序 | 图标必填；排序权重越大越靠前。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第7项。

[来源原文] | 上下架状态 | 上架后，用户可通过活动或金币购买获得道具。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第8项。

[来源原文] | 可佩戴期限 | 获得道具用户期限内可佩戴，过期后不可佩戴，用户端显示已过期，修改配置只对未来用户生效。默认当天至当天后第 30 天；不限表示永久。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 字段 → 第9项。

#### 业务

[来源原文] 1. 上下架仅控制能否获得；下架不影响已获得道具。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 业务 → 第1项。

[来源原文] 2. 当前日期处于可佩戴期限内才可佩戴；过期后不可佩戴，用户端显示已过期。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 类型 Tab -> 切换列表；新增或编辑 -> 详情；删除道具 -> 校验引用后确认。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-list.html → 交互 → 第1项。

### admin-prop-detail.html（礼物道具）

物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-prop-detail.html；查看器节点：admin-prop-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员新增或编辑道具名称、类型、资源和状态。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第2项。

[来源原文] | 道具 ID | 新建唯一，编辑只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第3项。

[来源原文] | 四语名称 | 全部必填。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第4项。

[来源原文] | 道具类型 | 只能选择 APP 已支持的固定类型。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第5项。

[来源原文] | 单价 | 用户通过金币购买道具时，每件道具扣减的金币数量，必须为正整数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第6项。

[来源原文] | 图标 / 素材 | 均必填，符合对应资源格式。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第7项。

[来源原文] | 排序权重 | 整数，数值越大越靠前。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第8项。

[来源原文] | 上下架状态 | 上架后，用户可通过活动或金币购买获得道具。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第9项。

[来源原文] | 可佩戴期限 | 获得道具用户期限内可佩戴，过期后不可佩戴，用户端显示已过期，修改配置只对未来用户生效。默认当天至当天后第 30 天；开始日期不能早于当天，结束日期必须晚于开始日期；不限表示永久。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第10项。

[来源原文] | 操作记录 | 保存变更说明、操作人和时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 字段 → 第11项。

#### 业务

[来源原文] 1. 已获得道具仅在可佩戴期限内可佩戴；过期后不可佩戴，用户端显示已过期。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 保存 -> 校验字段、资源和可佩戴期限 -> 留在详情并追加操作记录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-prop-detail.html → 交互 → 第1项。

### admin-gift-send-count-rules.html（礼物道具）

物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-gift-send-count-rules.html；查看器节点：admin-gift-send-count-rules.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员维护礼物面板的可选赠送数量。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第2项。

[来源原文] | 规则 ID | 系统生成，全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第3项。

[来源原文] | 赠送数量 | 一条规则包含多个互不重复的正整数，按配置顺序展示；后台不配置默认数量。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第4项。

[来源原文] | 适用礼物 | 每个礼物只能关联一条启用规则。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第5项。

[来源原文] | 状态 | 启用、停用。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 客户端默认赠送数量固定为 ×1；规则停用后关联礼物仅支持 ×1，不影响已完成赠送。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 启用 -> 校验礼物冲突；编辑 -> 进入详情。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rules.html → 交互 → 第1项。

### admin-gift-send-count-rule-detail.html（礼物道具）

物理页面：liveshow-proto/prototype/pages/admin/gifts/admin-gift-send-count-rule-detail.html；查看器节点：admin-gift-send-count-rule-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员新增或编辑赠送数量及适用礼物。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 字段 → 第2项。

[来源原文] | 赠送数量 | 至少 1 个，均为互不重复的正整数，支持拖动排序；后台不配置默认数量。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 字段 → 第3项。

[来源原文] | 适用礼物 | 按礼物类型筛选和全选；至少 1 个；每个礼物只能关联一条启用规则。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 字段 → 第4项。

[来源原文] | 状态 | 启用前执行冲突校验。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 字段 → 第5项。

#### 交互

[来源原文] 1. 添加、删除或拖动数量 -> 更新数量列表；保存 -> 校验数量、礼物和启用冲突。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-gift-send-count-rule-detail.html → 交互 → 第1项。

### admin-placement-config.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-placement-config.html；查看器节点：admin-placement-config.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询客户端展示位及投放计划。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第2项。

[来源原文] | 展示位置 | 仅直播广场运营位、福利中心轮播位。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第3项。

[来源原文] | 展示素材 | 显示当前配置内的轮播素材数量。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第4项。

[来源原文] | 展示周期 | 按日期配置，开始日和结束日均包含。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第5项。

[来源原文] | 状态 | 当前日期在展示周期内且配置启用时为展示，否则隐藏。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 同一展示位置的配置有效时间不得重叠；同一配置内的多项轮播内容共用排期、同时生效，不互相判定冲突。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 位置、周期和状态取交集；编辑 -> 详情；删除 -> 确认后停止投放。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-config.html → 交互 → 第1项。

### admin-placement-detail.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-placement-detail.html；查看器节点：admin-placement-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员配置展示位素材、跳转目标和展示周期。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第2项。

[来源原文] | 展示位置 / 状态 | 展示位置仅直播广场运营位、福利中心轮播位；状态关闭时不投放。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第3项。

[来源原文] | 轮播内容 | 最少 1 项、最多 5 项；每项包含展示素材、跳转类型及对应目标内容，左侧序号即轮播顺序。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第4项。

[来源原文] | 展示素材 | 每项必传图片；点击已上传素材预览，删除后可重新上传。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第5项。

[来源原文] | 跳转类型 | APP 已有页面或活动长图页面。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第6项。

[来源原文] | 目标内容 | APP 页面须选择目标页面；活动长图页面须上传详情长图。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第7项。

[来源原文] | 展示周期 | 按日期配置，开始日和结束日均包含；同一配置内各项共用。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 同一配置内允许多项内容同时生效，不判定排期冲突；不同配置按展示位置和展示周期校验冲突。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 业务 → 第1项。

[来源原文] 2. 保存后按当前序号轮播。删除已保存项须确认，新添加未保存项直接删除；只剩 1 项时禁止删除。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 添加 -> 新增轮播行；拖动手柄 -> 调整顺序并更新序号。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 交互 → 第1项。

[来源原文] 2. 切换跳转类型 -> 在目标页面选择器和活动长图上传间切换。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 交互 → 第2项。

[来源原文] 3. 保存 -> 逐行校验展示素材、跳转类型和目标内容，错误定位到对应行；通过后保留当前顺序。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-placement-detail.html → 交互 → 第3项。

### admin-push-management.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-push-management.html；查看器节点：admin-push-management.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询、新建和查看推送任务。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第2项。

[来源原文] | 推送 ID / 标题 | ID 唯一；列表标题按后台中文展示。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第3项。

[来源原文] | 目标用户 | 全部用户或指定公会用户。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第4项。

[来源原文] | 发送人数 | 实际成功发送的去重账号数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第5项。

[来源原文] | 发送时间 | 计划时间；已发送后保留实际执行结果。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 已发送任务及发送结果只读。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 内容、目标、状态和时间取交集；新建或待发送编辑 -> 详情。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-management.html → 交互 → 第1项。

### admin-push-detail.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-push-detail.html；查看器节点：admin-push-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员编辑推送文案和目标用户。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第2项。

[来源原文] | 推送 ID | 新建系统生成，已存在只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第3项。

[来源原文] | 四语标题 / 内容 | 中文、英语、印尼语、马来语均必填。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第4项。

[来源原文] | 目标用户 | 全部用户或一个有效公会用户范围。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第5项。

[来源原文] | 操作信息 | 记录最后操作人。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 字段 → 第6项。

#### 交互

[来源原文] 1. 立即发送 -> 校验四语和目标用户 -> 模拟发送成功，状态变为已发送，当前页只读。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-push-detail.html → 交互 → 第1项。

### admin-recharge-package.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-recharge-package.html；查看器节点：admin-recharge-package.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询、新增、编辑和上下架充值套餐。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 字段 → 第2项。

[来源原文] | 套餐信息 | 列表展示套餐 ID、封面、类型、商店销售价格、上下架、排序和更新时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 字段 → 第3项。

[来源原文] | iOS / Android | 列表只展示两个平台的到账金币合计；商品和金币在新增或编辑页维护。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 字段 → 第4项。

#### 业务

[来源原文] 1. 配置变更只影响后续订单；下架套餐不删除历史订单。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 业务 → 第1项。

[来源原文] 2. 列表先按套餐类型排序：首充、活动、常规；同一类型内再按排序值从高到低排列，排序值相同时按套餐 ID 升序。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 新增或编辑 -> 套餐编辑页。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package.html → 交互 → 第1项。

### admin-recharge-package-detail.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-recharge-package-detail.html；查看器节点：admin-recharge-package-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员维护一个套餐的公共配置和双端商品配置。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第2项。

[来源原文] | 套餐 ID | 保存后由系统生成，只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第3项。

[来源原文] | 排序 | 整数；仅在同一套餐类型内比较，数值越大越靠前。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第4项。

[来源原文] | 套餐类型 | 首充、活动、常规。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第5项。

[来源原文] | 套餐封面 | 必传。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第6项。

[来源原文] | 销售价格 / 地区 | 选择商店商品后自动回显，不可手动修改。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第7项。

[来源原文] | 上下架 | 下架后不可新购。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第8项。

[来源原文] | 单用户限购次数 / 有效时间 | 首充套餐按首充资格自动限购 1 次、有效时间不限；常规套餐均为不限；活动套餐均必填，默认限购 1 次，有效时间默认从当前时间起一个月。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第9项。

[来源原文] | 更新时间 | 系统记录，只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第10项。

[来源原文] | iOS / Android 商品 | 可选项来自开发者账号分别在 App Store Connect、Google Play Console 中创建的商品，包含商品 ID、名称、价格和地区。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第11项。

[来源原文] | 充值金币 / 赠送金币 | 选择对应平台商品后由后台填写；充值金币为正整数，赠送金币为非负整数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 字段 → 第12项。

#### 业务

[来源原文] 1. 至少启用一个平台；启用平台必须选择商品并填写金币。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 业务 → 第1项。

[来源原文] 2. 同一个平台商品 ID 只能绑定一个套餐。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 业务 → 第2项。

[来源原文] 3. 同时启用 iOS 和 Android 时，所选商品档位、价格、币种和地区必须一致，否则不能保存；两端商品 ID 可以不同。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 业务 → 第3项。

[来源原文] 4. 配置变更只影响后续订单；下架套餐不删除历史订单。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 业务 → 第4项。

#### 交互

[来源原文] 1. 切换为首充套餐 -> 单用户限购显示 1 次，有效时间显示不限。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第1项。

[来源原文] 2. 切换为活动套餐 -> 限购默认为 1 次，有效时间默认为从当前时间起一个月。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第2项。

[来源原文] 3. 切换为常规套餐 -> 限购和有效时间显示不限。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第3项。

[来源原文] 4. 未选择商品 -> 金币输入不可用。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第4项。

[来源原文] 5. 选择商品 -> 回显销售价格和地区，开放充值金币、赠送金币输入。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第5项。

[来源原文] 6. 双平台商品不一致 -> 页面提示，保存时拦截。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第6项。

[来源原文] 7. 关闭平台 -> 商品及金币输入不可用，该平台不参与销售。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第7项。

[来源原文] 8. 保存成功后留在当前页。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-package-detail.html → 交互 → 第8项。

### admin-task-config.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-task-config.html；查看器节点：admin-task-config.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员维护固定任务。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-config.html → 场景 → 第1项。

#### 业务

[来源原文] 1. 固定每日签到、观看直播、送出礼物、分享直播间四个任务，不支持新建或删除；四个任务默认全部开启。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-config.html → 业务 → 第1项。

[来源原文] 2. 每日签到的任务周期为“无周期（持续累计）”；其余三个任务为“每日刷新任务进度”。更新时间为该任务最近一次保存时间。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-config.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 状态开关 -> 立即生效；签到关闭后保留签到区域并禁用按钮，其余任务关闭后从用户端隐藏。编辑 -> 任务编辑页。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-config.html → 交互 → 第1项。

### admin-task-detail.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-task-detail.html；查看器节点：admin-task-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员修改固定任务的名称、状态、条件和金币奖励。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第2项。

[来源原文] | 任务 ID | 系统固定，只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第3项。

[来源原文] | 四语名称 | 中文、英语、印尼语、马来语全部必填。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第4项。

[来源原文] | 状态 | 开启或关闭，保存后立即生效。签到关闭后按钮禁用；其余任务关闭后用户端隐藏。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第5项。

[来源原文] | 用户动作 / 统计维度 / 任务周期 | 每个任务由系统固定，只读；签到为“无周期（持续累计）”，其余三个任务为“每日刷新任务进度”。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第6项。

[来源原文] | 达成条件 | 至少 1 条，添加数量不限；均为正整数，同一任务内不能重复。签到必须从第 1 天开始连续配置，其余任务保存后按条件数值升序排列。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第7项。

[来源原文] | 达成奖励 | 必须为大于 0 的整数金币；每个条件独立可领取一次。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 每日签到达到条件数值最大的层级后，次日继续签到仍领取该层级奖励，直至断签；断签后从第 1 天重新计算。签到关闭期间暂停累计且不视为断签，重新开启后继续累计原签到天数。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 业务 → 第1项。

[来源原文] 2. 观看直播、送出礼物、分享直播间按自然日累计，次日进度归零；关闭后立即隐藏，关闭前未领取的奖励不再可领取。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 业务 → 第2项。

[来源原文] 3. 每日任务在次日刷新时使用新配置；签到按用户当日签到时已生效的配置发奖。已领取奖励不重新计算。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 业务 → 第3项。

[来源原文] 4. 任务名称、条件和奖励修改后次日 00:00 生效；状态修改立即生效。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 业务 → 第4项。

#### 交互

[来源原文] 1. 添加条件 -> 在末尾增加一项；删除 -> 至少保留一项；保存 -> 校验四语名称、签到天数连续、条件不重复和奖励金币大于 0，并按条件数值升序排列。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-task-detail.html → 交互 → 第1项。

### admin-guild-recommendation.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-guild-recommendation.html；查看器节点：admin-guild-recommendation.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员维护客户端公会推荐顺序。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 字段 → 第2项。

[来源原文] | 公会信息 | 仅有效公会；同一公会只能配置一次。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 字段 → 第3项。

[来源原文] | 排序权重 | 正整数，数值越大越靠前。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 字段 → 第4项。

[来源原文] | 更新时间 | 最近保存时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 字段 → 第5项。

#### 业务

[来源原文] 1. 仅启用公会可进入推荐列表。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 业务 → 第1项。

[来源原文] 2. 公会停用后自动从推荐列表移除，重新启用后不自动恢复推荐，需重新添加。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 业务 → 第2项。

[来源原文] 3. 手动移除推荐不改变公会状态。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 业务 → 第3项。

#### 交互

[来源原文] 1. 新增或编辑 -> 详情；移除 -> 确认后退出推荐。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation.html → 交互 → 第1项。

### admin-guild-recommendation-detail.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-guild-recommendation-detail.html；查看器节点：admin-guild-recommendation-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员选择公会并设置推荐权重。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 字段 → 第2项。

[来源原文] | 推荐公会 | 必选启用且未配置的公会；编辑时不可重复。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 字段 → 第3项。

[来源原文] | 排序权重 | 必填正整数；相同权重按最近更新时间倒序。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 字段 → 第4项。

#### 交互

[来源原文] 1. 保存 -> 校验公会有效性和重复配置 -> 更新推荐列表。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-recommendation-detail.html → 交互 → 第1项。

### admin-level-config.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-level-config.html；查看器节点：admin-level-config.html；执行视角：平台管理员。

#### 字段与数据归属

[来源原文] | Tab | 统计对象 | 配置字段 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第1项。

[来源原文] | --- | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第2项。

[来源原文] | 主播等级 | 单个主播累计获得的收益。 | 等级、收益数值（金币）、勋章图。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第3项。

[来源原文] | 财富等级 | 单个用户向所有主播累计送礼的贡献。 | 等级、送礼贡献（金币）、勋章图。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第4项。

[来源原文] | 粉丝等级 | 单个用户对单个主播的送礼贡献，不同主播分别计算。 | 等级、对主播送礼贡献（金币）、灯牌图。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第5项。

[来源原文] | 粉丝团等级 | 当前有效成员向该主播成功送出的全部历史礼物累计金币；不按入团时间截断，成员退团、被移除或粉丝团解散后，其历史礼物不再计入。 | 等级、粉丝团累计收礼（金币）、勋章图。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 字段与数据归属 → 第6项。

#### 业务规则

[来源原文] 1. 四类等级独立配置、独立计算；同一账号可同时具有主播等级、财富等级及面向不同主播的粉丝等级。粉丝团等级属于粉丝团，不等同于成员的粉丝等级。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第1项。

[来源原文] 2. 四类等级默认均为 1 级，1 级门槛固定为 0；每行配置一个等级对应的金币门槛及图片（粉丝等级为灯牌图，其余为勋章图），此处配置不直接增加收益、送礼贡献或钱包金币。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第2项。

[来源原文] 3. 已有粉丝团规则：用户退出或被移出后，粉丝等级与亲密度清零；主播的粉丝团解散后，成员团籍和群聊权限解除。粉丝等级统计需遵循该重置规则，不能直接用永久历史送礼总额恢复。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第3项。

[来源原文] 4. 主播等级的收益按分成前金币收益计入。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第4项。

[来源原文] 5. 已有门槛修改并保存后，立即按新配置重算对应类型的已有等级；等级编号由系统生成，不提供手动修改。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第5项。

[来源原文] 6. 填写的金币数值为达到该等级所需的累计门槛；累计值大于或等于门槛即达标，同时满足多档时取最高等级，允许一次跨越多级。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第6项。

[来源原文] 7. 运营账号的虚拟金币不计入主播等级收益、财富等级送礼贡献、粉丝等级对主播送礼贡献或粉丝团等级累计收礼。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 业务规则 → 第7项。

#### 配置校验与操作

[来源原文] 1. 等级为从 1 开始连续递增的固定数字，不可编辑；四个 Tab 各自独立编号。1 级金币数值固定为 0 且不可修改；2 级及以上必填，并且必须大于上一级，否则禁止保存并定位到错误等级。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 配置校验与操作 → 第1项。

[来源原文] 2. 每次新增等级，当前 Tab 的等级编号自动加 1，金币数值留空待填写；当前页不提供删除入口。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 配置校验与操作 → 第2项。

[来源原文] 3. 切换 Tab 保留各自未保存的输入和图片。保存当前 Tab 的整组配置，全部成功或全部失败；无效数值或缺少对应图片阻止保存，失败保留输入，成功后留在当前 Tab。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 配置校验与操作 → 第3项。

#### 等级图片

[来源原文] 1. 每个等级单独上传或更换图片；粉丝等级上传灯牌图，其余等级上传勋章图。支持 JPG；选择后显示预览，预览不改变图片比例。缺少图片时提示对应等级并阻止保存。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 等级图片 → 第1项。

[来源原文] 2. 取消选择保留原图片；非图片或损坏图片提示重新选择，保留原有有效图片。上传及更换仅影响对应 Tab 的对应等级。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 等级图片 → 第2项。

[来源原文] 3. 粉丝等级对应的灯牌图随有效团籍和个人粉丝等级生效，不进入装扮穿戴流程；其他等级获得的勋章按各自装扮规则展示。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-level-config.html → 等级图片 → 第3项。

### admin-live-type.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-live-type.html；查看器节点：admin-live-type.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员维护主播开播时可选的直播类型。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 字段 → 第2项。

[来源原文] | 类型 ID | 系统生成，全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 字段 → 第3项。

[来源原文] | 四语名称 | 全部必填，同语言不可重复。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 字段 → 第4项。

[来源原文] | 状态 | 启用、停用；停用后不可用于新开播。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 字段 → 第5项。

#### 业务

[来源原文] 1. 停用或删除不改变进行中和历史场次的类型快照。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 新建或编辑 -> 保存四语和状态；删除 -> 无新场次引用后确认。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-type.html → 交互 → 第1项。

### admin-feature-switch.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-feature-switch.html；查看器节点：admin-feature-switch.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看和控制门票房、密码房等直播房型的开放状态。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 字段 → 第2项。

[来源原文] | 房型名称 | 系统预置，不可新增或编辑。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 字段 → 第3项。

[来源原文] | 当前状态 | 通过列表开关控制。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 字段 → 第4项。

[来源原文] | 操作信息 | 最后操作人和修改时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 字段 → 第5项。

#### 业务

[来源原文] 1. 关闭房型后主播不可新建对应场次，不改变已开始或历史场次。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 切换开关 -> 立即更新房型状态；门票房价格配置 -> 进入价格档位列表。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-feature-switch.html → 交互 → 第1项。

### admin-ticket-price-level.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-ticket-price-level.html；查看器节点：admin-ticket-price-level.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员维护付费直播间可选门票价格。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第2项。

[来源原文] | 档位 ID | 系统生成，全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第3项。

[来源原文] | 门票价格 | 正整数金币且不得重复。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第4项。

[来源原文] | 状态 | 至少保留一个启用档位。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第5项。

[来源原文] | 排序 | 正整数，数值越小越靠前。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 停用后不可用于新场次，已开播场次沿用创建时价格；门票收益按实际支付金币 1:1 计入。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 停用最后一个有效档位 -> 阻止并提示；编辑 -> 详情。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level.html → 交互 → 第1项。

### admin-ticket-price-level-detail.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-ticket-price-level-detail.html；查看器节点：admin-ticket-price-level-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员新增或编辑门票价格档位。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第2项。

[来源原文] | 档位 ID | 新建系统生成，编辑只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第3项。

[来源原文] | 门票价格 | 必填正整数金币，全局不重复。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第4项。

[来源原文] | 排序 | 必填正整数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第5项。

[来源原文] | 启用状态 | 停用时须保证仍有其他启用档位。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 字段 → 第6项。

#### 交互

[来源原文] 1. 保存 -> 校验价格唯一、排序和至少一个启用档位 -> 更新。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-ticket-price-level-detail.html → 交互 → 第1项。

### admin-sensitive-words.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-sensitive-words.html；查看器节点：admin-sensitive-words.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询、导入和维护敏感词。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第2项。

[来源原文] | 敏感词 / 分类 | 词条内容和违法违规、辱骂攻击、广告引流等分类。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第3项。

[来源原文] | 使用场景 | 公屏、私信、昵称、动态，可多选。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第4项。

[来源原文] | 匹配规则 | 包含匹配或精确匹配。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第5项。

[来源原文] | 替换内容 | 命中后用于替换展示。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第6项。

[来源原文] | 状态 | 启用、停用；停用后不拦截新内容。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 删除不影响历史命中和处置记录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 导入 -> 校验必填和重复词；启停或删除 -> 更新后续审核规则。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words.html → 交互 → 第1项。

### admin-sensitive-words-detail.html（运营配置）

物理页面：liveshow-proto/prototype/pages/admin/operations/admin-sensitive-words-detail.html；查看器节点：admin-sensitive-words-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员新增或编辑敏感词规则。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第2项。

[来源原文] | 词条 ID | 新建系统生成，编辑只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第3项。

[来源原文] | 敏感词 / 分类 | 必填；同匹配规则下词条不可重复。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第4项。

[来源原文] | 匹配规则 | 包含匹配或精确匹配。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第5项。

[来源原文] | 使用场景 | 至少选择 1 个。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第6项。

[来源原文] | 替换内容 | 必填。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第7项。

[来源原文] | 启用状态 | 启用后用于新内容检测。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 字段 → 第8项。

#### 交互

[来源原文] 1. 保存 -> 校验重复词、场景和替换内容 -> 更新规则。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-sensitive-words-detail.html → 交互 → 第1项。

### admin-recharge-order.html（订单管理）

物理页面：liveshow-proto/prototype/pages/admin/orders/admin-recharge-order.html；查看器节点：admin-recharge-order.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询和导出充值订单，并进入详情核对到账或退款。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第2项。

[来源原文] | 订单号 / 渠道交易号 | 平台订单号全局唯一；渠道号用于渠道对账。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第3项。

[来源原文] | 充值金额 | 支付成功订单实付 USD 金额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第4项。

[来源原文] | 基础 / 赠送金币 | 套餐购买金币 / 活动赠送金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第5项。

[来源原文] | 到账金币 | 基础金币 + 赠送金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第6项。

[来源原文] | 状态 | 充值成功、已退款；失败订单不发金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第7项。

[来源原文] | 成功时间 | 支付成功并完成金币入账的时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 只有充值订单产生主动或被动退款；礼物和门票消费不退款。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 条件取交集；导出当前结果，表头及顺序与列表一致（不含“操作”列），退款明细仅在退款订单中导出；详情 -> 核对支付、到账和退款。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order.html → 交互 → 第1项。

### admin-recharge-order-detail.html（订单管理）

物理页面：liveshow-proto/prototype/pages/admin/orders/admin-recharge-order-detail.html；查看器节点：admin-recharge-order-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员核对单笔充值的用户、套餐、支付、到账和退款信息。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第2项。

[来源原文] | 订单 / 渠道信息 | 订单号、渠道交易号、支付渠道和时间只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第3项。

[来源原文] | 订单金额 / 实付金额 | 套餐标价 / 渠道实际支付金额，USD。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第4项。

[来源原文] | 总到账金币 | 充值金币 + 赠送金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第5项。

[来源原文] | 退款金额 | 仅整单全额退款，等于原实付金额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第6项。

[来源原文] | 扣回金币 | 原订单充值金币 + 赠送金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第7项。

[来源原文] | 退款记录 | 退款单号、主动或被动类型、渠道、原因、操作人和时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 仅支付成功且未退款的订单可退，不支持部分或重复退款。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 业务 → 第1项。

[来源原文] 2. 退款只扣回原订单到账金币，用户余额可为负；后续充值先抵扣负余额。已送出的礼物、已完成的门票消费及主播收益和分成不变。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 业务 → 第2项。

[来源原文] 3. 后台「手动退款」产生主动退款；拒付或用户通过 Apple/Google 支付渠道退款成功等其他退款均为被动退款。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 业务 → 第3项。

#### 交互

[来源原文] 1. 手动退款 -> 填写原因并确认 -> 原渠道全额退款、扣回金币并生成主动退款单；被动退款成功后由系统记录退款单并扣回金币。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail.html → 交互 → 第1项。

### admin-consumption-order.html（订单管理）

物理页面：liveshow-proto/prototype/pages/admin/orders/admin-consumption-order.html；查看器节点：admin-consumption-order.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询和导出礼物、门票金币消费订单。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第2项。

[来源原文] | 消费类型 | 普通礼物、定制礼物、幸运礼物、门票。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第3项。

[来源原文] | 数量 | 成功购买或赠送份数；连送逐个计数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第4项。

[来源原文] | 消费金币 | 普通、定制、门票按单价 × 数量扣减；幸运礼物为全部开奖后的送出价值－返奖，可为负。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第5项。

[来源原文] | 主播信息 | 礼物接收或门票所属主播。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 幸运礼物送出前仅按礼物价值校验余额，全部开奖结束后一次结算；余额不足或条件失败不开奖、不生成成功订单。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 业务 → 第1项。

[来源原文] 2. 消费订单不支持退款，充值退款也不撤销已完成消费。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 查询 -> 条件取交集；导出当前结果，表头及顺序与列表一致（不含“操作”列）；详情 -> 进入只读订单。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order.html → 交互 → 第1项。

### admin-consumption-order-detail.html（订单管理）

物理页面：liveshow-proto/prototype/pages/admin/orders/admin-consumption-order-detail.html；查看器节点：admin-consumption-order-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员只读核对单笔消费、直播场次和主播收益归属。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第2项。

[来源原文] | 商品 / 数量 / 单价 | 取消费发生时商品快照；幸运礼物单价 × 数量为送出价值。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第3项。

[来源原文] | 扣减金币 | 普通、定制、门票按单价 × 数量；幸运礼物为开奖后的净消耗，可为负。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第4项。

[来源原文] | 幸运礼物返奖 | 展示各次开奖结果的返奖合计，不单独记入用户余额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第5项。

[来源原文] | 用户净消耗 | 幸运礼物 = 送出价值－返奖金币，全部开奖后一次结算。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第6项。

[来源原文] | 主播收益 | 普通、定制、门票 = 扣减金币；幸运礼物 = 礼物价值 × 配置比例，默认 1%，返奖不影响。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第7项。

[来源原文] | 消费去向 | 主播、公会和直播场次 ID。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 消费订单只读且不可退款；仅充值订单可退款。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 页面只读返回或查看关联对象；不得执行消费退款。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail.html → 交互 → 第1项。

### admin-refund-order.html（订单管理）

物理页面：liveshow-proto/prototype/pages/admin/orders/admin-refund-order.html；查看器节点：admin-refund-order.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询和导出已完成的充值退款订单。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第2项。

[来源原文] | 退款单号 | 退款完成时生成，全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第3项。

[来源原文] | 原充值订单 | 必须关联支付成功且未退款的充值订单。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第4项。

[来源原文] | 类型 | 后台「手动退款」产生的订单为主动退款（列表显示“手动退款”）；除此以外的已完成退款均为被动退款，包括用户拒付及通过 Apple/Google 支付渠道退款成功。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第5项。

[来源原文] | 退款金额 | 原充值订单实付金额，全额退款。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第6项。

[来源原文] | 状态 / 时间 | 仅记录已完成结果及完成时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 退款只从用户余额扣回原订单基础金币和赠送金币；余额不足可为负，后续充值先抵扣。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 业务 → 第1项。

[来源原文] 2. 已送出的礼物、已完成的门票消费及主播收益和分成不变。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 查询 -> 条件取交集；导出当前结果，表头及顺序与列表一致（不含“操作”列）；查看 -> 进入原充值订单详情。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order.html → 交互 → 第1项。

### admin-settlement-record.html（财务分成）

物理页面：liveshow-proto/prototype/pages/admin/finance/admin-settlement-record.html；查看器节点：admin-settlement-record.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员上传和查询财务线下核算的主播分成结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第2项。

[来源原文] | 分成备注 | 必填，最长 100 字。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第3项。

[来源原文] | 主播人数 | 导入文件中有效且去重的主播明细行数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第4项。

[来源原文] | 分成总金额 | Σ 主播分成明细金额，USD。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第5项。

[来源原文] | 上传文件 | XLSX、XLS 或 CSV，字段按模板校验。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第6项。

[来源原文] | 错误数据 | 以可复制纯文本返回失败行号和主播 ID，格式为“第8行，未查询到主播ID77219999”。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第7项。

[来源原文] | 上传人 / 时间 | 当前后台账号和确认导入时间，系统记录。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 系统不计算具体分成，不提供线上申请或审批；财务线下核算后上传。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 业务 → 第1项。

[来源原文] 2. 校验文件内全部主播 ID 是否存在于“主播账户余额”；全部通过才可上传。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 业务 → 第2项。

[来源原文] 3. 任意一行校验失败，则整批上传失败，不写入分成记录，也不增加主播账户余额。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 业务 → 第3项。

[来源原文] 4. 导入成功后记录锁定，不可编辑或删除；主播退会变为普通用户或注销后，已上传记录仍可按原始快照查询。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 业务 → 第4项。

#### 交互

[来源原文] 1. 确认上传 -> 解析文件并校验全部主播 ID，不经过数据预览。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 交互 → 第1项。

[来源原文] 2. 校验失败 -> 在弹窗内显示“上传失败，存在 N 个主播ID无法查询”和可复制的纯文本错误数据。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 交互 → 第2项。

[来源原文] 3. 重新上传 -> 留在上传弹窗，保留分成备注，清空文件和错误结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 交互 → 第3项。

[来源原文] 4. 校验通过 -> 直接生成锁定记录并增加对应主播账户余额。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record.html → 交互 → 第4项。

### admin-settlement-record-detail.html（财务分成）

物理页面：liveshow-proto/prototype/pages/admin/finance/admin-settlement-record-detail.html；查看器节点：admin-settlement-record-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员只读核对一批主播分成上传结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第2项。

[来源原文] | 批次信息 | 备注、记录 ID、上传人和上传时间取导入快照。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第3项。

[来源原文] | 主播人数 | 去重主播明细数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第4项。

[来源原文] | 主播明细 | 主播、所属公会和分成金额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第5项。

[来源原文] | 分成总金额 | Σ 全部主播明细金额，必须与批次总额一致。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 详情是线下核算结果快照，只读且不承担审批；主播身份、公会归属或账号状态变化不改写历史明细。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-settlement-record-detail.html → 业务 → 第1项。

### admin-host-account-balance.html（财务分成）

物理页面：liveshow-proto/prototype/pages/admin/finance/admin-host-account-balance.html；查看器节点：admin-host-account-balance.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询主播线下结算账户及筛选范围汇总。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 字段 → 第2项。

[来源原文] | 账户余额 | 已上传分成入账 + 正向修正 - 负向修正，USD。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 字段 → 第3项。

[来源原文] | 汇总卡 | Σ 当前筛选结果的账户余额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 字段 → 第4项。

#### 交互

[来源原文] 1. 查询 -> 更新列表和余额汇总；点击余额或变更记录 -> 进入该主播流水。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-account-balance.html → 交互 → 第1项。

### admin-host-balance-change-record.html（财务分成）

物理页面：liveshow-proto/prototype/pages/admin/finance/admin-host-balance-change-record.html；查看器节点：admin-host-balance-change-record.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询并修正单个主播账户余额。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第2项。

[来源原文] | 变更类型 | 收益分成、分成修正。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第3项。

[来源原文] | 变更金额 | 正数增加、负数扣减；不得为 0，最多两位小数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第4项。

[来源原文] | 变更后余额 | 变更前余额 + 有符号变更金额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第5项。

[来源原文] | 备注 | 分成修正必填，最长 100 字。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第6项。

[来源原文] | 操作信息 | 记录编号、操作人和时间系统生成。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 字段 → 第7项。

#### 交互

[来源原文] 1. 余额变更 -> 输入金额和原因 -> 校验 -> 生成不可修改的修正流水并更新余额。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-balance-change-record.html → 交互 → 第1项。

### admin-guild-settlement-record.html（财务分成）

物理页面：liveshow-proto/prototype/pages/admin/finance/admin-guild-settlement-record.html；查看器节点：admin-guild-settlement-record.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员上传和查询财务线下核算的公会分成结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第2项。

[来源原文] | 分成备注 | 必填，最长 100 字。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第3项。

[来源原文] | 公会数量 | 导入文件中有效且去重的公会明细数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第4项。

[来源原文] | 分成总金额 | Σ 公会分成明细金额，USD。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第5项。

[来源原文] | 上传文件 | XLSX、XLS 或 CSV，按模板校验。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第6项。

[来源原文] | 错误数据 | 可复制的失败行号、公会 ID 和原因。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第7项。

[来源原文] | 上传人 / 时间 | 当前后台账号和确认导入时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 结果由财务线下核算；校验全部公会 ID 是否存在于“公会账户余额”。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 业务 → 第1项。

[来源原文] 2. 任一行校验失败则整批不导入、不增加公会账户余额；成功后记录锁定，不可编辑或删除。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 业务 → 第2项。

[来源原文] 3. 已上传的公会分成记录按原始快照查询；公会停用不影响历史和财务记录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 业务 → 第3项。

#### 交互

[来源原文] 1. 确认上传 -> 逐行校验公会 ID，不经过数据预览；失败 -> 显示行号、ID 和原因，支持复制。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 交互 → 第1项。

[来源原文] 2. 重新上传 -> 保留分成备注，清空文件和错误结果；全部通过 -> 生成锁定记录并增加对应公会账户余额。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record.html → 交互 → 第2项。

### admin-guild-settlement-record-detail.html（财务分成）

物理页面：liveshow-proto/prototype/pages/admin/finance/admin-guild-settlement-record-detail.html；查看器节点：admin-guild-settlement-record-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员只读核对一批公会分成上传结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第2项。

[来源原文] | 批次信息 | 备注、记录 ID、上传人和上传时间取导入快照。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第3项。

[来源原文] | 公会数量 | 去重公会明细数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第4项。

[来源原文] | 公会明细 | 公会名称、ID 和分成金额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第5项。

[来源原文] | 分成总金额 | Σ 全部公会明细金额，必须等于批次总额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 详情只读，不承担线上审批；始终保留导入时的名称、ID 和金额。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-settlement-record-detail.html → 业务 → 第1项。

### admin-guild-account-balance.html（财务分成）

物理页面：liveshow-proto/prototype/pages/admin/finance/admin-guild-account-balance.html；查看器节点：admin-guild-account-balance.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询公会线下结算账户及筛选范围汇总。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 字段 → 第2项。

[来源原文] | 账户余额 | 已上传分成入账 + 正向修正 - 负向修正，USD。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 字段 → 第3项。

[来源原文] | 汇总卡 | Σ 当前筛选结果的账户余额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 字段 → 第4项。

#### 交互

[来源原文] 1. 查询 -> 更新列表和汇总；点击行或余额 -> 进入公会变更流水。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-account-balance.html → 交互 → 第1项。

### admin-guild-balance-change-record.html（财务分成）

物理页面：liveshow-proto/prototype/pages/admin/finance/admin-guild-balance-change-record.html；查看器节点：admin-guild-balance-change-record.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询并修正单个公会账户余额。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第2项。

[来源原文] | 变更类型 | 收益分成、分成修正。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第3项。

[来源原文] | 变更金额 | 正数增加、负数扣减；不得为 0，最多两位小数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第4项。

[来源原文] | 变更后余额 | 变更前余额 + 有符号变更金额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第5项。

[来源原文] | 备注 | 分成修正必填。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第6项。

[来源原文] | 操作信息 | 记录编号、操作人和时间系统生成。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 字段 → 第7项。

#### 交互

[来源原文] 1. 余额变更 -> 输入金额和原因 -> 校验 -> 生成不可修改流水并更新余额。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-guild-balance-change-record.html → 交互 → 第1项。

### admin-report-center.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-report-center.html；查看器节点：admin-report-center.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员从统一入口进入基础数据和财务对账报表。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 字段 → 第2项。

[来源原文] | 基础数据 | 每日统计、用户活跃、主播活跃、直播互动、充值消费和充值用户分层。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 字段 → 第3项。

[来源原文] | 财务对账 | 月度汇总、直播记录、主播业绩、礼物及订单明细。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 字段 → 第4项。

#### 业务

[来源原文] 1. 仅展示当前角色有权查看的入口；报表权限同时控制查询和导出。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 业务 → 第1项。

[来源原文] 2. 报表提供数据口径，不在系统内计算具体分成或执行结算审批。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 点击入口 -> 进入对应报表。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-report-center.html → 交互 → 第1项。

### admin-data-overview.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-data-overview.html；查看器节点：admin-data-overview.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员按日期范围查看核心指标汇总和每日趋势。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第2项。

[来源原文] | 活跃 / 新增用户 | 范围内各日打开 App（启动或从后台切回前台）的去重登录用户数之和 / 注册去重人数之和。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第3项。

[来源原文] | 总充值金额 / 人数 | 支付成功实付金额合计 / 各日充值去重人数之和。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第4项。

[来源原文] | 新用户充值金额 | 注册当日支付成功的新用户充值金额合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第5项。

[来源原文] | 新用户 ARPU | 新用户充值金额合计 / 新用户充值人数合计；分母为 0 时记 0。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第6项。

[来源原文] | 达成有效天主播 | 各日累计有效直播不少于 3 小时的主播人次，每主播每天最多 1 次。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 指标卡按日期范围汇总，趋势逐自然日展示；起止同日为单日。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 点击指标卡 -> 切换趋势；查询 -> 校验结束日期不早于开始日期后取数。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-data-overview.html → 交互 → 第1项。

### admin-daily-statistics.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-daily-statistics.html；查看器节点：admin-daily-statistics.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看每日用户、充值、直播和退款指标。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第2项。

[来源原文] | 活跃 / 新增用户 | 当日打开 App（启动或从后台切回前台）的去重登录用户数 / 注册的去重用户数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第3项。

[来源原文] | 总充值金额 / 人数 | 当日支付成功实付金额合计 / 去重充值用户数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第4项。

[来源原文] | 新用户充值人数 / 金额 | 当日注册且充值成功的去重人数 / 实付金额合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第5项。

[来源原文] | 新用户 ARPU | 新用户充值金额 / 新用户充值人数；分母为 0 时记 0。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第6项。

[来源原文] | 开播人数 | 当日成功开播的去重主播数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第7项。

[来源原文] | 达成有效天主播 | 当日累计有效直播不少于 3 小时的去重主播数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第8项。

[来源原文] | 开播时长中位数 | 有效场次时长升序中位值；偶数取中间两项平均，无数据记 0。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第9项。

[来源原文] | 退款订单数 / 金额 | 当日完成的充值退款单数 / 退款金额合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 字段 → 第10项。

#### 业务

[来源原文] 1. 日期按平台统一自然日；主动和被动退款均按完成日统计。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 日期首尾均包含；导出 -> 当前筛选结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-daily-statistics.html → 交互 → 第1项。

### admin-user-active-statistics.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-user-active-statistics.html；查看器节点：admin-user-active-statistics.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看每日登录用户的新老分层和付费规模。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第2项。

[来源原文] | 登录用户 | 当日至少成功登录 1 次的去重用户。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第3项。

[来源原文] | 新用户 | 登录用户中当日注册的去重用户。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第4项。

[来源原文] | 老用户 | 登录用户中统计日前已注册的去重用户；登录用户 = 新用户 + 老用户。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第5项。

[来源原文] | 付费用户 | 当日至少 1 笔支付成功充值订单的去重用户。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第6项。

[来源原文] | 汇总卡 | 各日指标求和，不做跨日再次去重。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 字段 → 第7项。

#### 交互

[来源原文] 1. 查询 -> 按自然日范围过滤；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-active-statistics.html → 交互 → 第1项。

### admin-host-statistics.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-host-statistics.html；查看器节点：admin-host-statistics.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看每日主播认证、开播、有效天、连麦和违规数据。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第2项。

[来源原文] | 新增主播 | 当日平台认证通过的去重主播数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第3项。

[来源原文] | 开播人数 / 场次 | 成功开播的去重主播数 / 新建场次数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第4项。

[来源原文] | 开播率 | 开播人数 / 当日有效主播总数 × 100%；分母为 0 时记 0。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第5项。

[来源原文] | 有效天达标人数 | 当日累计有效直播不少于 3 小时的去重主播数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第6项。

[来源原文] | 开播时长中位数 | 有效场次时长中位值；偶数取中间两项平均。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第7项。

[来源原文] | 连麦场次 | 至少发生 1 次有效连麦的去重场次数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第8项。

[来源原文] | 违规主播 / 场次 | 确认违规的去重主播数 / 去重场次数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 字段 → 第9项。

#### 交互

[来源原文] 1. 查询 -> 更新每日明细和汇总；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-statistics.html → 交互 → 第1项。

### admin-live-statistics.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-live-statistics.html；查看器节点：admin-live-statistics.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看每日直播间观看和访问数据。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第2项。

[来源原文] | 观众人数 | 当日成功进入直播间的去重非运营账号用户数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第3项。

[来源原文] | 观看时长 | 非运营账号有效观看秒数合计 / 60，四舍五入到分钟。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第4项。

[来源原文] | 人均观看时长 | 非运营账号有效观看秒数 / 观众人数 / 60，四舍五入到分钟；分母为 0 时记 0。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第5项。

[来源原文] | 直播间访问率 | 观众人数 / 非运营账号直播间访问次数 × 100%，保留 1 位小数；分母为 0 时记 0。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 字段 → 第6项。

#### 交互

[来源原文] 1. 查询 -> 按自然日过滤；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-live-statistics.html → 交互 → 第1项。

### admin-host-live-record-report.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-host-live-record-report.html；查看器节点：admin-host-live-record-report.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员按开播时间和主播查询直播场次明细。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第2项。

[来源原文] | 主播 / 直播间 ID | 主播 ID 唯一；直播间 ID 长期归属主播。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第3项。

[来源原文] | 房型 | 本场创建时快照。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第4项。

[来源原文] | 时长 | 结束时间 - 开播时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第5项。

[来源原文] | 是否达标 | 主播该自然日累计有效直播不少于 3 小时，不按单场判断。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第6项。

[来源原文] | 观众人数 | 本场成功进入的去重真实用户数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第7项。

[来源原文] | 消费金币 | 本场普通、定制、门票扣减金币 + 幸运礼物扣减金币 - 返奖；虚拟金币不计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 每次开播一条场次；结束后保留消费、处置和收益。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 以开播日期和主播 ID 过滤；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-host-live-record-report.html → 交互 → 第1项。

### admin-recharge-statistics.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-recharge-statistics.html；查看器节点：admin-recharge-statistics.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看每日充值、金币发行和消费汇总。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第2项。

[来源原文] | 总充值金额 / 人数 / 订单 | 支付成功实付金额合计 / 去重用户数 / 订单数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第3项。

[来源原文] | 客单价 | 总充值金额 / 充值人数；分母为 0 时记 0。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第4项。

[来源原文] | 充值金币 | 支付成功订单基础金币合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第5项。

[来源原文] | 充值赠送 / 系统赠送金币 | 套餐赠送 / 签到、任务、活动等发放合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第6项。

[来源原文] | 消费金币 | 普通、定制、门票扣减金币 + 幸运礼物扣减金币 - 返奖。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第7项。

[来源原文] | 金币净增量 | 充值金币 + 充值赠送金币 + 系统赠送金币 - 消费金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 退款扣回金币按退款资产流水单列，不并入消费金币。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 更新明细和汇总；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-statistics.html → 交互 → 第1项。

### admin-user-activity-statistics.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-user-activity-statistics.html；查看器节点：admin-user-activity-statistics.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看每日新老用户充值分层。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第2项。

[来源原文] | 总充值金额 | 新用户充值金额 + 老用户充值金额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第3项。

[来源原文] | 总充值人数 | 新用户充值人数 + 老用户充值人数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第4项。

[来源原文] | 新 / 老用户 | 当日注册 / 统计日前注册且当日充值成功的去重用户。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第5项。

[来源原文] | 新用户 ARPU | 新用户充值金额 / 新用户充值人数；分母为 0 时记 0。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第6项。

[来源原文] | 老用户 ARPU | 老用户充值金额 / 老用户充值人数；分母为 0 时记 0。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 字段 → 第7项。

#### 交互

[来源原文] 1. 查询 -> 按自然日过滤；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-user-activity-statistics.html → 交互 → 第1项。

### admin-monthly-income-expense.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-monthly-income-expense.html；查看器节点：admin-monthly-income-expense.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员按自然月核对收益、累计充值和累计退款。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 字段 → 第2项。

[来源原文] | 收益 | 当月普通、定制、幸运礼物和门票形成的主播收益金币合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 字段 → 第3项。

[来源原文] | 累计充值 | 当月支付成功充值实付金额合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 字段 → 第4项。

[来源原文] | 累计退款 | 当月完成充值退款金额合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 字段 → 第5项。

#### 业务

[来源原文] 1. 充值退款不撤销已完成消费和收益。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 列表展示全部月份；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-income-expense.html → 交互 → 第1项。

### admin-monthly-host-share.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-monthly-host-share.html；查看器节点：admin-monthly-host-share.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员按日期范围核对主播有效天、场次和各类收益。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第2项。

[来源原文] | 统计天数 | 结束日期 - 开始日期 + 1。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第3项。

[来源原文] | 达标天数 | 单日累计有效直播不少于 3 小时的自然日数，每日最多 1 天。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第4项。

[来源原文] | 直播场次 | 范围内成功开播场次数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第5项。

[来源原文] | 普通 / 定制 / 门票收益 | 对应成功真实金币消费合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第6项。

[来源原文] | 幸运礼物收益 | Σ（礼物价值 × 当时配置比例），默认 1%。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第7项。

[来源原文] | 主播收益 | 普通 + 定制 + 幸运 + 门票收益。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 虚拟金币、失败或撤销消费不计；报表不计算具体分成。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 按日期、主播或公会聚合；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-share.html → 交互 → 第1项。

### admin-monthly-host-earnings.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-monthly-host-earnings.html；查看器节点：admin-monthly-host-earnings.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员按主播和礼物核对打赏数量及主播收益。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第2项。

[来源原文] | 单价 / 份数 | 赠送时礼物单价快照 / 成功赠送数量合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第3项。

[来源原文] | 普通 / 定制收益 | 单价 × 份数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第4项。

[来源原文] | 幸运礼物收益 | 单价 × 份数 × 赠送时配置比例，默认 1%；返奖不影响。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第5项。

[来源原文] | 虚拟金币记录 | 不进入本报表。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 字段 → 第6项。

#### 交互

[来源原文] 1. 查询 -> 按日期、主播、礼物和类型聚合；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-host-earnings.html → 交互 → 第1项。

### admin-monthly-viewer-consumption.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-monthly-viewer-consumption.html；查看器节点：admin-monthly-viewer-consumption.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员按用户核对各类真实金币净消耗。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 字段 → 第2项。

[来源原文] | 普通 / 定制 / 门票 | 成功订单扣减金币合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 字段 → 第3项。

[来源原文] | 幸运礼物 | 全部开奖后一次结算的送出价值－返奖金币，可为负。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 字段 → 第4项。

[来源原文] | 累计消费 | 普通 + 定制 + 幸运礼物净消耗 + 门票。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 字段 → 第5项。

#### 业务

[来源原文] 1. 失败、撤销和虚拟金币不计；充值退款不回滚已完成消费。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 按日期和用户聚合；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-viewer-consumption.html → 交互 → 第1项。

### admin-monthly-gift-sales.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-monthly-gift-sales.html；查看器节点：admin-monthly-gift-sales.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员按礼物核对成功赠送数量和礼物价值。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 场景 → 第1项。

#### 字段

[来源原文] | 指标 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 字段 → 第2项。

[来源原文] | 单价 | 赠送时商品金币单价快照。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 字段 → 第3项。

[来源原文] | 销量 | 成功赠送份数合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 字段 → 第4项。

[来源原文] | 销售额 | Σ（单价 × 份数），表示礼物价值；幸运礼物不减返奖。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 字段 → 第5项。

#### 业务

[来源原文] 1. 仅真实金币成功消费，虚拟金币送礼不计。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 按日期、礼物和类型聚合；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-monthly-gift-sales.html → 交互 → 第1项。

### admin-consumption-order-detail-report.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-consumption-order-detail-report.html；查看器节点：admin-consumption-order-detail-report.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询真实金币消费订单明细。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第2项。

[来源原文] | 礼物单价 / 份数 | 消费时单价快照 / 成功数量。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第3项。

[来源原文] | 消费金币 | 普通、定制、门票为单价 × 份数；幸运礼物为全部开奖后一次结算的净消耗，可为负。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第4项。

[来源原文] | 主播收益 | 普通、定制、门票 = 消费金币；幸运礼物 = 礼物价值 × 配置比例。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第5项。

[来源原文] | 场次 ID | 消费发生的直播场次。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 只统计成功真实金币消费；消费订单只读且不可退款。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 时间和关键字取交集；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-consumption-order-detail-report.html → 交互 → 第1项。

### admin-refund-order-detail-report.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-refund-order-detail-report.html；查看器节点：admin-refund-order-detail-report.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询已完成充值退款明细。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 字段 → 第2项。

[来源原文] | 退款时间 | 主动或被动退款的完成时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 字段 → 第3项。

[来源原文] | 退款用户 / 商品 | 原充值订单用户和套餐。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 字段 → 第4项。

[来源原文] | 退款金额 | 原订单实付金额，全额退款，USD。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 字段 → 第5项。

#### 业务

[来源原文] 1. 仅充值退款，不包含礼物或门票消费退款。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 时间和用户取交集；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-refund-order-detail-report.html → 交互 → 第1项。

### admin-recharge-order-detail-report.html（数据分析）

物理页面：liveshow-proto/prototype/pages/admin/analytics/admin-recharge-order-detail-report.html；查看器节点：admin-recharge-order-detail-report.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询支付成功的充值订单明细。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第2项。

[来源原文] | 充值时间 | 支付成功时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第3项。

[来源原文] | 充值用户 / 套餐 | 原订单用户和套餐快照。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第4项。

[来源原文] | 支付渠道 | 实际完成支付的渠道。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第5项。

[来源原文] | 充值金额 | 实付金额，USD。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 仅支付成功订单；退款在退款报表单列。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 查询 -> 时间和用户取交集；导出 -> 当前结果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-recharge-order-detail-report.html → 交互 → 第1项。

### admin-operation-accounts.html（运营账号）

物理页面：liveshow-proto/prototype/pages/admin/accounts/admin-operation-accounts.html；查看器节点：admin-operation-accounts.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查询公会创建的运营账号，并执行平台允许的启停或权限锁定。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第2项。

[来源原文] | 运营账号 / 公会 | 账号由所属公会创建，登录账号全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第3项。

[来源原文] | 累计 / 本月消费 | 虚拟金币成功送礼消耗合计 / 当月合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第4项。

[来源原文] | 账户余额 | 虚拟金币发放合计 - 虚拟金币消费合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第5项。

[来源原文] | 本月发放 | 当月公会发放虚拟金币合计。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第6项。

[来源原文] | 状态 | 启用、停用；平台可独立停用账号或关闭公会管理权限。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 运营账号没有真实金币，只有虚拟金币；虚拟金币只能由所属公会发放，不能通过充值或任务获得。平台不创建、不分配运营账号，也不发放虚拟金币。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 业务 → 第1项。

[来源原文] 2. 平台停用账号后，账号不可登录或送礼，公会不可修改账号状态；关闭公会管理权限同样只限制公会修改账号状态。两种状态均不影响公会发放虚拟金币。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 业务 → 第2项。

[来源原文] 3. 虚拟金币仅可用于赠送普通礼物和定制礼物，不能赠送幸运礼物，不能购买装扮、门票或用于其他消费；运营账号可以发送消息，但不能加入粉丝团。运营账号及其行为数据不进入业务统计、观众列表、榜单或汇总；虚拟金币仅播放公屏消息和礼物效果。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 业务 → 第3项。

#### 交互

[来源原文] 1. 查询 -> 条件取交集；详情 -> 查看账号、发放和送礼记录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-accounts.html → 交互 → 第1项。

### admin-operation-account-detail.html（运营账号）

物理页面：liveshow-proto/prototype/pages/admin/accounts/admin-operation-account-detail.html；查看器节点：admin-operation-account-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员查看运营账号资料、虚拟金币发放和送礼记录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第2项。

[来源原文] | 账号资料 | 头像、名称、登录账号和所属公会，由公会维护。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第3项。

[来源原文] | 虚拟金币余额 | Σ 发放金币 - Σ 成功消费金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第4项。

[来源原文] | 发放记录 | 发放后余额 = 发放前余额 + 发放金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第5项。

[来源原文] | 送礼记录 | 消费金币 = 礼物单价 × 数量。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第6项。

[来源原文] | 公会管理权限 | 开启或关闭；关闭时公会端账号状态开关显示“权限已锁定”。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 运营账号没有真实金币；虚拟金币只能由所属公会发放，不能充值或通过任务获得。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 业务 → 第1项。

[来源原文] 2. 平台停用账号或关闭公会管理权限时，公会均不可修改账号状态；两种状态均不影响公会发放虚拟金币。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 业务 → 第2项。

[来源原文] 3. 账号可免票、免密码进入直播间；虚拟金币仅可用于赠送普通礼物和定制礼物，不能赠送幸运礼物，不能购买装扮、门票或用于其他消费；运营账号不能加入粉丝团。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 业务 → 第3项。

[来源原文] 4. 平台当前只查看、启停或锁定；页面“编辑资料、重置密码”属于公会权限，平台不得执行。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 业务 → 第4项。

#### 交互

[来源原文] 1. 切换 Tab -> 加载记录；平台启停或锁定 -> 确认后留痕。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-account-detail.html → 交互 → 第1项。

### admin-operation-issue-records.html（运营账号）

物理页面：liveshow-proto/prototype/pages/admin/accounts/admin-operation-issue-records.html；查看器节点：admin-operation-issue-records.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员只读查询公会向运营账号发放虚拟金币的记录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第2项。

[来源原文] | 发放金币 | 本次公会发放的正整数虚拟金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第3项。

[来源原文] | 发放后余额 | 发放前余额 + 发放金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第4项。

[来源原文] | 操作人 | 实际执行发放的公会账号。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第5项。

[来源原文] | 发放时间 | 发放成功时间，计入对应自然月额度。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 虚拟金币只能由所属公会发放，不能通过充值或任务获得；平台不执行发放。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 业务 → 第1项。

[来源原文] 2. 运营账号没有真实金币，虚拟金币与真实金币隔离且不可转换。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 查询 -> 公会、账号和时间取交集。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-issue-records.html → 交互 → 第1项。

### admin-operation-gift-records.html（运营账号）

物理页面：liveshow-proto/prototype/pages/admin/accounts/admin-operation-gift-records.html；查看器节点：admin-operation-gift-records.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员只读查询运营账号虚拟金币送礼记录。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 字段 → 第2项。

[来源原文] | 礼物 / 主播 | 赠送时普通或定制礼物及接收主播快照。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 字段 → 第3项。

[来源原文] | 消费金币 | 礼物单价 × 赠送数量，从虚拟金币账户扣减。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 字段 → 第4项。

[来源原文] | 赠送时间 | 成功扣减和送礼完成时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 字段 → 第5项。

#### 业务

[来源原文] 1. 虚拟金币仅可用于赠送普通礼物和定制礼物，不能赠送幸运礼物，不能购买装扮、门票或用于其他消费。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 业务 → 第1项。

[来源原文] 2. 运营账号贡献值始终为 0，不进入任何榜单或排行；虚拟送礼仅计入公屏消息和礼物效果，不计入真实消费、主播收益或分成；页面中的幸运礼物示例不符合当前规则。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 输入运营账号昵称或账号 ID，忽略大小写进行模糊搜索；与所属公会、赠送时间条件取交集。登录账号不作为搜索字段。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 交互 → 第1项。

[来源原文] 2. 详情 -> 查看完整快照。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-gift-records.html → 交互 → 第2项。

### admin-operation-guild-controls.html（运营账号）

物理页面：liveshow-proto/prototype/pages/admin/accounts/admin-operation-guild-controls.html；查看器节点：admin-operation-guild-controls.html；执行视角：平台管理员。

#### 场景

[来源原文] 平台管理员配置公会运营账号的月度虚拟金币额度。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 计算方式 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第2项。

[来源原文] | 单账号月度额度 | 单个运营账号自然月累计可获虚拟金币上限。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第3项。

[来源原文] | 公会月度额度 | 公会全部运营账号自然月累计发放上限。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第4项。

[来源原文] | 本月累计已发放 | Σ 本月该公会成功发放金币。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第5项。

[来源原文] | 账户余额累计 | Σ 该公会全部运营账号当前虚拟金币余额。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第6项。

[来源原文] | 本月累计消费 | Σ 本月虚拟金币成功送礼消费。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第7项。

[来源原文] | 本月剩余额度 | max（公会月度额度 - 本月累计已发放，0）。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 额度只控制所属公会向运营账号发放的虚拟金币；运营账号不能通过充值或任务获得金币。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 业务 → 第1项。

[来源原文] 2. 允许修改公会月度额度和单账号月度额度；两个限额均不受本月累计已发放数量限制。保存后立即生效，公会后续发放按新额度限制；已发放金币不追回，本月剩余额度最低为 0。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 业务 → 第2项。

[来源原文] 3. 单月累计上限必须大于单月单账号上限，两者相等时不可保存。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 业务 → 第3项。

#### 交互

[来源原文] 1. 配置额度 -> 单月累计上限小于或等于单月单账号上限时不保存，并提示“单月累计上限须大于单月单账号上限”；校验通过后保存并立即按新额度限制公会后续发放。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-operation-guild-controls.html → 交互 → 第1项。

### admin-system-account.html（系统配置）

物理页面：liveshow-proto/prototype/pages/admin/system/admin-system-account.html；查看器节点：admin-system-account.html；执行视角：平台管理员。

#### 场景

[来源原文] 超级管理员查询、新建、编辑和启停后台账号。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第2项。

[来源原文] | 账号 ID | 系统生成，全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第3项。

[来源原文] | 后台账号 | 登录名全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第4项。

[来源原文] | 姓名 / 角色 | 姓名必填；角色决定菜单权限。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第5项。

[来源原文] | 状态 | 启用、停用；停用立即禁止登录。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第6项。

[来源原文] | 登录 / 更新时间 | 最近成功登录时间 / 最近资料或状态变更时间。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 字段 → 第7项。

#### 业务

[来源原文] 1. 系统内置超级管理员账号不可停用。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 业务 → 第1项。

[来源原文] 2. 所有后台账号仅支持单设备登录；新设备登录成功后，旧设备会话立即失效；新设备登录失败不影响旧设备现有会话。旧设备检测到会话失效后提示“账号已在其他设备登录”，确认后清除本地会话并返回后台登录页。后续新增后台登录页时沿用本规则。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 启停 -> 填写原因并确认 -> 立即生效并留痕；编辑 -> 账号详情。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account.html → 交互 → 第1项。

### admin-system-account-detail.html（系统配置）

物理页面：liveshow-proto/prototype/pages/admin/system/admin-system-account-detail.html；查看器节点：admin-system-account-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 超级管理员新增或编辑后台账号及所属角色。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第2项。

[来源原文] | 账号 ID | 新建系统生成，编辑只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第3项。

[来源原文] | 后台账号 / 姓名 | 均必填；登录账号全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第4项。

[来源原文] | 所属角色 | 必选启用角色，权限继承角色配置。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第5项。

[来源原文] | 初始密码 | 新建必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第6项。

[来源原文] | 新密码 / 确认 | 两次一致；新密码须为 8-20 位，至少包含字母、数字、符号中的 2 种，保存后立即生效。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第7项。

[来源原文] | 状态 | 启用、停用。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 字段 → 第8项。

#### 业务

[来源原文] 1. 超级管理员内置账号的账号、角色和状态不可修改。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 保存 -> 校验唯一性和角色 -> 更新；重置密码 -> 校验两次输入 -> 替换旧密码。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-account-detail.html → 交互 → 第1项。

### admin-system-role.html（系统配置）

物理页面：liveshow-proto/prototype/pages/admin/system/admin-system-role.html；查看器节点：admin-system-role.html；执行视角：平台管理员。

#### 场景

[来源原文] 超级管理员查询、新建、编辑和启停后台角色。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第2项。

[来源原文] | 角色 ID | 系统生成，全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第3项。

[来源原文] | 角色名称 | 全局不可重复。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第4项。

[来源原文] | 关联账号 | 当前绑定该角色的后台账号数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第5项。

[来源原文] | 状态 | 启用、停用；停用后关联账号立即失去该角色权限。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 内置超级管理员角色拥有全部权限，不可修改或停用。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 业务 → 第1项。

#### 交互

[来源原文] 1. 启停 -> 确认影响账号后执行；编辑 -> 角色详情。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role.html → 交互 → 第1项。

### admin-system-role-detail.html（系统配置）

物理页面：liveshow-proto/prototype/pages/admin/system/admin-system-role-detail.html；查看器节点：admin-system-role-detail.html；执行视角：平台管理员。

#### 场景

[来源原文] 超级管理员新增或编辑角色及菜单权限。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 场景 → 第1项。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第2项。

[来源原文] | 角色 ID | 新建系统生成，编辑只读。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第3项。

[来源原文] | 角色名称 | 必填且全局唯一。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第4项。

[来源原文] | 角色状态 | 启用、停用。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第5项。

[来源原文] | 菜单权限 | 与后台一级、二级菜单一致；已选择数 = 勾选叶子权限数。 |
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 字段 → 第6项。

#### 业务

[来源原文] 1. 勾选父级联动全部子级；取消全部子级同步取消父级。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 业务 → 第1项。

[来源原文] 2. 内置超级管理员默认全部权限且不可修改。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 业务 → 第2项。

#### 交互

[来源原文] 1. 全选或全不选 -> 更新权限树；保存 -> 校验名称和权限 -> 对关联账号立即生效。
  证据：liveshow-proto/prototype/annotations/admin.js → admin-system-role-detail.html → 交互 → 第1项。


<details>
<summary>同步前派生内容（仅追溯，不作当前需求）</summary>

# 管理后台项目需求清单

> 来源：01-海外直播App-项目需求清单.xlsx
> 建设方：Astro galaxy holdings Ltd
> 服务方：深圳极客上线信息科技有限公司
> 角色：用户、主播、工会长、B端管理员
> 端口：用户/主播端APP+工会端APP+管理后台web
> 语言：中文、英语、印尼语；一期仅交付中文界面，所有文案和可配置名称预留翻译能力

## 管理后台（Web）

### 用户管理

- **用户列表**：字段（用户 ID、昵称、头像、手机号/第三方登录标识、注册时间、财富等级、累计充值、累计消费、当前金币余额、所属工会、账号状态[正常/禁言中/封禁]）；筛选项（用户 ID、昵称、手机号、状态、等级区间、注册时间段）。
- **用户详情**：基础资料、资产（金币余额/充值消费流水）、登录设备、关注/粉丝关系、违规与处置记录。
- **用户操作**：系统概要明确账号正常/封禁；封禁后已登录会话下线、禁止新登录。封禁时长、部分封禁范围和资料重置操作只在旧派生清单中出现，须核对当前后台页面和批注，不作为已确认操作结果。
- **封禁申诉受理**：申诉工单列表（字段：申诉人、被封原因、申诉理由、提交时间、状态），处理动作（恢复账号 / 维持封禁，填写结论）。

### 主播管理

- **主播认证审核**：认证队列（字段：主播 ID/昵称、所属工会、提交材料[证件照/资料]、提交时间、状态），操作通过/驳回（填写原因）。
- **直播权限管理**：开通/关闭主播直播权限；可"锁定"某主播权限（锁定后工会端不可改，用于纠纷仲裁）。
- **主播列表**：字段（主播 ID/昵称、所属工会、主播等级[按累计收到的贡献值计算]、开播状态、权限状态、累计收益、可提现余额、冻结中金额、违规次数、是否开放提现）；筛选与导出。
- **主播详情**：资料、认证材料、直播记录、收益与提现流水、粉丝团、违规与处置记录。
- **主播封禁与违规处置**：强制关播、警告、封禁；封禁时按级联规则处置。

### 封禁处置（资金与关系联动规则）

- **强制关播**：立即结束进行中直播，房内观众收到"直播已结束"提示并返回广场。
- **门票房处置**：封禁/强制关播不做补偿，已购门票不退。
- **关系处置**：系统概要只确认封禁导致无法登录；关系冻结、解散和恢复范围尚无当前明确依据，不采用旧派生推断。
- **申诉恢复与资金处置**：旧清单描述冻结、补偿、没收和在途提现拦截；当前概要及已登记页面未给出完整状态转换与责任边界，待业务确认前不得生成确定性资金预期。

### 工会管理

- **工会列表**：字段（工会 ID/名称、工会长、名下主播数/成员数、累计收益、状态[启用/停用]、创建时间）；筛选。
- **工会创建/审核**：新建工会、审核工会申请、指定/变更工会长、开通工会端账号。
- **工会详情**：基础信息、名下主播/成员列表、收益与分账台账、结算记录。
- **工会状态管理**：停用/启用。停用时将该公会所有管理账号置为停用，用户端隐藏该公会且不可搜索；不影响主播关系、主播身份、直播权限、正在进行的直播、运营账号和虚拟金币。启用后恢复管理账号停用前的状态；公会推荐中的该公会自动移除。
- **分成规则与商品绑定**：概要第 2.4 节仍提商品及分成规则配置，但第 3.6.2 节规定系统不在线计算具体分成。是否需要本期线上 SKU 规则配置及与线下财务核算的边界需单独确认，不先生成分账台账确定性结果。

### 直播管理与监控

- **实时监控**：在线直播间列表（字段：直播间 ID、主播、房型[普通/门票/密码]、在线人数、开播时长、本场收礼、封面/实时截图）；筛选房型/工会。
- **监控处置**：查看直播画面（含密码房，平台超级权限可无密码进入抽检）、警告主播、一键强制关播、断流。
- **巡房管理**：巡房角色能力须按当前概要与批注核对；当前查看器未登记巡房排班页，不能生成不存在的排班 UI 操作。
- **直播记录**：历史直播列表（字段：场次 ID、主播、房型、开播/结束时间、时长、峰值/累计观看、收礼、营收）。

### 内容审核

- **机审告警队列**：直播流截图/视频机审告警（字段：直播间/主播、命中类型、风险等级、截图、时间），操作忽略/转人工/直接处置。
- **人工复审队列**：待人工复核内容列表，处置动作（警告 / 强制关播 / 封禁 / 内容下架），处置留痕。
- **密码房巡查**：平台可无密码进入或抽检任意密码房，机审对密码房同样截图巡查，举报可穿透密码房（合规红线，内部）。
- **举报处理**：举报工单队列（字段：举报人、被举报对象、举报类型、证据、状态、处置结果），与封禁/下架联动。
- **违规类型**：举报处理二级菜单；支持排序、新增、编辑、删除和启用/禁用，前三个系统预置类型固定启用且不可删除。

### 礼物与道具配置

- **礼物管理**：礼物列表（字段：礼物 ID、名称、图标、分类[普通/幸运/定制]、金币单价、特效资源、排序权重、上下架状态），增删改、上下架、特效绑定。
- **定制礼物管理**：限时/活动礼物的生效-失效时间配置，运营定期维护。
- **幸运礼物概率配置**：6 档奖励（0/5/10/50/100/1000 金币）、各档中奖概率、奖励倍数、基础金币、三档 RTP（单次96%/连送10次97%/连送100次98%）、主播分成比例（默认 1%）均后台手动可调；含"幸运礼物上架灰度开关"。支持导出配置用于测试环境大样本跑测。
- **道具配置**：道具（灯牌/头衔/勋章/座驾/气泡/头像框等）列表，类型、发放规则（等级/签到/任务/活动）、有效期、上下架。

### 运营配置

- **Banner/活动位/开屏配置**：位置、素材、跳转、排期（生效/失效时间）。
- **推送管理**：系统/运营推送、定向推送（受众筛选、定时/立即发送、推送记录）。
- **榜单配置**：榜单类型、统计周期、是否发奖及奖励规则。
- **充值套餐配置**：金币档位、定价、赠送金币、新人首充礼包。
- **签到/任务配置**：签到奖励规则、任务项与奖励配置。
- **邀请拉新配置**：注册奖励额度、充值返利规则（累计充值/比例/有效期）、防刷限制；拉新数据统计（邀请人排行、绑定关系与返利金币明细）；支持手动建立/调整邀请绑定关系。
- **工会推荐位配置**：配置首页/工会列表默认展示的推荐工会（默认 5 个）。
- **高风险玩法上架开关**：门票房、密码房、幸运礼物的灰度开关（首版上架关闭，上架通过后开启）。
- **敏感词库配置**：公屏/私信/昵称/动态敏感词维护。

### 运营账号与虚拟资产（内部运营）

- **运营账号管理**：公会创建并管理本公会独立运营账号；平台只查看、启停或锁定公会管理权限，不创建或分配运营账号。
- **虚拟金币管理**：由所属公会在平台额度范围内发放；平台配置额度并查看明细，不执行发放。虚拟金币与真实资产隔离，仅用于允许的普通或定制礼物效果，不进入业务统计、观众列表、榜单、收益及分成。
- **隔离与对账**：虚拟资产与真实资金完全隔离，纳入资金守恒对账时单列，确保虚拟送礼不污染真实营收与提现口径。

### 财务结算

- **充值流水**：充值订单列表（字段：订单号、用户、渠道[IAP/GooglePlay/H5/第三方钱包]、金额、到账金币、状态、时间）；分渠道对账。
- **结算记录**：系统不提供线上提现申请或审批；平台财务依据报表在线下核算并上传结果，管理后台只保存和查询财务结果。旧提现工单的公会初审、审批和在线打款入口不作为本期规则。
- **分账台账**：当前系统不计算具体分成金额；线下财务上传的已确认结果及历史快照按实际后台页与批注查询，不推定在线 SKU 计算台账。
- **退款与拒付处理**：接入 Apple/Google 退款与第三方 chargeback 回调，按规则红冲。
- **资金对账**：日切资金守恒报表，差异自动告警
- **门票资金**：门票收入理解为普通礼物，计入主播收益、按普通礼物口径参与结算分成。
- **幸运礼物资金**：中奖返奖金币进入送礼用户余额；主播收益按送出礼物价值 × 后台比例（默认 1%）计入，返奖不冲减主播收益。旧“净消耗 × 比例”和自行截断不足 1 金币不作为本期公式。

### 数据分析与报表（后台核心）

- **可视化 Dashboard：**：多维度看板，支持按时间/地区/工会/主播维度查看，颗粒度可细化配置；核心指标概览 + 趋势曲线 + 明细导出。
- **用户消费数据（平台核心）**：充值/消费/营收/ARPU/付费率/付费转化，可按渠道与地区拆分。
- **用户增长数据（平台核心）**：新增、活跃（DAU/MAU）、留存（次日/7 日/30 日）、来源渠道、流失。
- **主播运营数据（下放公会查看）**：进房 10 秒/5 分钟跳出率、平均停留时长、同时在线峰值、互动率/送礼转化、涨粉，用于指导开播优化与 AB 培训。
- **直播数据**：开播数、开播时长、有效天、房间人气、连麦数据。有效天按主播所属自然日累计有效直播时长大于等于 3 小时计算，每自然日最多计 1 天。
- **收益数据**：主播收益榜、工会收益榜、名下主播产出、分账汇总。
- **数据采集**：前端行为埋点采集支撑上述维度。

### 系统配置

- **角色权限管理（RBAC）**：后台账号、角色与权限项配置；关键操作记录操作审计日志。
- **系统参数配置**：提现门槛与到账通道、金币汇率、金币收益换算规则。

</details>

## 本轮待确认风险（不作为已确认规则）

- [Q-001] 系统参数与审计相关四个HTML和批注存在，但未登记当前后台导航入口；需确认是否属于本期可操作范围及真实入口。
- [Q-002] SKU分成规则配置与线下财务核算的本期边界未明确；当前查看器未登记SKU配置入口。
- [Q-003] 幸运礼物购买/返奖在用户可见钱包流水中的分录笔数和记账时点有批注冲突；后台消费记录的对应口径需同步确认。
