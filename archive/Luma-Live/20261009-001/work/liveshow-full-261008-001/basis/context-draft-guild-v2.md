# 公会 App 项目需求清单

> 来源：01-海外直播App-项目需求清单.xlsx
> 建设方：Astro galaxy holdings Ltd
> 服务方：深圳极客上线信息科技有限公司
> 角色：用户、主播、工会长、B端管理员
> 端口：用户/主播端APP+工会端APP+管理后台web
> 语言：中文、英语、马来西亚语、印尼语（系统概要 1.2）

## 工会端（APP）

### 工会账号与信息

- **工会账号登录**：本期仅公会长使用平台开通的公会长账号登录；运营账号不可登录公会端。公会长账号被停用时不可登录，不影响公会内主播账号。
- **工会信息维护**：工会名称、Logo、简介、公告；公告发布后推送名下成员。
- 一期仅"工会长"单角色登录

### 成员与入会管理

- **入会申请审批**：入会申请列表（字段：申请人 ID/昵称/头像、申请时间、来源），操作通过/拒绝（可填理由）；处理结果通知申请人。
- **成员列表**：按当前公会端主播列表批注，仅显示本公会在会主播及历史退会主播；普通用户不进入该列表。展示主播 ID、名称、加入时间，按当前或历史公会关系筛选。
- **退会处理**：主播退会申请由公会长审批；公会移除主播时待审核退会申请自动失效。主播关系退出后失去主播身份；当前直播和历史收益按系统概要及当前审核批注分别核对，不自动增加旧清单中的资金冻结责任。

### 主播管理

- **主播列表**：字段（主播 ID/昵称、开播状态、直播权限[已开通/已关闭/被平台锁定]、主播等级[按累计收到的贡献值计算]、累计收益、可提现余额、违规次数）；支持筛选与导出。
- **直播权限操作**：对名下主播开启/关闭直播权限（前提为管理后台已首次开通）；若被管理后台锁定，则工会端不可修改并提示原因（权限优先级：管理后台 > 工会端）。所有开关操作留痕。
- **主播详情**：查看主播资料、实名认证信息、直播记录、收益概览、粉丝团、违规记录。

### 主播结算

- **收益**：主播收益明细：累计收益、可提现余额、收益流水。可按直播场次查看单场的直播数据统计
- **结算**：系统概要明确由平台财务线下核算并上传结算结果，公会端不执行单笔主播提现审批或线上分成结算；本端仅核对已登记的可查询业绩和收益入口。

### 工会运营

- **消息触达**：向名下全体成员/指定主播发送应援消息、运营公告（用户侧通知接收）。

### 数据与收益

- **主播数据**：名下主播直播数据（开播场次/时长、有效天、观看人数、收礼、涨粉），支持按主播/时间段筛选、导出。有效天按主播所属自然日累计有效直播时长大于等于 3 小时计算，每自然日最多计 1 天。
- **主播运营数据（平台采集、下放工会查看）**：进房 10 秒/5 分钟跳出率、平均停留时长、同时在线用户数峰值、互动率/送礼转化等维度，用于指导主播开播优化与 AB 培训。
- **收益概览**：工会维度收益汇总（名下主播收礼折算收益、周期对比）。
- **结算台账**：旧清单提出公会端逐笔三方分账入口，但当前查看器未登记对应页面。系统概要只确认财务线下核算并在后台上传结果；公会端具体分成台账入口及本期范围须待确认，不生成虚构导航用例。

### 运营账号与虚拟财富配置（内部运营）

- **运营账号创建**：公会按当前运营账号页创建独立账号，不将名下真实成员直接标记或转换为运营账号。
- **虚拟财富配置**：为运营账号配置虚拟财富值/虚拟金币（后台可配额度、上限与投放节奏），仅用于播放公屏消息和礼物效果。
- **收益隔离**：运营账号使用虚拟金币送礼，不产生真实资金流；不计入业务统计、观众列表、榜单、主播可提现收益与分成结算。

## 当前原型结构化批注（待逐项与系统概要核对）

本节仅保存当前原型的页面、视图、条件及操作原文；同一业务事项以系统概要优先，待确认或实现缺口不自动转为正式验收结论。

### guild-login.html（登录与首页）

物理页面：liveshow-proto/prototype/pages/guild/auth/guild-login.html；查看器节点：guild-login.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- account；input；定位 #account。
- password；input；定位 #password。
- 登录；button；定位 #loginButton。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-login.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-login.html → 字段 → 第2项。

[来源原文] | 公会账号 | 必填；使用平台创建的公会长账号。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-login.html → 字段 → 第3项。

[来源原文] | 密码 | 必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种；错误时统一提示账号或密码错误。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-login.html → 字段 → 第4项。

#### 业务规则

[来源原文] 1. 一期仅公会长可登录公会端；运营账号不能登录公会端。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-login.html → 业务规则 → 第1项。

[来源原文] 2. 公会长账号被停用后不可登录，不影响公会内主播账号。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-login.html → 业务规则 → 第2项。

[来源原文] 3. 公会长账号仅支持单设备登录；新设备登录成功后，旧设备会话立即失效；新设备登录失败不影响旧设备现有会话。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-login.html → 业务规则 → 第3项。

#### 交互规则

[来源原文] 1. 登录校验通过 -> 进入「选择公会」；账号或密码错误 -> 停留当前页并提示“账号或密码错误”；账号已停用 -> 停留当前页并提示“账号已停用”。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-login.html → 交互规则 → 第1项。

[来源原文] 2. 旧设备检测到会话失效 -> 提示“账号已在其他设备登录”；确认后清除本地会话并返回公会登录页，不继续执行原操作。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-login.html → 交互规则 → 第2项。

### guild-switch.html（登录与首页）

物理页面：liveshow-proto/prototype/pages/guild/auth/guild-switch.html；查看器节点：guild-switch.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回；a；定位 #backLink。
- ${guild.mark} ${guild.name}${guild.id} ${guild.id === current.id ? "当前公会" : "选择 ›"}；button；定位 [data-guild-id="${guild.id}"]；模板文案需复核运行态。

#### 公会长字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-switch.html → 公会长字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-switch.html → 公会长字段 → 第2项。

[来源原文] | 名称 / 用户 ID | 当前登录公会长的名称和账号唯一标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-switch.html → 公会长字段 → 第3项。

[来源原文] | 身份 | 当前登录角色为公会长。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-switch.html → 公会长字段 → 第4项。

#### 公会列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-switch.html → 公会列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-switch.html → 公会列表字段 → 第2项。

[来源原文] | 公会 Logo / 名称 / ID | 可管理公会的标识、名称及唯一 ID。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-switch.html → 公会列表字段 → 第3项。

[来源原文] | 当前公会 | 当前选中的公会显示「当前公会」，其他公会显示选择入口；不是启用状态。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-switch.html → 公会列表字段 → 第4项。

#### 业务规则

[来源原文] 1. 仅展示当前账号可管理且处于启用状态的公会；停用公会不展示、不可选择。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-switch.html → 业务规则 → 第1项。

#### 交互规则

[来源原文] 1. 选择公会 -> 更新当前公会，返回首页并重新加载该公会数据。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-switch.html → 交互规则 → 第1项。

### guild-home.html（登录与首页）

物理页面：liveshow-proto/prototype/pages/guild/home/guild-home.html；查看器节点：guild-home.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 切换公会；a；定位 #guildIdentity。
- 通知；a；定位 [aria-label="通知"]。
- 账号设置；button；定位 [data-placeholder="账号设置"][data-route="../management/guild-settings.html"][aria-label="账号设置"]。
- 查看今日概况；a；定位 [aria-label="查看今日概况"]。

#### 公会信息字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 公会信息字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 公会信息字段 → 第2项。

[来源原文] | 公会 Logo / 名称 / ID | 当前管理的公会；点击进入选择公会。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 公会信息字段 → 第3项。

[来源原文] | 通知标记 | 通知入口上的未读提示；点击进入通知消息。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 公会信息字段 → 第4项。

[来源原文] | 账号设置 | 进入当前公会长的账号设置。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 公会信息字段 → 第5项。

#### 今日概况字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 今日概况字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 今日概况字段 → 第2项。

[来源原文] | 当日收益 | 当前公会当日主播收益金币汇总，不是公会分成金额。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 今日概况字段 → 第3项。

[来源原文] | 直播中 | 当前时刻正在直播的去重主播数，单位为人。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 今日概况字段 → 第4项。

[来源原文] | 达成有效天 | 当日累计有效直播满 3 小时的主播数，单位为人。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 今日概况字段 → 第5项。

#### 计算规则

[来源原文] 1. 普通礼物、定制礼物按成功实际消费金币计入；幸运礼物按礼物总价值 × 后台配置比例计入，默认 1%，返奖不影响主播收益。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 计算规则 → 第1项。

[来源原文] 2. 除运营账号、虚拟金币发放和消费明细外，所有业务统计、报表、榜单和汇总均排除运营账号及其行为数据。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 计算规则 → 第2项。

#### 交互规则

[来源原文] 1. 点击今日概况 -> 进入当日经营详情；功能入口进入对应列表。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-home.html → 交互规则 → 第1项。

### guild-notifications.html（登录与首页）

物理页面：liveshow-proto/prototype/pages/guild/home/guild-notifications.html；查看器节点：guild-notifications.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- ‹；a；定位 a:source-17。
- ${item.title}${item.summary}${LUMA_FORMAT.dateTime(item.time)}›；a；定位 a:source-0；模板文案需复核运行态。

#### 通知列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notifications.html → 通知列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notifications.html → 通知列表字段 → 第2项。

[来源原文] | 标题 | 业务事件及结果。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notifications.html → 通知列表字段 → 第3项。

[来源原文] | 摘要 | 对象、处理结果或待处理数量。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notifications.html → 通知列表字段 → 第4项。

[来源原文] | 时间 | 通知生成时间；按生成时间倒序排列。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notifications.html → 通知列表字段 → 第5项。

[来源原文] | 未读标记 | 未读通知显示圆点，已读不显示。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notifications.html → 通知列表字段 → 第6项。

#### 通知类型

[来源原文] 1. 入会申请待初审、平台终审结果；退会申请待审核。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notifications.html → 通知类型 → 第1项。

[来源原文] 2. 平台关闭直播场次、关闭或恢复直播权限。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notifications.html → 通知类型 → 第2项。

