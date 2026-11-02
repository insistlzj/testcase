# 公会App当前原型需求清单

来源：当前原型结构化批注。系统概要优先，以下逐字保留批注条件与结果；页面键及章节只提供定位。代码和 Mock 展示不代表后台业务已执行。

## guild-login.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-login.html

### 字段

| 字段 | 规则 |
| --- | --- |
| 公会账号 | 必填；使用平台创建的公会长账号。 |
| 密码 | 必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种；错误时统一提示账号或密码错误。 |

### 业务规则

1. 一期仅公会长可登录公会端；运营账号不能登录公会端。
2. 公会长账号自身被停用后不可登录；公会停用仅撤销对该公会的管理权限，仍有其他可管理的启用公会时可登录，否则禁止登录。主播账号不受影响。
3. 公会长账号仅支持单设备登录；新设备登录成功后，旧设备会话立即失效；新设备登录失败不影响旧设备现有会话。

### 交互规则

1. 登录校验通过 -> 进入「选择公会」；账号或密码错误 -> 停留当前页并提示“账号或密码错误”；账号已停用 -> 停留当前页并提示“账号已停用”。
2. 旧设备检测到会话失效 -> 提示“账号已在其他设备登录”；确认后清除本地会话并返回公会登录页，不继续执行原操作。

## guild-switch.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-switch.html

### 公会长字段

| 字段 | 规则 |
| --- | --- |
| 名称 / 用户 ID | 当前登录公会长的名称和账号唯一标识。 |
| 身份 | 当前登录角色为公会长。 |

### 公会列表字段

| 字段 | 规则 |
| --- | --- |
| 公会 Logo / 名称 / ID | 可管理公会的标识、名称及唯一 ID。 |
| 当前公会 | 当前选中的公会显示「当前公会」，其他公会显示选择入口；不是启用状态。 |

### 业务规则

1. 仅展示当前账号可管理且处于启用状态的公会；停用公会不展示、不可选择。
2. 当前选择的公会被停用时立即退出至登录页；当前选择其他正常公会时保持登录。重新登录时若仍有可管理的启用公会，可正常登录。
3. 切换后立即显示新公会内容，旧公会页面不能继续提交；切换前已受理的发币仍归属原公会，超时先查原结果，同笔重试不重复发币。

### 交互规则

1. 选择公会 -> 更新当前公会，返回首页并重新加载该公会数据。

## guild-home.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-home.html

### 公会信息字段

| 字段 | 规则 |
| --- | --- |
| 公会 Logo / 名称 / ID | 当前管理的公会；点击进入选择公会。 |
| 通知标记 | 仅平台系统公告未读时显示；不计入审批待办。 |
| 入会申请 / 退会申请角标 | 分别显示待公会初审、待公会处理的数量；0 时隐藏，超过 99 显示 99+。进入列表不清零，处理完成或失效后减少。 |
| 账号设置 | 进入当前公会长的账号设置。 |

### 今日概况字段

| 字段 | 规则 |
| --- | --- |
| 当日收益 | 当前公会当日主播收益金币汇总，不是公会分成金额。 |
| 直播中 | 当前时刻正在直播的去重主播数，单位为人。 |
| 达成有效天 | 当日累计直播时长满 3 小时的主播数，单位为人。 |

### 计算规则

1. 普通礼物、定制礼物和门票按成功实际消费金币计入；幸运礼物按礼物总价值 × 后台配置比例计入，默认 1%，返奖不影响主播收益。
2. 除运营账号、虚拟金币发放和消费明细外，所有业务统计、报表、榜单和汇总均排除运营账号及其行为数据。

### 交互规则

1. 点击今日概况 -> 进入当日经营详情；功能入口进入对应列表。

## guild-notifications.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-notifications.html

### 通知列表字段

| 字段 | 规则 |
| --- | --- |
| 标题 | 业务事件及结果。 |
| 摘要 | 对象、处理结果或待处理数量。 |
| 时间 | 通知生成时间；按生成时间倒序排列。 |
| 未读标记 | 未读通知显示圆点，已读不显示。 |

### 通知类型

平台系统公告；入会、退会待办由首页对应入口角标提示，不重复发送通知。

### 交互规则

1. 点击通知 -> 进入通知详情；有关联业务时由详情进入对应记录。

## guild-notification-detail.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-notification-detail.html

### 通知内容字段

| 字段 | 规则 |
| --- | --- |
| 标题 | 对应通知的标题。 |
| 发送时间 | 通知生成时间。 |
| 正文 | 业务对象、状态变化及处理信息。 |
| 业务入口 | 有关联记录且有权限时显示，进入对应业务记录。 |

### 交互规则

1. 进入详情 -> 标记为已读；点击业务入口 -> 进入对应记录。

## guild-join-review.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-join-review.html

### 筛选字段

| 字段 | 规则 |
| --- | --- |
| 状态 Tab / 数量 | 默认审核中；展示审核中、已通过、已驳回、已失效及各状态申请数量。 |

### 申请列表字段

| 字段 | 规则 |
| --- | --- |
| 申请人头像 / 名称 / ID | 提交入会申请的用户资料及用户 ID。 |
| 申请时间 | 本次申请提交时间。 |
| 状态 | 审核中包含待公会审核和平台审核中；驳回区分公会驳回、平台驳回。 |

### 业务规则

1. 同一用户同时只能有一笔待处理入会申请，且只能加入一个公会。
2. 公会或平台驳回后，本次申请单结束；用户重新申请生成新单，须重新经过公会审核。旧单审核结果只读保留，不继承到新单。
3. 本次申请的公会审核通过后自动进入平台审核，无需用户再次提交。
4. 公会停用时，公会初审和平台终审待审核的入会申请均转已失效，旧单只读且恢复公会后不继续；用户可向其他启用公会重新申请。仅停用公会长账号不结束申请，待有权限的公会长接手；原申请处理中不得重复提交。

### 交互规则

1. 状态 Tab -> 筛选对应状态；点击申请卡片 -> 进入申请详情。

## guild-join-review-detail.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-join-review-detail.html

### 申请人字段

| 字段 | 规则 |
| --- | --- |
| 头像 / 昵称 / 用户 ID | 本次申请人的账号资料。 |
| 申请公会 | 本次申请目标公会名称。 |
| 姓名 | 申请人提交的姓名，区别于账号昵称。 |
| 电话 | 申请人提交的联系电话。 |

### 认证材料字段

| 字段 | 规则 |
| --- | --- |
| 本人照片 | 申请提交的本人照片，可点开大图。 |
| 证件正面 / 反面 | 申请提交的证件图片，可分别查看。 |

### 审核进度字段

| 字段 | 规则 |
| --- | --- |
| 节点 / 状态 | 用户提交、公会审核、平台审核、成为主播，显示当前处理阶段。 |
| 节点时间 | 对应提交或审核完成时间；未发生不显示。 |
| 驳回理由 | 驳回时选填，最多 200 字符；显示在对应审核节点，未填显示「未填写」。 |
| 查看主页 | 成为主播后进入该主播详情。 |

### 业务规则

1. 本次申请公会审核通过后，自动进入平台审核节点，无需用户再次提交。
2. 公会或平台驳回后，本次申请单结束；重新申请生成新单并重新由公会审核，旧单结果不继承。
3. 已处理的旧单公会审核结果只读；新单须由公会重新审核。
4. 公会停用时，公会初审和平台终审待审核的入会申请均已失效，在对应审核节点展示“申请公会已停用”和失效时间，旧单不可再处理。

### 交互规则

1. 通过 -> 二次确认 -> 提交平台终审；驳回 -> 填写可选理由 -> 结束申请。
2. 点击认证材料 -> 查看大图；成为主播后可进入主播详情。

## guild-leave-review.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-leave-review.html

### 筛选字段

| 字段 | 规则 |
| --- | --- |
| 状态 Tab / 数量 | 默认审核中；展示审核中、已通过、已驳回、已失效及各状态申请数量。 |

### 申请列表字段

| 字段 | 规则 |
| --- | --- |
| 申请人头像 / 名称 / ID | 提交退会申请的主播资料及主播 ID。 |
| 申请时间 | 本次申请提交时间。 |
| 状态 | 审核中为待公会处理，已通过或已驳回为处理结果。 |

### 业务规则

1. 退会申请仅由公会审核，不进入平台终审。
2. 通过后立即结束当前直播、解除公会关系并失去主播身份；驳回后保留主播身份。
3. 待审核期间公会直接移除主播，申请转已失效，保留历史记录。
4. 公会或公会长账号停用时原申请保留，主播仍在会；恢复后有权限的公会长继续审核，原单未结束不得重复提交。

### 交互规则

1. 状态 Tab -> 筛选对应状态；点击申请卡片 -> 进入申请详情。

## guild-leave-review-detail.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-leave-review-detail.html

### 主播信息字段

| 字段 | 规则 |
| --- | --- |
| 头像 / 名称 | 当前主播账号头像和名称。 |
| 主播 ID | 主播账号唯一标识。 |

### 申请与处理字段

| 字段 | 规则 |
| --- | --- |
| 加入时间 | 当前公会关系生效日期。 |
| 申请时间 | 本次退会申请提交时间。 |
| 申请状态 | 待审核、已通过、已驳回或已失效。 |
| 退会原因 | 主播提交的退会原因。 |
| 处理时间 / 结果 | 终态显示相应时间和结果。 |
| 失效原因 / 时间 | 移除主播导致失效时显示“主播已被公会移除”及失效时间。 |
| 驳回理由 | 选填，最多 200 字符；已驳回时显示，未填显示「未填写」。 |

### 业务规则

1. 通过 -> 立即结束当前直播、解除公会关系并失去主播身份。
2. 驳回 -> 保留主播身份和公会关系；主播可重新申请。
3. 待审核时公会先移除该主播 -> 退会申请已失效，不再允许审核；关系为已退出。

### 交互规则

1. 通过需二次确认；驳回理由选填，最多 200 字；已处理记录只读。

### 原型待补齐

通过退会前的二次确认尚未实现。

## guild-member-list.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-member-list.html

### 筛选字段

| 字段 | 规则 |
| --- | --- |
| 在会 / 已退会及数量 | 默认在会；按当前或历史公会关系区分，并显示人数。 |
| 搜索 | 按主播名称或 ID 模糊匹配，与状态筛选共同生效。 |

### 主播列表字段

| 字段 | 规则 |
| --- | --- |
| 头像 / 名称 | 当前主播账号头像和名称。 |
| 主播 ID | 主播账号唯一标识。 |
| 加入时间 | 本次公会关系生效日期；列表按加入时间倒序。 |

### 业务规则

1. 仅展示当前公会的在会主播和历史退会主播；普通用户不进入主播列表。

### 交互规则

1. 状态 Tab 和名称或 ID 搜索共同生效；点击主播 -> 进入主播详情。

## guild-host-list.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-host-list.html

### 筛选字段

| 字段 | 规则 |
| --- | --- |
| 日期范围 | 按当前筛选起止日期统计，包含开始日和结束日；随快捷日期或自定义日期更新。 |
| 快捷日期 | 今日、昨日、本周、上周、本月、上月、自定义，默认今日。 |
| 搜索 | 按主播昵称或 ID 查找。 |

### 主播列表字段

| 字段 | 规则 |
| --- | --- |
| 头像 / 名称 | 当前主播账号头像和名称。 |
| 主播 ID | 主播账号唯一标识。 |
| 主播等级 | 按后台主播等级累计门槛匹配分成前收益，不含运营号金币，与财富等级分开。 |
| 退会标记 | 历史退会主播显示【退会】，保留归属当前公会期间的业绩。 |
| 金币收益 | 所选周期内该主播计入收益的金币数，非分成金额。 |

### 日期筛选

支持今日、昨日、本周、上周、本月、上月、自定义；默认今日。

### 数据中心字段

主播收益、开播人数、达标人数均随选中日期变化，统计所选周期内的数据。
| 字段 | 规则 |
| --- | --- |
| 主播收益 | 所选日期范围内所有主播的礼物及门票收益金币总和。 |
| 开播人数 | 所选日期范围内有直播时长的去重主播数。 |
| 达标人数 | 所选周期内达到有效天标准的去重主播人数。 |

### 业务规则

1. 有效天按主播自然日累计直播时长达到 3 小时计 1 天。
2. 已退会主播保留历史业绩并显示【退会】；统计以直播发生时的公会关系为准。

### 交互规则

1. 日期变化 -> 刷新指标与列表；点击主播行 -> 进入「主播数据」。

### 原型待补齐

列表收益及汇总人数尚未完整随日期重新计算。

## guild-host-summary.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-host-summary.html

### 主播信息字段

| 字段 | 规则 |
| --- | --- |
| 头像 / 名称 | 当前主播账号头像和名称。 |
| 主播 ID | 主播账号唯一标识。 |
| 主播等级 | 按后台主播等级累计门槛匹配分成前收益，不含运营号金币，与财富等级分开。 |
| 直播中标记 | 当前主播正在直播时显示，未开播时隐藏。 |
| 退会标记 / 主页 | 已退会显示【退会】；主页入口进入主播详情。 |

### 筛选字段

| 字段 | 规则 |
| --- | --- |
| 日数据 / 月数据 | 日数据可选本周、上周、本月、上月、自定义，默认本月；月数据当前无月份筛选控件。 |

### 数据列表字段

| 字段 | 规则 |
| --- | --- |
| 日期 / 月份 | 日数据一行一个自然日，月数据一行一个自然月。 |
| 直播时长 | 对应日或月的累计直播时长，按小时和分钟显示。 |
| 有效天标记 | 日数据时长旁 ✓ 表示本公会关系有效期间当日直播时长满 3 小时，! 表示未达标。 |
| 新增粉丝 | 所选周期内新增关注人数-取关人数，可以为负。 |
| 收益（金币） | 对应日或月主播在本公会关系有效期间产生的收益金币，不是分成金额。 |

### 业务规则

1. 仅统计主播在当前公会关系有效期间产生的数据；主播转会前或转入其他公会后的数据不展示。
2. 有效天不跨公会合并。

### 交互规则

1. 点击日或月数据行 -> 进入「直播记录」，带入主播和对应日期或月份。
2. 点击主页入口 -> 进入主播详情。

## guild-host-detail.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-host-detail.html

### 主播信息字段

| 字段 | 规则 |
| --- | --- |
| 头像 / 名称 | 当前主播账号头像和名称。 |
| 主播 ID | 主播账号唯一标识。 |
| 主播等级 | 按后台主播等级累计门槛匹配分成前收益，不含运营号金币，与财富等级分开。 |
| 退会标记 | 已退会显示【退会】，不显示管理入口。 |

### 认证信息字段

| 字段 | 规则 |
| --- | --- |
| 姓名 / 电话 | 主播认证时提交的姓名和联系电话。 |
| 本人照片 / 证件正反面 | 认证图片，可分别查看大图。 |

### 管理字段

| 字段 | 规则 |
| --- | --- |
| 直播权限 | 当前公会侧直播权限开关；平台锁定或已退会时不可修改。 |
| 权限已锁定 | 平台限制当前公会操作时，在开关左侧红色显示“权限已锁定”。 |
| 移出公会 | 结束当前直播并解除公会关系，收益归属截止至移出时间。 |

### 申请记录字段

| 字段 | 规则 |
| --- | --- |
| 申请类型 / 状态 | 加入或退出申请及审核结果。 |
| 申请时间 | 本次申请提交时间，按提交时间倒序展示。 |
| 审核节点 / 时间 | 公会审核、平台审核及各自处理时间；按申请类型显示。 |
| 申请原因 / 驳回原因 | 显示本次申请和驳回时填写内容。 |

### 数据中心字段（业绩）

| 字段 | 规则 |
| --- | --- |
| 粉丝数 | 当前关注该主播的人数，不是周期新增粉丝累计。 |
| 总收益 | 当前主播在本公会关系有效期间的礼物及门票收益金币总和。 |
| 直播次数 | 当前主播在本公会关系有效期间完成的直播场次数。 |
| 直播时长 | 当前主播在本公会关系有效期间已完成直播场次时长总和。 |
| 累计违规 | 直播间违规和账号违规记录总数。 |

### 管理规则

1. 开播需同时满足账号可用、公会有效、主播认证通过、平台与公会直播权限均开启。
2. 平台锁定公会管理权限时，公会直播权限开关只读；解除锁定后恢复锁定前设置。锁定或解锁使最终权限关闭时立即关播，恢复开启不自动新建直播场次。
3. 关闭正在直播主播的权限 -> 二次确认后立即结束当前直播，并禁止再次开播。
4. 移除主播时，将该主播尚待审核的退会申请改为已失效，记原因“主播已被公会移除”和失效时间；历史申请保留。

### 交互规则

1. 点击业绩 -> 进入「主播数据」；点击认证材料 -> 查看大图；管理操作均需确认。
2. 原型每次重新进入页面时，权限已锁定和正常视角交替展示。

### 待确认

粉丝数应取当前关注人数；当前 Mock 使用周期涨粉汇总，数据来源需校正。

## guild-messages.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-messages.html

### 筛选字段

| 字段 | 规则 |
| --- | --- |
| 日期范围 | 按当前筛选起止日期统计，包含开始日和结束日；随快捷日期或自定义日期更新。 |
| 快捷日期 | 本周、本月、自定义，默认本月；按发送时间筛选。 |

### 发送记录字段

| 字段 | 规则 |
| --- | --- |
| 发送对象 | 全体主播，或指定主播名称和主播 ID。 |
| 发送时间 | 本次消息实际发送时间。 |
| 消息摘要 | 发送文字，超出卡片可见长度截断。 |
| 记录数量 | 当前筛选条件下的发送记录条数。 |

### 交互规则

1. 新建 -> 进入发送页；点击消息记录 -> 进入消息详情。

## guild-message-compose.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-message-compose.html

### 发送对象字段

| 字段 | 规则 |
| --- | --- |
| 对象类型 | 全体主播或指定 1 名当前公会主播。 |
| 已选主播 / 接收人数 | 指定时回填所选主播；全体时显示预计接收人数，发送前再次确认。 |

### 消息内容字段

| 字段 | 规则 |
| --- | --- |
| 文字内容 / 字数 | 必填，最多 500 字符，显示当前字数/500。 |
| 图片 | 选填，最多 1 张，支持 JPG、PNG、WebP，可预览和移除。 |

### 业务规则

1. 发送对象和内容按确认时快照生成记录；发送后不支持编辑或撤回。

### 交互规则

1. 发送 -> 校验必填项 -> 二次确认接收范围 -> 生成记录并返回列表。

## guild-host-select.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-host-select.html

### 选择字段

| 字段 | 规则 |
| --- | --- |
| 搜索 | 按当前公会主播名称或 ID 模糊匹配。 |
| 主播数量 | 当前搜索结果人数。 |
| 头像 / 名称 | 当前主播账号头像和名称。 |
| 主播 ID | 主播账号唯一标识。 |
| 选中标记 | 仅可选 1 人，选中行显示勾选；完成后回填消息发送对象。 |

### 交互规则

1. 完成 -> 回填新建运营消息；未选择时提示选择主播。

## guild-message-detail.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-message-detail.html

### 发送信息字段

| 字段 | 规则 |
| --- | --- |
| 发送对象 / 人数 | 发送时的接收范围和实际人数。 |
| 接收人名称 | 指定接收人的名称列表，按发送时快照展示。 |
| 发送时间 | 本次发送时间。 |
| 发送人 | 执行发送的公会长名称。 |

### 消息内容字段

| 字段 | 规则 |
| --- | --- |
| 正文 | 发送时的文字内容。 |
| 图片 | 发送时附带的图片，无图片时不显示。 |

### 业务规则

1. 详情只读；接收人后续退会不改变历史记录。

## guild-operation-accounts.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-operation-accounts.html

### 账号列表字段

| 字段 | 规则 |
| --- | --- |
| 搜索 | 按运营账号名称或账号 ID 匹配。 |
| 名称 / 账号 ID | 运营账号名称及唯一标识，不是登录账号。 |
| 余额 | 当前可用虚拟金币，单位为金币。 |
| 本月消费 | 本自然月成功送礼消耗的虚拟金币。 |
| 创建 | 进入创建运营账号页。 |