[来源原文] 3. 公会状态、公会长账号状态或运营账号管理权限变更。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notifications.html → 通知类型 → 第3项。

#### 交互规则

[来源原文] 1. 点击通知 -> 进入通知详情；有关联业务时由详情进入对应记录。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notifications.html → 交互规则 → 第1项。

### guild-notification-detail.html（登录与首页）

物理页面：liveshow-proto/prototype/pages/guild/home/guild-notification-detail.html；查看器节点：guild-notification-detail.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- ‹；a；定位 a:source-17。

#### 通知内容字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notification-detail.html → 通知内容字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notification-detail.html → 通知内容字段 → 第2项。

[来源原文] | 标题 | 对应通知的标题。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notification-detail.html → 通知内容字段 → 第3项。

[来源原文] | 发送时间 | 通知生成时间。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notification-detail.html → 通知内容字段 → 第4项。

[来源原文] | 正文 | 业务对象、状态变化及处理信息。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notification-detail.html → 通知内容字段 → 第5项。

[来源原文] | 业务入口 | 有关联记录且有权限时显示，进入对应业务记录。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notification-detail.html → 通知内容字段 → 第6项。

#### 交互规则

[来源原文] 1. 进入详情 -> 标记为已读；点击业务入口 -> 进入对应记录。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-notification-detail.html → 交互规则 → 第1项。

### guild-join-review.html（主播管理）

物理页面：liveshow-proto/prototype/pages/guild/approval/guild-join-review.html；查看器节点：guild-join-review.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回；a；定位 [aria-label="返回"]。
- 审核中；button；定位 [data-tab="reviewing"]。
- 已通过；button；定位 [data-tab="approved"]。
- 已驳回；button；定位 [data-tab="rejected"]。
- 已失效；button；定位 [data-tab="invalid"]。
- ${item.avatar}${item.name}${item.id}${statusLabel(item)}${LUMA_FORMAT.dateTime(item.appliedAt)}›；a；定位 a:source-0；模板文案需复核运行态。

#### 筛选字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 筛选字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 筛选字段 → 第2项。

[来源原文] | 状态 Tab / 数量 | 默认审核中；展示审核中、已通过、已驳回、已失效及各状态申请数量。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 筛选字段 → 第3项。

#### 申请列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 申请列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 申请列表字段 → 第2项。

[来源原文] | 申请人头像 / 名称 / ID | 提交入会申请的用户资料及用户 ID。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 申请列表字段 → 第3项。

[来源原文] | 申请时间 | 本次申请提交时间。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 申请列表字段 → 第4项。

[来源原文] | 状态 | 审核中包含待公会审核和平台审核中；驳回区分公会驳回、平台驳回。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 申请列表字段 → 第5项。

#### 业务规则

[来源原文] 1. 同一用户同时只能有一笔待处理入会申请，且只能加入一个公会。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 业务规则 → 第1项。

[来源原文] 2. 公会或平台驳回后，本次申请单结束；用户重新申请生成新单，须重新经过公会审核。旧单审核结果只读保留，不继承到新单。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 业务规则 → 第2项。

[来源原文] 3. 本次申请的公会审核通过后自动进入平台审核，无需用户再次提交。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 业务规则 → 第3项。

[来源原文] 4. 已进入平台终审且待审核时公会被停用，申请转已失效，按原单保留。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 业务规则 → 第4项。

#### 交互规则

[来源原文] 1. 状态 Tab -> 筛选对应状态；点击申请卡片 -> 进入申请详情。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review.html → 交互规则 → 第1项。

### guild-join-review-detail.html（主播管理）

物理页面：liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html；查看器节点：guild-join-review-detail.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回入会申请列表；a；定位 #backLink。
- 取消；button；定位 #cancelApprove。
- 确认通过；button；定位 #confirmApprove。
- 请输入驳回理由；textarea；定位 #rejectReason。
- 取消；button；定位 #cancelReject。
- 确认驳回；button；定位 #confirmReject。
- 关闭；button；定位 #closeMaterial。
- 查看${label}大图；button；定位 [data-material="${label}"][aria-label="查看${label}大图"]；模板文案需复核运行态。

#### 申请人字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 申请人字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 申请人字段 → 第2项。

[来源原文] | 头像 / 昵称 / 用户 ID | 本次申请人的账号资料。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 申请人字段 → 第3项。

[来源原文] | 申请公会 | 本次申请目标公会名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 申请人字段 → 第4项。

[来源原文] | 姓名 | 申请人提交的姓名，区别于账号昵称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 申请人字段 → 第5项。

[来源原文] | 电话 | 申请人提交的联系电话。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 申请人字段 → 第6项。

#### 认证材料字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 认证材料字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 认证材料字段 → 第2项。

[来源原文] | 本人照片 | 申请提交的本人照片，可点开大图。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 认证材料字段 → 第3项。

[来源原文] | 证件正面 / 反面 | 申请提交的证件图片，可分别查看。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 认证材料字段 → 第4项。

#### 审核进度字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 审核进度字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 审核进度字段 → 第2项。

[来源原文] | 节点 / 状态 | 用户提交、公会审核、平台审核、成为主播，显示当前处理阶段。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 审核进度字段 → 第3项。

[来源原文] | 节点时间 | 对应提交或审核完成时间；未发生不显示。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 审核进度字段 → 第4项。

[来源原文] | 驳回理由 | 驳回时选填，最多 200 字符；显示在对应审核节点，未填显示「未填写」。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 审核进度字段 → 第5项。

[来源原文] | 查看主页 | 成为主播后进入该主播详情。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 审核进度字段 → 第6项。

#### 业务规则

[来源原文] 1. 本次申请公会审核通过后，自动进入平台审核节点，无需用户再次提交。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 业务规则 → 第1项。

[来源原文] 2. 公会或平台驳回后，本次申请单结束；重新申请生成新单并重新由公会审核，旧单结果不继承。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 业务规则 → 第2项。

[来源原文] 3. 已处理的旧单公会审核结果只读；新单须由公会重新审核。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 业务规则 → 第3项。

[来源原文] 4. 平台终审待审核时公会停用，状态为已失效，展示“申请公会已停用”和失效时间，旧单不可再处理。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 业务规则 → 第4项。

#### 交互规则

[来源原文] 1. 通过 -> 二次确认 -> 提交平台终审；驳回 -> 填写可选理由 -> 结束申请。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 交互规则 → 第1项。

[来源原文] 2. 点击认证材料 -> 查看大图；成为主播后可进入主播详情。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-join-review-detail.html → 交互规则 → 第2项。

### guild-leave-review.html（主播管理）

物理页面：liveshow-proto/prototype/pages/guild/approval/guild-leave-review.html；查看器节点：guild-leave-review.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回；a；定位 [aria-label="返回"]。
- 审核中；button；定位 [data-tab="reviewing"]。
- 已通过；button；定位 [data-tab="approved"]。
- 已驳回；button；定位 [data-tab="rejected"]。
- 已失效；button；定位 [data-tab="invalid"]。
- ${item.avatar}${item.name}${item.id}；a；定位 a:source-2；模板文案需复核运行态。
- ${LUMA_FORMAT.dateTime(item.appliedAt)}›；a；定位 a:source-8；模板文案需复核运行态。

#### 筛选字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 筛选字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 筛选字段 → 第2项。

[来源原文] | 状态 Tab / 数量 | 默认审核中；展示审核中、已通过、已驳回、已失效及各状态申请数量。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 筛选字段 → 第3项。

#### 申请列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 申请列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 申请列表字段 → 第2项。

[来源原文] | 申请人头像 / 名称 / ID | 提交退会申请的主播资料及主播 ID。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 申请列表字段 → 第3项。

[来源原文] | 申请时间 | 本次申请提交时间。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 申请列表字段 → 第4项。

[来源原文] | 状态 | 审核中为待公会处理，已通过或已驳回为处理结果。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 申请列表字段 → 第5项。

#### 业务规则

[来源原文] 1. 退会申请仅由公会审核，不进入平台终审。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 业务规则 → 第1项。

[来源原文] 2. 通过后立即结束当前直播、解除公会关系并失去主播身份；驳回后保留主播身份。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 业务规则 → 第2项。

[来源原文] 3. 待审核期间公会直接移除主播，申请转已失效，保留历史记录。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 业务规则 → 第3项。

#### 交互规则

[来源原文] 1. 状态 Tab -> 筛选对应状态；点击申请卡片 -> 进入申请详情。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review.html → 交互规则 → 第1项。

### guild-leave-review-detail.html（主播管理）

物理页面：liveshow-proto/prototype/pages/guild/approval/guild-leave-review-detail.html；查看器节点：guild-leave-review-detail.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回退会申请列表；a；定位 #backLink。
- 请输入驳回理由；textarea；定位 #rejectReason。
- 取消；button；定位 #cancelReject。
- 确认驳回；button；定位 #confirmReject。

#### 主播信息字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 主播信息字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 主播信息字段 → 第2项。

[来源原文] | 头像 / 名称 | 当前主播账号头像和名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 主播信息字段 → 第3项。

[来源原文] | 主播 ID | 主播账号唯一标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 主播信息字段 → 第4项。

#### 申请与处理字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 申请与处理字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 申请与处理字段 → 第2项。

[来源原文] | 加入时间 | 当前公会关系生效日期。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 申请与处理字段 → 第3项。

[来源原文] | 申请时间 | 本次退会申请提交时间。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 申请与处理字段 → 第4项。

[来源原文] | 申请状态 | 待审核、已通过、已驳回或已失效。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 申请与处理字段 → 第5项。

[来源原文] | 退会原因 | 主播提交的退会原因。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 申请与处理字段 → 第6项。

[来源原文] | 处理时间 / 结果 | 终态显示相应时间和结果。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 申请与处理字段 → 第7项。

[来源原文] | 失效原因 / 时间 | 移除主播导致失效时显示“主播已被公会移除”及失效时间。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 申请与处理字段 → 第8项。

[来源原文] | 驳回理由 | 选填，最多 200 字符；已驳回时显示，未填显示「未填写」。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 申请与处理字段 → 第9项。

#### 业务规则

[来源原文] 1. 通过 -> 立即结束当前直播、解除公会关系并失去主播身份。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 业务规则 → 第1项。

[来源原文] 2. 驳回 -> 保留主播身份和公会关系；主播可重新申请。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 业务规则 → 第2项。