### 数据中心字段

| 字段 | 规则 |
| --- | --- |
| 本月已发放 | 当前公会本月向全部运营账号成功发放的虚拟金币总和。 |
| 本月剩余可发 | 公会本月累计发放上限减去本月已发放，不小于 0。 |
| 账户余额累计 | 全部运营账号可用虚拟金币余额之和。 |
| 本月累计消费 | 全部运营账号本月成功送礼实际消费虚拟金币总和。 |

### 业务规则

1. 运营账号由公会创建，不对应真实用户，也不能加入粉丝团。
2. 运营账号没有真实金币，只有虚拟金币；虚拟金币只能由所属公会发放，不能通过充值或任务获得。
3. 虚拟金币仅可用于赠送普通礼物和定制礼物，只播放公屏消息和礼物效果；运营账号及其行为数据不进入业务统计、观众列表、榜单或汇总，不能赠送幸运礼物、购买装扮、门票或用于其他消费。

### 交互规则

1. 搜索按名称或账号 ID 匹配；创建 -> 新建账号；点击账号 -> 进入账号主页。

## guild-operation-account-compose.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-operation-account-compose.html

### 账号信息字段

| 字段 | 规则 |
| --- | --- |
| 头像 | 必填；JPG、PNG、WebP，选择后预览。 |
| 名称 | 必填，最多 30 字符。 |
| 账号 | 必填，输入部分为 8-20 位英文字母或数字，全平台唯一；固定后缀 @op.test 不计入长度。创建后使用完整账号在用户端邮箱密码入口登录，不发送邮箱验证码。 |
| 初始密码 | 默认 123456//；如修改，须为 8-20 位，至少包含字母、数字、符号中的 2 种。 |
| 账号状态 | 默认启用；禁用后不可登录或送礼。 |

### 发放金币字段

| 字段 | 规则 |
| --- | --- |
| 发放金币 | 初始发放虚拟金币，默认 0，非负且不超过本次可发额度。 |
| 最多可发放 | 取账号月剩余额度与公会月剩余额度的较小值，单位为金币。 |

### 业务规则

1. 创建时发放的是虚拟金币，资金来源为所属公会；运营账号没有真实金币，不能充值或通过任务获得金币。
2. 平台修改额度后立即按新额度限制后续发放，已成功发放的金币不受影响。
3. 账号创建和初始发币同次成功或失败；结果未知先查原操作，同次重试返回原账号与发币结果。若账号已建但发币未完成，先补齐原发币或暂停账号交后台处理。

### 交互规则

1. 确认创建 -> 按平台最新额度重新校验账号格式、唯一性和初始发放数量 -> 创建账号、记入发放额度并返回列表；账号不符合规则时保留输入并提示修改。
2. 页面打开后平台调低额度，初始发放数量超过最新可发额度 -> 不创建账号、不发放金币，并提示“限额已调整，请重新发放”。

## guild-operation-account-detail.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-operation-account-detail.html

### 账号信息字段

| 字段 | 规则 |
| --- | --- |
| 头像 / 名称 / 账号 ID | 当前运营账号资料和唯一标识。 |
| 启用状态 | 启用或禁用；与平台管理权限锁定状态分开。 |
| 管理权限锁定提示 | 平台停用账号或关闭公会管理权限时显示“权限已锁定”。 |

### 消费明细字段

| 字段 | 规则 |
| --- | --- |
| 日期范围 | 按当前筛选起止日期统计，包含开始日和结束日；随快捷日期或自定义日期更新。 |
| 快捷日期 | 今日、昨日、本周、上周、本月、上月、自定义，默认本月。 |
| 日期 / 消费金币 | 按自然日汇总该账号虚拟金币消费；点击进入对应送礼记录。 |

### 管理弹层字段

| 字段 | 规则 |
| --- | --- |
| 账号状态开关 | 平台停用账号或关闭公会管理权限时不可修改，左侧显示“权限已锁定”。 |
| 发放数量 / 可发上限 | 打开弹窗时按平台当前有效额度计算；输入本次发放虚拟金币，受账号与公会月剩余额度共同限制；不受账号停用或公会管理权限锁定影响。 |

### 数据中心字段

| 字段 | 规则 |
| --- | --- |
| 账户余额 | 累计成功发放虚拟金币减去累计成功消费虚拟金币。 |
| 累计消费 | 账号历史成功送礼实际消费虚拟金币总和。 |
| 本月发放 | 账号本月成功发放虚拟金币总和。 |
| 本月消费 | 账号本月成功送礼实际消费虚拟金币总和。 |

### 管理规则

1. 运营账号没有真实金币，不能加入粉丝团；虚拟金币只能由所属公会发放，不能充值或通过任务获得，仅可用于赠送普通礼物和定制礼物，不能购买装扮、门票或用于其他消费。
2. 平台停用账号后，账号不可登录或送礼，公会不可修改其启用/停用状态；平台解除停用后恢复平台解除前的账号状态。
3. 平台关闭运营账号管理权限只限制公会修改运营账号状态；运营账号停用或管理权限关闭均不影响有权限且未停用的公会发币。当前所选公会停用时管理账号退出登录，不得从旧页新发币；停用前已受理的请求继续处理。
4. 发币确认时一次校验并占用账号及公会当月最新可发额度，多个请求按成功顺序扣减；额度变更不追回已成功发放。每次发币用唯一编号，超时先查原结果，同次重试不重复发币或扣额度。

### 交互规则

1. 点击日期消费 -> 进入送礼记录并带入账号和日期；状态修改或发放成功后刷新指标。公会禁用账号成功后，已登录的运营账号立即返回用户端登录页；再次登录提示“账号已禁用”。
2. 账号状态被锁定时，开关左侧显示红色“权限已锁定”，不可修改；发放金币仍可操作。
3. 打开发放弹窗时读取当前有效额度；本月已发放达到或超过新额度时，可发上限显示 0，继续发放提示“发放数量已达上限”。
4. 弹窗打开后平台调整额度，确认时按最新额度二次校验；输入数量超过最新可发额度时不发放，并提示“限额已调整，请重新发放”。
5. 原型每次重新进入页面时，锁定和未锁定视角交替展示。

## guild-operation-gift-records.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-operation-gift-records.html

### 送礼列表字段

| 字段 | 规则 |
| --- | --- |
| 礼物名称 / 赠送时间 | 每行一笔成功赠送记录。 |
| 消费金币 | 单价 × 数量，均为运营账号虚拟金币。 |

### 送礼详情字段

| 字段 | 规则 |
| --- | --- |
| 赠送时间 | 该笔成功赠送发生时间。 |
| 礼物名称 | 赠送礼物名称。 |
| 消费金币 | 礼物单价 × 赠送数量；与主播收益是不同指标，普通或定制礼物金额可以相同。 |
| 礼物单价 | 本次赠送采用的单件礼物金币价格。 |
| 礼物类型 | 对应普通、定制等礼物类型。 |
| 赠送数量 | 该笔礼物件数，单位为件。 |
| 主播名称 / 主播 ID | 该笔礼物接收主播的名称及唯一标识。 |

### 筛选

支持多选运营账号和今日、昨日、本周、上周、本月、上月、自定义；默认全部运营账号、今日。

### 数据中心字段

| 字段 | 规则 |
| --- | --- |
| 总送礼次数 | 筛选范围内成功送礼记录数。 |
| 总消费金币 | 筛选范围内各成功送礼记录的礼物单价乘赠送数量之和。 |

### 业务规则

1. 虚拟金币仅可用于赠送普通礼物和定制礼物，不能赠送幸运礼物，不能购买装扮、门票或用于其他消费；虚拟金币送礼不计入主播收益或分成。

### 交互规则

1. 点击记录 -> 打开送礼详情；筛选变化 -> 刷新汇总和列表。

## guild-operation-account-select.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-operation-account-select.html

### 选择字段

| 字段 | 规则 |
| --- | --- |
| 搜索 | 按运营账号名称或登录账号模糊匹配。 |
| 头像 / 名称 / 登录账号 | 显示当前公会运营账号资料；此处显示登录账号，不是账号 ID。 |
| 结果数量 / 已选数量 | 分别表示搜索结果数和所有已选账号数。 |
| 全选 / 选中标记 | 支持多选；全选作用于全部运营账号，取消全选清空选择。 |

### 交互规则

1. 完成 -> 返回送礼记录，回填账号并保留日期条件；取消全选 -> 清空选择。

## guild-profile.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-profile.html

### 字段

| 字段 | 规则 |
| --- | --- |
| 公会 ID | 平台创建，永久只读。 |
| 公会 Logo | 支持 JPG、PNG、WebP。 |
| 公会名称 | 必填，去除首尾空格后最多 40 字。 |
| 公会简介 | 选填，最多 200 字。 |

### 交互规则

1. 保存 -> 校验字段 -> 更新当前公会资料；不改变公会 ID 和公会关系。

## guild-settings.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-settings.html

### 账号信息字段

| 字段 | 规则 |
| --- | --- |
| 头像 / 公会长名称 | 当前登录公会长资料。 |
| 公会 ID | 当前管理公会的 ID，不是公会长用户 ID。 |

### 设置字段

| 字段 | 规则 |
| --- | --- |
| 语言 | 中文、English、Bahasa Indonesia、Bahasa Melayu；选择后更新当前语言显示。 |
| 修改密码 | 进入修改密码页。 |
| 退出登录 | 二次确认后清除会话并返回登录页。 |

### 业务规则

1. 语言设置作用于当前登录账号的公会端，不修改公会或主播资料。

### 交互规则

1. 修改密码 -> 独立页面；退出登录 -> 二次确认 -> 清除会话并返回登录页。

## guild-password.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-password.html

### 字段

| 字段 | 规则 |
| --- | --- |
| 当前密码 | 必填，必须与当前密码一致。 |
| 新密码 | 必填，8-20 位，至少包含字母、数字、符号中的 2 种，且不能与当前密码相同。 |
| 确认新密码 | 必填，必须与新密码一致。 |

### 交互规则

1. 当前密码错误 -> 保留输入并提示“当前密码错误”；新密码不符合格式 -> 保留输入并提示密码规则；新密码与旧密码相同 -> 保留输入并提示“新密码不能和旧密码一样”；请求失败 -> 保留输入并提示“保存失败”；校验成功后更新密码、当前会话立即失效并返回登录页。
2. 改密前已提交的请求继续处理；新操作须重新登录。切换公会后旧页不能提交，但原先已提交的发币仍归属原公会。

## guild-host-data.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-host-data.html

### 筛选字段

| 字段 | 规则 |
| --- | --- |
| 主播 / 已选人数 | 支持多选，默认全部；进入选择页回填，保留日期条件。 |
| 日期范围 | 按当前筛选起止日期统计，包含开始日和结束日；随快捷日期或自定义日期更新。 |
| 快捷日期 | 今日、昨日、本周、上周、本月、上月、自定义，默认今日；从其他页进入可带入范围。 |

### 直播记录字段

| 字段 | 规则 |
| --- | --- |
| 直播主题 | 该直播场次标题。 |
| 房型图标 | 区分普通、门票、密码等直播房型。 |
| 主播名称 / 主播 ID | 多主播范围显示所属主播信息，单主播范围由顶部标识。 |
| 开播时间 | 本场直播开始时间；列表按开播时间倒序。 |
| 直播时长 | 当前场次累计时长，以小时、分钟展示。 |
| 收益 | 本场礼物及门票产生的主播收益金币，排除运营账号。 |
| 观众 | 本场进入直播间的去重非运营账号用户数，重复进入只计 1 人。 |
| 收礼数量 | 本场非运营账号成功收到的礼物件数总和，不是送礼人数。 |

### 数据中心字段

| 字段 | 规则 |
| --- | --- |
| 收益 | 所选主播在所选日期范围内的礼物及门票收益金币总和。 |
| 开播人数 | 所选主播在所选日期范围内有直播时长的去重主播数。 |
| 直播场次 | 所选主播在所选日期范围内创建的直播场次总数。 |

### 业务规则

1. 每次开播创建一个新场次；场次结束后消息、消费、处置和收益记录继续保留。

### 交互规则

1. 点击直播场次 -> 进入「直播场次详情」，带入主播 ID、日期和场次 ID。

### 原型待补齐

开播人数当前固定为 20，尚未按所选主播及日期范围计算。

## guild-live-gift-detail.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-live-gift-detail.html

### 场次信息字段

| 字段 | 规则 |
| --- | --- |
| 直播主题 / 场次 ID | 当前直播主题及本场唯一 ID；不是房间号。 |
| 主播名称 / 主播 ID | 当前场次所属主播。 |
| 开播时间 | 本场开始时间。 |
| 直播时长 | 本场累计时长。 |

### 送礼列表字段

| 字段 | 规则 |
| --- | --- |
| 礼物名称 / 赠送时间 | 一行一笔非运营账号成功赠送记录。 |
| 金币 | 本次礼物消费金币，点击进入详情。 |

### 送礼详情字段

| 字段 | 规则 |
| --- | --- |
| 赠送时间 | 该笔成功赠送发生时间。 |
| 礼物名称 | 赠送礼物名称。 |
| 消费金币 | 礼物单价 × 赠送数量；与主播收益是不同指标，普通或定制礼物金额可以相同。 |
| 礼物单价 | 本次赠送采用的单件礼物金币价格。 |
| 礼物类型 | 对应普通、定制等礼物类型。 |
| 赠送数量 | 该笔礼物件数，单位为件。 |
| 用户名称 / 用户 ID | 赠送礼物的用户资料和唯一标识；页面未展示用户等级。 |

### 数据中心字段

| 字段 | 规则 |
| --- | --- |
| 观众数量 | 当前场次进入直播间的去重非运营账号用户数。 |
| 送礼观众 | 当前场次非运营账号成功送礼的去重用户数。 |
| 礼物数量 | 当前场次非运营账号成功收到的礼物件数之和。 |
| 礼物收益 | 当前场次计入主播收益的非运营账号礼物金币总和。 |

### 计算规则

本页礼物收益仅统计礼物；门票按成功实际支付金币计入主播本场总收益，不计入礼物收益。普通礼物、定制礼物按成功实际消费金币计入；幸运礼物按礼物总价值 × 后台配置比例计入，默认 1%，返奖不影响主播收益。运营账号及其行为数据不进入本页任何统计或列表。

### 交互规则

1. 点击送礼记录 -> 查看送礼详情；返回时保留主播和日期筛选条件。

## guild-all-violations.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-all-violations.html

### 筛选字段

| 字段 | 规则 |
| --- | --- |
| 违规范围 | 直播间违规或账号违规。 |
| 主播 / 已选人数 | 支持多选，默认全部；未选择时提示选择主播。 |
| 日期范围 | 按当前筛选起止日期统计，包含开始日和结束日；随快捷日期或自定义日期更新。 |

### 违规明细字段

| 字段 | 规则 |
| --- | --- |
| 违规主播 / 违规账号 | 对应主播或账号名称和 ID，可进入主播详情。 |
| 违规类型 | 读取平台违规类型配置。 |
| 举报时间 / 发生时间 | 直播间违规显示举报时间，账号违规显示发生时间；按该时间倒序。 |
| 处理结果 | 警告、关闭场次、关闭直播权限、账号封禁等；无处置结果显示“-”。 |

### 业务规则

1. 警告不结束直播；关闭场次仅结束当前直播；关闭直播权限立即结束当前直播并阻止再次开播。
2. 账号封禁后当前会话下线；直播中同时结束当前场次。

### 交互规则

1. 筛选变化 -> 刷新记录；点击主播 -> 进入主播详情。

## guild-income.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-income.html

### 筛选字段

| 字段 | 规则 |
| --- | --- |
| 日数据 / 月数据 | 切换统计粒度并更新汇总、趋势和列表。 |
| 日范围 | 本周、上周、本月、上月、自定义，默认本月。 |
| 月范围 | 近半年、近一年、自定义，默认近半年；统计所选月份，不是全部历史。 |

### 日数据列表字段

| 字段 | 规则 |
| --- | --- |
| 日期 | 对应自然日。 |
| 直播场次 | 该日当前公会关系有效期间的直播场次数，单位为场。 |
| 达标主播 | 该日当前公会关系有效期间直播时长满 3 小时的主播人数。 |
| 收益（金币） | 该日当前公会关系有效期间主播收益汇总，非公会分成金额。 |

### 月数据列表字段

| 字段 | 规则 |
| --- | --- |
| 月份 | 对应自然月。 |
| 收益 | 该月主播收益金币汇总。 |
| 开播人数 | 该月本公会关系有效期间有直播时长的去重主播数。 |

### 数据中心字段（日数据）

| 字段 | 规则 |
| --- | --- |
| 公会收益 | 所选日期范围内本公会关系有效期间全部主播的收益金币汇总：普通礼物、定制礼物和门票按成功消费金币计入；幸运礼物按送出价值 × 赠送时配置比例计入（默认 1%，返奖不影响）。虚拟金币不计入。 |
| 直播场次 | 所选日期范围内本公会关系有效期间全部主播创建的直播场次总数。 |
| 开播人数 | 所选日期范围内本公会关系有效期间有直播时长的去重主播数。 |
| 达成有效天 | 所选日期范围内本公会关系有效期间主播自然日累计直播满 3 小时产生的有效天总数，不跨公会合并。 |

### 数据中心字段（月数据）

| 字段 | 规则 |
| --- | --- |
| 公会收益 | 所选月份范围内本公会关系有效期间全部主播的收益金币汇总：普通礼物、定制礼物和门票按成功消费金币计入；幸运礼物按送出价值 × 赠送时配置比例计入（默认 1%，返奖不影响）。虚拟金币不计入。 |
| 直播场次 | 所选月份范围内本公会关系有效期间创建的直播场次总数。 |
| 开播人数 | 所选月份范围内本公会关系有效期间有直播时长的去重主播数。 |
| 达成有效天 | 所选月份范围内本公会关系有效期间产生的有效天总数，不跨公会合并。 |

### 趋势与交互

1. 点击指标卡片 -> 切换对应趋势；日数据按日期展示，月数据按月份展示。
2. 点击日数据行 -> 进入主播业绩并带入日期；点击月数据行 -> 带入月份。

### 原型待补齐

跨日或跨月的开播人数应按主播去重；当前 Mock 以每日人数最大值代替。

## guild-income-day-detail.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-income-day-detail.html

### 日期与筛选字段

| 字段 | 规则 |
| --- | --- |
| 日期 / 历史标记 | 当前查看的自然日；非今日显示历史标记。 |
| 已开播 / 未开播及人数 | 按当日是否有直播区分主播列表，已开播按当日收益倒序。 |

### 主播列表字段

| 字段 | 规则 |
| --- | --- |
| 头像 / 名称 | 当前主播账号头像和名称。 |
| 主播 ID | 主播账号唯一标识。 |
| 主播等级 | 按后台主播等级累计门槛匹配分成前收益，不含运营号金币，与财富等级分开。 |
| 当日收益 | 已开播主播当日收益金币。 |
| 直播时长 / 有效天状态 | 当日累计时长及是否达成有效天，未开播不显示业绩。 |

### 数据中心字段

| 字段 | 规则 |
| --- | --- |
| 当日收益 | 全部主播当日的礼物及门票收益金币总和。 |
| 直播中 | 查看今日时为当前正在直播的去重主播数，查看历史日期时为当日开播主播数。 |
| 达成有效天 | 当日累计直播时长达到 3 小时的主播数。 |

### 交互规则

1. 切换开播状态 -> 更新列表；点击主播 -> 进入主播数据并带入当前日期。

## guild-violation-host-select.html

来源：liveshow-proto/prototype/annotations/guild.js / guild-violation-host-select.html

### 选择字段

| 字段 | 规则 |
| --- | --- |
| 搜索 | 按主播名称或主播 ID 模糊匹配。 |
| 头像 / 名称 | 当前主播账号头像和名称。 |
| 主播 ID | 主播账号唯一标识。 |
| 结果人数 / 已选人数 | 搜索结果人数与当前已选主播数分别显示。 |
| 全选 / 选中标记 | 支持多选，全选全部主播；全部选中后切换取消全选。 |

### 交互规则

1. 支持多选；完成后返回违规记录或直播记录，回填主播并保留其他筛选条件。