[来源原文] 3. 待审核时公会先移除该主播 -> 退会申请已失效，不再允许审核；关系为已退出。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 业务规则 → 第3项。

#### 交互规则

[来源原文] 1. 通过需二次确认；驳回理由选填，最多 200 字；已处理记录只读。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 交互规则 → 第1项。

#### 原型待补齐

[来源待确认] 通过退会前的二次确认尚未实现。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-leave-review-detail.html → 原型待补齐 → 第1项。

### guild-member-list.html（主播管理）

物理页面：liveshow-proto/prototype/pages/guild/people/guild-member-list.html；查看器节点：guild-member-list.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回；a；定位 [aria-label="返回"]。
- 搜索主播昵称或 ID；input；定位 #memberSearch。
- 在会；button；定位 [data-status="active"]。
- 已退会；button；定位 [data-status="departed"]。
- ${item.avatar}${item.name}${item.id}${item.joinedAt}›；a；定位 a:source-0；模板文案需复核运行态。

#### 筛选字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-member-list.html → 筛选字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-member-list.html → 筛选字段 → 第2项。

[来源原文] | 在会 / 已退会及数量 | 默认在会；按当前或历史公会关系区分，并显示人数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-member-list.html → 筛选字段 → 第3项。

[来源原文] | 搜索 | 按主播名称或 ID 模糊匹配，与状态筛选共同生效。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-member-list.html → 筛选字段 → 第4项。

#### 主播列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-member-list.html → 主播列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-member-list.html → 主播列表字段 → 第2项。

[来源原文] | 头像 / 名称 | 当前主播账号头像和名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-member-list.html → 主播列表字段 → 第3项。

[来源原文] | 主播 ID | 主播账号唯一标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-member-list.html → 主播列表字段 → 第4项。

[来源原文] | 加入时间 | 本次公会关系生效日期；列表按加入时间倒序。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-member-list.html → 主播列表字段 → 第5项。

#### 业务规则

[来源原文] 1. 仅展示当前公会的在会主播和历史退会主播；普通用户不进入主播列表。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-member-list.html → 业务规则 → 第1项。

#### 交互规则

[来源原文] 1. 状态 Tab 和名称或 ID 搜索共同生效；点击主播 -> 进入主播详情。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-member-list.html → 交互规则 → 第1项。

### guild-host-list.html（主播管理）

物理页面：liveshow-proto/prototype/pages/guild/people/guild-host-list.html；查看器节点：guild-host-list.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回；a；定位 #backLink。
- 搜索主播；button；定位 #searchToggle。
- ⌄；button；定位 #rangePicker。
- 今日⌄；button；定位 #shortcutPicker。
- 今日；button；定位 [data-range-shortcut="today"]。
- 昨日；button；定位 [data-range-shortcut="yesterday"]。
- 本周；button；定位 [data-range-shortcut="thisWeek"]。
- 上周；button；定位 [data-range-shortcut="lastWeek"]。
- 本月；button；定位 [data-range-shortcut="thisMonth"]。
- 上月；button；定位 [data-range-shortcut="lastMonth"]。
- 自定义；button；定位 [data-range-shortcut="custom"]。
- 取消 选择日期范围 确定 ‹2026年8月 › 日一二三四五六 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31；div；定位 #rangeSheet。
- 取消；button；定位 #rangeSheetCancel。
- 确定；button；定位 #rangeSheetConfirm。
- 上一个月；button；定位 #calendarPrev。
- 下一个月；button；定位 #calendarNext。
- 1；button；定位 [data-date="2026-08-01"]。
- 2；button；定位 [data-date="2026-08-02"]。
- 3；button；定位 [data-date="2026-08-03"]。
- 4；button；定位 [data-date="2026-08-04"]。
- 5；button；定位 [data-date="2026-08-05"]。
- 6；button；定位 [data-date="2026-08-06"]。
- 7；button；定位 [data-date="2026-08-07"]。
- 8；button；定位 [data-date="2026-08-08"]。
- 9；button；定位 [data-date="2026-08-09"]。
- 10；button；定位 [data-date="2026-08-10"]。
- 11；button；定位 [data-date="2026-08-11"]。
- 12；button；定位 [data-date="2026-08-12"]。
- 13；button；定位 [data-date="2026-08-13"]。
- 14；button；定位 [data-date="2026-08-14"]。
- 15；button；定位 [data-date="2026-08-15"]。
- 16；button；定位 [data-date="2026-08-16"]。
- 17；button；定位 [data-date="2026-08-17"]。
- 18；button；定位 [data-date="2026-08-18"]。
- 19；button；定位 [data-date="2026-08-19"]。
- 20；button；定位 [data-date="2026-08-20"]。
- 21；button；定位 [data-date="2026-08-21"]。
- 22；button；定位 [data-date="2026-08-22"]。
- 23；button；定位 [data-date="2026-08-23"]。
- 24；button；定位 [data-date="2026-08-24"]。
- 25；button；定位 [data-date="2026-08-25"]。
- 26；button；定位 [data-date="2026-08-26"]。
- 27；button；定位 [data-date="2026-08-27"]。
- 28；button；定位 [data-date="2026-08-28"]。
- 29；button；定位 [data-date="2026-08-29"]。
- 30；button；定位 [data-date="2026-08-30"]。
- 31；button；定位 [data-date="2026-08-31"]。
- ${index + 1}；button；定位 [data-date="${date}"]；模板文案需复核运行态。
- ${item.avatar}${item.name}${formerTag}${meta}${performance}›；a；定位 a:source-0；模板文案需复核运行态。

#### 筛选字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 筛选字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 筛选字段 → 第2项。

[来源原文] | 日期范围 | 按当前筛选起止日期统计，包含开始日和结束日；随快捷日期或自定义日期更新。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 筛选字段 → 第3项。

[来源原文] | 快捷日期 | 今日、昨日、本周、上周、本月、上月、自定义，默认今日。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 筛选字段 → 第4项。

[来源原文] | 搜索 | 按主播昵称或 ID 查找。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 筛选字段 → 第5项。

#### 主播列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 主播列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 主播列表字段 → 第2项。

[来源原文] | 头像 / 名称 | 当前主播账号头像和名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 主播列表字段 → 第3项。

[来源原文] | 主播 ID | 主播账号唯一标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 主播列表字段 → 第4项。

[来源原文] | 主播等级 | 按后台主播等级累计门槛匹配分成前收益，不含运营号金币，与财富等级分开。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 主播列表字段 → 第5项。

[来源原文] | 退会标记 | 历史退会主播显示【退会】，保留归属当前公会期间的业绩。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 主播列表字段 → 第6项。

[来源原文] | 金币收益 | 所选周期内该主播计入收益的金币数，非分成金额。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 主播列表字段 → 第7项。

#### 日期筛选

[来源原文] 支持今日、昨日、本周、上周、本月、上月、自定义；默认今日。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 日期筛选 → 第1项。

#### 数据中心字段

[来源原文] 主播收益、开播人数、达标人数均随选中日期变化，统计所选周期内的数据。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 数据中心字段 → 第1项。

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 数据中心字段 → 第2项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 数据中心字段 → 第3项。

[来源原文] | 主播收益 | 所选日期范围内所有主播直播间计入收益的礼物金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 数据中心字段 → 第4项。

[来源原文] | 开播人数 | 所选日期范围内至少完成 1 场直播的去重主播数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 数据中心字段 → 第5项。

[来源原文] | 达标人数 | 所选周期内达到有效天标准的去重主播人数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 数据中心字段 → 第6项。

#### 业务规则

[来源原文] 1. 有效天按主播自然日累计直播时长达到 3 小时计 1 天。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 业务规则 → 第1项。

[来源原文] 2. 已退会主播保留历史业绩并显示【退会】；统计以直播发生时的公会关系为准。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 业务规则 → 第2项。

#### 交互规则

[来源原文] 1. 日期变化 -> 刷新指标与列表；点击主播行 -> 进入「主播数据」。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 交互规则 → 第1项。

#### 原型待补齐

[来源待确认] 列表收益及汇总人数尚未完整随日期重新计算。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-list.html → 原型待补齐 → 第1项。

### guild-host-summary.html（主播管理）

物理页面：liveshow-proto/prototype/pages/guild/data/guild-host-summary.html；查看器节点：guild-host-summary.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回；a；定位 #backLink。
- 日数据；button；定位 [data-summary-view="day"]。
- 月数据；button；定位 [data-summary-view="month"]。
- 【退会】 主页›；a；定位 #hostHomeLink。
- ⌄；button；定位 #rangePickerButton。
- ⌄；button；定位 #shortcutPicker。
- 本月；button；定位 [data-range-shortcut="thisMonth"]。
- 上月；button；定位 [data-range-shortcut="lastMonth"]。
- 本周；button；定位 [data-range-shortcut="thisWeek"]。
- 上周；button；定位 [data-range-shortcut="lastWeek"]。
- 自定义；button；定位 [data-range-shortcut="custom"]。
- 取消；button；定位 #rangeSheetCancel。
- 确定；button；定位 #rangeSheetConfirm。
- 上一个月；button；定位 #calendarPrev。
- 下一个月；button；定位 #calendarNext。
- ${dayMonth(day.date)} ${day.effective ? "✓" : "!"}${dataModel.formatDuration(day.duration)} ${dataModel.formatSignedInteger(day.fans)} ${LUMA_FORMAT.coins(day.coins)} ›；a；定位 a:source-0；模板文案需复核运行态。
- ${value}/${year} ${dataModel.formatDuration(summary.duration)} ${dataModel.formatSignedInteger(summary.fans)} ${LUMA_FORMAT.coins(summary.coins)} ›；a；定位 a:source-0；模板文案需复核运行态。
- ${index + 1}；button；定位 [data-date="${date}"]；模板文案需复核运行态。

#### 主播信息字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 主播信息字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 主播信息字段 → 第2项。

[来源原文] | 头像 / 名称 | 当前主播账号头像和名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 主播信息字段 → 第3项。

[来源原文] | 主播 ID | 主播账号唯一标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 主播信息字段 → 第4项。

[来源原文] | 主播等级 | 按后台主播等级累计门槛匹配分成前收益，不含运营号金币，与财富等级分开。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 主播信息字段 → 第5项。

[来源原文] | 直播中标记 | 当前主播正在直播时显示，未开播时隐藏。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 主播信息字段 → 第6项。