## 当前页面与入口定位

来源：当前 index.html 页面登记及实际 HTML 控件。以下只保留本端入口、观察位置和实现定位；不将静态值、Mock、演示 Toast 或脚本成功提示作为后台已执行的证明。

### 入口证据：公会登录

{"端名":"公会App","模块":"登录与首页","页面名称":"公会登录","页面路径":"liveshow-proto/prototype/pages/guild/auth/guild-login.html","视图":[{"页面标识":"guild-login.html","页面名称":"公会登录","角色":"公会长","父页面":"guild-login.html","状态":null}]}
- account；input；liveshow-proto/prototype/pages/guild/auth/guild-login.html:25；定位=#account
- password；input；liveshow-proto/prototype/pages/guild/auth/guild-login.html:31；定位=#password
- 登录；button；liveshow-proto/prototype/pages/guild/auth/guild-login.html:36；定位=#loginButton

### 入口证据：选择公会

{"端名":"公会App","模块":"登录与首页","页面名称":"选择公会","页面路径":"liveshow-proto/prototype/pages/guild/auth/guild-switch.html","视图":[{"页面标识":"guild-switch.html","页面名称":"选择公会","角色":"公会长","父页面":"guild-switch.html","状态":null}]}
- 返回；a；liveshow-proto/prototype/pages/guild/auth/guild-switch.html:21；定位=#backLink
- ${guild.mark} ${guild.name}${guild.id} ${guild.id === current.id ? "当前公会" : "选择 ›"}；button；liveshow-proto/prototype/pages/guild/auth/guild-switch.html:48；定位=[data-guild-id="${guild.id}"]

### 入口证据：首页

{"端名":"公会App","模块":"登录与首页","页面名称":"首页","页面路径":"liveshow-proto/prototype/pages/guild/home/guild-home.html","视图":[{"页面标识":"guild-home.html","页面名称":"首页","角色":"公会长","父页面":"guild-home.html","状态":null}]}
- 切换公会；a；liveshow-proto/prototype/pages/guild/home/guild-home.html:21；定位=#guildIdentity
- 通知；a；liveshow-proto/prototype/pages/guild/home/guild-home.html:33；定位=[aria-label="通知"]
- 账号设置；button；liveshow-proto/prototype/pages/guild/home/guild-home.html:42；定位=[data-placeholder="账号设置"][data-route="../management/guild-settings.html"][aria-label="账号设置"]
- 查看今日概况；a；liveshow-proto/prototype/pages/guild/home/guild-home.html:56；定位=[aria-label="查看今日概况"]

### 入口证据：通知消息

{"端名":"公会App","模块":"登录与首页","页面名称":"通知消息","页面路径":"liveshow-proto/prototype/pages/guild/home/guild-notifications.html","视图":[{"页面标识":"guild-notifications.html","页面名称":"通知消息","角色":"公会长","父页面":"guild-notifications.html","状态":null}]}
- ‹；a；liveshow-proto/prototype/pages/guild/home/guild-notifications.html:21；定位=a:source-17
- ${item.title}${item.summary}${LUMA_FORMAT.dateTime(item.time)}›；a；liveshow-proto/prototype/pages/guild/home/guild-notifications.html:41；定位=a:source-0

### 入口证据：通知详情

{"端名":"公会App","模块":"登录与首页","页面名称":"通知详情","页面路径":"liveshow-proto/prototype/pages/guild/home/guild-notification-detail.html","视图":[{"页面标识":"guild-notification-detail.html","页面名称":"通知详情","角色":"公会长","父页面":"guild-notification-detail.html","状态":null}]}
- ‹；a；liveshow-proto/prototype/pages/guild/home/guild-notification-detail.html:21；定位=a:source-17

### 入口证据：入会申请

{"端名":"公会App","模块":"主播管理","页面名称":"入会申请","页面路径":"liveshow-proto/prototype/pages/guild/approval/guild-join-review.html","视图":[{"页面标识":"guild-join-review.html","页面名称":"入会申请","角色":"公会长","父页面":"guild-join-review.html","状态":null}]}
- 返回；a；liveshow-proto/prototype/pages/guild/approval/guild-join-review.html:21；定位=[aria-label="返回"]
- 审核中；button；liveshow-proto/prototype/pages/guild/approval/guild-join-review.html:30；定位=[data-tab="reviewing"]
- 已通过；button；liveshow-proto/prototype/pages/guild/approval/guild-join-review.html:31；定位=[data-tab="approved"]
- 已驳回；button；liveshow-proto/prototype/pages/guild/approval/guild-join-review.html:32；定位=[data-tab="rejected"]
- 已失效；button；liveshow-proto/prototype/pages/guild/approval/guild-join-review.html:33；定位=[data-tab="invalid"]
- ${item.avatar}${item.name}${item.id}${statusLabel(item)}${LUMA_FORMAT.dateTime(item.appliedAt)}›；a；liveshow-proto/prototype/pages/guild/approval/guild-join-review.html:90；定位=a:source-0

### 入口证据：入会申请详情

{"端名":"公会App","模块":"主播管理","页面名称":"入会申请详情","页面路径":"liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html","视图":[{"页面标识":"guild-join-review-detail.html","页面名称":"入会申请详情","角色":"公会长","父页面":"guild-join-review-detail.html","状态":null}]}
- 返回入会申请列表；a；liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html:128；定位=#backLink
- 取消；button；liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html:160；定位=#cancelApprove
- 确认通过；button；liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html:161；定位=#confirmApprove
- 请输入驳回理由；textarea；liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html:176；定位=#rejectReason
- 取消；button；liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html:182；定位=#cancelReject
- 确认驳回；button；liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html:183；定位=#confirmReject
- 关闭；button；liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html:196；定位=#closeMaterial
- 查看${label}大图；button；liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html:307；定位=[data-material="${label}"][aria-label="查看${label}大图"]

### 入口证据：退会申请

{"端名":"公会App","模块":"主播管理","页面名称":"退会申请","页面路径":"liveshow-proto/prototype/pages/guild/approval/guild-leave-review.html","视图":[{"页面标识":"guild-leave-review.html","页面名称":"退会申请","角色":"公会长","父页面":"guild-leave-review.html","状态":null}]}
- 返回；a；liveshow-proto/prototype/pages/guild/approval/guild-leave-review.html:21；定位=[aria-label="返回"]
- 审核中；button；liveshow-proto/prototype/pages/guild/approval/guild-leave-review.html:30；定位=[data-tab="reviewing"]
- 已通过；button；liveshow-proto/prototype/pages/guild/approval/guild-leave-review.html:31；定位=[data-tab="approved"]
- 已驳回；button；liveshow-proto/prototype/pages/guild/approval/guild-leave-review.html:32；定位=[data-tab="rejected"]
- 已失效；button；liveshow-proto/prototype/pages/guild/approval/guild-leave-review.html:33；定位=[data-tab="invalid"]
- ${item.avatar}${item.name}${item.id}；a；liveshow-proto/prototype/pages/guild/approval/guild-leave-review.html:89；定位=a:source-2
- ${LUMA_FORMAT.dateTime(item.appliedAt)}›；a；liveshow-proto/prototype/pages/guild/approval/guild-leave-review.html:101；定位=a:source-8

### 入口证据：退会申请详情

{"端名":"公会App","模块":"主播管理","页面名称":"退会申请详情","页面路径":"liveshow-proto/prototype/pages/guild/approval/guild-leave-review-detail.html","视图":[{"页面标识":"guild-leave-review-detail.html","页面名称":"退会申请详情","角色":"公会长","父页面":"guild-leave-review-detail.html","状态":null}]}
- 返回退会申请列表；a；liveshow-proto/prototype/pages/guild/approval/guild-leave-review-detail.html:21；定位=#backLink
- 请输入驳回理由；textarea；liveshow-proto/prototype/pages/guild/approval/guild-leave-review-detail.html:44；定位=#rejectReason
- 取消；button；liveshow-proto/prototype/pages/guild/approval/guild-leave-review-detail.html:50；定位=#cancelReject
- 确认驳回；button；liveshow-proto/prototype/pages/guild/approval/guild-leave-review-detail.html:51；定位=#confirmReject

### 入口证据：主播列表

{"端名":"公会App","模块":"主播管理","页面名称":"主播列表","页面路径":"liveshow-proto/prototype/pages/guild/people/guild-member-list.html","视图":[{"页面标识":"guild-member-list.html","页面名称":"主播列表","角色":"公会长","父页面":"guild-member-list.html","状态":null}]}
- 返回；a；liveshow-proto/prototype/pages/guild/people/guild-member-list.html:21；定位=[aria-label="返回"]
- 搜索主播昵称或 ID；input；liveshow-proto/prototype/pages/guild/people/guild-member-list.html:30；定位=#memberSearch
- 在会；button；liveshow-proto/prototype/pages/guild/people/guild-member-list.html:40；定位=[data-status="active"]
- 已退会；button；liveshow-proto/prototype/pages/guild/people/guild-member-list.html:49；定位=[data-status="departed"]
- ${item.avatar}${item.name}${item.id}${item.joinedAt}›；a；liveshow-proto/prototype/pages/guild/people/guild-member-list.html:126；定位=a:source-0

### 入口证据：主播业绩