[来源原文] | 退会标记 / 主页 | 已退会显示【退会】；主页入口进入主播详情。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 主播信息字段 → 第7项。

#### 筛选字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 筛选字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 筛选字段 → 第2项。

[来源原文] | 日数据 / 月数据 | 日数据可选本周、上周、本月、上月、自定义，默认本月；月数据当前无月份筛选控件。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 筛选字段 → 第3项。

#### 数据列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 数据列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 数据列表字段 → 第2项。

[来源原文] | 日期 / 月份 | 日数据一行一个自然日，月数据一行一个自然月。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 数据列表字段 → 第3项。

[来源原文] | 直播时长 | 对应日或月的累计直播时长，按小时和分钟显示。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 数据列表字段 → 第4项。

[来源原文] | 有效天标记 | 日数据时长旁 ✓ 表示本公会关系有效期间当日满 3 小时有效直播，! 表示未达标。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 数据列表字段 → 第5项。

[来源原文] | 新增粉丝 | 对应日或月新增关注人数，不扣除取关，单位为人。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 数据列表字段 → 第6项。

[来源原文] | 收益（金币） | 对应日或月主播在本公会关系有效期间产生的收益金币，不是分成金额。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 数据列表字段 → 第7项。

#### 业务规则

[来源原文] 1. 仅统计主播在当前公会关系有效期间产生的数据；主播转会前或转入其他公会后的数据不展示。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 业务规则 → 第1项。

[来源原文] 2. 有效天不跨公会合并。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 业务规则 → 第2项。

#### 交互规则

[来源原文] 1. 点击日或月数据行 -> 进入「直播记录」，带入主播和对应日期或月份。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 交互规则 → 第1项。

[来源原文] 2. 点击主页入口 -> 进入主播详情。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 交互规则 → 第2项。

#### 原型待补齐

[来源待确认] 新增粉丝应为非负新增人数；当前共享 Mock 仍包含负数示例，需同步调整数据。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-summary.html → 原型待补齐 → 第1项。

### guild-host-detail.html（主播管理）

物理页面：liveshow-proto/prototype/pages/guild/people/guild-host-detail.html；查看器节点：guild-host-detail.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回主播列表；a；定位 #backLink。
- 管理；button；定位 #managementButton。
- 直播记录；a；定位 #liveRecordsLink。
- 违规记录；a；定位 #violationRecordsLink。
- 查看主播业绩；a；定位 #fullDataLink。
- 关闭；button；定位 #closeManagement。
- 移出公会；button；定位 #removeButton。
- 取消；button；定位 #cancelConfirm。
- 确认；button；定位 #confirmAction。
- 关闭；button；定位 #closeMaterial。
- 直播权限；button；定位 #permissionSwitch。

#### 主播信息字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 主播信息字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 主播信息字段 → 第2项。

[来源原文] | 头像 / 名称 | 当前主播账号头像和名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 主播信息字段 → 第3项。

[来源原文] | 主播 ID | 主播账号唯一标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 主播信息字段 → 第4项。

[来源原文] | 主播等级 | 按后台主播等级累计门槛匹配分成前收益，不含运营号金币，与财富等级分开。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 主播信息字段 → 第5项。

[来源原文] | 退会标记 | 已退会显示【退会】，不显示管理入口。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 主播信息字段 → 第6项。

#### 认证信息字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 认证信息字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 认证信息字段 → 第2项。

[来源原文] | 姓名 / 电话 | 主播认证时提交的姓名和联系电话。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 认证信息字段 → 第3项。

[来源原文] | 本人照片 / 证件正反面 | 认证图片，可分别查看大图。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 认证信息字段 → 第4项。

#### 管理字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 管理字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 管理字段 → 第2项。

[来源原文] | 直播权限 | 当前公会侧直播权限开关；平台锁定或已退会时不可修改。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 管理字段 → 第3项。

[来源原文] | 权限已锁定 | 平台限制当前公会操作时，在开关左侧红色显示“权限已锁定”。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 管理字段 → 第4项。

[来源原文] | 移出公会 | 结束当前直播并解除公会关系，收益归属截止至移出时间。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 管理字段 → 第5项。

#### 申请记录字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 申请记录字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 申请记录字段 → 第2项。

[来源原文] | 申请类型 / 状态 | 加入或退出申请及审核结果。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 申请记录字段 → 第3项。

[来源原文] | 申请时间 | 本次申请提交时间，按提交时间倒序展示。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 申请记录字段 → 第4项。

[来源原文] | 审核节点 / 时间 | 公会审核、平台审核及各自处理时间；按申请类型显示。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 申请记录字段 → 第5项。

[来源原文] | 申请原因 / 驳回原因 | 显示本次申请和驳回时填写内容。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 申请记录字段 → 第6项。

#### 数据中心字段（业绩）

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 数据中心字段（业绩） → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 数据中心字段（业绩） → 第2项。

[来源原文] | 粉丝数 | 当前关注该主播的人数，不是周期新增粉丝累计。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 数据中心字段（业绩） → 第3项。

[来源原文] | 总收益 | 当前主播在本公会关系有效期间直播间计入收益的礼物金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 数据中心字段（业绩） → 第4项。

[来源原文] | 直播次数 | 当前主播在本公会关系有效期间完成的直播场次数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 数据中心字段（业绩） → 第5项。

[来源原文] | 直播时长 | 当前主播在本公会关系有效期间已完成直播场次时长总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 数据中心字段（业绩） → 第6项。

[来源原文] | 累计违规 | 直播间违规和账号违规记录总数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 数据中心字段（业绩） → 第7项。

#### 管理规则

[来源原文] 1. 开播需同时满足账号可用、公会有效、主播认证通过、平台与公会直播权限均开启。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 管理规则 → 第1项。

[来源原文] 2. 平台锁定公会管理权限时，公会直播权限开关只读；解除锁定后恢复锁定前设置。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 管理规则 → 第2项。

[来源原文] 3. 关闭正在直播主播的权限 -> 二次确认后立即结束当前直播，并禁止再次开播。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 管理规则 → 第3项。

[来源原文] 4. 移除主播时，将该主播尚待审核的退会申请改为已失效，记原因“主播已被公会移除”和失效时间；历史申请保留。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 管理规则 → 第4项。

#### 交互规则

[来源原文] 1. 点击业绩 -> 进入「主播数据」；点击认证材料 -> 查看大图；管理操作均需确认。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 交互规则 → 第1项。

[来源原文] 2. 原型每次重新进入页面时，权限已锁定和正常视角交替展示。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 交互规则 → 第2项。

#### 待确认

[来源待确认] 粉丝数应取当前关注人数；当前 Mock 使用周期涨粉汇总，数据来源需校正。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-detail.html → 待确认 → 第1项。

### guild-messages.html（运营工具）

物理页面：liveshow-proto/prototype/pages/guild/operations/guild-messages.html；查看器节点：guild-messages.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- ‹；a；定位 a:source-19。
- 新建；a；定位 a:source-20。
- ⌄；button；定位 #messageRangeButton。
- 本月⌄；button；定位 #messageShortcutButton。
- 本周；button；定位 [data-shortcut="thisWeek"]。
- 本月；button；定位 [data-shortcut="thisMonth"]。
- 自定义；button；定位 [data-shortcut="custom"]。
- ${audienceLabel(item)}${LUMA_FORMAT.dateTime(item.sentAt)}${item.content}；a；定位 a:source-0；模板文案需复核运行态。

#### 筛选字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-messages.html → 筛选字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-messages.html → 筛选字段 → 第2项。

[来源原文] | 日期范围 | 按当前筛选起止日期统计，包含开始日和结束日；随快捷日期或自定义日期更新。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-messages.html → 筛选字段 → 第3项。

[来源原文] | 快捷日期 | 本周、本月、自定义，默认本月；按发送时间筛选。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-messages.html → 筛选字段 → 第4项。

#### 发送记录字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-messages.html → 发送记录字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-messages.html → 发送记录字段 → 第2项。

[来源原文] | 发送对象 | 全体主播，或指定主播名称和主播 ID。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-messages.html → 发送记录字段 → 第3项。

[来源原文] | 发送时间 | 本次消息实际发送时间。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-messages.html → 发送记录字段 → 第4项。

[来源原文] | 消息摘要 | 发送文字，超出卡片可见长度截断。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-messages.html → 发送记录字段 → 第5项。

[来源原文] | 记录数量 | 当前筛选条件下的发送记录条数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-messages.html → 发送记录字段 → 第6项。

#### 交互规则

[来源原文] 1. 新建 -> 进入发送页；点击消息记录 -> 进入消息详情。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-messages.html → 交互规则 → 第1项。

### guild-message-compose.html（运营工具）

物理页面：liveshow-proto/prototype/pages/guild/operations/guild-message-compose.html；查看器节点：guild-message-compose.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- ‹；a；定位 #backLink。
- 全体主播；button；定位 [data-mode="all"]。
- 指定主播；a；定位 #hostMode。
- 输入消息内容；textarea；定位 #messageContent。
- imageInput；input；定位 #imageInput。
- 移除图片；button；定位 #removeImage。
- 发送消息；button；定位 #sendButton。
- 取消；button；定位 #cancelSend。
- 确认发送；button；定位 #confirmSend。

#### 发送对象字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-compose.html → 发送对象字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-compose.html → 发送对象字段 → 第2项。

[来源原文] | 对象类型 | 全体主播或指定 1 名当前公会主播。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-compose.html → 发送对象字段 → 第3项。

[来源原文] | 已选主播 / 接收人数 | 指定时回填所选主播；全体时显示预计接收人数，发送前再次确认。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-compose.html → 发送对象字段 → 第4项。

#### 消息内容字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-compose.html → 消息内容字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-compose.html → 消息内容字段 → 第2项。

[来源原文] | 文字内容 / 字数 | 必填，最多 500 字符，显示当前字数/500。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-compose.html → 消息内容字段 → 第3项。

[来源原文] | 图片 | 选填，最多 1 张，支持 JPG、PNG、WebP，可预览和移除。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-compose.html → 消息内容字段 → 第4项。

#### 业务规则

[来源原文] 1. 发送对象和内容按确认时快照生成记录；发送后不支持编辑或撤回。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-compose.html → 业务规则 → 第1项。

#### 交互规则

[来源原文] 1. 发送 -> 校验必填项 -> 二次确认接收范围 -> 生成记录并返回列表。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-compose.html → 交互规则 → 第1项。

### guild-host-select.html（运营工具）

物理页面：liveshow-proto/prototype/pages/guild/operations/guild-host-select.html；查看器节点：guild-host-select.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回新建运营消息；a；定位 #backLink。
- 完成；button；定位 #doneButton。
- 搜索主播昵称或 ID；input；定位 #hostSearch。
- ${item.avatar}${item.name}${item.id}${selectedHostId === item.id ? "✓" : ""}；button；定位 [data-id="${item.id}"]；模板文案需复核运行态。

#### 选择字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-select.html → 选择字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-select.html → 选择字段 → 第2项。

[来源原文] | 搜索 | 按当前公会主播名称或 ID 模糊匹配。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-select.html → 选择字段 → 第3项。

[来源原文] | 主播数量 | 当前搜索结果人数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-select.html → 选择字段 → 第4项。

[来源原文] | 头像 / 名称 | 当前主播账号头像和名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-select.html → 选择字段 → 第5项。

[来源原文] | 主播 ID | 主播账号唯一标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-select.html → 选择字段 → 第6项。

[来源原文] | 选中标记 | 仅可选 1 人，选中行显示勾选；完成后回填消息发送对象。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-select.html → 选择字段 → 第7项。

#### 交互规则

[来源原文] 1. 完成 -> 回填新建运营消息；未选择时提示选择主播。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-select.html → 交互规则 → 第1项。

### guild-message-detail.html（运营工具）

物理页面：liveshow-proto/prototype/pages/guild/operations/guild-message-detail.html；查看器节点：guild-message-detail.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- ‹；a；定位 a:source-17。

#### 发送信息字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-detail.html → 发送信息字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-detail.html → 发送信息字段 → 第2项。

[来源原文] | 发送对象 / 人数 | 发送时的接收范围和实际人数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-detail.html → 发送信息字段 → 第3项。

[来源原文] | 接收人名称 | 指定接收人的名称列表，按发送时快照展示。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-detail.html → 发送信息字段 → 第4项。

[来源原文] | 发送时间 | 本次发送时间。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-detail.html → 发送信息字段 → 第5项。

[来源原文] | 发送人 | 执行发送的公会长名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-detail.html → 发送信息字段 → 第6项。

#### 消息内容字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-detail.html → 消息内容字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-detail.html → 消息内容字段 → 第2项。

[来源原文] | 正文 | 发送时的文字内容。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-detail.html → 消息内容字段 → 第3项。

[来源原文] | 图片 | 发送时附带的图片，无图片时不显示。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-detail.html → 消息内容字段 → 第4项。

#### 业务规则

[来源原文] 1. 详情只读；接收人后续退会不改变历史记录。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-message-detail.html → 业务规则 → 第1项。

### guild-operation-accounts.html（运营工具）

物理页面：liveshow-proto/prototype/pages/guild/operations/guild-operation-accounts.html；查看器节点：guild-operation-accounts.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- ‹；a；定位 a:source-17。
- 创建；a；定位 #createLink。
- ${a.name}${a.id}◆${fmt(a.balance)}◆${fmt(a.spentMonth)}›；a；定位 a:source-0；模板文案需复核运行态。

#### 账号列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 账号列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 账号列表字段 → 第2项。

[来源原文] | 搜索 | 按运营账号名称或账号 ID 匹配。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 账号列表字段 → 第3项。

[来源原文] | 名称 / 账号 ID | 运营账号名称及唯一标识，不是登录账号。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 账号列表字段 → 第4项。

[来源原文] | 余额 | 当前可用虚拟金币，单位为金币。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 账号列表字段 → 第5项。

[来源原文] | 本月消费 | 本自然月成功送礼消耗的虚拟金币。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 账号列表字段 → 第6项。

[来源原文] | 创建 | 进入创建运营账号页。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 账号列表字段 → 第7项。

#### 数据中心字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 数据中心字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 数据中心字段 → 第2项。

[来源原文] | 本月已发放 | 当前公会本月向全部运营账号成功发放的虚拟金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 数据中心字段 → 第3项。

[来源原文] | 本月剩余可发 | 公会本月累计发放上限减去本月已发放，不小于 0。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 数据中心字段 → 第4项。

[来源原文] | 账户余额累计 | 全部运营账号可用虚拟金币余额之和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 数据中心字段 → 第5项。

[来源原文] | 本月累计消费 | 全部运营账号本月成功送礼实际消费虚拟金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 数据中心字段 → 第6项。

#### 业务规则

[来源原文] 1. 运营账号由公会创建，不对应真实用户，也不能加入粉丝团。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 业务规则 → 第1项。

[来源原文] 2. 运营账号没有真实金币，只有虚拟金币；虚拟金币只能由所属公会发放，不能通过充值或任务获得。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 业务规则 → 第2项。

[来源原文] 3. 虚拟金币仅可用于赠送普通礼物和定制礼物，只播放公屏消息和礼物效果；运营账号及其行为数据不进入业务统计、观众列表、榜单或汇总，不能赠送幸运礼物、购买装扮、门票或用于其他消费。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 业务规则 → 第3项。

#### 交互规则

[来源原文] 1. 搜索按名称或账号 ID 匹配；创建 -> 新建账号；点击账号 -> 进入账号主页。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-accounts.html → 交互规则 → 第1项。

### guild-operation-account-compose.html（运营工具）

物理页面：liveshow-proto/prototype/pages/guild/operations/guild-operation-account-compose.html；查看器节点：guild-operation-account-compose.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- ‹；a；定位 a:source-17。
- avatarInput；input；定位 #avatarInput。
- name；input；定位 #name。
- account；input；定位 #account。
- password；input；定位 #password。
- coins；input；定位 #coins。
- 账号状态；button；定位 #statusSwitch。
- 确认创建；button；定位 button:source-49。

#### 账号信息字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 账号信息字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 账号信息字段 → 第2项。

[来源原文] | 头像 | 必填；JPG、PNG、WebP，选择后预览。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 账号信息字段 → 第3项。

[来源原文] | 名称 | 必填，最多 30 字符。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 账号信息字段 → 第4项。

[来源原文] | 账号 | 必填，8-20 位英文字母或数字，可只用其中一种或两种组合；全平台唯一。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 账号信息字段 → 第5项。

[来源原文] | 初始密码 | 默认 123456//；如修改，须为 8-20 位，至少包含字母、数字、符号中的 2 种。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 账号信息字段 → 第6项。

[来源原文] | 账号状态 | 默认启用；禁用后不可登录或送礼。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 账号信息字段 → 第7项。

#### 发放金币字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 发放金币字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 发放金币字段 → 第2项。

[来源原文] | 发放金币 | 初始发放虚拟金币，默认 0，非负且不超过本次可发额度。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 发放金币字段 → 第3项。

[来源原文] | 最多可发放 | 取账号月剩余额度与公会月剩余额度的较小值，单位为金币。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 发放金币字段 → 第4项。

#### 业务规则

[来源原文] 1. 创建时发放的是虚拟金币，资金来源为所属公会；运营账号没有真实金币，不能充值或通过任务获得金币。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 业务规则 → 第1项。

[来源原文] 2. 平台修改额度后立即按新额度限制后续发放，已成功发放的金币不受影响。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 业务规则 → 第2项。

#### 交互规则

[来源原文] 1. 确认创建 -> 按平台最新额度重新校验账号格式、唯一性和初始发放数量 -> 创建账号、记入发放额度并返回列表；账号不符合规则时保留输入并提示修改。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 交互规则 → 第1项。

[来源原文] 2. 页面打开后平台调低额度，初始发放数量超过最新可发额度 -> 不创建账号、不发放金币，并提示“限额已调整，请重新发放”。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-compose.html → 交互规则 → 第2项。

### guild-operation-account-detail.html（运营工具）

物理页面：liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html；查看器节点：guild-operation-account-detail.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- ‹；a；定位 a:source-19。
- 管理；button；定位 #manageBtn。
- ⌄；button；定位 #rangeButton。
- 本月⌄；button；定位 #shortcutButton。
- 今日；button；定位 [data-shortcut="today"]。
- 昨日；button；定位 [data-shortcut="yesterday"]。
- 本周；button；定位 [data-shortcut="thisWeek"]。
- 上周；button；定位 [data-shortcut="lastWeek"]。
- 本月；button；定位 [data-shortcut="thisMonth"]。
- 上月；button；定位 [data-shortcut="lastMonth"]。
- 自定义；button；定位 [data-shortcut="custom"]。
- 关闭；button；定位 #closeManagement。
- 账号状态；button；定位 #statusSwitch。
- 发放金币；button；定位 #sheetCoinBtn。
- coinAmount；input；定位 #coinAmount。
- 取消；button；定位 #coinCancel。
- 确认发放；button；定位 #coinConfirm。
- 查看${LUMA_FORMAT.date(date)}送礼记录，消费${fmt(coins)}金币；a；定位 [aria-label="查看${LUMA_FORMAT.date(date)}送礼记录，消费${fmt(coins)}金币"]；模板文案需复核运行态。

#### 账号信息字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 账号信息字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 账号信息字段 → 第2项。

[来源原文] | 头像 / 名称 / 账号 ID | 当前运营账号资料和唯一标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 账号信息字段 → 第3项。

[来源原文] | 启用状态 | 启用或禁用；与平台管理权限锁定状态分开。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 账号信息字段 → 第4项。

[来源原文] | 管理权限锁定提示 | 平台停用账号或关闭公会管理权限时显示“权限已锁定”。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 账号信息字段 → 第5项。

#### 消费明细字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 消费明细字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 消费明细字段 → 第2项。

[来源原文] | 日期范围 | 按当前筛选起止日期统计，包含开始日和结束日；随快捷日期或自定义日期更新。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 消费明细字段 → 第3项。

[来源原文] | 快捷日期 | 今日、昨日、本周、上周、本月、上月、自定义，默认本月。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 消费明细字段 → 第4项。

[来源原文] | 日期 / 消费金币 | 按自然日汇总该账号虚拟金币消费；点击进入对应送礼记录。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 消费明细字段 → 第5项。

#### 管理弹层字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 管理弹层字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 管理弹层字段 → 第2项。