{"端名":"公会App","模块":"主播管理","页面名称":"主播业绩","页面路径":"liveshow-proto/prototype/pages/guild/people/guild-host-list.html","视图":[{"页面标识":"guild-host-list.html","页面名称":"主播业绩","角色":"公会长","父页面":"guild-host-list.html","状态":null}]}
- 返回；a；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:135；定位=#backLink
- 搜索主播；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:145；定位=#searchToggle
- ⌄；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:157；定位=#rangePicker
- 今日⌄；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:168；定位=#shortcutPicker
- 今日；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:185；定位=[data-range-shortcut="today"]
- 昨日；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:194；定位=[data-range-shortcut="yesterday"]
- 本周；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:202；定位=[data-range-shortcut="thisWeek"]
- 上周；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:210；定位=[data-range-shortcut="lastWeek"]
- 本月；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:218；定位=[data-range-shortcut="thisMonth"]
- 上月；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:226；定位=[data-range-shortcut="lastMonth"]
- 自定义；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:234；定位=[data-range-shortcut="custom"]
- 取消 选择日期范围 确定 ‹2026年8月 › 日一二三四五六 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31；div；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:257；定位=#rangeSheet
- 取消；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:270；定位=#rangeSheetCancel
- 确定；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:278；定位=#rangeSheetConfirm
- 上一个月；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:289；定位=#calendarPrev
- 下一个月；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:292；定位=#calendarNext
- 1；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:308；定位=[data-date="2026-08-01"]
- 2；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:310；定位=[data-date="2026-08-02"]
- 3；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:312；定位=[data-date="2026-08-03"]
- 4；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:314；定位=[data-date="2026-08-04"]
- 5；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:316；定位=[data-date="2026-08-05"]
- 6；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:318；定位=[data-date="2026-08-06"]
- 7；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:320；定位=[data-date="2026-08-07"]
- 8；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:322；定位=[data-date="2026-08-08"]
- 9；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:324；定位=[data-date="2026-08-09"]
- 10；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:326；定位=[data-date="2026-08-10"]
- 11；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:328；定位=[data-date="2026-08-11"]
- 12；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:330；定位=[data-date="2026-08-12"]
- 13；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:332；定位=[data-date="2026-08-13"]
- 14；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:334；定位=[data-date="2026-08-14"]
- 15；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:336；定位=[data-date="2026-08-15"]
- 16；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:338；定位=[data-date="2026-08-16"]
- 17；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:340；定位=[data-date="2026-08-17"]
- 18；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:342；定位=[data-date="2026-08-18"]
- 19；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:350；定位=[data-date="2026-08-19"]
- 20；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:352；定位=[data-date="2026-08-20"]
- 21；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:354；定位=[data-date="2026-08-21"]
- 22；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:356；定位=[data-date="2026-08-22"]
- 23；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:358；定位=[data-date="2026-08-23"]
- 24；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:360；定位=[data-date="2026-08-24"]
- 25；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:362；定位=[data-date="2026-08-25"]
- 26；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:364；定位=[data-date="2026-08-26"]
- 27；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:366；定位=[data-date="2026-08-27"]
- 28；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:368；定位=[data-date="2026-08-28"]
- 29；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:370；定位=[data-date="2026-08-29"]
- 30；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:372；定位=[data-date="2026-08-30"]
- 31；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:374；定位=[data-date="2026-08-31"]
- ${index + 1}；button；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:592；定位=[data-date="${date}"]
- ${item.avatar}${item.name}${formerTag}${meta}${performance}›；a；liveshow-proto/prototype/pages/guild/people/guild-host-list.html:681；定位=a:source-0

### 入口证据：主播数据

{"端名":"公会App","模块":"主播管理","页面名称":"主播数据","页面路径":"liveshow-proto/prototype/pages/guild/data/guild-host-summary.html","视图":[{"页面标识":"guild-host-summary.html","页面名称":"主播数据","角色":"公会长","父页面":"guild-host-summary.html","状态":null}]}
- 返回；a；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:26；定位=#backLink
- 日数据；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:39；定位=[data-summary-view="day"]
- 月数据；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:48；定位=[data-summary-view="month"]
- 【退会】 主页›；a；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:58；定位=#hostHomeLink
- ⌄；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:78；定位=#rangePickerButton
- ⌄；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:89；定位=#shortcutPicker
- 本月；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:105；定位=[data-range-shortcut="thisMonth"]
- 上月；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:112；定位=[data-range-shortcut="lastMonth"]
- 本周；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:119；定位=[data-range-shortcut="thisWeek"]
- 上周；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:126；定位=[data-range-shortcut="lastWeek"]
- 自定义；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:133；定位=[data-range-shortcut="custom"]
- 取消；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:172；定位=#rangeSheetCancel
- 确定；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:174；定位=#rangeSheetConfirm
- 上一个月；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:180；定位=#calendarPrev
- 下一个月；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:183；定位=#calendarNext
- ${dayMonth(day.date)} ${day.effective ? "✓" : "!"}${dataModel.formatDuration(day.duration)} ${dataModel.formatSignedInteger(day.fans)} ${LUMA_FORMAT.coins(day.coins)} ›；a；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:346；定位=a:source-0
- ${value}/${year} ${dataModel.formatDuration(summary.duration)} ${dataModel.formatSignedInteger(summary.fans)} ${LUMA_FORMAT.coins(summary.coins)} ›；a；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:382；定位=a:source-0
- ${index + 1}；button；liveshow-proto/prototype/pages/guild/data/guild-host-summary.html:440；定位=[data-date="${date}"]

### 入口证据：主播主页

{"端名":"公会App","模块":"主播管理","页面名称":"主播主页","页面路径":"liveshow-proto/prototype/pages/guild/people/guild-host-detail.html","视图":[{"页面标识":"guild-host-detail.html","页面名称":"主播主页","角色":"公会长","父页面":"guild-host-detail.html","状态":null}]}
- 返回主播列表；a；liveshow-proto/prototype/pages/guild/people/guild-host-detail.html:22；定位=#backLink
- 管理；button；liveshow-proto/prototype/pages/guild/people/guild-host-detail.html:36；定位=#managementButton
- 直播记录；a；liveshow-proto/prototype/pages/guild/people/guild-host-detail.html:48；定位=#liveRecordsLink
- 违规记录；a；liveshow-proto/prototype/pages/guild/people/guild-host-detail.html:55；定位=#violationRecordsLink
- 查看主播业绩；a；liveshow-proto/prototype/pages/guild/people/guild-host-detail.html:67；定位=#fullDataLink
- 关闭；button；liveshow-proto/prototype/pages/guild/people/guild-host-detail.html:101；定位=#closeManagement
- 移出公会；button；liveshow-proto/prototype/pages/guild/people/guild-host-detail.html:111；定位=#removeButton
- 取消；button；liveshow-proto/prototype/pages/guild/people/guild-host-detail.html:126；定位=#cancelConfirm
- 确认；button；liveshow-proto/prototype/pages/guild/people/guild-host-detail.html:127；定位=#confirmAction
- 关闭；button；liveshow-proto/prototype/pages/guild/people/guild-host-detail.html:138；定位=#closeMaterial
- 直播权限；button；liveshow-proto/prototype/pages/guild/people/guild-host-detail.html:305；定位=#permissionSwitch

### 入口证据：运营消息

{"端名":"公会App","模块":"运营工具","页面名称":"运营消息","页面路径":"liveshow-proto/prototype/pages/guild/operations/guild-messages.html","视图":[{"页面标识":"guild-messages.html","页面名称":"运营消息","角色":"公会长","父页面":"guild-messages.html","状态":null}]}
- ‹；a；liveshow-proto/prototype/pages/guild/operations/guild-messages.html:26；定位=a:source-19
- 新建；a；liveshow-proto/prototype/pages/guild/operations/guild-messages.html:26；定位=a:source-20
- ⌄；button；liveshow-proto/prototype/pages/guild/operations/guild-messages.html:34；定位=#messageRangeButton
- 本月⌄；button；liveshow-proto/prototype/pages/guild/operations/guild-messages.html:45；定位=#messageShortcutButton
- 本周；button；liveshow-proto/prototype/pages/guild/operations/guild-messages.html:61；定位=[data-shortcut="thisWeek"]
- 本月；button；liveshow-proto/prototype/pages/guild/operations/guild-messages.html:62；定位=[data-shortcut="thisMonth"]
- 自定义；button；liveshow-proto/prototype/pages/guild/operations/guild-messages.html:63；定位=[data-shortcut="custom"]
- ${audienceLabel(item)}${LUMA_FORMAT.dateTime(item.sentAt)}${item.content}；a；liveshow-proto/prototype/pages/guild/operations/guild-messages.html:165；定位=a:source-0

### 入口证据：新建运营消息

{"端名":"公会App","模块":"运营工具","页面名称":"新建运营消息","页面路径":"liveshow-proto/prototype/pages/guild/operations/guild-message-compose.html","视图":[{"页面标识":"guild-message-compose.html","页面名称":"新建运营消息","角色":"公会长","父页面":"guild-message-compose.html","状态":null}]}
- ‹；a；liveshow-proto/prototype/pages/guild/operations/guild-message-compose.html:21；定位=#backLink
- 全体主播；button；liveshow-proto/prototype/pages/guild/operations/guild-message-compose.html:28；定位=[data-mode="all"]
- 指定主播；a；liveshow-proto/prototype/pages/guild/operations/guild-message-compose.html:30；定位=#hostMode
- 输入消息内容；textarea；liveshow-proto/prototype/pages/guild/operations/guild-message-compose.html:41；定位=#messageContent
- imageInput；input；liveshow-proto/prototype/pages/guild/operations/guild-message-compose.html:51；定位=#imageInput
- 移除图片；button；liveshow-proto/prototype/pages/guild/operations/guild-message-compose.html:58；定位=#removeImage
- 发送消息；button；liveshow-proto/prototype/pages/guild/operations/guild-message-compose.html:66；定位=#sendButton
- 取消；button；liveshow-proto/prototype/pages/guild/operations/guild-message-compose.html:77；定位=#cancelSend
- 确认发送；button；liveshow-proto/prototype/pages/guild/operations/guild-message-compose.html:78；定位=#confirmSend

### 入口证据：选择主播

{"端名":"公会App","模块":"运营工具","页面名称":"选择主播","页面路径":"liveshow-proto/prototype/pages/guild/operations/guild-host-select.html","视图":[{"页面标识":"guild-host-select.html","页面名称":"选择主播","角色":"公会长","父页面":"guild-host-select.html","状态":null}]}
- 返回新建运营消息；a；liveshow-proto/prototype/pages/guild/operations/guild-host-select.html:21；定位=#backLink
- 完成；button；liveshow-proto/prototype/pages/guild/operations/guild-host-select.html:27；定位=#doneButton
- 搜索主播昵称或 ID；input；liveshow-proto/prototype/pages/guild/operations/guild-host-select.html:40；定位=#hostSearch
- ${item.avatar}${item.name}${item.id}${selectedHostId === item.id ? "✓" : ""}；button；liveshow-proto/prototype/pages/guild/operations/guild-host-select.html:79；定位=[data-id="${item.id}"]