[来源原文] | 账号状态开关 | 平台停用账号或关闭公会管理权限时不可修改，左侧显示“权限已锁定”。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 管理弹层字段 → 第3项。

[来源原文] | 发放数量 / 可发上限 | 打开弹窗时按平台当前有效额度计算；输入本次发放虚拟金币，受账号与公会月剩余额度共同限制；不受账号停用或公会管理权限锁定影响。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 管理弹层字段 → 第4项。

#### 数据中心字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 数据中心字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 数据中心字段 → 第2项。

[来源原文] | 账户余额 | 累计成功发放虚拟金币减去累计成功消费虚拟金币。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 数据中心字段 → 第3项。

[来源原文] | 累计消费 | 账号历史成功送礼实际消费虚拟金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 数据中心字段 → 第4项。

[来源原文] | 本月发放 | 账号本月成功发放虚拟金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 数据中心字段 → 第5项。

[来源原文] | 本月消费 | 账号本月成功送礼实际消费虚拟金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 数据中心字段 → 第6项。

#### 管理规则

[来源原文] 1. 运营账号没有真实金币，不能加入粉丝团；虚拟金币只能由所属公会发放，不能充值或通过任务获得，仅可用于赠送普通礼物和定制礼物，不能购买装扮、门票或用于其他消费。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 管理规则 → 第1项。

[来源原文] 2. 平台停用账号后，账号不可登录或送礼，公会不可修改其启用/停用状态；平台解除停用后恢复平台解除前的账号状态。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 管理规则 → 第2项。

[来源原文] 3. 平台关闭公会管理权限时，只限制公会修改运营账号启用/停用状态；平台停用与管理权限关闭均显示“权限已锁定”，均不影响公会发放虚拟金币。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 管理规则 → 第3项。

[来源原文] 4. 发放上限取账号月剩余额度与公会月剩余额度的较小值；平台修改额度后立即按新额度限制后续发放，已成功发放的金币不受影响。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 管理规则 → 第4项。

#### 交互规则

[来源原文] 1. 点击日期消费 -> 进入送礼记录并带入账号和日期；状态修改或发放成功后刷新指标。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 交互规则 → 第1项。

[来源原文] 2. 账号状态被锁定时，开关左侧显示红色“权限已锁定”，不可修改；发放金币仍可操作。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 交互规则 → 第2项。

[来源原文] 3. 打开发放弹窗时读取当前有效额度；本月已发放达到或超过新额度时，可发上限显示 0，继续发放提示“发放数量已达上限”。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 交互规则 → 第3项。

[来源原文] 4. 弹窗打开后平台调整额度，确认时按最新额度二次校验；输入数量超过最新可发额度时不发放，并提示“限额已调整，请重新发放”。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 交互规则 → 第4项。

[来源原文] 5. 原型每次重新进入页面时，锁定和未锁定视角交替展示。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-detail.html → 交互规则 → 第5项。

### guild-operation-gift-records.html（运营工具）

物理页面：liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html；查看器节点：guild-operation-gift-records.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- ‹；a；定位 a:source-19。
- 选择运营账号；a；定位 #accountSwitchLink。
- ⌄；button；定位 #rangeButton。
- ⌄；button；定位 #shortcutButton。
- 今日；button；定位 [data-shortcut="today"]。
- 昨日；button；定位 [data-shortcut="yesterday"]。
- 本周；button；定位 [data-shortcut="thisWeek"]。
- 上周；button；定位 [data-shortcut="lastWeek"]。
- 本月；button；定位 [data-shortcut="thisMonth"]。
- 上月；button；定位 [data-shortcut="lastMonth"]。
- 自定义；button；定位 [data-shortcut="custom"]。
- 关闭；button；定位 #closeGiftDetail。
- ${record.giftName}${LUMA_FORMAT.dateTime(record.occurredAt)} ${coinIcon}${fmt(record.unitPrice * record.quantity)} ›；button；定位 [data-record-id="${record.id}"]；模板文案需复核运行态。

#### 送礼列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼列表字段 → 第2项。

[来源原文] | 礼物名称 / 赠送时间 | 每行一笔成功赠送记录。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼列表字段 → 第3项。

[来源原文] | 消费金币 | 单价 × 数量，均为运营账号虚拟金币。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼列表字段 → 第4项。

#### 送礼详情字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼详情字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼详情字段 → 第2项。

[来源原文] | 赠送时间 | 该笔成功赠送发生时间。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼详情字段 → 第3项。

[来源原文] | 礼物名称 | 赠送礼物名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼详情字段 → 第4项。

[来源原文] | 消费金币 | 礼物单价 × 赠送数量，不等于主播分成。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼详情字段 → 第5项。

[来源原文] | 礼物单价 | 本次赠送采用的单件礼物金币价格。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼详情字段 → 第6项。

[来源原文] | 礼物类型 | 对应普通、定制等礼物类型。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼详情字段 → 第7项。

[来源原文] | 赠送数量 | 该笔礼物件数，单位为件。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼详情字段 → 第8项。

[来源原文] | 主播名称 / 主播 ID | 该笔礼物接收主播的名称及唯一标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 送礼详情字段 → 第9项。

#### 筛选

[来源原文] 支持多选运营账号和今日、昨日、本周、上周、本月、上月、自定义；默认全部运营账号、今日。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 筛选 → 第1项。

#### 数据中心字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 数据中心字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 数据中心字段 → 第2项。

[来源原文] | 总送礼次数 | 筛选范围内成功送礼记录数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 数据中心字段 → 第3项。

[来源原文] | 总消费金币 | 筛选范围内各成功送礼记录的礼物单价乘赠送数量之和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 数据中心字段 → 第4项。

#### 业务规则

[来源原文] 1. 虚拟金币仅可用于赠送普通礼物和定制礼物，不能赠送幸运礼物，不能购买装扮、门票或用于其他消费；虚拟金币送礼不计入主播收益或分成。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 业务规则 → 第1项。

#### 交互规则

[来源原文] 1. 点击记录 -> 打开送礼详情；筛选变化 -> 刷新汇总和列表。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-gift-records.html → 交互规则 → 第1项。

### guild-operation-account-select.html（运营工具）

物理页面：liveshow-proto/prototype/pages/guild/operations/guild-operation-account-select.html；查看器节点：guild-operation-account-select.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回送礼记录；a；定位 #backLink。
- 搜索运营账号名称或账号；input；定位 #accountSearch。
- 全选运营账号；button；定位 #selectAllButton。
- ${account.avatar}${account.name}${account.account}${selected ? "✓" : ""}；button；定位 [data-id="${account.id}"]；模板文案需复核运行态。

#### 选择字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-select.html → 选择字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-select.html → 选择字段 → 第2项。

[来源原文] | 搜索 | 按运营账号名称或登录账号模糊匹配。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-select.html → 选择字段 → 第3项。

[来源原文] | 头像 / 名称 / 登录账号 | 显示当前公会运营账号资料；此处显示登录账号，不是账号 ID。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-select.html → 选择字段 → 第4项。

[来源原文] | 结果数量 / 已选数量 | 分别表示搜索结果数和所有已选账号数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-select.html → 选择字段 → 第5项。

[来源原文] | 全选 / 选中标记 | 支持多选；全选作用于全部运营账号，取消全选清空选择。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-select.html → 选择字段 → 第6项。

#### 交互规则

[来源原文] 1. 完成 -> 返回送礼记录，回填账号并保留日期条件；取消全选 -> 清空选择。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-operation-account-select.html → 交互规则 → 第1项。

### guild-profile.html（公会管理）

物理页面：liveshow-proto/prototype/pages/guild/management/guild-profile.html；查看器节点：guild-profile.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- ‹；a；定位 a:source-17。
- 更换公会 Logo；button；定位 #logo。
- name；input；定位 #name。
- 专注音乐、聊天和才艺主播运营，提供培训及活动支持。；textarea；定位 #intro。
- 保存资料；button；定位 #save。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-profile.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-profile.html → 字段 → 第2项。

[来源原文] | 公会 ID | 平台创建，永久只读。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-profile.html → 字段 → 第3项。

[来源原文] | 公会 Logo | 支持 JPG、PNG、WebP。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-profile.html → 字段 → 第4项。

[来源原文] | 公会名称 | 必填，去除首尾空格后最多 40 字。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-profile.html → 字段 → 第5项。

[来源原文] | 公会简介 | 选填，最多 200 字。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-profile.html → 字段 → 第6项。

#### 交互规则

[来源原文] 1. 保存 -> 校验字段 -> 更新当前公会资料；不改变公会 ID 和公会关系。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-profile.html → 交互规则 → 第1项。

### guild-settings.html（公会管理）

物理页面：liveshow-proto/prototype/pages/guild/management/guild-settings.html；查看器节点：guild-settings.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- ‹；a；定位 a:source-17。
- 修改密码›；a；定位 a:source-26。
- 语言；button；定位 #language。
- 退出登录；button；定位 #logout。
- 关闭；button；定位 #languageSheetClose。
- 中文；button；定位 [data-language="zh"]。
- English；button；定位 [data-language="en"]。
- Bahasa Indonesia；button；定位 [data-language="id"]。
- Bahasa Melayu；button；定位 [data-language="ms"]。
- 取消；button；定位 #logoutCancel。
- 退出登录；button；定位 #logoutSubmit。

#### 账号信息字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-settings.html → 账号信息字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-settings.html → 账号信息字段 → 第2项。

[来源原文] | 头像 / 公会长名称 | 当前登录公会长资料。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-settings.html → 账号信息字段 → 第3项。

[来源原文] | 公会 ID | 当前管理公会的 ID，不是公会长用户 ID。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-settings.html → 账号信息字段 → 第4项。

#### 设置字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-settings.html → 设置字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-settings.html → 设置字段 → 第2项。

[来源原文] | 语言 | 中文、English、Bahasa Indonesia、Bahasa Melayu；选择后更新当前语言显示。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-settings.html → 设置字段 → 第3项。

[来源原文] | 修改密码 | 进入修改密码页。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-settings.html → 设置字段 → 第4项。

[来源原文] | 退出登录 | 二次确认后清除会话并返回登录页。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-settings.html → 设置字段 → 第5项。

#### 业务规则

[来源原文] 1. 语言设置作用于当前登录账号的公会端，不修改公会或主播资料。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-settings.html → 业务规则 → 第1项。

#### 交互规则

[来源原文] 1. 修改密码 -> 独立页面；退出登录 -> 二次确认 -> 清除会话并返回登录页。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-settings.html → 交互规则 → 第1项。

### guild-password.html（公会管理）

物理页面：liveshow-proto/prototype/pages/guild/management/guild-password.html；查看器节点：guild-password.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回账号设置；a；定位 [aria-label="返回账号设置"]。
- 输入当前密码；input；定位 #currentPassword。
- 至少 8 位；input；定位 #newPassword。
- 再次输入新密码；input；定位 #confirmPassword。
- 确认修改；button；定位 #passwordSubmit。

#### 字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-password.html → 字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-password.html → 字段 → 第2项。

[来源原文] | 当前密码 | 必填，必须与当前密码一致。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-password.html → 字段 → 第3项。

[来源原文] | 新密码 | 必填，8-20 位，至少包含字母、数字、符号中的 2 种，且不能与当前密码相同。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-password.html → 字段 → 第4项。

[来源原文] | 确认新密码 | 必填，必须与新密码一致。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-password.html → 字段 → 第5项。

#### 交互规则

[来源原文] 1. 当前密码错误 -> 保留输入并提示“当前密码错误”；新密码不符合格式 -> 保留输入并提示密码规则；新密码与旧密码相同 -> 保留输入并提示“新密码不能和旧密码一样”；请求失败 -> 保留输入并提示“保存失败”；校验成功后更新密码并返回账号设置。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-password.html → 交互规则 → 第1项。

### guild-host-data.html（数据与收益）

物理页面：liveshow-proto/prototype/pages/guild/data/guild-host-data.html；查看器节点：guild-host-data.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回；a；定位 #backLink。
- hostSwitchLink；a；定位 #hostSwitchLink。
- ⌄；button；定位 #rangePickerButton。
- ⌄；button；定位 #shortcutPicker。
- 今日；button；定位 [data-range-shortcut="today"]。
- 昨日；button；定位 [data-range-shortcut="yesterday"]。
- 本周；button；定位 [data-range-shortcut="thisWeek"]。
- 上周；button；定位 [data-range-shortcut="lastWeek"]。
- 本月；button；定位 [data-range-shortcut="thisMonth"]。
- 上月；button；定位 [data-range-shortcut="lastMonth"]。
- 自定义；button；定位 [data-range-shortcut="custom"]。
- 取消；button；定位 #rangeSheetCancel。
- 确定；button；定位 #rangeSheetConfirm。
- 上一个月；button；定位 #calendarPrev。
- 下一个月；button；定位 #calendarNext。
- 查看${session.theme}直播场次详情，${startedAt}；a；定位 [aria-label="查看${session.theme}直播场次详情，${startedAt}"]；模板文案需复核运行态。
- ${index + 1}；button；定位 [data-date="${date}"]；模板文案需复核运行态。

#### 筛选字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 筛选字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 筛选字段 → 第2项。

[来源原文] | 主播 / 已选人数 | 支持多选，默认全部；进入选择页回填，保留日期条件。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 筛选字段 → 第3项。

[来源原文] | 日期范围 | 按当前筛选起止日期统计，包含开始日和结束日；随快捷日期或自定义日期更新。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 筛选字段 → 第4项。

[来源原文] | 快捷日期 | 今日、昨日、本周、上周、本月、上月、自定义，默认今日；从其他页进入可带入范围。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 筛选字段 → 第5项。

#### 直播记录字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 直播记录字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 直播记录字段 → 第2项。

[来源原文] | 直播主题 | 该直播场次标题。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 直播记录字段 → 第3项。

[来源原文] | 房型图标 | 区分普通、门票、密码等直播房型。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 直播记录字段 → 第4项。

[来源原文] | 主播名称 / 主播 ID | 多主播范围显示所属主播信息，单主播范围由顶部标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 直播记录字段 → 第5项。

[来源原文] | 开播时间 | 本场直播开始时间；列表按开播时间倒序。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 直播记录字段 → 第6项。

[来源原文] | 直播时长 | 当前场次累计时长，以小时、分钟展示。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 直播记录字段 → 第7项。

[来源原文] | 收益 | 本场计入主播收益的金币，排除运营账号。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 直播记录字段 → 第8项。

[来源原文] | 观众 | 本场进入直播间的去重非运营账号用户数，重复进入只计 1 人。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 直播记录字段 → 第9项。

[来源原文] | 收礼数量 | 本场非运营账号成功收到的礼物件数总和，不是送礼人数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 直播记录字段 → 第10项。

#### 数据中心字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 数据中心字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 数据中心字段 → 第2项。

[来源原文] | 收益 | 所选主播在所选日期范围内计入收益的礼物金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 数据中心字段 → 第3项。

[来源原文] | 开播人数 | 所选日期范围内至少完成 1 场直播的去重主播数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 数据中心字段 → 第4项。

[来源原文] | 直播场次 | 所选主播在所选日期范围内创建的直播场次总数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 数据中心字段 → 第5项。

#### 业务规则

[来源原文] 1. 每次开播创建一个新场次；场次结束后消息、消费、处置和收益记录继续保留。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 业务规则 → 第1项。

#### 交互规则

[来源原文] 1. 点击直播场次 -> 进入「直播场次详情」，带入主播 ID、日期和场次 ID。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 交互规则 → 第1项。

#### 原型待补齐

[来源待确认] 开播人数当前固定为 20，尚未按所选主播及日期范围计算。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-host-data.html → 原型待补齐 → 第1项。

### guild-live-gift-detail.html（数据与收益）

物理页面：liveshow-proto/prototype/pages/guild/data/guild-live-gift-detail.html；查看器节点：guild-live-gift-detail.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回直播记录；a；定位 #backLink。
- 关闭；button；定位 #closeGiftDetail。
- 查看${record.giftName || record.name}送礼详情；button；定位 [data-gift-id="${record.id}"][aria-label="查看${record.giftName || record.name}送礼详情"]；模板文案需复核运行态。

#### 场次信息字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 场次信息字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 场次信息字段 → 第2项。

[来源原文] | 直播主题 / 场次 ID | 当前直播主题及本场唯一 ID；不是房间号。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 场次信息字段 → 第3项。

[来源原文] | 主播名称 / 主播 ID | 当前场次所属主播。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 场次信息字段 → 第4项。

[来源原文] | 开播时间 | 本场开始时间。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 场次信息字段 → 第5项。

[来源原文] | 直播时长 | 本场累计时长。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 场次信息字段 → 第6项。

#### 送礼列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼列表字段 → 第2项。

[来源原文] | 礼物名称 / 赠送时间 | 一行一笔非运营账号成功赠送记录。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼列表字段 → 第3项。

[来源原文] | 金币 | 本次礼物消费金币，点击进入详情。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼列表字段 → 第4项。

#### 送礼详情字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼详情字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼详情字段 → 第2项。

[来源原文] | 赠送时间 | 该笔成功赠送发生时间。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼详情字段 → 第3项。

[来源原文] | 礼物名称 | 赠送礼物名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼详情字段 → 第4项。

[来源原文] | 消费金币 | 礼物单价 × 赠送数量，不等于主播分成。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼详情字段 → 第5项。

[来源原文] | 礼物单价 | 本次赠送采用的单件礼物金币价格。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼详情字段 → 第6项。

[来源原文] | 礼物类型 | 对应普通、定制等礼物类型。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼详情字段 → 第7项。

[来源原文] | 赠送数量 | 该笔礼物件数，单位为件。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼详情字段 → 第8项。

[来源原文] | 用户名称 / 用户 ID | 赠送礼物的用户资料和唯一标识；页面未展示用户等级。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 送礼详情字段 → 第9项。

#### 数据中心字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 数据中心字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 数据中心字段 → 第2项。

[来源原文] | 观众数量 | 当前场次进入直播间的去重非运营账号用户数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 数据中心字段 → 第3项。

[来源原文] | 送礼观众 | 当前场次非运营账号成功送礼的去重用户数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 数据中心字段 → 第4项。

[来源原文] | 礼物数量 | 当前场次非运营账号成功收到的礼物件数之和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 数据中心字段 → 第5项。

[来源原文] | 礼物收益 | 当前场次计入主播收益的非运营账号礼物金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 数据中心字段 → 第6项。

#### 计算规则

[来源原文] 普通礼物、定制礼物按成功实际消费金币计入；幸运礼物按礼物总价值 × 后台配置比例计入，默认 1%，返奖不影响主播收益。运营账号及其行为数据不进入本页任何统计或列表。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 计算规则 → 第1项。

#### 交互规则

[来源原文] 1. 点击送礼记录 -> 查看送礼详情；返回时保留主播和日期筛选条件。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-live-gift-detail.html → 交互规则 → 第1项。

### guild-all-violations.html（数据与收益）

物理页面：liveshow-proto/prototype/pages/guild/data/guild-all-violations.html；查看器节点：guild-all-violations.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回；a；定位 #backLink。
- 直播间违规⌄；button；定位 #violationScopePicker。
- 直播间违规；button；定位 [data-violation-scope="live"]。
- 账号违规；button；定位 [data-violation-scope="account"]。
- hostPicker；a；定位 #hostPicker。
- ⌄；button；定位 #rangePickerButton。
- 取消；button；定位 #rangeSheetCancel。
- 确定；button；定位 #rangeSheetConfirm。
- 上一个月；button；定位 #calendarPrev。
- 下一个月；button；定位 #calendarNext。

#### 筛选字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 筛选字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 筛选字段 → 第2项。

[来源原文] | 违规范围 | 直播间违规或账号违规。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 筛选字段 → 第3项。

[来源原文] | 主播 / 已选人数 | 支持多选，默认全部；未选择时提示选择主播。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 筛选字段 → 第4项。

[来源原文] | 日期范围 | 按当前筛选起止日期统计，包含开始日和结束日；随快捷日期或自定义日期更新。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 筛选字段 → 第5项。

#### 违规明细字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 违规明细字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 违规明细字段 → 第2项。

[来源原文] | 违规主播 / 违规账号 | 对应主播或账号名称和 ID，可进入主播详情。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 违规明细字段 → 第3项。

[来源原文] | 违规类型 | 读取平台违规类型配置。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 违规明细字段 → 第4项。

[来源原文] | 举报时间 / 发生时间 | 直播间违规显示举报时间，账号违规显示发生时间；按该时间倒序。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 违规明细字段 → 第5项。