### 入口证据：消息详情

{"端名":"公会App","模块":"运营工具","页面名称":"消息详情","页面路径":"liveshow-proto/prototype/pages/guild/operations/guild-message-detail.html","视图":[{"页面标识":"guild-message-detail.html","页面名称":"运营消息详情","角色":"公会长","父页面":"guild-message-detail.html","状态":null}]}
- ‹；a；liveshow-proto/prototype/pages/guild/operations/guild-message-detail.html:21；定位=a:source-17

### 入口证据：运营账号

{"端名":"公会App","模块":"运营工具","页面名称":"运营账号","页面路径":"liveshow-proto/prototype/pages/guild/operations/guild-operation-accounts.html","视图":[{"页面标识":"guild-operation-accounts.html","页面名称":"运营账号","角色":"公会长","父页面":"guild-operation-accounts.html","状态":null}]}
- ‹；a；liveshow-proto/prototype/pages/guild/operations/guild-operation-accounts.html:3；定位=a:source-17
- 创建；a；liveshow-proto/prototype/pages/guild/operations/guild-operation-accounts.html:3；定位=#createLink
- ${a.name}${a.id}◆${fmt(a.balance)}◆${fmt(a.spentMonth)}›；a；liveshow-proto/prototype/pages/guild/operations/guild-operation-accounts.html:7；定位=a:source-0

### 入口证据：创建运营账号

{"端名":"公会App","模块":"运营工具","页面名称":"创建运营账号","页面路径":"liveshow-proto/prototype/pages/guild/operations/guild-operation-account-compose.html","视图":[{"页面标识":"guild-operation-account-compose.html","页面名称":"创建运营账号","角色":"公会长","父页面":"guild-operation-account-compose.html","状态":null}]}
- ‹；a；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-compose.html:3；定位=a:source-18
- avatarInput；input；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-compose.html:4；定位=#avatarInput
- name；input；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-compose.html:5；定位=#name
- account；input；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-compose.html:6；定位=#account
- password；input；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-compose.html:7；定位=#password
- coins；input；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-compose.html:8；定位=#coins
- 账号状态；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-compose.html:9；定位=#statusSwitch
- 确认创建；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-compose.html:10；定位=button:source-52

### 入口证据：运营账号主页

{"端名":"公会App","模块":"运营工具","页面名称":"运营账号主页","页面路径":"liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html","视图":[{"页面标识":"guild-operation-account-detail.html","页面名称":"运营账号主页","角色":"公会长","父页面":"guild-operation-account-detail.html","状态":null}]}
- ‹；a；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:20；定位=a:source-19
- 管理；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:30；定位=#manageBtn
- ⌄；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:40；定位=#rangeButton
- 本月⌄；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:44；定位=#shortcutButton
- 今日；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:48；定位=[data-shortcut="today"]
- 昨日；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:49；定位=[data-shortcut="yesterday"]
- 本周；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:50；定位=[data-shortcut="thisWeek"]
- 上周；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:51；定位=[data-shortcut="lastWeek"]
- 本月；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:52；定位=[data-shortcut="thisMonth"]
- 上月；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:53；定位=[data-shortcut="lastMonth"]
- 自定义；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:54；定位=[data-shortcut="custom"]
- 关闭；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:64；定位=#closeManagement
- 账号状态；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:65；定位=#statusSwitch
- 发放金币；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:66；定位=#sheetCoinBtn
- coinAmount；input；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:73；定位=#coinAmount
- 取消；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:74；定位=#coinCancel
- 确认发放；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:74；定位=#coinConfirm
- 查看${LUMA_FORMAT.date(date)}送礼记录，消费${fmt(coins)}金币；a；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-detail.html:136；定位=[aria-label="查看${LUMA_FORMAT.date(date)}送礼记录，消费${fmt(coins)}金币"]

### 入口证据：送礼记录

{"端名":"公会App","模块":"运营工具","页面名称":"送礼记录","页面路径":"liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html","视图":[{"页面标识":"guild-operation-gift-records.html","页面名称":"送礼记录","角色":"公会长","父页面":"guild-operation-gift-records.html","状态":null}]}
- ‹；a；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:19；定位=a:source-19
- 选择运营账号；a；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:24；定位=#accountSwitchLink
- ⌄；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:30；定位=#rangeButton
- ⌄；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:33；定位=#shortcutButton
- 今日；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:37；定位=[data-shortcut="today"]
- 昨日；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:38；定位=[data-shortcut="yesterday"]
- 本周；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:39；定位=[data-shortcut="thisWeek"]
- 上周；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:40；定位=[data-shortcut="lastWeek"]
- 本月；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:41；定位=[data-shortcut="thisMonth"]
- 上月；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:42；定位=[data-shortcut="lastMonth"]
- 自定义；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:43；定位=[data-shortcut="custom"]
- 关闭；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:64；定位=#closeGiftDetail
- ${record.giftName}${LUMA_FORMAT.dateTime(record.occurredAt)} ${coinIcon}${fmt(record.unitPrice * record.quantity)} ›；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-gift-records.html:117；定位=[data-record-id="${record.id}"]

### 入口证据：选择运营账号（多选）

{"端名":"公会App","模块":"运营工具","页面名称":"选择运营账号（多选）","页面路径":"liveshow-proto/prototype/pages/guild/operations/guild-operation-account-select.html","视图":[{"页面标识":"guild-operation-account-select.html","页面名称":"选择运营账号","角色":"公会长","父页面":"guild-operation-account-select.html","状态":null}]}
- 返回送礼记录；a；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-select.html:18；定位=#backLink
- 搜索运营账号名称或账号；input；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-select.html:23；定位=#accountSearch
- 全选运营账号；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-select.html:27；定位=#selectAllButton
- ${account.avatar}${account.name}${account.account}${selected ? "✓" : ""}；button；liveshow-proto/prototype/pages/guild/operations/guild-operation-account-select.html:73；定位=[data-id="${account.id}"]

### 入口证据：公会资料

{"端名":"公会App","模块":"公会管理","页面名称":"公会资料","页面路径":"liveshow-proto/prototype/pages/guild/management/guild-profile.html","视图":[{"页面标识":"guild-profile.html","页面名称":"公会资料","角色":"公会长","父页面":"guild-profile.html","状态":null}]}
- ‹；a；liveshow-proto/prototype/pages/guild/management/guild-profile.html:21；定位=a:source-17
- 更换公会 Logo；button；liveshow-proto/prototype/pages/guild/management/guild-profile.html:27；定位=#logo
- name；input；liveshow-proto/prototype/pages/guild/management/guild-profile.html:34；定位=#name
- 专注音乐、聊天和才艺主播运营，提供培训及活动支持。；textarea；liveshow-proto/prototype/pages/guild/management/guild-profile.html:40；定位=#intro
- 保存资料；button；liveshow-proto/prototype/pages/guild/management/guild-profile.html:43；定位=#save

### 入口证据：账号设置

{"端名":"公会App","模块":"公会管理","页面名称":"账号设置","页面路径":"liveshow-proto/prototype/pages/guild/management/guild-settings.html","视图":[{"页面标识":"guild-settings.html","页面名称":"账号设置","角色":"公会长","父页面":"guild-settings.html","状态":null}]}
- ‹；a；liveshow-proto/prototype/pages/guild/management/guild-settings.html:21；定位=a:source-17
- 修改密码›；a；liveshow-proto/prototype/pages/guild/management/guild-settings.html:31；定位=a:source-26
- 语言；button；liveshow-proto/prototype/pages/guild/management/guild-settings.html:33；定位=#language
- 退出登录；button；liveshow-proto/prototype/pages/guild/management/guild-settings.html:37；定位=#logout
- 关闭；button；liveshow-proto/prototype/pages/guild/management/guild-settings.html:52；定位=#languageSheetClose
- 中文；button；liveshow-proto/prototype/pages/guild/management/guild-settings.html:62；定位=[data-language="zh"]
- English；button；liveshow-proto/prototype/pages/guild/management/guild-settings.html:65；定位=[data-language="en"]
- Bahasa Indonesia；button；liveshow-proto/prototype/pages/guild/management/guild-settings.html:68；定位=[data-language="id"]
- Bahasa Melayu；button；liveshow-proto/prototype/pages/guild/management/guild-settings.html:71；定位=[data-language="ms"]
- 取消；button；liveshow-proto/prototype/pages/guild/management/guild-settings.html:82；定位=#logoutCancel
- 退出登录；button；liveshow-proto/prototype/pages/guild/management/guild-settings.html:83；定位=#logoutSubmit

### 入口证据：修改密码

{"端名":"公会App","模块":"公会管理","页面名称":"修改密码","页面路径":"liveshow-proto/prototype/pages/guild/management/guild-password.html","视图":[{"页面标识":"guild-password.html","页面名称":"修改密码","角色":"公会长","父页面":"guild-password.html","状态":null}]}
- 返回账号设置；a；liveshow-proto/prototype/pages/guild/management/guild-password.html:21；定位=[aria-label="返回账号设置"]
- 输入当前密码；input；liveshow-proto/prototype/pages/guild/management/guild-password.html:33；定位=#currentPassword
- 至少 8 位；input；liveshow-proto/prototype/pages/guild/management/guild-password.html:41；定位=#newPassword
- 再次输入新密码；input；liveshow-proto/prototype/pages/guild/management/guild-password.html:50；定位=#confirmPassword
- 确认修改；button；liveshow-proto/prototype/pages/guild/management/guild-password.html:60；定位=#passwordSubmit

### 入口证据：公会业绩

{"端名":"公会App","模块":"数据与收益","页面名称":"公会业绩","页面路径":"liveshow-proto/prototype/pages/guild/data/guild-income.html","视图":[{"页面标识":"guild-income.html","页面名称":"公会业绩","角色":"公会长","父页面":"guild-income.html","状态":null}]}
- 返回首页；a；liveshow-proto/prototype/pages/guild/data/guild-income.html:26；定位=[aria-label="返回首页"]
- 日数据；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:35；定位=[data-mode="day"]
- 月数据；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:44；定位=[data-mode="month"]
- ⌄；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:55；定位=#rangePickerButton
- ⌄；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:66；定位=#shortcutPicker
- 本月；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:82；定位=[data-range-shortcut="thisMonth"]
- 上月；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:89；定位=[data-range-shortcut="lastMonth"]
- 本周；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:96；定位=[data-range-shortcut="thisWeek"]
- 上周；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:103；定位=[data-range-shortcut="lastWeek"]
- 自定义；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:110；定位=[data-range-shortcut="custom"]
- ⌄；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:125；定位=#monthRangePickerButton
- ⌄；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:136；定位=#monthShortcutPicker
- 近半年；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:152；定位=[data-month-shortcut="halfYear"]
- 近一年；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:159；定位=[data-month-shortcut="oneYear"]
- 自定义；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:166；定位=[data-month-shortcut="custom"]
- 取消；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:252；定位=#rangeSheetCancel
- 确定；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:254；定位=#rangeSheetConfirm
- 上一个月；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:260；定位=#calendarPrev
- 下一个月；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:263；定位=#calendarNext
- 取消；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:289；定位=#monthRangeSheetCancel
- 确定；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:291；定位=#monthRangeSheetConfirm
- 上一年；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:297；定位=#monthCalendarPrev
- 下一年；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:300；定位=#monthCalendarNext
- ${displayDate(day.date)} ${number(day.sessions)} ${number(day.effectiveHosts)} ${coin(day.coins)} ›；a；liveshow-proto/prototype/pages/guild/data/guild-income.html:589；定位=a:source-0
- ${monthShortLabel(row.month)} ${coin(row.coins)} ${number(row.startedHosts)}；a；liveshow-proto/prototype/pages/guild/data/guild-income.html:607；定位=a:source-0
- ${metric.label} ${metric.format(metric.value)}；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:703；定位=[data-metric="${metric.key}"][aria-label="${metric.label} ${metric.format(metric.value)}"]
- ${index + 1}；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:902；定位=[data-date="${date}"]
- ${index + 1}月；button；liveshow-proto/prototype/pages/guild/data/guild-income.html:959；定位=[data-month="${month}"]

### 入口证据：每日

{"端名":"公会App","模块":"数据与收益","页面名称":"每日","页面路径":"liveshow-proto/prototype/pages/guild/data/guild-income-day-detail.html","视图":[{"页面标识":"guild-income-day-detail.html","页面名称":"每日","角色":"公会长","父页面":"guild-income-day-detail.html","状态":null}]}
- 返回经营数据；a；liveshow-proto/prototype/pages/guild/data/guild-income-day-detail.html:26；定位=#backLink
- 历史；a；liveshow-proto/prototype/pages/guild/data/guild-income-day-detail.html:34；定位=#incomeDataLink
- ${host.avatar} ${host.name}${host.id} · ${level} ${started ?；a；liveshow-proto/prototype/pages/guild/data/guild-income-day-detail.html:138；定位=a:source-0

### 入口证据：直播记录

{"端名":"公会App","模块":"数据与收益","页面名称":"直播记录","页面路径":"liveshow-proto/prototype/pages/guild/data/guild-host-data.html","视图":[{"页面标识":"guild-host-data.html","页面名称":"直播记录","角色":"公会长","父页面":"guild-host-data.html","状态":null}]}
- 返回；a；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:26；定位=#backLink
- hostSwitchLink；a；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:42；定位=#hostSwitchLink
- ⌄；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:45；定位=#rangePickerButton
- ⌄；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:53；定位=#shortcutPicker
- 今日；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:69；定位=[data-range-shortcut="today"]
- 昨日；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:76；定位=[data-range-shortcut="yesterday"]
- 本周；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:83；定位=[data-range-shortcut="thisWeek"]
- 上周；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:90；定位=[data-range-shortcut="lastWeek"]
- 本月；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:97；定位=[data-range-shortcut="thisMonth"]
- 上月；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:104；定位=[data-range-shortcut="lastMonth"]
- 自定义；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:111；定位=[data-range-shortcut="custom"]
- 取消；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:139；定位=#rangeSheetCancel
- 确定；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:141；定位=#rangeSheetConfirm
- 上一个月；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:147；定位=#calendarPrev
- 下一个月；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:150；定位=#calendarNext
- 查看${session.theme}直播场次详情，${startedAt}；a；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:449；定位=[aria-label="查看${session.theme}直播场次详情，${startedAt}"]
- ${index + 1}；button；liveshow-proto/prototype/pages/guild/data/guild-host-data.html:544；定位=[data-date="${date}"]

### 入口证据：直播场次详情

{"端名":"公会App","模块":"数据与收益","页面名称":"直播场次详情","页面路径":"liveshow-proto/prototype/pages/guild/data/guild-live-gift-detail.html","视图":[{"页面标识":"guild-live-gift-detail.html","页面名称":"直播场次详情","角色":"公会长","父页面":"guild-live-gift-detail.html","状态":null}]}
- 返回直播记录；a；liveshow-proto/prototype/pages/guild/data/guild-live-gift-detail.html:26；定位=#backLink
- 关闭；button；liveshow-proto/prototype/pages/guild/data/guild-live-gift-detail.html:60；定位=#closeGiftDetail
- 查看${record.giftName || record.name}送礼详情；button；liveshow-proto/prototype/pages/guild/data/guild-live-gift-detail.html:188；定位=[data-gift-id="${record.id}"][aria-label="查看${record.giftName || record.name}送礼详情"]

### 入口证据：违规记录

{"端名":"公会App","模块":"数据与收益","页面名称":"违规记录","页面路径":"liveshow-proto/prototype/pages/guild/data/guild-all-violations.html","视图":[{"页面标识":"guild-all-violations.html","页面名称":"违规记录","角色":"公会长","父页面":"guild-all-violations.html","状态":null}]}
- 返回；a；liveshow-proto/prototype/pages/guild/data/guild-all-violations.html:26；定位=#backLink
- 直播间违规⌄；button；liveshow-proto/prototype/pages/guild/data/guild-all-violations.html:38；定位=#violationScopePicker
- 直播间违规；button；liveshow-proto/prototype/pages/guild/data/guild-all-violations.html:55；定位=[data-violation-scope="live"]
- 账号违规；button；liveshow-proto/prototype/pages/guild/data/guild-all-violations.html:64；定位=[data-violation-scope="account"]
- hostPicker；a；liveshow-proto/prototype/pages/guild/data/guild-all-violations.html:74；定位=#hostPicker
- ⌄；button；liveshow-proto/prototype/pages/guild/data/guild-all-violations.html:79；定位=#rangePickerButton
- 取消；button；liveshow-proto/prototype/pages/guild/data/guild-all-violations.html:109；定位=#rangeSheetCancel
- 确定；button；liveshow-proto/prototype/pages/guild/data/guild-all-violations.html:111；定位=#rangeSheetConfirm
- 上一个月；button；liveshow-proto/prototype/pages/guild/data/guild-all-violations.html:117；定位=#calendarPrev
- 下一个月；button；liveshow-proto/prototype/pages/guild/data/guild-all-violations.html:120；定位=#calendarNext

### 入口证据：选择主播（多选）

{"端名":"公会App","模块":"数据与收益","页面名称":"选择主播（多选）","页面路径":"liveshow-proto/prototype/pages/guild/data/guild-violation-host-select.html","视图":[{"页面标识":"guild-violation-host-select.html","页面名称":"选择主播","角色":"公会长","父页面":"guild-violation-host-select.html","状态":null}]}
- 返回违规记录；a；liveshow-proto/prototype/pages/guild/data/guild-violation-host-select.html:22；定位=#backLink
- 搜索主播昵称或 ID；input；liveshow-proto/prototype/pages/guild/data/guild-violation-host-select.html:35；定位=#hostSearch
- 全选主播；button；liveshow-proto/prototype/pages/guild/data/guild-violation-host-select.html:43；定位=#selectAllButton
- ${host.avatar}${host.name}${host.id}${selected ? "✓" : ""}；button；liveshow-proto/prototype/pages/guild/data/guild-violation-host-select.html:135；定位=[data-id="${host.id}"]

## 当前原型说明补充

来源：liveshow-proto/prototype/Luma Live-原型说明.md。逐字保留当前页面说明；与系统概要的相同规则冲突时以概要为准，其他真实规则冲突继续局部复核，不按文件日期取舍。

| 页面 | 文件 | 要点 |
| --- | --- | --- |
| 首页 | `pages/guild/home/guild-home.html` | 公会概览及全部功能入口；无底部导航。 |
| 入会审核 | `pages/guild/approval/guild-join-review.html` | 公会审核、平台终审状态及申请详情。 |
| 退会审核 | `pages/guild/approval/guild-leave-review.html` | 退会校验、申请详情及通过、驳回。 |
| 主播列表 | `pages/guild/people/guild-member-list.html` | 主播搜索、在会与已退会筛选及详情。 |
| 主播业绩 | `pages/guild/people/guild-host-list.html` | 日期范围、在职/离职查询及详情。 |
| 新建运营消息 | `pages/guild/operations/guild-message-compose.html` | 向全体主播或一位指定主播发送消息。 |
| 选择主播 | `pages/guild/operations/guild-host-select.html` | 搜索并单选一位主播，完成后返回新建页。 |
| 运营账号 | `pages/guild/operations/guild-operation-accounts.html` | 展示公会额度汇总、账户余额、本月消费及账号列表。 |
| 创建运营账号 | `pages/guild/operations/guild-operation-account-compose.html` | 上传头像并填写账号资料，可初始发放金币。 |
| 运营账号主页 | `pages/guild/operations/guild-operation-account-detail.html` | 展示账号数据、消费列表，并支持启禁用和发放金币。 |
| 送礼记录 | `pages/guild/operations/guild-operation-gift-records.html` | 按运营账号和日期范围查询送礼记录及详情。 |
| 每日经营详情 | `pages/guild/data/guild-income-day-detail.html` | 展示当日公会收益、主播开播概况并进入主播数据。 |
| 违规记录 | `pages/guild/data/guild-all-violations.html` | 按主播查看直播间违规记录。 |
| 选择主播（多选） | `pages/guild/data/guild-violation-host-select.html` | 为违规记录和直播记录选择筛选主播。 |
| 修改密码 | `pages/guild/management/guild-password.html` | 校验并修改公会账号密码。 |