[来源原文] | 处理结果 | 警告、关闭场次、关闭直播权限、账号封禁等；无处置结果显示“-”。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 违规明细字段 → 第6项。

#### 业务规则

[来源原文] 1. 警告不结束直播；关闭场次仅结束当前直播；关闭直播权限立即结束当前直播并阻止再次开播。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 业务规则 → 第1项。

[来源原文] 2. 账号封禁后当前会话下线；直播中同时结束当前场次。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 业务规则 → 第2项。

#### 交互规则

[来源原文] 1. 筛选变化 -> 刷新记录；点击主播 -> 进入主播详情。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-all-violations.html → 交互规则 → 第1项。

### guild-income.html（数据与收益）

物理页面：liveshow-proto/prototype/pages/guild/data/guild-income.html；查看器节点：guild-income.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回首页；a；定位 [aria-label="返回首页"]。
- 日数据；button；定位 [data-mode="day"]。
- 月数据；button；定位 [data-mode="month"]。
- ⌄；button；定位 #rangePickerButton。
- ⌄；button；定位 #shortcutPicker。
- 本月；button；定位 [data-range-shortcut="thisMonth"]。
- 上月；button；定位 [data-range-shortcut="lastMonth"]。
- 本周；button；定位 [data-range-shortcut="thisWeek"]。
- 上周；button；定位 [data-range-shortcut="lastWeek"]。
- 自定义；button；定位 [data-range-shortcut="custom"]。
- ⌄；button；定位 #monthRangePickerButton。
- ⌄；button；定位 #monthShortcutPicker。
- 近半年；button；定位 [data-month-shortcut="halfYear"]。
- 近一年；button；定位 [data-month-shortcut="oneYear"]。
- 自定义；button；定位 [data-month-shortcut="custom"]。
- 取消；button；定位 #rangeSheetCancel。
- 确定；button；定位 #rangeSheetConfirm。
- 上一个月；button；定位 #calendarPrev。
- 下一个月；button；定位 #calendarNext。
- 取消；button；定位 #monthRangeSheetCancel。
- 确定；button；定位 #monthRangeSheetConfirm。
- 上一年；button；定位 #monthCalendarPrev。
- 下一年；button；定位 #monthCalendarNext。
- ${displayDate(day.date)} ${number(day.sessions)} ${number(day.effectiveHosts)} ${coin(day.coins)} ›；a；定位 a:source-0；模板文案需复核运行态。
- ${monthShortLabel(row.month)} ${coin(row.coins)} ${number(row.startedHosts)}；a；定位 a:source-0；模板文案需复核运行态。
- ${metric.label} ${metric.format(metric.value)}；button；定位 [data-metric="${metric.key}"][aria-label="${metric.label} ${metric.format(metric.value)}"]；模板文案需复核运行态。
- ${index + 1}；button；定位 [data-date="${date}"]；模板文案需复核运行态。
- ${index + 1}月；button；定位 [data-month="${month}"]；模板文案需复核运行态。

#### 筛选字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 筛选字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 筛选字段 → 第2项。

[来源原文] | 日数据 / 月数据 | 切换统计粒度并更新汇总、趋势和列表。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 筛选字段 → 第3项。

[来源原文] | 日范围 | 本周、上周、本月、上月、自定义，默认本月。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 筛选字段 → 第4项。

[来源原文] | 月范围 | 近半年、近一年、自定义，默认近半年；统计所选月份，不是全部历史。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 筛选字段 → 第5项。

#### 日数据列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 日数据列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 日数据列表字段 → 第2项。

[来源原文] | 日期 | 对应自然日。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 日数据列表字段 → 第3项。

[来源原文] | 直播场次 | 该日当前公会关系有效期间的直播场次数，单位为场。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 日数据列表字段 → 第4项。

[来源原文] | 达标主播 | 该日当前公会关系有效期间有效直播满 3 小时的主播人数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 日数据列表字段 → 第5项。

[来源原文] | 收益（金币） | 该日当前公会关系有效期间主播收益汇总，非公会分成金额。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 日数据列表字段 → 第6项。

#### 月数据列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 月数据列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 月数据列表字段 → 第2项。

[来源原文] | 月份 | 对应自然月。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 月数据列表字段 → 第3项。

[来源原文] | 收益 | 该月主播收益金币汇总。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 月数据列表字段 → 第4项。

[来源原文] | 开播人数 | 该月有开播的去重主播人数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 月数据列表字段 → 第5项。

#### 数据中心字段（日数据）

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（日数据） → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（日数据） → 第2项。

[来源原文] | 公会收益 | 所选日期范围内本公会关系有效期间全部主播计入收益的礼物金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（日数据） → 第3项。

[来源原文] | 直播场次 | 所选日期范围内本公会关系有效期间全部主播创建的直播场次总数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（日数据） → 第4项。

[来源原文] | 开播人数 | 所选日期范围内本公会关系有效期间至少完成 1 场直播的去重主播数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（日数据） → 第5项。

[来源原文] | 达成有效天 | 所选日期范围内本公会关系有效期间主播自然日累计直播满 3 小时产生的有效天总数，不跨公会合并。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（日数据） → 第6项。

#### 数据中心字段（月数据）

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（月数据） → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（月数据） → 第2项。

[来源原文] | 公会收益 | 所选月份范围内本公会关系有效期间计入收益的礼物金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（月数据） → 第3项。

[来源原文] | 直播场次 | 所选月份范围内本公会关系有效期间创建的直播场次总数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（月数据） → 第4项。

[来源原文] | 开播人数 | 所选月份范围内本公会关系有效期间至少完成 1 场直播的去重主播数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（月数据） → 第5项。

[来源原文] | 达成有效天 | 所选月份范围内本公会关系有效期间产生的有效天总数，不跨公会合并。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 数据中心字段（月数据） → 第6项。

#### 趋势与交互

[来源原文] 1. 点击指标卡片 -> 切换对应趋势；日数据按日期展示，月数据按月份展示。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 趋势与交互 → 第1项。

[来源原文] 2. 点击日数据行 -> 进入主播业绩并带入日期；点击月数据行 -> 带入月份。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 趋势与交互 → 第2项。

#### 原型待补齐

[来源待确认] 跨日或跨月的开播人数应按主播去重；当前 Mock 以每日人数最大值代替。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income.html → 原型待补齐 → 第1项。

### guild-income-day-detail.html（数据与收益）

物理页面：liveshow-proto/prototype/pages/guild/data/guild-income-day-detail.html；查看器节点：guild-income-day-detail.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回经营数据；a；定位 #backLink。
- 历史；a；定位 #incomeDataLink。
- ${host.avatar} ${host.name}${host.id} · ${level} ${started ?；a；定位 a:source-0；模板文案需复核运行态。

#### 日期与筛选字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 日期与筛选字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 日期与筛选字段 → 第2项。

[来源原文] | 日期 / 历史标记 | 当前查看的自然日；非今日显示历史标记。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 日期与筛选字段 → 第3项。

[来源原文] | 已开播 / 未开播及人数 | 按当日是否有直播区分主播列表，已开播按当日收益倒序。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 日期与筛选字段 → 第4项。

#### 主播列表字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 主播列表字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 主播列表字段 → 第2项。

[来源原文] | 头像 / 名称 | 当前主播账号头像和名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 主播列表字段 → 第3项。

[来源原文] | 主播 ID | 主播账号唯一标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 主播列表字段 → 第4项。

[来源原文] | 主播等级 | 按后台主播等级累计门槛匹配分成前收益，不含运营号金币，与财富等级分开。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 主播列表字段 → 第5项。

[来源原文] | 当日收益 | 已开播主播当日收益金币。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 主播列表字段 → 第6项。

[来源原文] | 直播时长 / 有效天状态 | 当日累计时长及是否达成有效天，未开播不显示业绩。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 主播列表字段 → 第7项。

#### 数据中心字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 数据中心字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 数据中心字段 → 第2项。

[来源原文] | 当日收益 | 全部主播当日计入收益的礼物金币总和。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 数据中心字段 → 第3项。

[来源原文] | 直播中 | 查看今日时为当前正在直播的去重主播数，查看历史日期时为当日开播主播数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 数据中心字段 → 第4项。

[来源原文] | 达成有效天 | 当日累计直播时长达到 3 小时的主播数。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 数据中心字段 → 第5项。

#### 交互规则

[来源原文] 1. 切换开播状态 -> 更新列表；点击主播 -> 进入主播数据并带入当前日期。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-income-day-detail.html → 交互规则 → 第1项。

### guild-violation-host-select.html（数据与收益）

物理页面：liveshow-proto/prototype/pages/guild/data/guild-violation-host-select.html；查看器节点：guild-violation-host-select.html；执行视角：公会长。

入口控件盘点（静态定位；不独立定义业务规则）
- 返回违规记录；a；定位 #backLink。
- 搜索主播昵称或 ID；input；定位 #hostSearch。
- 全选主播；button；定位 #selectAllButton。
- ${host.avatar}${host.name}${host.id}${selected ? "✓" : ""}；button；定位 [data-id="${host.id}"]；模板文案需复核运行态。

#### 选择字段

[来源原文] | 字段 | 规则 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-violation-host-select.html → 选择字段 → 第1项。

[来源原文] | --- | --- |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-violation-host-select.html → 选择字段 → 第2项。

[来源原文] | 搜索 | 按主播名称或主播 ID 模糊匹配。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-violation-host-select.html → 选择字段 → 第3项。

[来源原文] | 头像 / 名称 | 当前主播账号头像和名称。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-violation-host-select.html → 选择字段 → 第4项。

[来源原文] | 主播 ID | 主播账号唯一标识。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-violation-host-select.html → 选择字段 → 第5项。

[来源原文] | 结果人数 / 已选人数 | 搜索结果人数与当前已选主播数分别显示。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-violation-host-select.html → 选择字段 → 第6项。

[来源原文] | 全选 / 选中标记 | 支持多选，全选全部主播；全部选中后切换取消全选。 |
  证据：liveshow-proto/prototype/annotations/guild.js → guild-violation-host-select.html → 选择字段 → 第7项。

#### 交互规则

[来源原文] 1. 支持多选；完成后返回违规记录或直播记录，回填主播并保留其他筛选条件。
  证据：liveshow-proto/prototype/annotations/guild.js → guild-violation-host-select.html → 交互规则 → 第1项。

