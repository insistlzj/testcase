# 用户App 当前原型需求清单

来源策略：系统概要优先，当前原型及批注补充。示例数值、校对状态切换和实现代码不单独定义验收规则。


## live-plaza.html / 首页

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/live-plaza.html；执行视角：用户。

[当前批注原文] 用户浏览直播列表，筛选内容并进入直播间。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 字段 → 第 2.2 项。

[当前批注原文] | 直播卡片 | 展示本场封面、主题、主播、分类和本场直播间访问次数。访问次数 = 非运营账号本场成功进入直播间的访问事件总数；同一用户重复进入重复累计，列表曝光、密码校验失败、购票失败等未进入行为不计入。场次开始时从 0 累计，结束后固化。 |

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 字段 → 第 2.3 项。

[当前批注原文] | 房型 | 普通房无准入标识；门票房展示金币价格；密码房展示密码准入提示。 |

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 字段 → 第 2.4 项。

[当前批注原文] | 关注主播 | 仅展示当前用户已关注且正在直播的主播。 |

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 字段 → 第 2.5 项。

[当前批注原文] | Banner | 内容、排序、跳转和有效期由平台配置。 |

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 字段 → 第 2.6 项。

[当前批注原文] | 通知说明弹窗 | 标题“开启通知”；正文“开启后，你可以及时收到关注主播开播、互动消息及平台公告。”；按钮“暂不开启、开启通知”。 |

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 字段 → 第 2.7 项。

[当前批注原文] | 系统授权弹窗 | 模拟手机系统通知授权，按钮“不允许、允许”。 |

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 游客可查看主播榜、贡献榜和不同分类下的主播，并可进入福利页、邀请好友页。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 游客点击直播间、搜索、消息、我的或其他账号动作时不执行原操作，直接跳转登录页。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 热门排序权重、直播分类和运营 Banner 由后台配置。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 关注区仅展示已关注且正在直播的主播；无符合数据时隐藏。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 门票房购票后本场可重复进入；直播结束或被主播踢出后失效，购票写入消费明细。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. “在广场展示”只控制密码房是否出现在首页热门区域，不参与准入校验；粉丝团成员限制按独立规则执行。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 业务规则 → 第 3.6 项。

[当前批注原文] 7. 密码房校验正确后进入；校验失败时保留当前页面并提示重试。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 业务规则 → 第 3.7 项。

[当前批注原文] 8. 登录成功后首次进入首页显示通知授权说明；选择开启或暂不开启后均不在后续登录中重复展示。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 业务规则 → 第 3.8 项。

[当前批注原文] 1. 点击搜索 -> 进入搜索页。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 切换热门或新人、选择分类 -> 刷新当前直播列表。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 进房演示固定为：Ayu 显示拉黑或踢出拦截，Intan 显示门票拦截；每次点击 Lala 时，密码房拦截和非粉丝团成员拦截交替显示；其他直播卡片直接进入。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 通知说明点击开启通知 -> 模拟系统通知授权弹窗；点击暂不开启 -> 仅关闭说明，不请求系统权限。

来源：liveshow-proto/prototype/annotations/user.js → live-plaza.html → 交互 → 第 4.4 项。

- 搜索；button；[aria-label="搜索"]

- 主播榜；button；button:source-24

- 贡献榜；button；button:source-25

- 热门；button；[data-tab="hot"]

- 新人；button；[data-tab="new"]

- 暂不开启；button；#notificationLater

- 开启通知；button；#notificationEnable

- 不允许；button；#permissionDeny

- 允许；button；#permissionAllow

- ⌂首页；a；a:source-47

- ♧福利；a；#welfareTab

- ◌消息；a；[data-guest-protected]

- ♙我的；a；[data-guest-protected]

- ${x}；button；button:source-0


## host-ranking.html / 主播榜

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/host-ranking.html；执行视角：用户。

[当前批注原文] 用户查看平台主播收礼排名。

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 字段 → 第 2.2 项。

[当前批注原文] | 周期 | 按平台业务时区计算：当日从当天 00:00 开始，本周从周一 00:00 开始，本月从每月 1 日 00:00 开始。 |

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 字段 → 第 2.3 项。

[当前批注原文] | 排名 | 依次按收礼值、主播等级、财富等级从高到低排序，仍相同时按主播 ID 数字部分从小到大排序；不设并列名次。 |

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 字段 → 第 2.4 项。

[当前批注原文] | 榜单数量 | 当日、本周、本月均最多显示前 30 名；第 30 名与第 31 名收礼值相同时，继续按排名规则确定顺序。 |

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 字段 → 第 2.5 项。

[当前批注原文] | 主播 | 展示头像、昵称、主播等级和当前开播状态。 |

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 字段 → 第 2.6 项。

[当前批注原文] | 收礼值 | 收礼值 = 周期内主播成功收到的非虚拟金币礼物单价 × 数量之和。幸运礼物按送出礼物价值计算，返奖不冲减收礼值；虚拟金币赠礼不计入主播榜。 |

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 主播等级或财富等级缺失时按 0 级参与排序；排名按完整排序结果连续编号。

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 运营账号不进入任何榜单或排行；主播榜按收礼主播汇总，统计前过滤虚拟金币赠礼，不计入收礼值和排名。

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 账号注销后保留历史数值，名称显示“账号已注销”，且不能进入主页。

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 数据范围：所选当日、本周或本月的主播收礼汇总，按字段表中的排名规则最多展示前 30 名。

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 业务规则 → 第 3.4 项。

[当前批注原文] 1. 切换周期 -> 同步更新前三名、列表排名和收礼值。

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 已登录用户点击主播 -> 进入该主播主页；游客点击 -> 直接跳转登录页。

来源：liveshow-proto/prototype/annotations/user.js → host-ranking.html → 交互 → 第 4.2 项。

- ‹；button；button:source-17

- 当日；button；[data-period="day"]

- 本周；button；[data-period="week"]

- 本月；button；[data-period="month"]

- ${host.avatar}${host.rank}${host.name}◆ ${host.received}；a；a:source-0

- ${host.rank}${host.avatar}${host.name}${host.level}◆${host.received}；a；a:source-0


## contribution-ranking.html / 贡献榜

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/contribution-ranking.html；执行视角：用户。

[当前批注原文] 用户查看平台用户送礼贡献排名。

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 字段 → 第 2.2 项。

[当前批注原文] | 周期 | 按平台业务时区计算：当日从当天 00:00 开始，本周从周一 00:00 开始，本月从每月 1 日 00:00 开始。 |

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 字段 → 第 2.3 项。

[当前批注原文] | 排名 | 依次按贡献值、财富等级从高到低排序，仍相同时按用户 ID 数字部分从小到大排序；不设并列名次。 |

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 字段 → 第 2.4 项。

[当前批注原文] | 榜单数量 | 当日、本周、本月均显示前 30 名；第 30 名与第 31 名贡献值相同时，继续按排名规则确定顺序。 |

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 字段 → 第 2.5 项。

[当前批注原文] | 统计对象 | 仅统计非运营账号；运营账号不进入任何榜单或排行。 |

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 字段 → 第 2.6 项。

[当前批注原文] | 用户 | 展示头像、昵称和财富等级。 |

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 字段 → 第 2.7 项。

[当前批注原文] | 贡献值 | 贡献值 = 周期内非运营账号成功送出的各礼物单价 × 数量之和。幸运礼物按送出礼物价值计算，返奖不冲减贡献值；运营账号及其虚拟金币赠礼不计入贡献榜。 |

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 财富等级最低为 1 级；排名按完整排序结果连续编号。

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 贡献榜按送礼用户汇总；运营账号不进入任何榜单或排行，统计前过滤运营账号及其贡献数据。

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 账号注销后保留历史数值，名称显示“账号已注销”，且不能进入主页。

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 数据范围：所选当日、本周或本月的用户送礼汇总，按字段表中的排名规则展示前 30 名。

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 业务规则 → 第 3.4 项。

[当前批注原文] 1. 切换周期 -> 同步更新前三名、列表排名和贡献值。

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 已登录用户点击用户 -> 进入该用户主页；游客点击 -> 直接跳转登录页。

来源：liveshow-proto/prototype/annotations/user.js → contribution-ranking.html → 交互 → 第 4.2 项。

- ‹；button；button:source-17

- 当日；button；[data-period="day"]

- 本周；button；[data-period="week"]

- 本月；button；[data-period="month"]

- ${user.avatar}${user.rank}${user.name}◆ ${user.contribution}；a；a:source-0

- ${user.rank}${user.avatar}${user.name}${user.wealthLevel}◆${user.contribution}；a；a:source-0


## search.html / 搜索

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/search.html；执行视角：用户。

[当前批注原文] 用户按昵称、用户 ID 或房间号查找账号。

来源：liveshow-proto/prototype/annotations/user.js → search.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → search.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → search.html → 字段 → 第 2.2 项。

[当前批注原文] | 搜索关键词 | 必填，去除首尾空格后不能为空；支持房间号、用户 ID 或用户昵称。 |

来源：liveshow-proto/prototype/annotations/user.js → search.html → 字段 → 第 2.3 项。

[当前批注原文] | 搜索历史 | 展示当前用户最近使用的搜索词，按最近使用倒序，去重后最多保留 10 条；不展示热门搜索词。 |

来源：liveshow-proto/prototype/annotations/user.js → search.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 搜索历史仅保存在当前用户侧，不随账号跨设备同步。

来源：liveshow-proto/prototype/annotations/user.js → search.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 提交关键词后写入搜索历史；相同关键词移到首位，不重复新增；超过 10 条时删除最早一条。

来源：liveshow-proto/prototype/annotations/user.js → search.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 数据范围：仅当前用户的搜索历史；按最近使用时间倒序、去重后最多 10 条。

来源：liveshow-proto/prototype/annotations/user.js → search.html → 业务规则 → 第 3.3 项。

[当前批注原文] 1. 进入页面 -> 自动聚焦搜索框。

来源：liveshow-proto/prototype/annotations/user.js → search.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 关键词为空 -> 提示输入，不进入搜索结果页。

来源：liveshow-proto/prototype/annotations/user.js → search.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 提交关键词或点击历史词 -> 写入最近使用记录并进入搜索结果页。

来源：liveshow-proto/prototype/annotations/user.js → search.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 点击历史词右侧删除 -> 仅删除该条；点击清空全部 -> 删除全部搜索历史并显示空状态。

来源：liveshow-proto/prototype/annotations/user.js → search.html → 交互 → 第 4.4 项。

- 返回首页；button；#back

- 搜索房间号、用户 ID 或昵称；input；#keyword

- 搜索；button；button:source-23

- 清空全部；button；#clearHistory


## search-results.html / 搜索结果

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/search-results.html；执行视角：用户。

[当前批注原文] 用户查看当前关键词匹配的账号。

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 字段 → 第 2.2 项。

[当前批注原文] | 搜索关键词 | 回填来源页关键词；去除首尾空格后不能为空。 |

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 字段 → 第 2.3 项。

[当前批注原文] | 用户头像、昵称 | 展示匹配账号的当前资料。 |

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 字段 → 第 2.4 项。

[当前批注原文] | 房间号 | 账号有主播身份时显示房间号，非主播不显示。 |

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 无匹配结果时保留搜索框并展示空状态。

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 按账号搜索，每个匹配账号展示一条结果；有主播身份且正在直播时显示「直播中」标记，未开播主播及非主播账号均不显示。

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 排序：精确匹配、前缀匹配、模糊匹配依次优先；同级按用户 ID 升序。

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 业务规则 → 第 3.3 项。

[当前批注原文] 1. 点击直播中的结果 -> 进入直播间。

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 点击未开播账号 -> 有主播身份进入主播主页，非主播进入用户主页。

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 修改关键词并提交 -> 刷新搜索结果。

来源：liveshow-proto/prototype/annotations/user.js → search-results.html → 交互 → 第 4.3 项。

- 返回搜索；button；#back

- 搜索房间号、用户 ID 或昵称；input；#keyword

- 搜索；button；button:source-23

- 关闭资料卡；button；#closeManagerProfile

- 取消；button；#cancelManagerProfile

- 设为房管；button；#confirmManager

- 查看 ${item.name} 的资料卡；button；[data-manager-id="${item.id}"][aria-label="查看 ${item.name} 的资料卡"]

- 查看资料；button；[data-manager-id="${item.id}"]

- 直播中；button；[data-live-target="${liveTarget}"]

- 进入${isLive ? ；button；[aria-label="进入${isLive ? "][data-avatar-target="${avatarTarget}"]


## welfare-center.html / 充值福利

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/welfare-center.html；执行视角：用户。

[当前批注原文] 用户进入邀请好友、充值福利，并在每日签到和任务中心手动领取金币奖励。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 字段 → 第 2.2 项。

[当前批注原文] | 邀请好友 | 展示每成功邀请 1 人奖励 10 金币的入口；点击进入邀请好友页。 |

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 字段 → 第 2.3 项。

[当前批注原文] | 充值福利 | 展示当前活动配置的充值赠送金币提示；点击进入充值页。 |

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 字段 → 第 2.4 项。

[当前批注原文] | 连续签到天数 | 展示当前账号连续手动签到成功的天数；仅登录不增加该数值。 |

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 字段 → 第 2.5 项。

[当前批注原文] | 签到进度 | 按连续签到周期展示已签到日、今日和后续签到日；每个日期同时展示对应金币奖励。 |

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 字段 → 第 2.6 项。

[当前批注原文] | 签到操作状态 | 今日未签到时显示「签到」；领取成功后显示「已签到」并禁用。 |

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 字段 → 第 2.7 项。

[当前批注原文] | 任务项 | 展示后台配置的任务名称、当前进度、目标值、金币奖励和领取状态。 |

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 字段 → 第 2.8 项。

[当前批注原文] | 任务操作状态 | 未完成显示去完成或不可领取提示；完成后显示领取；领取成功后显示已领取。 |

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 字段 → 第 2.9 项。

[当前批注原文] 1. 点击卡片进入「邀请好友」P009。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 邀请好友 → 第 3.1 项。

[当前批注原文] 2. 卡片「+10」表示每成功邀请 1 位新用户奖励 10 金币；目前为开发预设，暂无后台邀请奖励配置。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 邀请好友 → 第 3.2 项。

[当前批注原文] 1. 点击卡片进入充值页。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 充值福利 → 第 4.1 项。

[当前批注原文] 2. 卡片「+10金币」取套餐中赠送金币最多的数值。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 充值福利 → 第 4.2 项。

[当前批注原文] 1. 每日签到、观看直播、送出礼物、分享直播间为后台固定任务；后台配置四语名称、启停状态、达成条件和金币奖励。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 配置来源 → 第 5.1 项。

[当前批注原文] 2. 用户动作、统计维度和任务周期由系统固定；每日签到无周期，其余三个任务每日刷新进度。签到关闭后保留签到区域并禁用按钮，其余任务关闭后立即隐藏。奖励仅为金币，不自动发放。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 配置来源 → 第 5.2 项。

[当前批注原文] 3. 同一任务至少配置一个条件，添加数量不限；条件为不可重复的正整数，每个条件对应大于 0 的整数金币奖励。签到天数必须从第 1 天开始连续配置。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 配置来源 → 第 5.3 项。

[当前批注原文] 1. 对应后台「登录 App → 连续登录天数」，按「连续第 n 天」配置金币奖励；连续天数以手动签到成功为准，仅登录不计为签到。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 每日签到 → 第 6.1 项。

[当前批注原文] 2. 页面展示连续天数、已签到日、今天及后续奖励。当前原型演示已连续签到 3 天，今天领取 30 金币，第 7 天展示 +60；示例金额不代表固定业务配置。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 每日签到 → 第 6.2 项。

[当前批注原文] 3. 点击「签到」成功后才计入连续天数并领取当日金币；提示到账，按钮变为「已签到」并禁用，同一账号同一日不可重复领取。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 每日签到 → 第 6.3 项。

[当前批注原文] 4. 当日未手动签到即断签，即使已登录也拿不到当日奖励；次日登录后须重新手动签到，连续天数及奖励从第 1 天重算。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 每日签到 → 第 6.4 项。

[当前批注原文] 5. 超过后台配置的最高连续天数 n 后，第 n+1 天及以后每天签到均领取第 n 天的奖励，直至断签；不自动循环。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 每日签到 → 第 6.5 项。

[当前批注原文] 6. 例如仅配置第 1 天 +20、第 2 天 +30，则连续第 3 天起每天签到均领取 +30；断签后重新签到按第 1 天领取 +20。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 每日签到 → 第 6.6 项。

[当前批注原文] 7. 签到关闭时按钮禁用，点击提示“暂无法签到”；关闭期间暂停累计且不视为断签，重新开启后继续累计原签到天数。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 每日签到 → 第 6.7 项。

[当前批注原文] 8. 签到日及任务刷新统一按平台业务时区的服务端日期判断，不随设备时区改变；签到与其他奖励同时到账时分别留流水，同一签到日只发一次。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 每日签到 → 第 6.8 项。

[当前批注原文] 1. 固定展示观看直播、送出礼物、分享直播间三个任务；标题显示后台配置的当前语言任务名称，目标值单独显示，并展示当前进度、金币奖励和领取状态。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 任务中心 → 第 7.1 项。

[当前批注原文] 2. 三个任务均按自然日累计，次日进度归零。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 任务中心 → 第 7.2 项。

[当前批注原文] 3. 同一任务按条件数值升序，每次只展示下一个尚未完成的条件；当前条件达成但未领取时继续展示，领取后展示下一个条件。全部条件完成并领取后显示“今日已完成”。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 任务中心 → 第 7.3 项。

[当前批注原文] 4. 任务关闭后立即隐藏，关闭前已达成但未领取的奖励不再可领取，也不补发。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 任务中心 → 第 7.4 项。

[当前批注原文] 5. 每日任务按当天生效的条件和奖励生成实例，跨日未领取的旧实例失效，不按新条件重算；关闭与领取同时发生时，以服务端先成功的操作为准。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 任务中心 → 第 7.5 项。

[当前批注原文] 6. 复制链接成功、保存分享图片成功或系统分享返回发送成功才计入分享任务；仅打开分享面板、取消或失败不计。观看时段、成功送礼记录和有效分享行为各自去重，同一行为重复回传只计一次。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 任务中心 → 第 7.6 项。

[当前批注原文] 1. 领取时按已确认的进度校验；进度尚未写入则提示稍后重试，不发奖励。领取成功一次更新实例状态、余额及流水；失败时不改为已领取，提示并允许重试。超时先查原领取记录，重复点击只返回原结果。关闭先完成则拒绝领取，领取先完成则保留到账结果。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 任务中心领取 → 第 8.1 项。

[当前批注原文] 2. 当前 P012：观看任务未完成时点击奖励提示「任务尚未完成」；分享入口提示前往直播间分享；已达成的赠礼任务点击奖励后显示「已领取」。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 任务中心领取 → 第 8.2 项。

[当前批注原文] 3. 原型以 Toast 代替前往观看或分享的业务动作，仅模拟当前页领取状态；不实际发币、不持久化。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 任务中心领取 → 第 8.3 项。

[当前批注原文] 4. 游客可浏览并进入邀请好友页；签到、领奖和充值操作跳转登录。运营账号不参与签到、任务及领奖，不展示相关入口。

来源：liveshow-proto/prototype/annotations/user.js → welfare-center.html → 任务中心领取 → 第 8.4 项。

- 邀请好友+ ◎ 10；a；#inviteEntry

- 充值福利+◆ 30；button；button:source-20

- 签到 ◎ 30；button；#signButton

- 20；button；button:source-52

- 10；button；#taskClaimButton

- 15；button；button:source-70

- ⌂首页；a；#homeTab

- ♧福利；a；a:source-75

- ◌消息；a；[data-guest-protected]

- ♙我的；a；[data-guest-protected]


## all-tasks.html / 全部任务

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/all-tasks.html；执行视角：用户。

[当前批注原文] 用户查看充值福利页入口中的三项任务。

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 字段 → 第 2.2 项。

[当前批注原文] | 任务范围 | 仅展示观看直播 30 分钟、送出任意 1 个礼物、分享 1 个直播间。 |

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 字段 → 第 2.3 项。

[当前批注原文] | 任务进度 | 展示当前值、目标值和完成状态。 |

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 字段 → 第 2.4 项。

[当前批注原文] | 奖励 | 展示任务完成后可领取的金币数量。 |

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 字段 → 第 2.5 项。

[当前批注原文] | 操作状态 | 包括去完成、领取和已领取。 |

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 页面不展示任务统计和任务分类标题。

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 每个任务实例仅可领取一次，领取后生成对应资产流水。

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 运营账号不可进入本页、做任务或领取任务奖励。

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 数据范围：展示当前任务中心的观看直播、送礼和分享任务；按页面配置顺序排列。

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 业务规则 → 第 3.4 项。

[当前批注原文] 1. 点击去完成 -> 进入对应功能或提示前往路径。

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 点击领取 -> 发放奖励并切换为已领取；点击已领取 -> 不重复发放。

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 点击返回 -> 回到充值福利页。

来源：liveshow-proto/prototype/annotations/user.js → all-tasks.html → 交互 → 第 4.3 项。

- 返回充值福利；button；[aria-label="返回充值福利"]

- 去完成；button；[data-go="live"]

- 领取；button；[data-claim]

- 去完成；button；[data-go="share"]


## invite-friends.html / 邀请好友

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/invite-friends.html；执行视角：用户。

[当前批注原文] 用户邀请新用户，并查看邀请人数、奖励和邀请记录。

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 字段 → 第 2.2 项。

[当前批注原文] | 顶部图片 | 固定 UI 图片，无需后台配置。 |

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 字段 → 第 2.3 项。

[当前批注原文] | 已邀请好友 | 展示成功邀请的好友人数。 |

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 字段 → 第 2.4 项。

[当前批注原文] | 累计获得金币 | 展示邀请好友获得的金币合计。 |

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 字段 → 第 2.5 项。

[当前批注原文] | 邀请记录 | 展示受邀新用户昵称和注册成功日期。 |

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 受邀新用户通过邀请链接完成首次下载安装并注册成功，计为成功邀请；首次安装时确定该链接的邀请人。已有账号登录不计，同一新用户只计一次。

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 注册成功时向邀请人发放 10 金币并记一条流水；累计获得金币 = 成功邀请人数 × 10。10 金币是当前开发预设，暂无后台邀请奖励配置。

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 数据范围：当前账号成功邀请的新用户及对应奖励；邀请记录按注册成功时间倒序展示并分页。

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 正式产品的邀请链接引导下载安装；原型链接直达登录页，仅演示分享，不模拟安装归因。

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 业务规则 → 第 3.4 项。

[当前批注原文] 1. 切换奖励/邀请记录 -> 展示统计或记录列表。

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 邀请记录超过一页 -> 点击上一页/下一页翻页。

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 点击邀请好友 -> 打开复制链接、发送给好友和保存图片选项。

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 返回 -> 回进入时的福利中心或个人中心；直接打开时回福利中心。

来源：liveshow-proto/prototype/annotations/user.js → invite-friends.html → 交互 → 第 4.4 项。

- 返回；a；#backLink

- 邀请好友；button；#inviteButton

- 奖励；button；[data-tab="reward"]

- 邀请记录；button；[data-tab="record"]

- 上一页；button；#previousPage

- 下一页；button；#nextPage

- ⌁复制链接；button；[data-share="复制邀请链接"]

- ↗发送给好友；button；[data-share="发送邀请卡片"]

- ▣保存图片；button；[data-share="保存图片"]

- 取消；button；#shareCancel

- 关闭邀请海报；button；[data-close-poster][aria-label="关闭邀请海报"]

- 完成；button；[data-close-poster]


## message-center.html / 消息

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/message-center.html；执行视角：用户。

[当前批注原文] 用户查看系统通知、互动通知、开播提醒、私信和粉丝团会话，并进入对应消息页面。

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 字段 → 第 2.2 项。

[当前批注原文] | 会话 | 展示头像、名称、最后一条消息、最后消息时间和未读数。 |

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 字段 → 第 2.3 项。

[当前批注原文] | 排序 | 仅系统通知固定置顶；互动通知、开播提醒与私信按最后消息时间倒序，时间相同时按会话 ID 从大到小排序。 |

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 字段 → 第 2.4 项。

[当前批注原文] | 消息分类 | 消息页固定展示系统通知、互动通知、开播提醒；私信和粉丝团分别按会话展示。公会通知仅主播从主播中心进入。 |

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 仅系统通知固定置顶；互动通知、开播提醒与私信参与会话排序，粉丝群单独维护会话。

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 私信发送权限按关系状态校验：好友可发送；从未建立过好友关系时双方各自最多主动发送 3 条；曾为好友但当前已解除、好友申请处理中或存在拉黑关系时均不可发送。

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 粉丝群仅对有效团籍成员开放；团籍失效后移除对应会话权限。

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 删除好友后的会话展示按用户主页「视图-好友」规则执行。

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 数据范围：当前登录账号的私信和有效粉丝团会话；系统通知、互动通知、开播提醒使用独立入口。

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 排序：会话按最后消息时间倒序；时间相同按会话 ID 从大到小排序。

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 业务规则 → 第 3.6 项。

[当前批注原文] 进入通知列表或会话 -> 清除对应未读数；从粉丝团返回保留粉丝团页签；发送文字后更新会话摘要和时间。原型已读与摘要通过页面链接传递，不写入持久存储。

来源：liveshow-proto/prototype/annotations/user.js → message-center.html → 交互 → 第 4.1 项。

- 消息；button；[data-pane="chat"]

- 粉丝团；button；[data-pane="fans"]

- ♙；button；button:source-21

- ⌂首页；a；a:source-25

- ♧福利；a；a:source-27

- ◌消息；a；a:source-29

- ♙我的；a；a:source-31

- ${item.icon}${item.title}${item.preview}${clock(item.items[0].time)}${badge(count)}；a；a:source-0


## live-notifications.html / 开播提醒

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/live-notifications.html；执行视角：用户。

[当前批注原文] 用户查看已关注主播的开播提醒，并进入正在进行的直播。

来源：liveshow-proto/prototype/annotations/user.js → live-notifications.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-notifications.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-notifications.html → 字段 → 第 2.2 项。

[当前批注原文] | 开播记录 | 展示主播、直播标题和开播时间，按开播时间倒序。 |

来源：liveshow-proto/prototype/annotations/user.js → live-notifications.html → 字段 → 第 2.3 项。

[当前批注原文] | 直播状态 | 当前直播中或已结束；进入时按当前场次状态判断。 |

来源：liveshow-proto/prototype/annotations/user.js → live-notifications.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 主播开播时，仅向当时仍关注该主播且开启开播提醒的账号生成站内消息；系统通知权限不影响站内记录。

来源：liveshow-proto/prototype/annotations/user.js → live-notifications.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 开播提醒关闭后不再生成新的站内记录或站外推送；已经生成的历史记录保留。取关后不再接收该主播后续开播提醒。

来源：liveshow-proto/prototype/annotations/user.js → live-notifications.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 站外推送还须手机系统通知权限已开启；同一场直播只生成一条开播记录。

来源：liveshow-proto/prototype/annotations/user.js → live-notifications.html → 业务规则 → 第 3.3 项。

[当前批注原文] 点击直播中的记录 -> 按正常进房规则进入对应场次；直播已结束 -> 不进入过期场次，打开主播主页。

来源：liveshow-proto/prototype/annotations/user.js → live-notifications.html → 交互 → 第 4.1 项。

- 返回；a；#backLink


## system-notifications.html / 系统通知

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/system-notifications.html；执行视角：用户。

[当前批注原文] 用户查看平台发送的系统通知及账号、公会、主播相关处理结果。

来源：liveshow-proto/prototype/annotations/user.js → system-notifications.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → system-notifications.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → system-notifications.html → 字段 → 第 2.2 项。

[当前批注原文] | 通知类型 | 系统推送、入退会结果、举报处理结果和主播违规处置在同一列表按时间混排。 |

来源：liveshow-proto/prototype/annotations/user.js → system-notifications.html → 字段 → 第 2.3 项。

[当前批注原文] | 通知时间 | 按服务端生成时间倒序；时间相同时按通知 ID 从大到小排序。 |

来源：liveshow-proto/prototype/annotations/user.js → system-notifications.html → 字段 → 第 2.4 项。

[当前批注原文] | 已读状态 | 进入系统通知列表后记为已读，返回消息页时同步未读数。 |

来源：liveshow-proto/prototype/annotations/user.js → system-notifications.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 系统推送示例和举报人结果只读不跳转；入退会通知进入对应公会申请记录，主播警告直播中进入本场直播间，关播和关闭权限进入主播中心。通知不作为身份或权限的最终判断。

来源：liveshow-proto/prototype/annotations/user.js → system-notifications.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 数据范围：发送给当前账号的系统通知。

来源：liveshow-proto/prototype/annotations/user.js → system-notifications.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 排序：按通知生成时间倒序；时间相同按通知 ID 从大到小排序。

来源：liveshow-proto/prototype/annotations/user.js → system-notifications.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 公会初审或平台终审待审核的入会申请因公会停用失效、退会待审核因主播被移除失效时，通知用户状态及原因，并保留申请记录；被公会移除时保留历史关系。

来源：liveshow-proto/prototype/annotations/user.js → system-notifications.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 管理后台系统推送为目标账号生成一条站内系统通知；设备拒绝通知权限或站外推送失败，不影响该站内记录和已读状态。

来源：liveshow-proto/prototype/annotations/user.js → system-notifications.html → 业务规则 → 第 3.5 项。

- 返回；a；#backLink


## profile.html / 我的

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/profile.html；执行视角：用户。

[当前批注原文] 登录用户查看自己的资料、社交数量和金币余额，进入关系列表、充值、装扮、设置及主播相关功能。

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 字段 → 第 2.2 项。

[当前批注原文] | 用户资料 | 展示当前账号头像、昵称、用户 ID 和财富等级。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 字段 → 第 2.3 项。

[当前批注原文] | 勋章 | 最多佩戴 5 个；在昵称下方最多展示 5 个当前有效且已佩戴的勋章，不足 5 个不占位，没有可展示勋章时隐藏该区域。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 字段 → 第 2.4 项。

[当前批注原文] | 社交数据 | 粉丝数为当前仍关注我的账号数；关注数为我当前仍关注的账号数；好友数为当前有效好友数。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 字段 → 第 2.5 项。

[当前批注原文] | 金币余额 | 展示当前账号可用金币；负余额时不可消费。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 用户和主播共用同一账号、个人资料、社交关系和金币资产。

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 未获得主播身份时进入主播申请流程；获得主播身份后仍须校验直播权限才能开播。

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 业务规则 → 第 3.2 项。

[当前批注原文] 进入社交数据 -> 打开对应关系列表；点击好友数 -> 进入好友列表 P043；点击粉丝数 -> 进入粉丝列表 P045；进入主播中心 -> 按主播身份和权限展示申请或主播工具；充值 -> 进入充值流程。

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.1 项。

[当前批注原文] | 入口 | 功能说明 | 权限判断 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.2 项。

[当前批注原文] | --- | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.3 项。

[当前批注原文] | 编辑资料 | 修改头像、昵称等个人资料。 | 登录用户可用。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.4 项。

[当前批注原文] | 设置 | 管理账号、通知和隐私设置。 | 登录用户可用。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.5 项。

[当前批注原文] | 充值 | 进入充值流程购买金币。 | 登录用户可用；受支付渠道限制。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.6 项。

[当前批注原文] | 我的装扮 | 查看和佩戴头像框、聊天气泡、勋章。 | 普通用户可用；运营账号点击提示“运营账号无法操作”。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.7 项。

[当前批注原文] | 粉丝团 | 查看已加入的主播粉丝团。 | 登录用户可用。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.8 项。

[当前批注原文] | 邀请奖励 | 查看邀请规则并邀请好友。 | 登录用户可用。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.9 项。

[当前批注原文] | 开始直播 | 进入开播设置或主播申请流程。 | 已具备主播身份进入主播中心，否则进入申请流程，页面：申请成为主播 P014-1。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.10 项。

[当前批注原文] | 主播中心 | 查看主播数据和主播工具。 | 已具备主播身份进入主播中心，否则进入申请流程，页面：申请成为主播 P014-1。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.11 项。

[当前批注原文] | 公会中心 | 进入公会申请和关系页面。 | 登录用户可用；申请、管理操作按公会关系判断。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.12 项。

[当前批注原文] | 黑名单 | 查看和管理已拉黑账号。 | 登录用户可用。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.13 项。

[当前批注原文] | 联系客服 | 进入客服联系方式页面。 | 登录用户可用。 |

来源：liveshow-proto/prototype/annotations/user.js → profile.html → 交互 → 第 4.14 项。

- 编辑资料；button；button:source-19

- 设置；button；[aria-label="设置"]

- 查看我的关注；a；[aria-label="查看我的关注"]

- 查看粉丝列表；a；[aria-label="查看粉丝列表"]

- 查看好友列表；a；[aria-label="查看好友列表"]

- 充值；button；button:source-37

- ♧我的装扮；button；button:source-39

- ♡粉丝团；button；button:source-42

- ♢邀请奖励；a；a:source-45

- ◉开始直播；button；#roleStartButton

- ♙主播中心；button；#roleCenterButton

- ⌂公会中心；button；button:source-56

- 黑名单›；button；button:source-60

- 联系客服›；button；button:source-63

- ⌂首页；a；a:source-67

- ♧福利；a；a:source-69

- ◌消息；a；a:source-71

- ♙我的；a；a:source-73


## customer-service.html / 联系客服

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/customer-service.html；执行视角：用户。

[当前批注原文] 用户查看并复制平台官方客服联系方式。

来源：liveshow-proto/prototype/annotations/user.js → customer-service.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → customer-service.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → customer-service.html → 字段 → 第 2.2 项。

[当前批注原文] | WhatsApp | 展示运营配置的官方客服 WhatsApp 号码。 |

来源：liveshow-proto/prototype/annotations/user.js → customer-service.html → 字段 → 第 2.3 项。

[当前批注原文] | 官方客服邮箱 | 展示运营配置的官方客服邮箱。 |

来源：liveshow-proto/prototype/annotations/user.js → customer-service.html → 字段 → 第 2.4 项。

[当前批注原文] 联系方式由运营统一配置；配置变更后更新页面展示内容。

来源：liveshow-proto/prototype/annotations/user.js → customer-service.html → 业务规则 → 第 3.1 项。

[当前批注原文] 点击 WhatsApp 或官方客服邮箱 -> 复制对应内容，并提示“已复制”。

来源：liveshow-proto/prototype/annotations/user.js → customer-service.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- WhatsApp⧉；button；[data-copy="whatsapp"]

- 官方客服邮箱⧉；button；[data-copy="email"]


## follower-list.html / 粉丝列表

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/follower-list.html；执行视角：用户。

[当前批注原文] 用户浏览和搜索指定账号的粉丝或关注列表；从「我的」进入时展示自己的粉丝。

来源：liveshow-proto/prototype/annotations/user.js → follower-list.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → follower-list.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → follower-list.html → 字段 → 第 2.2 项。

[当前批注原文] | 搜索关键词 | 按用户名模糊筛选，忽略大小写；空值展示当前列表全部账号。 |

来源：liveshow-proto/prototype/annotations/user.js → follower-list.html → 字段 → 第 2.3 项。

[当前批注原文] | 账号头像 / 昵称 | 粉丝展示关注该账号的人；关注展示该账号关注的人。 |

来源：liveshow-proto/prototype/annotations/user.js → follower-list.html → 字段 → 第 2.4 项。

[当前批注原文] | 等级 | 展示该账号的财富等级。 |

来源：liveshow-proto/prototype/annotations/user.js → follower-list.html → 字段 → 第 2.5 项。

[当前批注原文] | 勋章 | 展示该账号当前显示的勋章。 |

来源：liveshow-proto/prototype/annotations/user.js → follower-list.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 列表归属当前查看账号；粉丝关系与好友关系分别维护，取消关注后从列表移除。

来源：liveshow-proto/prototype/annotations/user.js → follower-list.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 默认按关注时间倒序；搜索不改变结果的相对顺序。

来源：liveshow-proto/prototype/annotations/user.js → follower-list.html → 业务规则 → 第 3.2 项。

[当前批注原文] 输入用户名 -> 实时模糊筛选；无匹配时显示空态。点击账号行 -> 进入对应用户或主播主页；返回 -> 当前账号主页。

来源：liveshow-proto/prototype/annotations/user.js → follower-list.html → 交互 → 第 4.1 项。

- 返回；a；#backLink

- 搜索用户名；input；#search

- 进入 ${follower.name} 的${profileLabel}；a；[aria-label="进入 ${follower.name} 的${profileLabel}"]


## my-following.html / 我的关注

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/my-following.html；执行视角：用户。

[当前批注原文] 用户浏览已关注账号，查看主播开播状态，并进入主页或正在直播的房间。

来源：liveshow-proto/prototype/annotations/user.js → my-following.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → my-following.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → my-following.html → 字段 → 第 2.2 项。

[当前批注原文] | 搜索关键词 | 按用户名模糊筛选，忽略大小写；空值展示全部关注。 |

来源：liveshow-proto/prototype/annotations/user.js → my-following.html → 字段 → 第 2.3 项。

[当前批注原文] | 关注账号 | 展示头像、昵称及当前开播状态。 |

来源：liveshow-proto/prototype/annotations/user.js → my-following.html → 字段 → 第 2.4 项。

[当前批注原文] | 开播状态 | 关联当前有效直播场次，场次结束后立即更新。 |

来源：liveshow-proto/prototype/annotations/user.js → my-following.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 仅展示当前有效关注关系；取消关注或拉黑后立即移出。

来源：liveshow-proto/prototype/annotations/user.js → my-following.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 按关注时间倒序排列，最新关注排在最前。

来源：liveshow-proto/prototype/annotations/user.js → my-following.html → 业务规则 → 第 3.2 项。

[当前批注原文] 输入用户名 -> 实时模糊筛选；无匹配时显示空态。开播主播 -> 按房间准入规则进入直播间；点击头像 -> 进入对应主页。

来源：liveshow-proto/prototype/annotations/user.js → my-following.html → 交互 → 第 4.1 项。

- 返回；a；[aria-label="返回"]

- 搜索用户名；input；#search

- 进入 ${host.name} 的${host.isHost ? ；a；[aria-label="进入 ${host.name} 的${host.isHost ? "]

- ${host.name}${host.description}；a；a:source-4

- ${host.live ? "直播中" : "未开播"}；a；a:source-7


## my-decoration.html / 我的装扮

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/my-decoration.html；执行视角：用户。

[当前批注原文] 用户查看、购买和管理头像框、聊天气泡及勋章。

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 字段 → 第 2.2 项。

[当前批注原文] | 当前头像 / 勋章 | 展示当前账号头像及已佩戴勋章。 |

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 字段 → 第 2.3 项。

[当前批注原文] | 页面分类 | 已拥有、装扮商城。 |

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 字段 → 第 2.4 项。

[当前批注原文] | 已拥有分类 | 按头像框、聊天气泡、勋章三个 Tab 展示；卡片沿用各装扮原有展示样式，当前分类内每行展示 2 个道具。点击卡片直接佩戴或卸下，不跳转新页面。 |

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 字段 → 第 2.5 项。

[当前批注原文] | 勋章佩戴数量 | 勋章 Tab 显示“勋章数量/5”，如“勋章3/5”；列表下方不重复显示佩戴数量。 |

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 字段 → 第 2.6 项。

[当前批注原文] | 商城商品 | 展示装扮效果、名称、可佩戴期限值和金币价格；页面不显示期限字段名，限时格式为 DD/MM/YYYY-DD/MM/YYYY；已购买商品显示“已获得”。 |

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 道具可来自金币购买、任务、活动或平台发放；上下架只控制能否获得。

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 用户已持有道具可在后台配置的可佩戴期限内使用；结束日期为不限时，道具可永久佩戴。

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 有结束日期的道具过期后不可佩戴，并在用户端显示“已过期”。

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4、仅后台已上架的道具进入商城；

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 永久和限时道具已拥有后均不可重复购买；购买成功不可退款。

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 运营账号不能进入“我的装扮”。

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 业务规则 → 第 3.6 项。

[当前批注原文] 7. 头像框和聊天气泡同类最多佩戴 1 个，新佩戴会自动卸下旧道具；勋章最多同时佩戴 5 枚。已拥有列表按已佩戴、未佩戴、已失效排列，同一状态内按获得时间倒序排列。

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 业务规则 → 第 3.7 项。

[当前批注原文] 8. 升级获得的勋章进入「我的装扮-已拥有」；不自动替换已佩戴勋章，用户可手动佩戴。

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 业务规则 → 第 3.8 项。

[当前批注原文] 已拥有卡片 -> 直接佩戴或卸下并刷新状态，不跳转新页面；失效道具不可点击。勋章达到 5 枚后，需先卸下一枚。购买 -> 打开购买弹窗。金币充足时依次展示装扮预览、道具名称及期限、金币价格和操作按钮，不显示标题及分隔线，价格不显示字段名；按钮为“取消”和“购买”。购买成功 -> 弹窗显示“购买成功”及“继续购买”“去佩戴”按钮；继续购买关闭弹窗并停留商城，去佩戴返回“我的装扮-已拥有”并自动切换至对应装扮分类。金币不足时仅显示“金币余额（金币图标 + 当前余额）不足，请先充值”及“取消”“去充值”按钮，不显示装扮、价格和“金币不足”标题。原型演示时，点击未获得商品交替展示金币满足和不足状态；实际状态根据用户实时金币余额判断。

来源：liveshow-proto/prototype/annotations/user.js → my-decoration.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- 已拥有；button；[data-decoration-tab="owned"]

- 装扮商城；button；[data-decoration-tab="store"]

- 头像框；button；[data-owned-type="avatarFrame"]

- 聊天气泡；button；[data-owned-type="chatBubble"]

- 勋章3/5；button；#medalTab

- 头像框；button；[data-store-type="avatarFrame"]

- 聊天气泡；button；[data-store-type="chatBubble"]

- 勋章；button；[data-store-type="medal"]

- 关闭；button；[data-close-purchase][aria-label="关闭"]

- 取消；button；#purchaseSecondary

- 购买；button；#purchasePrimary

- ${visual}${item.name}${item.validity}${status}；button；[data-owned-id="${item.id}"]

- ${item.mark}${item.name}${item.validity}${status}；button；[data-product-id="${item.id}"]


## views/my-decoration/store.html / 装扮商城

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/my-decoration.html；执行视角：用户。

[当前批注原文] 商城按头像框、聊天气泡、勋章分类，展示名称、可佩戴期限和金币价格；已购买商品显示“已获得”。

来源：liveshow-proto/prototype/annotations/user.js → views/my-decoration/store.html → 字段 → 第 1.1 项。

[当前批注原文] 仅展示后台已上架的道具；已拥有商品不可重复购买。

来源：liveshow-proto/prototype/annotations/user.js → views/my-decoration/store.html → 业务 → 第 2.1 项。

- ‹；button；button:source-17

- 已拥有；button；[data-decoration-tab="owned"]

- 装扮商城；button；[data-decoration-tab="store"]

- 头像框；button；[data-owned-type="avatarFrame"]

- 聊天气泡；button；[data-owned-type="chatBubble"]

- 勋章3/5；button；#medalTab

- 头像框；button；[data-store-type="avatarFrame"]

- 聊天气泡；button；[data-store-type="chatBubble"]

- 勋章；button；[data-store-type="medal"]

- 关闭；button；[data-close-purchase][aria-label="关闭"]

- 取消；button；#purchaseSecondary

- 购买；button；#purchasePrimary

- ${visual}${item.name}${item.validity}${status}；button；[data-owned-id="${item.id}"]

- ${item.mark}${item.name}${item.validity}${status}；button；[data-product-id="${item.id}"]


## views/my-decoration/purchase-confirm.html / 购买确认

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/my-decoration.html；执行视角：用户。

[当前批注原文] 取消 -> 关闭弹窗且不购买；购买 -> 再次校验商品状态、真实金币余额和持有状态，校验通过后扣款并加入已拥有。成功后弹窗显示“购买成功”及“继续购买”“去佩戴”按钮；继续购买关闭弹窗并停留商城，去佩戴返回“我的装扮-已拥有”并自动切换至对应装扮分类。

来源：liveshow-proto/prototype/annotations/user.js → views/my-decoration/purchase-confirm.html → 交互 → 第 1.1 项。

- ‹；button；button:source-17

- 已拥有；button；[data-decoration-tab="owned"]

- 装扮商城；button；[data-decoration-tab="store"]

- 头像框；button；[data-owned-type="avatarFrame"]

- 聊天气泡；button；[data-owned-type="chatBubble"]

- 勋章3/5；button；#medalTab

- 头像框；button；[data-store-type="avatarFrame"]

- 聊天气泡；button；[data-store-type="chatBubble"]

- 勋章；button；[data-store-type="medal"]

- 关闭；button；[data-close-purchase][aria-label="关闭"]

- 取消；button；#purchaseSecondary

- 购买；button；#purchasePrimary

- ${visual}${item.name}${item.validity}${status}；button；[data-owned-id="${item.id}"]

- ${item.mark}${item.name}${item.validity}${status}；button；[data-product-id="${item.id}"]


## views/my-decoration/insufficient.html / 金币不足

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/my-decoration.html；执行视角：用户。

[当前批注原文] 真实金币不足 -> 不生成购买记录；去充值 -> 进入充值页。

来源：liveshow-proto/prototype/annotations/user.js → views/my-decoration/insufficient.html → 交互 → 第 1.1 项。

- ‹；button；button:source-17

- 已拥有；button；[data-decoration-tab="owned"]

- 装扮商城；button；[data-decoration-tab="store"]

- 头像框；button；[data-owned-type="avatarFrame"]

- 聊天气泡；button；[data-owned-type="chatBubble"]

- 勋章3/5；button；#medalTab

- 头像框；button；[data-store-type="avatarFrame"]

- 聊天气泡；button；[data-store-type="chatBubble"]

- 勋章；button；[data-store-type="medal"]

- 关闭；button；[data-close-purchase][aria-label="关闭"]

- 取消；button；#purchaseSecondary

- 购买；button；#purchasePrimary

- ${visual}${item.name}${item.validity}${status}；button；[data-owned-id="${item.id}"]

- ${item.mark}${item.name}${item.validity}${status}；button；[data-product-id="${item.id}"]


## live-room.html / 直播间（普通房）

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 字段 → 第 1.2 项。

[当前批注原文] | 直播场次 | 每次开播生成唯一场次，关联主题、封面、分类和房型。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 字段 → 第 1.3 项。

[当前批注原文] | 主播 | 展示主播账号、主播等级、财富等级和关系状态。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 字段 → 第 1.4 项。

[当前批注原文] | 在线人数 | 当前场次实时在线非运营账号用户数。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 字段 → 第 1.5 项。

[当前批注原文] | 本场贡献 | 本场贡献 = 当前场次内非运营账号成功送出的各礼物单价 × 数量之和。幸运礼物按送出礼物价值计算，返奖不冲减本场贡献；运营账号贡献值始终为 0，不进入任何榜单或排行。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 字段 → 第 1.6 项。

[当前批注原文] | 粉丝灯牌 | 仅当前主播有效粉丝团成员在直播间发送公屏评论、送礼等互动时展示；灯牌等级等于当前粉丝等级；非粉丝团成员不展示。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 字段 → 第 1.7 项。

[当前批注原文] | 公屏消息 | 固定展示幸运礼物播报、两条普通/定制礼物播报和公屏评论三个区域；礼物播报左侧滑入并淡入，短暂停留后向上淡出。评论首行展示身份信息与正文，正文多行自然换行并左对齐。进入直播间时在评论流首位展示“请文明互动，友善交流。”，新评论从底部进入并推动其上移，始终保留最近 50 条。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 字段 → 第 1.8 项。

[当前批注原文] 1. 普通用户的账号封禁、双方账号拉黑和本场踢出优先于粉丝团成员、密码和门票准入规则；命中任一限制时不能进入。

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 门票仅对当前场次有效，同场重复进入不收费；场次结束或被踢出后失效且不退款。运营账号进入门票房免票，不生成门票订单，不扣减虚拟金币。

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 禁言仅限制当前场次公屏发言；踢出后本场不可重进；两种状态均在下一场恢复。

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 成员限制仅在进房时校验；已在房内的非成员不退出，离开后再次进入时拦截。成员仍需输入密码，运营账号可绕过限制。

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 业务 → 第 2.4 项。

[系统概要优先] 幸运礼物按送出时已生效配置独立开奖；送出扣币与返奖入账分别留两条流水，同次重试只补未完成步骤。礼物1、礼物2、礼物3的初始长期平均返还比例分别为96%、97%、98%，对应礼物配置，不对应赠送数量x1、x10、x100。

来源冲突原文（反证，不作为当前预期）：5. 幸运礼物每个礼物独立开奖；全部开奖结束后，按送出价值－返奖金币一次结算余额，不先扣全额。x1、x10、x100 的长期平均返还比例分别为 96%、97%、98%。

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 业务 → 第 2.5 项。

[当前批注原文] 1. 进入普通房 -> 直接展示直播内容，不显示封面遮挡或操作弹窗。

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 交互 → 第 3.1 项。

[当前批注原文] 2. 普通用户进入密码房或门票房，尚未通过本场准入校验时 -> 由全屏封面和毛玻璃遮挡直播内容，页面中央显示对应准入弹窗；密码房开启粉丝团成员限制时，非成员先显示访问受限，成员才显示密码输入。运营账号进入门票房免票。

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 交互 → 第 3.2 项。

[当前批注原文] 3. 命中双方拉黑、本场踢出或非粉丝团成员限制 -> 显示访问受限拦截；点击“返回”回到来源页，无来源时返回首页。

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 交互 → 第 3.3 项。

[当前批注原文] 4. 举报直播 -> 仅直播中生成当前场次举报工单；举报用户 -> 生成账号举报工单。

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 交互 → 第 3.4 项。

[当前批注原文] 5. 评论最多 50 字，同一用户每 2 秒最多发送 1 条；审核通过后其他观众才可见。

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 交互 → 第 3.5 项。

[当前批注原文] 6. 公屏评论按服务端时间从底部进入，历史评论随之向上滚动；超出可视区域的旧评论从顶部离开。原型演示中，用户向上滑动查看历史消息时直接显示“99+条新消息”；点击后回到最新评论。公屏消息区域支持上下滚动查看最近 50 条消息。

来源：liveshow-proto/prototype/annotations/user.js → live-room.html → 交互 → 第 3.6 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## live-room-report.html / 举报直播间

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/live/live-room-report.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 字段 → 第 1.2 项。

[当前批注原文] | 举报原因 | 必填，单选；选项由平台配置。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 字段 → 第 1.3 项。

[当前批注原文] | 补充说明 | 选填，最多 200 个字符。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 字段 → 第 1.4 项。

[当前批注原文] | 举报凭证 | 选填，支持图片或视频，合计最多上传 3 个。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 字段 → 第 1.5 项。

[当前批注原文] 1. 仅直播中可举报当前场次；场次结束后已提交但未处理的举报工单仍可处理，但不可强制关播。

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 举报类型包括色情低俗、涉及宗教政治、暴恐血腥、未成年人有害、其他。

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 举报凭证中的图片和视频合计最多 3 个，随举报工单保留。

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 提交时重验举报类型；已停用或删除的类型不能提交，保留输入并提示重选。每次举报独立生成工单，相关工单在后台关联处理。

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 业务 → 第 2.4 项。

[当前批注原文] 1. 未选择举报原因 -> 提交按钮不可用。

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 交互 → 第 3.1 项。

[当前批注原文] 2. 添加图片或视频 -> 展示已选凭证；删除 -> 释放对应名额；已满 3 个时不可继续添加。

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 交互 → 第 3.2 项。

[当前批注原文] 3. 提交成功 -> 生成直播场次举报工单并返回直播间。

来源：liveshow-proto/prototype/annotations/user.js → live-room-report.html → 交互 → 第 3.3 项。

- 返回直播间；a；[aria-label="返回直播间"]

- 请填写补充说明（选填）；textarea；#detail

- evidenceInput；input；#evidenceInput

- 取消；a；a:source-35

- 提交；button；button:source-36

- 删除凭证；button；[data-remove-evidence="${index}"][aria-label="删除凭证"]


## live-room-user-report.html / 举报用户

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-user-report.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-user-report.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-room-user-report.html → 字段 → 第 1.2 项。

[当前批注原文] | 举报原因 | 必填，单选；选项由平台配置。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-user-report.html → 字段 → 第 1.3 项。

[当前批注原文] | 补充说明 | 选填，最多 200 个字符。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-user-report.html → 字段 → 第 1.4 项。

[当前批注原文] | 举报凭证 | 选填，支持图片或视频，合计最多上传 3 个。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-user-report.html → 字段 → 第 1.5 项。

[当前批注原文] 1. 举报对象为当前账号；举报类型包括色情低俗、涉及宗教政治、暴恐血腥、未成年人有害、其他。

来源：liveshow-proto/prototype/annotations/user.js → live-room-user-report.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 举报凭证中的图片和视频合计最多 3 个，随举报工单保留。

来源：liveshow-proto/prototype/annotations/user.js → live-room-user-report.html → 业务 → 第 2.2 项。

[当前批注原文] 1. 未选择举报原因 -> 提交按钮不可用。

来源：liveshow-proto/prototype/annotations/user.js → live-room-user-report.html → 交互 → 第 3.1 项。

[当前批注原文] 2. 添加图片或视频 -> 展示已选凭证；删除 -> 释放对应名额；已满 3 个时不可继续添加。

来源：liveshow-proto/prototype/annotations/user.js → live-room-user-report.html → 交互 → 第 3.2 项。

[当前批注原文] 3. 返回、取消或提交成功 -> 返回实际来源页；提交成功同时生成账号举报工单。

来源：liveshow-proto/prototype/annotations/user.js → live-room-user-report.html → 交互 → 第 3.3 项。

- 返回来源页；a；#reportBack

- 请填写补充说明（选填）；textarea；#detail

- evidenceInput；input；#evidenceInput

- 取消；a；#cancelReport

- 提交；button；button:source-36

- 删除凭证；button；[data-remove-evidence="${index}"][aria-label="删除凭证"]


## live-room-host.html / 直播间（主播）

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 字段 → 第 1.2 项。

[当前批注原文] | 房间 ID | 主播固定直播间标识；每次开播另生成直播场次。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 字段 → 第 1.3 项。

[当前批注原文] | 在线人数 | 当前场次实时在线非运营账号用户数。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 字段 → 第 1.4 项。

[当前批注原文] | 本场贡献 | 本场贡献 = 当前场次内非运营账号成功送出的各礼物单价 × 数量之和。幸运礼物按送出礼物价值计算，返奖不冲减本场贡献；运营账号贡献值始终为 0，不进入任何榜单或排行。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 字段 → 第 1.5 项。

[当前批注原文] | 待处理连麦邀请 | 展示当前仍有效的邀请数量。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 字段 → 第 1.6 项。

[当前批注原文] | 公屏消息 | 展示系统提示、评论和普通/定制礼物轻消息；最多显示 4 条，最近 50 条可回看。被屏蔽评论从当前公屏移除。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 字段 → 第 1.7 项。

[当前批注原文] 1. 平台或公会关闭直播权限 -> 立即结束当前场次；历史消息、消费、处置和收益记录保留。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 房管最多 3 人；仅当前仍关注主播的粉丝可设为房管，保持关注期间授权长期有效；主播可取消房管、禁言、踢出或屏蔽单条评论。房管取消关注后立即自动解除，重新关注不自动恢复。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 禁言和恢复发言仅作用于当前场次；踢出后用户本场不可重进。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 仅普通房支持两位主播连麦；双方须在播、未连麦且无账号拉黑关系。任一方结束直播 -> 邀请和连麦失效。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 业务 → 第 2.4 项。

[当前批注原文] 5. 主播拉黑当前房内用户 -> 对方立即退房、拉黑期间不能重新进入；原型以 Toast 演示，实际在线列表须同步移除。好友关系保留。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 业务 → 第 2.5 项。

[当前批注原文] 1. 新连麦邀请 -> 更新待处理数量；提示停留 4 秒，期间新增邀请只更新当前提示。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 交互 → 第 3.1 项。

[当前批注原文] 2. 设置或取消房管、禁言或恢复发言、踢出用户、结束直播 -> 二次确认后执行；房管达到 3 人时保留入口，点击提示“已达3人上限”。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 交互 → 第 3.2 项。

[当前批注原文] 3. 屏蔽此评论 -> 移除被选中的单条公屏评论，主播和用户均无法查看。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 交互 → 第 3.3 项。

[当前批注原文] 4. 评论最多 50 字，同一用户每 2 秒最多发送 1 条；公屏滚动和礼物播报沿用观众直播间规则。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 交互 → 第 3.4 项。

[当前批注原文] 5. 平台执行警告 -> 居中弹窗提示“直播间存在违规，请及时调整”，关闭后继续直播；执行强制关播 -> 居中弹窗提示本场直播已被关闭，确认后进入直播结束页。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host.html → 交互 → 第 3.5 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## live-room-host-password.html / 直播间

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host-password.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host-password.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host-password.html → 字段 → 第 1.2 项。

[当前批注原文] | 房间密码 | 必填，必须为 4-12 个数字，归属当前直播场次。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host-password.html → 字段 → 第 1.3 项。

[当前批注原文] | 本场贡献榜 | 依次按贡献值、粉丝等级、财富等级从高到低排序，仍相同时按用户 ID 数字部分从小到大排序；完整排序后显示前 99 名，不设并列名次。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host-password.html → 字段 → 第 1.4 项。

[当前批注原文] | 在线观众排序 | 仅非运营账号参与；按贡献时依次比较贡献值、粉丝等级、财富等级、用户 ID；按停留时长时依次比较停留时长、贡献值、粉丝等级、财富等级、用户 ID。数值从高到低，ID 从小到大。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-host-password.html → 字段 → 第 1.5 项。

[当前批注原文] 1. 用户输入当前有效密码后才可进入；账号封禁、拉黑或本场踢出仍优先拦截。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host-password.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 密码房不支持连麦。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host-password.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 主播修改密码后，已通过旧密码验证的在线用户不强制退出；新请求按服务端校验时的当前密码判断，改密后才验证的旧密码拒绝。进入请求超时先查询原结果，避免重复进入。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host-password.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 排序所需等级缺失时按 0 级处理；运营账号不进入任何榜单或排行，其虚拟金币赠礼不计入本场贡献。账号注销后保留历史贡献，名称显示“账号已注销”，且不能进入主页。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host-password.html → 业务 → 第 2.4 项。

[当前批注原文] 5. 主播拉黑当前房内用户 -> 对方立即退房、拉黑期间不能重新进入；原型以 Toast 演示，实际在线列表须同步移除。好友关系保留。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host-password.html → 业务 → 第 2.5 项。

[当前批注原文] 修改密码 -> 仅接受 4-12 个数字；不符合时保留输入并提示“密码必须是4-12个数字”；校验通过后更新本场有效密码。转发 -> 选择粉丝群或好友并确认；结束直播 -> 二次确认后关闭本场。公屏和礼物播报沿用直播间消息规则。

来源：liveshow-proto/prototype/annotations/user.js → live-room-host-password.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-20

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-26

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-35

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 关闭；button；[data-close-live-scope][aria-label="关闭"]

- 在广场展示；button；#livePlazaSwitch

- 仅粉丝团成员可进入直播间；button；#liveFanClubOnlySwitch

- 确认；button；#saveLiveVisibleScope

- 说点什么...；input；#comment

- 发送；button；#send

- 主播连麦不可用；button；[data-host-pk][aria-label="主播连麦不可用"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 私信；button；[data-focus-message]

- 私信；button；[data-focus-message]

- 私信；button；[data-focus-message]

- 贡献榜（99）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## live-room-cohost-active.html / 直播间

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-cohost-active.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 字段 → 第 1.2 项。

[当前批注原文] | 连麦主播 | 固定展示当前两位主播的账号和直播画面。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 字段 → 第 1.3 项。

[当前批注原文] | 连麦状态 | 双方在播且连接有效时为连麦中。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 字段 → 第 1.4 项。

[当前批注原文] | 本场数据 | 双方直播场次的观众、消息和收益分别累计，不合并账务。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 字段 → 第 1.5 项。

[当前批注原文] | 本场贡献榜 | 依次按贡献值、粉丝等级、财富等级从高到低排序，仍相同时按用户 ID 数字部分从小到大排序；完整排序后显示前 99 名，不设并列名次。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 字段 → 第 1.6 项。

[当前批注原文] | 在线观众排序 | 仅非运营账号参与；按贡献时依次比较贡献值、粉丝等级、财富等级、用户 ID；按停留时长时依次比较停留时长、贡献值、粉丝等级、财富等级、用户 ID。数值从高到低，ID 从小到大。 |

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 字段 → 第 1.7 项。

[当前批注原文] 1. 仅普通房支持两位主播连麦；不支持观众上麦、三人及以上连线。

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 任一方结束直播 -> 连麦立即结束，另一方直播继续。

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 排序所需等级缺失时按 0 级处理；运营账号不进入任何榜单或排行，其虚拟金币赠礼不计入本场贡献。账号注销后保留历史贡献，名称显示“账号已注销”，且不能进入主页。

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 主播拉黑自己房内的用户 -> 对方立即退房、拉黑期间不能重新进入；原型以 Toast 演示，实际在线列表须同步移除。好友关系保留。

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 业务 → 第 2.4 项。

[当前批注原文] 退出连麦确认 -> 双方退出连麦，各自直播继续；取消 -> 保持连麦。公屏和礼物播报沿用直播间消息规则。

来源：liveshow-proto/prototype/annotations/user.js → live-room-cohost-active.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-20

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-26

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-35

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 说点什么...；input；#comment

- 发送；button；#send

- 退出主播连麦；button；[data-host-pk][aria-label="退出主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## live-end-viewer.html / 直播结束页（观众）

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-end-viewer.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-end-viewer.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-end-viewer.html → 字段 → 第 1.2 项。

[当前批注原文] | 主播头像 / 名称 | 展示当前已结束直播场次对应主播的头像和名称。 |

来源：liveshow-proto/prototype/annotations/user.js → live-end-viewer.html → 字段 → 第 1.3 项。

[当前批注原文] | 直播结束状态 | 展示“主播名称 的直播已结束”，表示当前场次已关闭。 |

来源：liveshow-proto/prototype/annotations/user.js → live-end-viewer.html → 字段 → 第 1.4 项。

[当前批注原文] | 结束提示 | 展示“主播正在整理本场内容”；仅为结束后的页面提示，不代表新场次已创建。 |

来源：liveshow-proto/prototype/annotations/user.js → live-end-viewer.html → 字段 → 第 1.5 项。

[当前批注原文] | 返回首页 | 离开结束页并回到直播广场。 |

来源：liveshow-proto/prototype/annotations/user.js → live-end-viewer.html → 字段 → 第 1.6 项。

[当前批注原文] 1. 当前直播场次已关闭，不能继续观看、评论、送礼或进入连麦。

来源：liveshow-proto/prototype/annotations/user.js → live-end-viewer.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 本场门票、密码验证和踢出/禁言状态同时失效；历史消费记录保留。

来源：liveshow-proto/prototype/annotations/user.js → live-end-viewer.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 主播再次开播会创建新场次，须重新执行对应准入校验。

来源：liveshow-proto/prototype/annotations/user.js → live-end-viewer.html → 业务 → 第 2.3 项。

[当前批注原文] 返回首页 -> 离开结束页；重复打开已结束房间 -> 仍进入当前结束状态，不进入新场次。

来源：liveshow-proto/prototype/annotations/user.js → live-end-viewer.html → 交互 → 第 3.1 项。

- ‹；button；button:source-17

- 返回首页；a；a:source-22


## live-end-host.html / 直播结束页（主播）

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-end-host.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-end-host.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-end-host.html → 字段 → 第 1.2 项。

[当前批注原文] | 直播时长 | 已结束为结束时间 - 开播时间；直播中为当前时间 - 开播时间。 |

来源：liveshow-proto/prototype/annotations/user.js → live-end-host.html → 字段 → 第 1.3 项。

[当前批注原文] | 观看人数 | 本场次成功进入的去重非运营账号用户数。 |

来源：liveshow-proto/prototype/annotations/user.js → live-end-host.html → 字段 → 第 1.4 项。

[当前批注原文] | 本场收益 | 普通/定制礼物收益 + 门票收益 + 幸运礼物收益；幸运礼物收益 = 送出价值 × 后台比例，默认 1%，返奖不影响。虚拟金币、失败或撤销消费不计入。 |

来源：liveshow-proto/prototype/annotations/user.js → live-end-host.html → 字段 → 第 1.5 项。

[当前批注原文] 结束后关闭当前场次；历史消息、消费、处置和收益记录保留，下一次开播创建新场次。

来源：liveshow-proto/prototype/annotations/user.js → live-end-host.html → 业务 → 第 2.1 项。

[当前批注原文] 查看直播数据 -> 进入当前场次或汇总数据；返回主播中心 -> 离开结束页。

来源：liveshow-proto/prototype/annotations/user.js → live-end-host.html → 交互 → 第 3.1 项。

- 查看直播数据；a；a:source-31

- 返回主播中心；a；a:source-32

- 知道了；button；#moderationNoticeAction


## friend-list.html / 好友列表

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/friend-list.html；执行视角：用户。

[当前批注原文] 用户浏览和搜索自己的好友，点击好友整行进入对应用户或主播主页。

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 字段 → 第 2.2 项。

[当前批注原文] | 搜索关键词 | 按用户名模糊筛选，忽略大小写；空值展示全部好友。 |

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 字段 → 第 2.3 项。

[当前批注原文] | 好友头像 / 昵称 | 展示当前有效好友的账号资料。 |

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 字段 → 第 2.4 项。

[当前批注原文] | 等级 | 展示该好友的财富等级。 |

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 字段 → 第 2.5 项。

[当前批注原文] | 勋章 | 展示该好友当前显示的勋章。 |

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 接受好友申请后双方进入好友列表；重复申请不生成新记录。

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 删除好友 -> 立即从双方列表移除；任一方拉黑时好友关系保留，双方列表仍展示对方，解除全部拉黑后恢复私信权限。

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 好友关系与关注关系分别维护。

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 数据范围：当前账号仍有效的双向好友关系；搜索仅匹配这些好友。

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 默认按好友关系建立时间倒序；搜索不改变结果的相对顺序。

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 业务规则 → 第 3.5 项。

[当前批注原文] 1. 输入用户名 -> 实时模糊筛选；无匹配时展示空状态。

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 点击好友整行（头像、昵称、等级、勋章或行内空白）-> 进入对方主页；主播进入主播主页，普通用户进入用户主页。

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 返回 -> 回进入时的消息中心或个人中心；直接打开时回消息中心。

来源：liveshow-proto/prototype/annotations/user.js → friend-list.html → 交互 → 第 4.3 项。

- 返回；a；[aria-label="返回"]

- 搜索用户名；input；#search


## interaction-notifications.html / 互动通知

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/interaction-notifications.html；执行视角：用户。

[当前批注原文] 用户查看新增关注、收到的好友申请及本人发出申请的处理结果，并处理待确认的申请。

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 字段 → 第 2.2 项。

[当前批注原文] | 通知类型 | 包括新增关注、收到的好友申请及本人发出申请的同意、拒绝、失效结果。 |

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 字段 → 第 2.3 项。

[当前批注原文] | 处理状态 | 收到的好友申请为待处理、已同意、已拒绝或已失效；发出的申请可查看处理结果。 |

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 字段 → 第 2.4 项。

[当前批注原文] | 发生时间 | 按服务端时间倒序；时间相同时按通知 ID 从大到小排序。 |

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 同一申请双方存在待处理记录时不可重复发送。

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 同意 -> 建立好友关系并通知申请人；拒绝 -> 不建立关系并通知申请人；申请待处理期间任一方拉黑对方 -> 立即失效。

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 好友申请处理中双方仍不可私信；同意并建立好友关系后恢复私信权限。

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 申请失效后，申请人收到结果；被申请人原申请记录改为已失效，不另发通知。失效文案不透露哪一方拉黑。

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 数据范围：当前账号收到的关注、好友申请及本人发出申请的处理结果；不受设置页通知开关影响。

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 排序：按发生时间倒序；时间相同按通知 ID 从大到小排序。

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 业务规则 → 第 3.6 项。

[当前批注原文] 同意或拒绝成功 -> 被申请人原记录更新状态，申请人收到结果；点击头像 -> 进入对应用户或主播主页。

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 交互 → 第 4.1 项。

[当前批注原文] 已同意的申请人侧结果可进入与对方的单聊；拒绝、失效只显示状态。查看器可切换接收方 Sari 和发起方 Budi 视角。

来源：liveshow-proto/prototype/annotations/user.js → interaction-notifications.html → 交互 → 第 4.2 项。

- 返回；a；#backLink

- 拒绝；button；[data-reject="${index}"]

- 同意；button；[data-accept="${index}"]

- 查看${notice.name}主页；a；[aria-label="查看${notice.name}主页"]


## direct-message.html / 1 对 1 私信

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/direct-message.html；执行视角：用户。

[当前批注原文] 用户与指定账号进行一对一聊天，发送文字、图片或语音，并进入单聊设置。

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 字段 → 第 2.2 项。

[当前批注原文] | 消息 | 支持文本、图片和语音，按服务端发送时间正序；时间相同时按消息 ID 从小到大排序。 |

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 字段 → 第 2.3 项。

[当前批注原文] | 已读状态 | 对方进入会话后更新已读状态。 |

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 好友之间可持续私信；仅从未建立过好友关系时，双方各自最多主动发送 3 条消息，即 A→B 最多 3 条、B→A 最多 3 条。

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 存在拉黑关系时双方均不可发送消息。

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 曾建立好友关系但当前已解除，或好友申请处理中时，双方均不可发送消息；删除好友后的会话和历史记录处理见用户主页「视图-好友」。

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 数据范围：当前账号与所选对象的单聊记录。

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 排序：消息按服务端发送时间正序；时间相同按消息 ID 从小到大排序。

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 客户端超时仅表示发送结果未知；同次发送和重试沿用固定标识，先查原结果，已成功只返回原消息且不重复通知，未成功才继续发送。

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 业务规则 → 第 3.6 项。

[当前批注原文] 按所选联系人展示单聊；从消息页返回时更新最后文字消息与时间，其他入口返回原页面；从未成为好友且已发送 3 条后继续发送 -> 不生成消息并提示“最多发送三条”；曾为好友但已解除、好友申请处理中或存在拉黑关系 -> 文字、图片和语音均不可发送；发送失败 -> 显示失败图标并保留消息内容，点击失败图标重试。

来源：liveshow-proto/prototype/annotations/user.js → direct-message.html → 交互 → 第 4.1 项。

- ‹；button；#backButton

- ☺；button；#emojiButton

- 发送消息；textarea；#input

- 发送；button；#send

- 发送失败，点击重试；button；[aria-label="发送失败，点击重试"]


## fan-group-chat.html / 粉丝团群聊

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/fan-group-chat.html；执行视角：用户。

[当前批注原文] 粉丝团成员查看群公告和群消息，与主播及其他成员交流，进入群管理。

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 字段 → 第 2.2 项。

[当前批注原文] | 群消息 | 展示发送人、身份标签、灯牌、内容和发送时间。灯牌使用与直播间一致的“灯牌 N”样式。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 字段 → 第 2.3 项。

[当前批注原文] | 直播卡片 | 保存对应直播场次 ID、封面、主题和直播状态。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 字段 → 第 2.4 项。

[当前批注原文] | 发言状态 | 按有效团籍、单人禁言、全员禁言和平台限制计算。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 仅有效团籍成员可查看和发送群消息。

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 退出、被移出或拉黑主播后立即失去群聊权限，历史消息不再开放。

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 直播卡片关联具体场次，不自动跳转至主播后续新场次。

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 数据范围：当前粉丝群内、当前账号有权限查看的消息。

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 排序：聊天消息按发送时间从早到晚展示。

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 有效粉丝团成员在群消息中展示该主播的灯牌；主播不属于自己的粉丝团成员，不能获得或展示自己的灯牌。

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 业务规则 → 第 3.6 项。

[当前批注原文] 7. 每次发送时重验有效团籍与禁言状态；超时先按消息编号查原结果，同一条消息不重复发送。退团重入后旧会话和未读数不恢复，单人禁言继续生效，直至主播解除。

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 业务规则 → 第 3.7 项。

[当前批注原文] 从消息页按所选粉丝团进入，返回时保留粉丝团页签；从其他入口返回原页面。文字发送成功 -> 更新会话摘要；点击直播中卡片 -> 按房间规则进入；场次已结束 -> 提示直播已结束。同页“视图-用户被禁言”中，输入框显示“当前被禁言”且不可输入或发送；点击语音、图片、表情均 Toast 提示“当前被禁言”，不打开对应功能。

来源：liveshow-proto/prototype/annotations/user.js → fan-group-chat.html → 交互 → 第 4.1 项。

- ‹；button；#backButton

- 成员 ›；button；#groupManage

- 查看完整公告；button；#notice

- ☺；button；button:source-49

- 发送消息；textarea；#input

- 发送；button；#send

- 知道了；button；#closeModal


## group-manage-member.html / 群管理（成员）

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/group-manage-member.html；执行视角：用户。

[当前批注原文] 粉丝团成员查看群公告，设置群消息免打扰或退出粉丝群。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-member.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → group-manage-member.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → group-manage-member.html → 字段 → 第 2.2 项。

[当前批注原文] | 群公告 | 展示当前粉丝群的公告内容。 |

来源：liveshow-proto/prototype/annotations/user.js → group-manage-member.html → 字段 → 第 2.3 项。

[当前批注原文] | 群消息免打扰 | 当前账号对此群的通知开关，不影响消息接收。 |

来源：liveshow-proto/prototype/annotations/user.js → group-manage-member.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 普通成员只能查看群资料、消息免打扰和退出粉丝团，不具备成员管理权限。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-member.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 群内发言按有效团籍、单人禁言、全员禁言和平台限制计算。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-member.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 主动退出 -> 团籍和群籍同时解除，粉丝等级与亲密度清零；关注关系不受影响。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-member.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 退团后移除群会话；重新加入时新建入口、未读数从零开始，不恢复旧群消息。群公告更新后在群内可见并产生通知；免打扰只关闭设备提醒。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-member.html → 业务规则 → 第 3.4 项。

[当前批注原文] 返回 -> 回到当前粉丝团群聊；退出粉丝团 -> 二次确认后离开群聊并返回消息中心；消息免打扰只关闭通知，不影响消息接收。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-member.html → 交互 → 第 4.1 项。

- 返回；a；#backLink

- 群消息免打扰；button；#dnd

- 退出粉丝群›；button；#exitGroup

- 取消；button；#cancel

- confirm；button；#confirm


## group-manage-owner.html / 群管理（群主）

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/group-manage-owner.html；执行视角：用户。

[当前批注原文] 粉丝团群主查看和编辑群公告，设置免打扰，并进入群成员管理。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 字段 → 第 2.2 项。

[当前批注原文] | 群公告 | 展示当前粉丝群的公告内容，群主可编辑，最多 200 字符。 |

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 字段 → 第 2.3 项。

[当前批注原文] | 群消息免打扰 | 当前账号对此群的通知开关，不影响其他成员。 |

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 数据范围：当前主播所属粉丝群的群公告和个人通知设置；仅所属主播可编辑公告、进入成员管理和开启全员禁言。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 免打扰只关闭当前账号的设备提醒，公告及群消息仍在群内展示；公告保存后产生一条群通知，不影响其他成员的免打扰设置。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 全员禁言开启后，除群主外的所有成员不可在当前粉丝群发言；关闭后恢复发言，单人禁言仍生效。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 业务规则 → 第 3.3 项。

[当前批注原文] 1. 编辑公告 -> 弹窗回填当前公告，支持换行并显示字符计数，最多输入 200 字符；空白内容不可保存。保存后关闭弹窗并更新公告，群成员查看更新后的内容；取消或关闭不保存修改。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 切换群消息免打扰 -> 更新当前账号对此群的通知设置。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 开启全员禁言 -> 二次确认，提示“除群主外，所有人不可发言”；确认后生效。关闭时直接恢复发言权限。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 点击群成员管理 -> 进入粉丝团成员页，执行禁言或移除等操作；返回 -> 回到当前粉丝团群聊。

来源：liveshow-proto/prototype/annotations/user.js → group-manage-owner.html → 交互 → 第 4.4 项。

- 返回；a；#backLink

- 编辑公告；button；#editNotice

- 群消息免打扰；button；#dnd

- 全员禁言；button；#allMute

- 群成员管理›；a；a:source-31

- 公告内容；textarea；#noticeContent

- 取消；button；#cancelNotice

- 保存；button；#saveNotice

- 取消；button；#cancelAllMute

- 确认开启；button；#confirmAllMute


## chat-settings.html / 单聊设置

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/chat-settings.html；执行视角：用户。

[当前批注原文] 用户查看当前私信对象，设置该会话免打扰，或对聊天对象进行举报、拉黑。

来源：liveshow-proto/prototype/annotations/user.js → chat-settings.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → chat-settings.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → chat-settings.html → 字段 → 第 2.2 项。

[当前批注原文] | 聊天对象 | 展示当前私信对象的头像、昵称、等级与勋章。 |

来源：liveshow-proto/prototype/annotations/user.js → chat-settings.html → 字段 → 第 2.3 项。

[当前批注原文] | 消息免打扰 | 控制该单聊通知，不影响消息收发。 |

来源：liveshow-proto/prototype/annotations/user.js → chat-settings.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 消息免打扰仅关闭该单聊的消息通知，不影响消息收发。

来源：liveshow-proto/prototype/annotations/user.js → chat-settings.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 拉黑后双方仍可搜索和查看对方公开主页，但不能关注、申请好友、发送私信或进入对方主持的直播间；已有单聊历史仍可查看。

来源：liveshow-proto/prototype/annotations/user.js → chat-settings.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 拉黑会解除双方关注及加入对方粉丝团的关系，并使待处理好友申请失效；好友关系保留。解除全部拉黑后，原好友立即恢复私信权限，已解除的关系不自动恢复。

来源：liveshow-proto/prototype/annotations/user.js → chat-settings.html → 业务规则 → 第 3.3 项。

[当前批注原文] 从单聊进入时保留当前联系人；返回 -> 回到该联系人的会话。拉黑 -> 显示确认弹窗；确认后保留会话及历史消息、禁用发送，取消不改变关系。举报 -> 进入当前账号的举报流程。

来源：liveshow-proto/prototype/annotations/user.js → chat-settings.html → 交互 → 第 4.1 项。

- 返回；a；#backLink

- SSariLv.20勋章1勋章2›；a；a:source-18

- 消息免打扰；input；#muteMessages

- 拉黑›；button；#blacklist

- 举报›；button；#report

- 取消；button；[data-cancel]

- 确认；button；[data-confirm]


## blacklist-management.html / 黑名单管理

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/blacklist-management.html；执行视角：用户。

[当前批注原文] 用户查看自己拉黑的账号，并通过确认操作取消拉黑。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 字段 → 第 2.2 项。

[当前批注原文] | 黑名单用户 | 展示头像和昵称。 |

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 字段 → 第 2.3 项。

[当前批注原文] 1. A 拉黑 B 后生成 A→B 的拉黑记录，B 进入 A 的黑名单；限制双向生效。若 B 另行拉黑 A，则两条记录分别取消。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 拉黑后双向解除关注、对方粉丝团关系及已有房管授权，待处理好友申请失效；好友关系保留。团籍与群籍同步解除。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 拉黑期间双方仍可搜索账号、查看公开主页，但不能关注、申请好友或发送私信；直播间入口按双方拉黑关系拦截。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 双方不能进入对方主持的直播间；主播拉黑直播间内的对方时，对方立即退出。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 双方处于同一第三方直播间或粉丝团时，仍可查看对方公开主页；关注、申请好友和私信继续受拉黑限制。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 取消拉黑仅解除当前拉黑记录；双方均无拉黑记录后，保留的好友关系立即恢复私信权限，已解除的关注、好友申请、粉丝团或房管关系不恢复。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 业务规则 → 第 3.6 项。

[当前批注原文] 7. 平台管理员不受普通黑名单准入限制。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 业务规则 → 第 3.7 项。

[当前批注原文] 8. 数据范围：当前账号主动拉黑且尚未解除的账号，不列出仅拉黑了当前用户的账号。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 业务规则 → 第 3.8 项。

[当前批注原文] 9. 按拉黑时间倒序排列，最新操作排在最前。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 业务规则 → 第 3.9 项。

[当前批注原文] 1. 从用户主页、主播主页或聊天设置点击拉黑 -> 显示确认弹窗；确认后执行并同步解除相关关系，取消不改变状态。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 取消拉黑 -> 二次确认后从列表移除；请求失败 -> 保持原状态并提示“请求失败”。

来源：liveshow-proto/prototype/annotations/user.js → blacklist-management.html → 交互 → 第 4.2 项。

- 返回；a；[aria-label="返回"]

- 取消；button；[data-cancel]

- 确认；button；[data-confirm]


## guild-management.html / 公会中心

模块：公会关系；物理页面：liveshow-proto/prototype/pages/user/guild/guild-management.html；执行视角：用户。

[当前批注原文] 用户浏览公会、按公会名称或 ID 搜索，并选择公会填写入会申请；通过“我的”查看自己的公会关系和申请记录。

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 字段 → 第 2.2 项。

[当前批注原文] | banner 图 | 固定的 UI 图片，无需后台配置。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 字段 → 第 2.3 项。

[当前批注原文] | 搜索关键词 | 按公会名称或 ID 模糊匹配；空值展示本页配置范围内全部公会。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 字段 → 第 2.4 项。

[当前批注原文] | 公会头像 / 名称 / ID | 展示公会当前头像、名称和唯一标识。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 字段 → 第 2.5 项。

[当前批注原文] | 公会简介 | 展示公会简介；超出单行的部分省略。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 字段 → 第 2.6 项。

[当前批注原文] | 主播人数 | 展示该公会的主播人数。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 字段 → 第 2.7 项。

[当前批注原文] | 申请状态 | 申请、申请中或已入会；可用性遵循申请限制。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 数据范围：展示平台后台配置为本页展示的公会；停用公会不展示、不可被搜索。示例数据的 5 条不代表数量上限。

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 排序：沿用后台配置列表的顺序；搜索结果保持原有顺序，不按名称、ID 或主播人数重新排序。

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 搜索范围：在上述公会范围内按名称或 ID 模糊匹配；关键词为空时展示全部，包含已加入或申请中的公会。

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 已加入公会或存在处理中入会申请时，不可再次申请其他公会。

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 业务规则 → 第 3.4 项。

[当前批注原文] 1. 输入公会名称或 ID -> 实时筛选；点击搜索或按 Enter 结果一致；无匹配时展示空状态。

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 点击“申请” -> 携带所选公会进入填写申请单 P030-1；点击“我的” -> 进入我的公会 P032，查看公会关系和申请记录。

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 已加入公会或存在处理中入会申请时，申请按钮置灰，不可点击。

来源：liveshow-proto/prototype/annotations/user.js → guild-management.html → 交互 → 第 4.3 项。

- 返回；a；[aria-label="返回"]

- 我的；a；a:source-19

- 搜索公会名称或 ID；input；#search

- 搜索；button；button:source-25

- ${labels[guild.applicationState]}；button；[data-guild="${guild.id}"]


## guild-application-form.html / 申请加入公会

模块：公会关系；物理页面：liveshow-proto/prototype/pages/user/guild/guild-application-form.html；执行视角：用户。

[当前批注原文] 用户上传认证材料，自动识别姓名，填写电话后提交入会申请。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 字段 → 第 2.2 项。

[当前批注原文] | 申请公会 | 来源于公会选择页，展示所选公会名称。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 字段 → 第 2.3 项。

[当前批注原文] | 姓名 | 上传所选证件的正反面照片后自动识别并回填，只读；未识别出姓名不可提交。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 字段 → 第 2.4 项。

[当前批注原文] | 电话 | 必填，只能使用 +62 印尼手机号。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 字段 → 第 2.5 项。

[当前批注原文] | 本人照片 | 必填，仅上传图片。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 字段 → 第 2.6 项。

[当前批注原文] | 证件类型 | 必选，使用单选框选择 KTP（印尼居民身份证）或 SIM（印尼驾驶证），默认选择 KTP。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 字段 → 第 2.7 项。

[当前批注原文] | 证件照片 | 正面、反面均必填，仅上传与所选证件类型对应的图片。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 数据范围：本次选择公会及当前用户填写的申请资料。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 同一用户只能存在一笔处理中入会申请，且只能加入一个公会。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 提交后进入公会审核；公会同意后自动进入平台审核，无需用户重复提交。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 公会或平台驳回后，本次申请单结束；重新申请生成新单，重新由公会审核，公会通过后才进入平台审核。旧单的审核结果保留为历史，不继承到新单。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 业务规则 → 第 3.4 项。

[当前批注原文] 1. 上传证件正反面后识别姓名；识别失败时提示重新上传证件照片，姓名为空且不可提交。原型用固定示例姓名 Andi 模拟识别结果，不处理真实图片。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 任一必填项未完成 -> 提交按钮不可用；切换证件类型 -> 清空证件照片及识别出的姓名，需要重新上传。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 提交成功 -> 生成处理中申请并进入公会详情。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 点击更换公会 -> 返回公会选择页。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-form.html → 交互 → 第 4.4 项。

- ‹；button；button:source-17

- 更换；button；button:source-22

- 上传证件照片后自动识别；input；#name

- +62 手机号；input；#phone

- portrait；input；#portrait

- documentType；input；[name="documentType"]

- documentType；input；[name="documentType"]

- documentFront；input；#documentFront

- documentBack；input；#documentBack

- 提交申请；button；#submit


## guild-application-records.html / 我的公会

模块：公会关系；物理页面：liveshow-proto/prototype/pages/user/guild/guild-application-records.html；执行视角：用户。

[当前批注原文] 用户查看自己申请过的公会及当前关系状态，进入公会详情查看入会、退出申请记录和处理结果。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 字段 → 第 2.2 项。

[当前批注原文] | 公会头像 | 展示对应公会的头像。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 字段 → 第 2.3 项。

[当前批注原文] | 公会名称 | 展示对应公会的当前名称。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 字段 → 第 2.4 项。

[当前批注原文] | 公会 ID | 公会的唯一标识。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 字段 → 第 2.5 项。

[当前批注原文] | 关系状态 | 展示当前账号与该公会的关系状态：申请中、已加入、已驳回、已失效或已退出。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 数据范围：仅展示当前账号申请过的公会，包含申请中、已加入、申请被驳回、已失效及已退出的公会；历史记录不会因失效或退出而移除。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 展示单位：同一公会只展示一张卡片，多次入会、退出申请归入该公会详情。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 排序：按每个公会最近一次入会或退出申请的提交时间倒序排列，最近提交的在前。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 卡片展示当前公会关系状态；单笔申请的审核结果在详情中查看。退出申请被驳回时，仍保留已加入关系。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 业务规则 → 第 3.4 项。

[当前批注原文] 点击公会卡片 -> 进入对应公会详情 P032-3，查看公会关系及申请时间轴。

来源：liveshow-proto/prototype/annotations/user.js → guild-application-records.html → 交互 → 第 4.1 项。

- 返回；a；[aria-label="返回"]

- 查看 ${guild.name} 公会详情；button；[data-guild="${guild.id}"][aria-label="查看 ${guild.name} 公会详情"]


## guild-detail.html / 公会详情

模块：公会关系；物理页面：liveshow-proto/prototype/pages/user/guild/guild-detail.html；执行视角：用户。

[当前批注原文] 用户查看指定公会资料、当前关系和入会及退出申请时间轴，并在符合条件时申请退出。

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 公会头像 / 名称 / ID | 展示所选公会的当前资料。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 关系状态 | 当前账号与该公会的关系，不等同于单笔申请状态。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 申请类型 / 状态 | 每条时间轴卡片展示加入或退出申请及其处理状态。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.5 项。

[当前批注原文] | 提交时间 | 展示对应申请的提交时间，用于时间轴排序。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.6 项。

[当前批注原文] | 处理时间 | 已处理且有处理时间时展示。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.7 项。

[当前批注原文] | 申请 | 展示该笔申请填写的原因；无内容时隐藏。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.8 项。

[当前批注原文] | 驳回 | 申请被驳回且有驳回原因时展示。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.9 项。

[当前批注原文] | 失效原因 / 时间 | 申请已失效时展示对应原因和失效时间。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.10 项。

[当前批注原文] | 姓名 / 电话 | 展开加入申请单的申请资料后，展示该笔申请提交时识别的姓名与填写的电话，只读。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.11 项。

[当前批注原文] | 本人照片 | 展示本次申请提交的本人照片材料。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.12 项。

[当前批注原文] | 证件类型 / 正反面照片 | 展示申请时选择的 KTP 或 SIM 及对应正反面材料，只读。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 字段 → 第 2.13 项。

[当前批注原文] 1. 数据范围：当前账号与所选公会的关系及全部入会、退出申请。

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 排序：申请时间轴按提交时间倒序展示。最新排最前。

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 公会与平台依次审核；公会通过后自动进入平台审核，无需用户再次提交。

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 退会通过或被公会移除 -> 退出公会并失去主播身份；直播权限同步失效。

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 同页提供入会申请中、已加入、入会已驳回、入会已失效、退会申请中、退会已驳回、退会已失效、已退出八个视图。退会申请中或被驳回时，公会关系仍为已加入；退会通过或主播被移除后变为已退出。

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 公会初审或平台终审待审核时公会停用，入会申请已失效；退会待审核时主播被移除，退会申请已失效。均保留旧单的原因和时间，只读展示。

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 业务规则 → 第 3.6 项。

[当前批注原文] 7. 所有视图中的加入申请单均保留该笔申请的资料快照，不受审核状态或当前公会关系影响；资料只读，不随个人资料后续变更。图片以材料占位展示，不显示文件名。

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 业务规则 → 第 3.7 项。

[当前批注原文] 1. 已加入且无处理中退会申请 -> 展示“申请退出”，点击进入退出申请页；其他状态不展示该入口。

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 从系统通知或我的公会进入时返回来源页并定位对应记录；申请提交后进入本页，返回我的公会 P032，不回已提交表单。

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 每张加入申请单的申请资料默认收起；点击“申请资料”展开，再次点击收起，各申请单独立控制。

来源：liveshow-proto/prototype/annotations/user.js → guild-detail.html → 交互 → 第 4.3 项。

- ‹；button；#backButton

- 申请退出；button；#applyLeave


## guild-leave-application.html / 申请退出公会

模块：公会关系；物理页面：liveshow-proto/prototype/pages/user/guild/guild-leave-application.html；执行视角：用户。

[当前批注原文] 已加入公会的用户填写退会原因，提交退出当前公会的申请。

来源：liveshow-proto/prototype/annotations/user.js → guild-leave-application.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → guild-leave-application.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → guild-leave-application.html → 字段 → 第 2.2 项。

[当前批注原文] | 当前公会 | 来源于当前有效公会关系，只读。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-leave-application.html → 字段 → 第 2.3 项。

[当前批注原文] | 退会原因 | 必填，去除首尾空格后不能为空。 |

来源：liveshow-proto/prototype/annotations/user.js → guild-leave-application.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 同一时间只能存在一笔处理中退会申请。

来源：liveshow-proto/prototype/annotations/user.js → guild-leave-application.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 公会驳回 -> 保留公会关系和主播身份，可重新提交。

来源：liveshow-proto/prototype/annotations/user.js → guild-leave-application.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 退会申请通过或被公会移出 -> 立即结束当前直播、退出公会并失去主播身份；若移出时有待审核退会申请，该申请变为已失效，原因“主播已被公会移除”，记录失效时间。主播创建的粉丝团立即解散，所有成员的团籍和群聊权限解除，粉丝等级和亲密度清零。以后重新认证成为主播时，需重新创建粉丝团。

来源：liveshow-proto/prototype/annotations/user.js → guild-leave-application.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 数据范围：当前账号已加入的公会及本次退出原因；不得为其他用户或无关系公会提交退出。

来源：liveshow-proto/prototype/annotations/user.js → guild-leave-application.html → 业务规则 → 第 3.4 项。

[当前批注原文] 退会原因为空 -> 提交按钮不可用；填写有效原因后按钮可用；提交成功 -> 生成处理中申请。

来源：liveshow-proto/prototype/annotations/user.js → guild-leave-application.html → 交互 → 第 4.1 项。

- ‹；button；#back

- 请填写原因；textarea；#reason

- 提交申请；button；#submit


## user-home.html / 用户主页

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/user-home.html；执行视角：用户。

[当前批注原文] 用户查看指定账号的资料、社交数据及加入的粉丝团，并进行关注、加好友、私信、举报或拉黑。

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 字段 → 第 2.2 项。

[当前批注原文] | 用户资料 | 展示头像、昵称、用户 ID、签名和有效装扮。 |

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 字段 → 第 2.3 项。

[当前批注原文] | 粉丝/关注 | 粉丝数为当前仍关注该用户的账号数；关注数为该用户当前仍关注的账号数。 |

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 字段 → 第 2.4 项。

[当前批注原文] | 送出 | 累计成功赠送的礼物价值。 |

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 字段 → 第 2.5 项。

[当前批注原文] | 关系状态 | 分别展示关注、好友和拉黑状态。 |

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 粉丝数为关注该用户的账号数；关注数为该用户关注的账号数；送出为累计成功赠送的礼物价值。

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 关注关系与好友关系分别维护；取消关注不退出粉丝团。

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 拉黑后解除双方关注及加入对方粉丝团的关系，待处理好友申请失效，好友关系保留；仍可搜索和查看公开主页。解除全部拉黑后好友立即恢复私信权限，已解除的关系不自动恢复。

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 数据范围：当前查看对象的资料、社交统计和已加入粉丝团；粉丝团按本次加入时间倒序。

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 业务规则 → 第 3.4 项。

[当前批注原文] 1. 关注或取消关注成功 -> 同步更新关系状态和计数。

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 删除好友确认 -> 按「视图-好友」的删除好友规则处理。

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 拉黑 -> 显示确认弹窗；确认后执行并切换为拉黑状态，取消不改变关系。

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 举报 -> 携带当前账号名称、ID和来源页进入举报用户页面。

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 交互 → 第 4.4 项。

[当前批注原文] 5. 点击粉丝数或关注数 -> 查看当前账号的对应关系列表；点击列表账号 -> 进入其主页。

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 交互 → 第 4.5 项。

[当前批注原文] 6. 返回 -> 有来源时回上一页；直接打开原型时回直播广场。

来源：liveshow-proto/prototype/annotations/user.js → user-home.html → 交互 → 第 4.6 项。

- 返回；button；[aria-label="返回"]

- 更多；button；[aria-label="更多"][data-more]

- 粉丝；a；#followersLink

- 关注；a；#followingLink

- 删除好友；button；[data-delete-friend]

- 举报；button；[data-report]

- 拉黑；button；[data-block]

- 取消；button；[data-close-more]

- 取消；button；[data-cancel-delete]

- 确认删除；button；[data-confirm-delete]

- 取消；button；[data-cancel-block]

- 确认拉黑；button；[data-confirm-block]

- +关注；button；[data-follow]

- +加好友；button；[data-add-friend]

- ✉私信；button；[data-message]

- 进入 ${club.hostName} 的主播主页；a；[aria-label="进入 ${club.hostName} 的主播主页"]


## host-home.html / 主播主页

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/host-home.html；执行视角：用户。

[当前批注原文] 用户查看指定主播的资料与社交数据，进入其直播间、粉丝团、礼物展馆或贡献榜。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 字段 → 第 2.2 项。

[当前批注原文] | 主播资料 | 展示账号资料、主播等级、财富等级和当前开播状态。 |

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 字段 → 第 2.3 项。

[当前批注原文] | 粉丝/关注/观众 | 粉丝数为当前仍关注该主播的账号数；关注数为该主播当前仍关注的账号数；观众按历史直播场次累计。 |

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 字段 → 第 2.4 项。

[当前批注原文] | 礼物展馆 | 展示已收到礼物种类数 / 礼物总种类数。 |

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 字段 → 第 2.5 项。

[当前批注原文] | 粉丝团 | 展示团名称、等级、成员数及当前用户团籍。 |

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 字段 → 第 2.6 项。

[当前批注原文] | 关系状态 | 分别展示关注、好友、拉黑和私信权限。 |

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 主播等级与财富等级分别计算，不共用等级值；等级门槛由平台配置。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 直播中才提供当前直播场次入口。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 拉黑后解除双方关注及加入对方粉丝团的关系，好友关系保留；另一方立即退出该主播直播间且拉黑期间不能进入。解除全部拉黑后好友恢复私信权限，已解除的关注和团籍不恢复。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 粉丝团团籍和群籍同步；退出或被移出后等级与亲密度清零。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 运营账号不能加入粉丝团，不展示加入入口。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 数据范围：当前查看主播的资料、历史统计和当前直播状态；不会汇总其他主播数据。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 业务规则 → 第 3.6 项。

[当前批注原文] 1. 粉丝团状态默认未加入；已加入 -> 携带当前主播粉丝团标识进入对应群聊；未加入 -> 打开入团介绍弹层；贡献榜由独立入口进入。运营账号不展示加入入口。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 好友可直接私信；仅从未建立过好友关系时双方各自最多主动发送 3 条；曾为好友但已解除或好友申请处理中时均不可发送。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 好友状态下更多菜单显示删除好友；确认后按用户主页「视图-好友」规则处理。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 拉黑 -> 显示确认弹窗；确认后执行并切换为拉黑状态，取消不改变关系。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 交互 → 第 4.4 项。

[当前批注原文] 5. 举报 -> 携带当前主播账号名称、ID和来源页进入举报用户页面。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 交互 → 第 4.5 项。

[当前批注原文] 6. 点击粉丝数或关注数 -> 查看当前主播的对应关系列表；点击列表账号 -> 进入其主页。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 交互 → 第 4.6 项。

[当前批注原文] 7. 返回 -> 优先回互动通知或开播提醒等明确来源；其他入口回上一页，直接打开原型时回直播广场。

来源：liveshow-proto/prototype/annotations/user.js → host-home.html → 交互 → 第 4.7 项。

- 返回；button；#back

- 更多；button；[aria-label="更多"][data-more]

- ▮▮直播中；button；#liveEntry

- 粉丝；a；#followersLink

- 关注；a；#followingLink

- ♡›；a；#fanClubEntry

- ◇礼物展馆›；a；#giftGalleryEntry

- ♙贡献榜›；a；#rankingEntry

- 删除好友；button；[data-delete-friend]

- 举报；button；[data-report]

- 拉黑；button；[data-block]

- 取消；button；[data-close-more]

- 取消；button；[data-cancel-delete]

- 确认删除；button；[data-confirm-delete]

- 取消；button；[data-cancel-block]

- 确认拉黑；button；[data-confirm-block]

- +关注；button；[data-follow]

- +加好友；button；[data-add-friend]

- ✉私信；button；[data-message]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-join-fan-club]


## host-gift-gallery.html / 礼物展馆

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/host-gift-gallery.html；执行视角：用户。

[当前批注原文] 用户查看指定主播累计收到的礼物、各礼物数量及尚未收到的礼物。

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 字段 → 第 2.2 项。

[当前批注原文] | 累计收到 | 当前主播累计收到的礼物件数。 |

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 字段 → 第 2.3 项。

[当前批注原文] | 已收种类 / 总种类 | 已收到至少 1 件礼物的种类数 / 当前礼物目录总种类数；与主播主页入口展示一致。 |

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 字段 → 第 2.4 项。

[当前批注原文] | 礼物图标 / 名称 | 展示礼物目录中的礼物。 |

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 字段 → 第 2.5 项。

[当前批注原文] | 收到数量 | 按当前主播展示对应礼物的收到数量；没有记录时显示未收到。 |

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 只统计非运营账号的成功礼物记录；失败或撤销记录不计入。

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 礼物下架后不再接收，但历史收到数量和图鉴记录保留。

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 幸运礼物按礼物个数计入收到数量；对应主播收益 = 送出价值 × 后台比例，默认 1%，返奖不影响收益。

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 数据范围：平台礼物目录与当前查看主播的收礼数量；未收到的礼物也展示。

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 排序：沿用礼物目录的配置顺序。

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 业务规则 → 第 3.5 项。

[当前批注原文] 点击返回 -> 回到对应主播主页。

来源：liveshow-proto/prototype/annotations/user.js → host-gift-gallery.html → 交互 → 第 4.1 项。

- 返回；a；#back


## my-fan-clubs.html / 我的粉丝团

模块：我的；物理页面：liveshow-proto/prototype/pages/user/fan-club/my-fan-clubs.html；执行视角：用户。

[当前批注原文] 用户查看当前已加入的粉丝团及个人团内数据，进入对应粉丝群、贡献榜或主播直播间。

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.2 项。

[当前批注原文] | 主播头像 / 主播昵称 | 该粉丝团所属主播的头像与昵称。头像本身不跳转；直播标记为独立入口。 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.3 项。

[当前批注原文] | 粉丝团名称 | 当前粉丝团名称。 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.4 项。

[当前批注原文] | 团等级（团 Lv.n） | 粉丝团整体等级，按当前有效成员向该主播成功送出的全部历史礼物累计金币匹配后台粉丝团等级配置；不按入团时间截断。成员退团、被移除或粉丝团解散后，其历史礼物不再计入。运营账号及其行为数据不计入。 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.5 项。

[当前批注原文] | 加入日期 | 当前用户本次加入该粉丝团的日期；重新入团后更新为本次入团日期。 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.6 项。

[当前批注原文] | 直播标记 | 所属主播直播中时显示；未开播时隐藏。 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.7 项。

[当前批注原文] | 群聊 | 进入当前卡片对应粉丝群的操作入口，不是群聊数量。 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.8 项。

[当前批注原文] | 粉丝等级 | 当前用户对该主播的个人粉丝等级，仅按本次有效团籍期间的送礼贡献匹配后台配置；退团后清零，重新入团从 0 开始。 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.9 项。

[当前批注原文] | 亲密度 | 加入粉丝团后最近 30 天的有效观看分钟数 × 10；仅统计 App 前台、直播间可见且正常播放的时长；退出后清零，迟到的旧观看数据不恢复旧亲密度，也不计入新团籍。 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.10 项。

[当前批注原文] | 总贡献 | 当前用户给该主播累计刷出的贡献，入团前、入团后、退团期间及重新入团后的都算；以礼物成功送达为准，不含运营号虚拟金币。 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.11 项。

[当前批注原文] | 贡献榜头像 | 展示本周贡献榜前三名用户头像，按排名顺序排列；不足三人按实际人数展示，至少展示 1 个头像，即自己。 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.12 项。

[当前批注原文] | 我的排名 | 当前用户在该主播粉丝团本周贡献榜中的名次，与贡献榜头像使用相同统计范围。 |

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 字段 → 第 2.13 项。

[当前批注原文] 1. 一张卡片对应一个当前有效团籍；团籍与群籍同步。退出、被移出或粉丝团解散后，移除对应卡片并解除群聊权限。

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 主动退出或被移出不影响关注，但粉丝等级和亲密度清零，重新加入从 0 开始；历史贡献保留，重新加入后继续计入总贡献和对应周期榜单。拉黑主播会同步解除团籍和关注关系。

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 团等级和个人粉丝等级使用各自后台配置，不可互用。

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 卡片贡献榜只展示当前有效团籍成员，按本周内给当前主播刷出的全部贡献排名，不按入团时间截断；只要给当前主播刷的都算。退团后不展示，重新入团后恢复对应周期内的贡献统计；运营号及其虚拟金币不计入。

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 粉丝团按当前用户本次加入时间倒序排列，最新加入的排在最前。

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 无有效团籍时，显示占位图和「暂未加入粉丝团」，不显示粉丝团卡片；查看器「视图-空白」可演示。

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 业务规则 → 第 3.6 项。

[当前批注原文] 7. 未进入贡献榜时显示「未上榜」；数值缺失时显示 0。

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 业务规则 → 第 3.7 项。

[当前批注原文] 1. 点击「群聊」进入该粉丝团群聊；点击贡献榜整行进入该主播粉丝团的本周贡献榜；点击头像上的直播标记进入该主播当前直播间；返回进入「我的」P019。

来源：liveshow-proto/prototype/annotations/user.js → my-fan-clubs.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- 进入 ${club.name} 粉丝群；a；[aria-label="进入 ${club.name} 粉丝群"]

- ♙贡献榜${club.leaders .map( (avatar) => /* HTML */；button；button:source-19


## fan-contribution-ranking.html / 贡献榜

模块：我的；物理页面：liveshow-proto/prototype/pages/user/fan-club/fan-contribution-ranking.html；执行视角：用户。

[当前批注原文] 用户查看指定主播粉丝团的本周、本月或累计贡献榜，以及自己的贡献和排名。

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 字段 → 第 2.2 项。

[当前批注原文] | 周期 | 默认本月；按平台业务时区计算，本周从周一 00:00 开始，本月从每月 1 日 00:00 开始，累计统计全部历史有效贡献。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 字段 → 第 2.3 项。

[当前批注原文] | 贡献值 | 贡献值 = 当前用户在所选周期内向该主播成功送出的各礼物单价 × 数量之和。幸运礼物按送出礼物价值计算，返奖不冲减贡献值；运营账号不进入任何榜单或排行，其虚拟金币贡献不计入。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 字段 → 第 2.4 项。

[当前批注原文] | 排名 | 依次按贡献值、当前主播粉丝团内的粉丝等级、财富等级从高到低排序，仍相同时按用户 ID 数字部分从小到大排序；不设并列名次。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 字段 → 第 2.5 项。

[当前批注原文] | 榜单数量 | 完成全部排序后显示前 99 名；第 99 名与第 100 名贡献值相同时，继续按后续条件确定顺序。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 字段 → 第 2.6 项。

[当前批注原文] | 我的排名 | 底部置底显示自己的排名和贡献值。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 字段 → 第 2.7 项。

[当前批注原文] 1. 粉丝等级和财富等级最低均为 1 级。

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 失败或撤销的赠送不计入贡献。

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 账号注销后保留历史数值，名称显示“账号已注销”，不可进入主页。

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 榜单只展示当前有效团籍成员；运营账号不能加入粉丝团，也不进入任何榜单或排行。本周、本月和累计贡献都不按入团时间截断，只要给当前主播刷的都算。退团后不展示，重新入团后恢复对应周期内的历史贡献。

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 业务规则 → 第 3.4 项。

[当前批注原文] 切换周期 -> 同步更新前三名、完整榜单和我的排名；点击用户 -> 进入对应主页；返回 -> 回进入时的主播主页或我的粉丝团。

来源：liveshow-proto/prototype/annotations/user.js → fan-contribution-ranking.html → 交互 → 第 4.1 项。

- ‹；button；#backButton

- 本周；button；[data-period="week"]

- 本月；button；[data-period="month"]

- 累计；button；[data-period="total"]


## host-center.html / 主播中心

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/host-center.html；执行视角：主播。

[当前批注原文] 主播查看个人资料、累计数据及今日/本月直播指标，进入主播工具。

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 主播信息字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 主播信息字段 → 第 2.2 项。

[当前批注原文] | 头像 / 昵称 | 当前主播账号的头像和昵称。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 主播信息字段 → 第 2.3 项。

[当前批注原文] | 主播等级 | 昵称旁 Lv.n 为主播等级，按后台主播等级配置匹配分成前累计收益，不含运营号金币；不是财富等级。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 主播信息字段 → 第 2.4 项。

[当前批注原文] | 主播 ID | 当前主播账号的唯一 ID。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 主播信息字段 → 第 2.5 项。

[当前批注原文] | 公会名称 | 当前所属公会名称；点击进入「我的公会」。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 主播信息字段 → 第 2.6 项。

[当前批注原文] | 累计收益 | 当前公会最近一段有效关系期间累计收益，单位为金币；不随今日/本月切换，不是可提现余额。收益计入口径与数据中心一致。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 主播信息字段 → 第 2.7 项。

[当前批注原文] | 粉丝 | 当前关注该主播的用户数，单位为人；不受公会转会影响，不是粉丝团成员数，也不是本期涨粉数。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 主播信息字段 → 第 2.8 项。

[当前批注原文] | 直播权限提示 | 权限关闭时显示「直播权限已关闭，请联系公会」；正常时不显示。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 主播信息字段 → 第 2.9 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 数据中心字段 → 第 3.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 数据中心字段 → 第 3.2 项。

[当前批注原文] | 统计周期 | 默认今日，可切换本月；今日为当前自然日，本月为当前自然月截至当前时间，按平台业务时区计算。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 数据中心字段 → 第 3.3 项。

[当前批注原文] | 收益（今日） / 累计收益（本月） | 所选周期内主播收益，单位为金币。普通/定制礼物及门票按成功支付金币汇总；幸运礼物按送出价值 × 后台比例计算，默认 1%；虚拟金币、失败或撤销消费不计入。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 数据中心字段 → 第 3.4 项。

[当前批注原文] | 时长 | 仅今日显示，表示当日累计直播时长，以小时、分钟展示；与下方有效天进度使用同一时长。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 数据中心字段 → 第 3.5 项。

[当前批注原文] | 有效天数 | 仅本月显示，表示当前公会最近一段有效关系期间达标自然日数量；单日仅累计该段关系期间的直播时长，满 3 小时计 1 天，每日最多计 1 天，不跨公会履历合并。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 数据中心字段 → 第 3.6 项。

[当前批注原文] | 观众人数 | 按所选今日或本月范围去重统计观众人数；同一用户在该周期内重复进入或观看多场直播只计 1 人。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 数据中心字段 → 第 3.7 项。

[当前批注原文] | 涨粉 | 所选周期内新增关注人数-取关人数，可以为负。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 数据中心字段 → 第 3.8 项。

[当前批注原文] | 当日有效天进度 | 仅今日显示：当日累计直播时长 / 3h；进度条按两者比值展示，最高 100%。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 数据中心字段 → 第 3.9 项。

[当前批注原文] | 有效天达标标记 | 满 3 小时后在「当日有效天」标题后显示 ✅；未达标时不显示标记。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 数据中心字段 → 第 3.10 项。

[当前批注原文] | 数据中心入口 | 进入直播数据页，查看收益、时长、观众和粉丝等指标。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 数据中心字段 → 第 3.11 项。

[当前批注原文] 1. 主播身份和直播权限分别管理；账号可用、公会有效、主播认证通过且直播权限开启时才可开播。

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 业务规则 → 第 4.1 项。

[当前批注原文] 2. 收益、时长、有效天、观众、涨粉等数据只展示当前公会最近一段有效关系期间产生的数据；粉丝数、粉丝列表和公会管理不受公会转会影响。

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 业务规则 → 第 4.2 项。

[当前批注原文] 1. 切换今日/本月更新四项周期指标；本月隐藏当日有效天进度。

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 交互 → 第 5.1 项。

[当前批注原文] 2. 点击开始直播再次校验权限，通过后进入开播设置；权限关闭时弹窗提示「直播权限已关闭，请联系公会」，点击「知道了」关闭并留在当前页。

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 交互 → 第 5.2 项。

[当前批注原文] 3. 粉丝列表、粉丝团管理、房管管理分别进入对应页面；粉丝列表和公会管理不受公会转会影响，公会名称及公会管理进入「我的公会」。

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 交互 → 第 5.3 项。

[当前批注原文] 4. 公会通知进入通知列表；角标为当前未读通知数量，0 条时隐藏。直播记录入口当前原型以提示代替跳转。

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 交互 → 第 5.4 项。

[当前批注原文] 1. 直播时长=结束时间 - 开播时间；暂停、断流期间仍计入。

来源：liveshow-proto/prototype/annotations/user.js → host-center.html → 直播时长 → 第 6.1 项。

- ‹；button；button:source-18

- Jakarta Star Agency；a；a:source-27

- 今日；button；[data-period="today"]

- 本月；button；[data-period="month"]

- 数据中心 ›；a；a:source-40

- 开始直播；button；button:source-51

- 粉丝列表；button；button:source-56

- 粉丝团管理；button；button:source-60

- 房管管理；button；button:source-66

- 直播记录；button；button:source-71

- 公会管理；button；button:source-76

- 公会通知；a；#guildNoticeLink

- 知道了；button；button:source-88


## moderator-management.html / 房管管理

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/moderator-management.html；执行视角：主播。

[当前批注原文] 主播查看当前房管，按名称或用户 ID 搜索当前仍关注主播的粉丝并设为房管，或取消已有房管授权。

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 字段 → 第 2.2 项。

[当前批注原文] | 房管 | 展示头像、昵称、用户 ID 和授权状态。 |

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 字段 → 第 2.3 项。

[当前批注原文] | 房管数量 | 最多 3 人，按当前长期授权关系统计。 |

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 仅当前仍关注主播的粉丝可设为房管；目标不得在该主播直播间黑名单内，且双方无账号拉黑关系。

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 房管取消关注主播后，房管身份立即自动解除；重新关注后不自动恢复，须由主播重新添加。

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 已授权后任一方建立账号拉黑关系，房管身份自动解除；取消拉黑后不自动恢复。

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 房管账号被禁用（包括运营账号）后无法登录，已有房管身份立即自动解除。

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 未触发上述解除条件时，授权长期有效；场次结束不清除。

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 房管可在直播间禁言、踢出和屏蔽单条评论；每次处置都按服务端执行时的当前权限重验，撤权先生效则拒绝旧页面提交，已成功处置保留。

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 业务规则 → 第 3.6 项。

[当前批注原文] 7. 数据范围：当前主播仍有效的房管授权；默认按授权时间倒序。

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 业务规则 → 第 3.7 项。

[当前批注原文] 按名称或用户 ID 搜索；仅返回当前仍关注主播、未在该直播间黑名单、双方无账号拉黑关系且当前非房管的粉丝。房管达到 3 人时保留添加入口，点击不执行并提示“已达3人上限”；取消房管 -> 二次确认后立即撤销权限并更新列表；房管取消关注、因拉黑或账号禁用自动解除 -> 立即移出房管列表并更新人数。

来源：liveshow-proto/prototype/annotations/user.js → moderator-management.html → 交互 → 第 4.1 项。

- 返回主播中心；button；[aria-label="返回主播中心"]

- 添加；button；#addManager

- 取消；button；[data-cancel-confirm]

- 确认；button；[data-confirm-cancel]

- 取消房管；button；[data-manager-id="${manager.id}"]


## moderator-search.html / 添加房管

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/moderator-search.html；执行视角：主播。

[当前批注原文] 从房管管理点击添加进入；输入粉丝名称或用户 ID 后进入添加房管搜索结果，返回房管管理。

来源：liveshow-proto/prototype/annotations/user.js → moderator-search.html → 交互 → 第 1.1 项。

- 返回房管管理；button；#back

- 粉丝名称/ID；input；#keyword

- 搜索；button；button:source-23


## moderator-search-results.html / 添加房管

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/moderator-search-results.html；执行视角：主播。

[当前批注原文] 仅搜索当前仍关注主播的粉丝；点击查看资料后可设为房管，确认后返回房管管理。

来源：liveshow-proto/prototype/annotations/user.js → moderator-search-results.html → 业务规则 → 第 1.1 项。

[当前批注原文] 返回添加房管搜索；修改关键词后刷新当前结果。

来源：liveshow-proto/prototype/annotations/user.js → moderator-search-results.html → 交互 → 第 2.1 项。

- 返回搜索；button；#back

- 粉丝名称/ID；input；#keyword

- 搜索；button；button:source-23

- 关闭资料卡；button；#closeManagerProfile

- 取消；button；#cancelManagerProfile

- 设为房管；button；#confirmManager

- 查看 ${item.name} 的资料卡；button；[data-manager-id="${item.id}"][aria-label="查看 ${item.name} 的资料卡"]

- 查看资料；button；[data-manager-id="${item.id}"]


## host-guild-notifications.html / 公会通知

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/host-guild-notifications.html；执行视角：主播。

[当前批注原文] 主播查看公会通知的文字或图片内容，并在当前列表展开长内容。

来源：liveshow-proto/prototype/annotations/user.js → host-guild-notifications.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → host-guild-notifications.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → host-guild-notifications.html → 字段 → 第 2.2 项。

[当前批注原文] | 通知标题 | 展示公会发布的通知标题。 |

来源：liveshow-proto/prototype/annotations/user.js → host-guild-notifications.html → 字段 → 第 2.3 项。

[当前批注原文] | 通知内容 / 图片 | 支持纯文字和图片加文字；长内容可在卡片内展开。 |

来源：liveshow-proto/prototype/annotations/user.js → host-guild-notifications.html → 字段 → 第 2.4 项。

[当前批注原文] | 未读标记 | 未读通知标题旁展示提示点。 |

来源：liveshow-proto/prototype/annotations/user.js → host-guild-notifications.html → 字段 → 第 2.5 项。

[当前批注原文] | 发送时间 | 展示公会实际发送通知的时间。 |

来源：liveshow-proto/prototype/annotations/user.js → host-guild-notifications.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 仅展示当前公会向该主播发送的有效通知；退会后不再接收新通知。

来源：liveshow-proto/prototype/annotations/user.js → host-guild-notifications.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 默认按发送时间倒序。

来源：liveshow-proto/prototype/annotations/user.js → host-guild-notifications.html → 业务规则 → 第 3.2 项。

[当前批注原文] 从主播中心进入时定位并展开指定消息；长内容可继续展开或收起，不进入详情页；进入列表后更新未读数。

来源：liveshow-proto/prototype/annotations/user.js → host-guild-notifications.html → 交互 → 第 4.1 项。

- ‹；button；#backButton

- ${item.expanded ? "收起" : "展开全文"}；button；[data-index="${index}"]


## host-center-pending.html / 申请成为主播

模块：我的；物理页面：liveshow-proto/prototype/pages/user/host/host-center-pending.html；执行视角：主播。

[当前批注原文] 用户无主播身份，点击「主播中心」、「开播」，会进入到申请页。

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 字段 → 第 2.2 项。

[当前批注原文] | banner 图 | 图片由后台上传。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 字段 → 第 2.3 项。

[当前批注原文] | 申请步骤 | 使用时间线依次展示申请加入、公会审核、平台审核、成为主播。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 字段 → 第 2.4 项。

[当前批注原文] | 公会名称 | 在公会审核中和平台审核中展示对应公会名称。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 字段 → 第 2.5 项。

[当前批注原文] | 审核结果 / 时间 | 通过、驳回或已失效由步骤符号表示；下方显示对应时间。审核中和未开始不显示时间。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 字段 → 第 2.6 项。

[当前批注原文] | 步骤状态 / 操作 | 未提交时显示“去加入”；提交后展示申请资料；公会或平台驳回、平台失效时显示“重新申请”。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 字段 → 第 2.7 项。

[当前批注原文] | 页面提示 | 公会停用导致公会初审或平台终审待审核申请失效时，在对应节点展示“申请公会已停用”及失效时间，提示重新选择公会。 |

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 公会审核通过后，自动进入平台审核节点，无需用户再次提交。

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 公会审核中：直播权限仍未申请；点击“审核中”查看公会申请记录。

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 公会驳回：本次申请单结束，展示驳回状态和原因；可重新选择公会并提交新单，平台审核不开始。

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 公会通过后自动进入平台审核；公会显示“已通过”，平台显示“审核中”，不能重复提交或开播。

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 平台驳回：本次申请单结束；旧单公会通过和平台驳回的记录只读保留。“重新申请”生成新单，从公会审核开始，不沿用旧单的通过结果。

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 平台审核通过后即成为主播，时间线最终节点显示已完成，不展示操作按钮。

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 业务规则 → 第 3.6 项。

[当前批注原文] 7. 公会初审或平台终审待审核时申请公会停用，本次申请已失效，不再审核；用户可选择其他启用公会提交新申请，新单重新从公会初审开始。

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 业务规则 → 第 3.7 项。

[当前批注原文] 1. 点击“申请资料”在当前步骤展开或收起；“去加入”以及驳回或已失效后的“重新申请”进入公会选择页，新申请重新由公会审核。

来源：liveshow-proto/prototype/annotations/user.js → host-center-pending.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- ×；button；#applyClose

- birthDate；input；#birthDate

- KTP 身份证件 驾驶证；select；#documentType

- documentFront；input；#documentFront

- documentBack；input；#documentBack

- identityPhoto；input；#identityPhoto

- 提交审核；button；#applySubmit


## start-live-settings.html / 开播设置

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/start-live-settings.html；执行视角：主播。

[当前批注原文] 主播设置本场直播封面、主题、分类、房型、美颜及访问范围，并开始直播。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 字段 → 第 2.2 项。

[当前批注原文] | 封面 | 选填，仅上传图片；属于本次直播场次。 |

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 字段 → 第 2.3 项。

[当前批注原文] | 直播主题 | 最多 40 个字符；属于本次直播场次。 |

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 字段 → 第 2.4 项。

[当前批注原文] | 分类 | 必选，选项由平台配置。 |

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 字段 → 第 2.5 项。

[当前批注原文] | 房型 | 必选，可选普通房、门票房、密码房；可用范围受平台开关控制。 |

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 字段 → 第 2.6 项。

[当前批注原文] | 门票价格 | 门票房必选；后台已启用的价格档位全部平铺展示，只能单选；仅对本次直播场次生效。 |

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 字段 → 第 2.7 项。

[当前批注原文] | 房间密码 | 密码房必填，必须为 4-12 个数字；仅对本次直播场次生效。 |

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 字段 → 第 2.8 项。

[当前批注原文] | 在广场展示 | 开启后在首页热门区域展示，关闭后不展示；无历史时默认开启。 |

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 字段 → 第 2.9 项。

[当前批注原文] | 仅粉丝团成员可进入直播间 | 仅密码房展示。默认读取上次确认值；无历史时默认关闭。 |

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 字段 → 第 2.10 项。

[当前批注原文] 1. 账号可用、公会有效、主播认证通过且直播权限开启时才可开播；直播中权限被关闭 -> 立即结束当前场次。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 每次开播创建新的直播场次；主题、封面、分类、房型、门票和密码均保存到本场，不覆盖历史场次。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 仅普通房支持双主播连麦；门票房和密码房不支持连麦。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 开播需要相机和麦克风权限；不增加产品说明弹窗，首次使用时直接调用系统权限弹窗。开发需配置系统权限用途文案：“用于拍摄直播画面”“用于采集直播声音”。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 上传封面使用系统照片选择器，仅读取用户选中的图片，不申请完整相册权限。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. “在广场展示”仅控制是否在首页热门区域展示，不参与任何用户准入或拦截判断。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 业务规则 → 第 3.6 项。

[当前批注原文] 7. 开启“仅粉丝团成员可进入直播间”后，只有当前有效粉丝团成员可继续输入密码；非成员不可进入。主播未创建粉丝团时不可开启。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 业务规则 → 第 3.7 项。

[当前批注原文] 8. 两个开关在确认房型后保存为下次默认值；首次使用默认“在广场展示”开启、成员限制关闭。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 业务规则 → 第 3.8 项。

[当前批注原文] 1. 选择门票房时，平铺展示后台已启用的门票价格档位，用户单选；未选择或档位已停用时不保存并提示“请选择有效的门票价格”。密码必须为 4-12 个数字；无效时保留输入并提示“密码必须是4-12个数字”。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 恢复默认美颜 -> 清空当前选中项并将全部参数重置为 50。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 点击开始直播 -> 开播条件和场次字段校验通过后检查相机、麦克风权限；未申请时直接调用系统授权，已授权时创建新场次并显示 3 秒开播倒计时，倒计时结束后进入【直播间-主播视角】。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 相机或麦克风权限被拒绝 -> 停留当前页，提示“权限未开启，请前往系统设置”，提供“取消、前往设置”。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 交互 → 第 4.4 项。

[当前批注原文] 5. 点击修改封面 -> 直接打开系统照片选择器；取消选择时保留原封面。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 交互 → 第 4.5 项。

[当前批注原文] 6. 切换两个访问开关后点击确认 -> 保存本场配置和下次默认值；关闭抽屉或点击遮罩 -> 不保存修改。

来源：liveshow-proto/prototype/annotations/user.js → start-live-settings.html → 交互 → 第 4.6 项。

- 返回主播中心；button；[aria-label="返回主播中心"]

- 切换摄像头；button；#cameraSwitch

- cover；input；#cover

- 修改封面；button；[aria-label="修改封面"]

- 今晚唱到你睡着修改主题；button；#titleAction

- 唱歌 ›；button；#categoryEntry

- 普通 ›；button；#roomEntry

- 美颜设置；button；#beautyEntry

- ◉ 开始直播；button；#start

- ×；button；[data-close="titleSheet"]

- titleInput；input；#titleInput

- 保存；button；#saveTitle

- ×；button；[data-close="categorySheet"]

- ×；button；[data-close="roomSheet"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- 设置 4-12 位密码；input；#roomPassword

- 在广场展示；button；#plazaSwitch

- 仅粉丝团成员可进入直播间；button；#fanClubOnlySwitch

- 确认；button；#saveRoom

- 美颜；button；[data-beauty-tab="beauty"]

- 美型；button；[data-beauty-tab="shape"]

- 恢复默认；button；#beautyReset

- ×；button；[data-close="beautySheet"]

- 美颜参数；input；#beautyRange

- ticketPrice；input；[name="ticketPrice"]

- ${item}；button；[data-beauty-item="${item}"]

- ${item}；button；button:source-0


## fan-list.html / 粉丝列表

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/fan-list.html；执行视角：主播。

[当前批注原文] 主播查看关注自己的粉丝资料，并点击粉丝进入对应用户主页。

来源：liveshow-proto/prototype/annotations/user.js → fan-list.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → fan-list.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → fan-list.html → 字段 → 第 2.2 项。

[当前批注原文] | 粉丝 | 仅展示当前仍关注该主播的用户。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-list.html → 字段 → 第 2.3 项。

[当前批注原文] | 财富等级 | 按用户累计成功送礼贡献匹配后台财富等级门槛；装扮购买和门票不计。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-list.html → 字段 → 第 2.4 项。

[当前批注原文] | 装扮 | 展示当前已穿戴且有效的一个代表性装扮；过期后移除。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-list.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 取消关注或拉黑主播后立即从粉丝列表移除；粉丝关系与好友、粉丝团关系分别维护。

来源：liveshow-proto/prototype/annotations/user.js → fan-list.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 数据范围：当前仍关注该主播的用户；默认按关注时间倒序。

来源：liveshow-proto/prototype/annotations/user.js → fan-list.html → 业务规则 → 第 3.2 项。

[当前批注原文] 点击用户 -> 进入对应用户主页；列表随新增关注和关系解除实时更新。

来源：liveshow-proto/prototype/annotations/user.js → fan-list.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- 查看 ${fan.name} 的主页；button；[data-name="${fan.name}"][aria-label="查看 ${fan.name} 的主页"]


## fan-club.html / 粉丝团

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/fan-club.html；执行视角：主播。

[当前批注原文] 主播查看粉丝团成员和贡献，切换成员排序、移除成员或进入粉丝团设置。

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 字段 → 第 2.2 项。

[当前批注原文] | 成员 | 展示头像、昵称、粉丝等级、亲密度和加入时间。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 字段 → 第 2.3 项。

[当前批注原文] | 成员数 | 按当前有效团籍统计，上限 500 人。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 字段 → 第 2.4 项。

[当前批注原文] | 加入条件 | 展示当前关注和累计贡献门槛。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 加入条件由主播配置；一期每位主播仅一个粉丝团，满 500 人拒绝新成员。

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 移除成员后团籍和群籍同步解除；不影响关注，粉丝等级与亲密度清零，重新加入从 0 开始。退出与新加入按服务端成功顺序更新团籍、群籍和成员数。

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 数据范围：当前主播粉丝团的有效成员。

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 排序：默认按给当前主播刷出的全部历史贡献从高到低；“本月最多”按本月内的全部贡献从高到低；“最新加入”按加入时间从新到旧；数值或时间相同时按用户 ID 升序。

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 业务规则 → 第 3.4 项。

[当前批注原文] 1. 切换累计最多、本月最多或最新加入 -> 按对应规则重新排列当前成员。

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 单人禁言 -> 二次确认后限制该成员群内发言；禁言绑定账号和该粉丝群，退团重入仍生效直至解除。左滑成员 -> 显示移除操作，确认后同步更新团籍、群籍及成员数。

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 点击粉丝团设置 -> 进入设置页；点击成员 -> 原型以资料提示反馈。

来源：liveshow-proto/prototype/annotations/user.js → fan-club.html → 交互 → 第 4.3 项。

- ‹；button；button:source-17

- 编辑；button；#edit

- 累计最多；button；[data-sort="total"]

- 本月最多；button；[data-sort="month"]

- 最新加入；button；[data-sort="joined"]

- RRinaLv.18灯牌 8粉丝 Lv.11亲密度 8.860加入 2026.06.18◆25.600移除；article；[data-name="Rina"][data-total="25600"][data-month="2150"][data-joined="2026-06-18"]

- 移除；button；button:source-44

- MMayaLv.15灯牌 6粉丝 Lv.9亲密度 6.480加入 2026.06.26◆18.240移除；article；[data-name="Maya"][data-total="18240"][data-month="3460"][data-joined="2026-06-26"]

- 移除；button；button:source-59

- DDewiLv.12灯牌 5粉丝 Lv.7亲密度 4.260加入 2026.07.04◆9.860移除；article；[data-name="Dewi"][data-total="9860"][data-month="1680"][data-joined="2026-07-04"]

- 移除；button；button:source-74

- 安AndiLv.12灯牌 3粉丝 Lv.3亲密度 1.860加入 2026.07.13◆4.820移除；article；[data-name="Andi"][data-total="4820"][data-month="2920"][data-joined="2026-07-13"]

- 移除；button；button:source-89

- 取消；button；#cancel

- 确认移除；button；#confirm


## fan-club-settings.html / 粉丝团设置

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/fan-club-settings.html；执行视角：主播。

[当前批注原文] 主播修改自己的粉丝团名称及加入条件，并保存设置。

来源：liveshow-proto/prototype/annotations/user.js → fan-club-settings.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → fan-club-settings.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → fan-club-settings.html → 字段 → 第 2.2 项。

[当前批注原文] | 粉丝团名称 | 手动填写，不默认生成；首次创建为空，必填，最多 20 个字符。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-club-settings.html → 字段 → 第 2.3 项。

[当前批注原文] | 需要关注 | 默认开启；开启后，新成员加入前必须已关注主播。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-club-settings.html → 字段 → 第 2.4 项。

[当前批注原文] | 累计贡献 | 默认 0；必填，最小值为 0，仅允许整数；统计用户给当前主播刷出的全部历史贡献，不按入团时间截断。 |

来源：liveshow-proto/prototype/annotations/user.js → fan-club-settings.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 仅粉丝团所属主播可修改；保存后的加入条件只用于后续加入校验，不移除已在团成员。新成员提交加入时重新读取最新条件及已确认的历史送礼贡献，尚未完成的送礼不计。

来源：liveshow-proto/prototype/annotations/user.js → fan-club-settings.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 数据范围：仅当前主播自己的粉丝团名称和加入条件。

来源：liveshow-proto/prototype/annotations/user.js → fan-club-settings.html → 业务规则 → 第 3.2 项。

[当前批注原文] 1. 名称为空或累计贡献无效 -> 保存按钮不可用。

来源：liveshow-proto/prototype/annotations/user.js → fan-club-settings.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 校验通过并保存成功 -> 更新粉丝团加入条件。

来源：liveshow-proto/prototype/annotations/user.js → fan-club-settings.html → 交互 → 第 4.2 项。

- 返回粉丝团；button；[aria-label="返回粉丝团"]

- clubName；input；#clubName

- followSwitch；button；#followSwitch

- contribution；input；#contribution

- 保存；button；#save


## live-data.html / 直播数据

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/live-data.html；执行视角：主播。

[当前批注原文] 主播按日或月查看直播收益、时长、观众及粉丝相关指标和趋势。

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 字段 → 第 2.2 项。

[当前批注原文] | 收益 | 普通/定制礼物及门票按成功支付金币汇总；幸运礼物按送出价值 × 后台比例汇总，默认 1%，返奖不影响；虚拟金币、失败或撤销消费不计入。 |

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 字段 → 第 2.3 项。

[当前批注原文] | 有效天数 | 仅月数据展示；当前公会最近一段有效关系期间，每个自然日直播时长满 3 小时计 1 天，每日最多 1 天，不跨公会履历合并。 |

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 字段 → 第 2.4 项。

[当前批注原文] | 开播时长 | 日数据卡片汇总近 7 天，月数据卡片汇总最近月的直播时长。 |

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 字段 → 第 2.5 项。

[当前批注原文] | 观众人次 | 按直播场次进入行为累计；同一用户重复进入不同场次分别计入。 |

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 字段 → 第 2.6 项。

[当前批注原文] | 新增粉丝/送礼人数 | 新增粉丝为对应周期新增关注人数-取关人数，可以为负；送礼人数按对应周期的送礼用户去重统计。 |

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 字段 → 第 2.7 项。

[当前批注原文] | 礼物数量 | 仅日数据展示，按近 7 天收到的礼物件数累计。 |

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 数据来自已开始的直播场次；场次结束后保留历史快照。

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 仅统计当前主播在当前公会最近一段有效关系期间的数据。日数据卡片及趋势展示近 7 天，月数据卡片展示最近月、趋势展示近 6 月；明细按日期或月份倒序。明细范围筛选不改变顶部卡片和趋势，无记录时显示空态。

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 业务规则 → 第 3.2 项。

[当前批注原文] 切换日/月数据 -> 更新对应卡片、趋势和明细；选择日期或月份范围 -> 只筛选当前明细。点击每日明细行进入直播记录页，该页使用自己的日期筛选。

来源：liveshow-proto/prototype/annotations/user.js → live-data.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- 日数据；button；[data-mode="day"]

- 月数据；button；[data-mode="month"]

- 10/8/2026~16/8/2026⌄；button；#detailFilter

- 取消；button；#pickerCancel

- 确定；button；#pickerConfirm

- "2026-08-16" ? "disabled" : ""}>${day}；button；[data-date="${key}"]

- 上个月；button；#previousMonth

- 下个月；button；#nextMonth

- 上一年；button；#previousYear

- 下一年；button；#nextYear

- ${metric.label}${metric.value}；button；[data-metric="${metric.key}"]


## live-records.html / 直播记录

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/live-records.html；执行视角：主播。

[当前批注原文] 主播按日期范围查看自己的直播场次、收益和时长汇总，并查看单场数据。

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 字段 → 第 2.2 项。

[当前批注原文] | 直播场次 | 展示场次 ID、开播主题、封面、房型和分类快照。 |

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 字段 → 第 2.3 项。

[当前批注原文] | 开播/结束时间 | 使用服务端场次时间；直播中记录结束时间为空。 |

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 字段 → 第 2.4 项。

[当前批注原文] | 时长 | 已结束按结束时间 - 开播时间计算；直播中按当前时间 - 开播时间计算。 |

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 字段 → 第 2.5 项。

[当前批注原文] | 观众人数/收益 | 观众人数使用场次统计值；收益按主播收益口径汇总，不等于榜单贡献值。 |

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 每场记录保存开播时的主题、封面、分类、房型和准入配置快照，历史记录不随当前设置变更。

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 收益 = 当前筛选范围内各场次主播收益之和；普通/定制礼物和门票按成功支付金币，幸运礼物按送出价值 × 后台比例，默认 1%，返奖不影响。

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 总时长 = 当前筛选范围内各场次直播时长之和；直播场次 = 当前范围内已创建且实际开始的场次数。

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 观众人数展示当前场次的统计值。

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 开播时间使用 dd/mm/yyyy HH.mm；筛选条件只使用日期。

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 数据范围：当前主播在当前公会最近一段有效关系期间、筛选日期范围内已实际开始的直播场次；默认近 7 天。更早公会履历的场次不展示。

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 业务规则 → 第 3.6 项。

[当前批注原文] 7. 排序：按开播时间倒序展示。

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 业务规则 → 第 3.7 项。

[当前批注原文] 1. 默认展示近 7 天；可选择本周、本月、上月、单日或连续日期范围。

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 日期范围变化 -> 同步更新场次列表和汇总指标。

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 点击场次 -> 查看该场次的数据和礼物明细。

来源：liveshow-proto/prototype/annotations/user.js → live-records.html → 交互 → 第 4.3 项。

- ‹；button；button:source-17

- 10/8/2026 ~ 17/8/2026⌄；button；#dateTrigger

- 本月⌄；button；#quickTrigger

- 本月；button；[data-quick-range="month"]

- 本周；button；[data-quick-range="week"]

- 上月；button；[data-quick-range="previousMonth"]

- 自定义；button；[data-quick-range="custom"]

- 取消；button；#pickerCancel

- 确定；button；#pickerConfirm

- 查看${record.title}直播场次详情；a；[data-date="${record.date}"][aria-label="查看${record.title}直播场次详情"]

- ${day}；button；[data-date="${key}"]

- 上个月；button；#previousMonth

- 下个月；button；#nextMonth


## live-session-detail.html / 直播场次详情

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/live-session-detail.html；执行视角：主播。

[当前批注原文] 仅展示当前主播从直播记录进入的场次；返回直播记录。

来源：liveshow-proto/prototype/annotations/user.js → live-session-detail.html → 场次范围 → 第 1.1 项。

[当前批注原文] 礼物收益仅包含本场礼物产生的主播收益；门票房列表中的本场收益还包含门票收益。送礼消费与主播收益是不同指标，普通、定制礼物两者金额可相同；幸运礼物收益按送出价值和配置比例计算。

来源：liveshow-proto/prototype/annotations/user.js → live-session-detail.html → 收益口径 → 第 2.1 项。

[当前批注原文] 仅展示非运营账号成功赠送的记录；点击一笔记录查看赠送时间、礼物信息、消费金币和送礼用户。

来源：liveshow-proto/prototype/annotations/user.js → live-session-detail.html → 送礼明细 → 第 3.1 项。

- 返回直播记录；a；[aria-label="返回直播记录"]

- 关闭；button；#closeGiftDetail

- 查看${record.name}送礼详情；button；[data-gift-id="${record.id}"][aria-label="查看${record.name}送礼详情"]


## recharge.html / 余额充值

模块：钱包与账单；物理页面：liveshow-proto/prototype/pages/user/wallet/recharge.html；执行视角：用户。

[当前批注原文] 用户查看金币余额和充值套餐，选择套餐发起支付或查看余额明细。

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 字段 → 第 2.2 项。

[当前批注原文] | 金币余额 | 当前账号可用金币余额，单位为金币；不是现金余额或主播收益。 |

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 字段 → 第 2.3 项。

[当前批注原文] | 明细 | 金币收支明细入口，进入余额明细页。 |

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 字段 → 第 2.4 项。

[当前批注原文] | 套餐配图 | 使用后台上传的套餐封面。 |

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 字段 → 第 2.5 项。

[当前批注原文] | 基础金币 | 套餐包含的充值金币，不含赠送金币；取后台充值金币配置。 |

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 字段 → 第 2.6 项。

[当前批注原文] | 赠送金币 | 「+数值」显示后台配置的赠送金币数量；到账金币 = 基础金币 + 赠送金币。 |

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 字段 → 第 2.7 项。

[当前批注原文] | 赠送比例标签 | 赠送比例 = 赠送金币 ÷ 基础金币 × 100%，与赠送金币数量分别显示。 |

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 字段 → 第 2.8 项。

[当前批注原文] | 套餐类型 | 首充、活动、常规；首充套餐仅对具有首充资格的账号展示。 |

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 字段 → 第 2.9 项。

[当前批注原文] | 活动倒计时 | 限时套餐剩余可购买时间，格式为时:分:秒，对应后台活动结束时间。 |

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 字段 → 第 2.10 项。

[当前批注原文] | 价格 / 支付按钮 | 当前套餐实际支付金额，单位 USD，保留两位小数；点击发起该套餐支付。 |

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 字段 → 第 2.11 项。

[当前批注原文] 1. 仅展示当前账号可购买的上架套餐；首充套餐仅对具有首充资格的账号展示，活动套餐须处于有效期且未达到单用户限购次数。套餐先按类型顺序展示：首充、活动、常规；同一类型内再按后台排序值从高到低展示，排序值相同时按套餐 ID 升序。

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 活动套餐每笔支付成功订单占用 1 次限购；0 表示不限购，全额退款不恢复次数。

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 到账金币以下单时套餐快照为准；支付成功后增加余额并生成充值记录，同一订单重复回调只入账一次；失败、超时或取消不增加余额。订单有效期后才确认的支付成功不自动入账，先查询渠道并标为待退款或待人工核对，不与用户新购订单混合。

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 用户侧不提供退款操作。充值订单主动或被动退款后，只扣回该订单到账金币；余额不足可为负，后续充值先抵扣负余额。已送出的礼物、已完成的门票消费及主播收益不变。

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 运营账号不可进入充值页或发起充值。

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 业务规则 → 第 3.5 项。

[当前批注原文] 1. 点击套餐价格按钮发起支付；本页无支付渠道选择控件，原型以支付提示代替实际支付。

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 支付成功后刷新余额和可购买套餐；失败或取消保留原余额并提示结果。

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 点击「明细」进入余额明细页；返回进入时的页面，直接打开时回「我的」。

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 交互 → 第 4.3 项。

[当前批注原文] 1. 历史无成功充值订单时具有首充资格；首次充值成功后取消资格并隐藏首充标记。

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 购买边界 → 第 5.1 项。

[当前批注原文] 2. 下单前套餐失效则不可购买；订单已创建时按订单快照在支付有效期内完成。有效期后才确认成功的支付不自动加金币，按原订单核对或退款。无可购套餐时显示空状态。

来源：liveshow-proto/prototype/annotations/user.js → recharge.html → 购买边界 → 第 5.2 项。

- 返回；a；[aria-label="返回"]

- 明细；a；a:source-18

- ${item.price}；button；[data-price="${item.price}"]

- ${item.price}；button；[data-price="${item.price}"]


## balance-detail.html / 余额明细

模块：钱包与账单；物理页面：liveshow-proto/prototype/pages/user/wallet/balance-detail.html；执行视角：用户。

[当前批注原文] 用户查看自己的金币收支记录，按记录进入对应订单详情。

来源：liveshow-proto/prototype/annotations/user.js → balance-detail.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → balance-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → balance-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 变动类型 | 金币充值、任务奖励、邀请奖励、幸运礼物返奖、赠送普通礼物、赠送定制礼物、赠送幸运礼物、购买门票、购买道具、充值退款。 |

来源：liveshow-proto/prototype/annotations/user.js → balance-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 变动金币 | 正数表示余额增加，负数表示余额减少；幸运礼物购买和返奖分别生成流水。 |

来源：liveshow-proto/prototype/annotations/user.js → balance-detail.html → 字段 → 第 2.4 项。

[当前批注原文] | 发生时间 | 展示该条金币流水的日期和时间。 |

来源：liveshow-proto/prototype/annotations/user.js → balance-detail.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 流水只增不改；充值订单主动或被动退款以独立金币扣减流水体现。余额可为负，负余额时不可消费，后续充值先抵扣负值。

来源：liveshow-proto/prototype/annotations/user.js → balance-detail.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 数据范围：当前登录账号的金币流水；扣减类流水排在上方，增加类流水排在下方；同一组内按发生时间倒序，时间相同按流水 ID 从大到小。

来源：liveshow-proto/prototype/annotations/user.js → balance-detail.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 同一消费或奖励的超时重试先查原操作编号；已成功只返回原流水，不重复扣款、发权益或发奖。充值退款与消费按服务端成功顺序逐笔记账，已完成消费不因后续退款撤销。

来源：liveshow-proto/prototype/annotations/user.js → balance-detail.html → 业务规则 → 第 3.3 项。

[当前批注原文] 点击流水 -> 按类型进入充值、奖励、礼物、门票或道具详情；每条流水均可查看对应明细。

来源：liveshow-proto/prototype/annotations/user.js → balance-detail.html → 交互 → 第 4.1 项。

- 返回；a；[aria-label="返回"]


## order-income-detail.html / 订单详情

模块：钱包与账单；物理页面：liveshow-proto/prototype/pages/user/wallet/order-income-detail.html；执行视角：用户。

[当前批注原文] 用户查看一笔金币充值或充值退款明细。

来源：liveshow-proto/prototype/annotations/user.js → order-income-detail.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → order-income-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → order-income-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 金币充值 | 明细类型、套餐名称、套餐金币、赠送金币、支付金额、支付渠道、支付时间。 |

来源：liveshow-proto/prototype/annotations/user.js → order-income-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 充值退款 | 明细类型、套餐名称、套餐金币、赠送金币、支付金额、支付渠道、支付时间、退款金额、扣回金币、退款原因、退款时间。 |

来源：liveshow-proto/prototype/annotations/user.js → order-income-detail.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 用户侧不提供退款操作；充值订单主动或被动退款生成金币扣减流水，不撤销已送出的礼物和已完成的门票消费，也不影响主播收益。重复支付回调不得重复入账。

来源：liveshow-proto/prototype/annotations/user.js → order-income-detail.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 数据范围：当前用户所选的单笔充值订单，金额与金币使用该订单的套餐快照。

来源：liveshow-proto/prototype/annotations/user.js → order-income-detail.html → 业务规则 → 第 3.2 项。

[当前批注原文] 订单状态变化 -> 刷新状态、时间和关联余额流水；返回 -> 回到账单列表并保留筛选位置。

来源：liveshow-proto/prototype/annotations/user.js → order-income-detail.html → 交互 → 第 4.1 项。

- 返回；a；[aria-label="返回"]


## order-expense-detail.html / 订单详情

模块：钱包与账单；物理页面：liveshow-proto/prototype/pages/user/wallet/order-expense-detail.html；执行视角：用户。

[当前批注原文] 用户查看赠送礼物或幸运礼物返奖明细。

来源：liveshow-proto/prototype/annotations/user.js → order-expense-detail.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → order-expense-detail.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → order-expense-detail.html → 字段 → 第 2.2 项。

[当前批注原文] | 赠送礼物 | 普通、定制、幸运礼物均展示礼物名称、数量、主播名称、主播 ID、直播场次 ID、礼物价值、赠送时间。 |

来源：liveshow-proto/prototype/annotations/user.js → order-expense-detail.html → 字段 → 第 2.3 项。

[当前批注原文] | 幸运礼物返奖 | 额外展示返奖金币和返奖时间。 |

来源：liveshow-proto/prototype/annotations/user.js → order-expense-detail.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 幸运礼物购买和返奖分别生成两条流水；购买流水扣减礼物价值，返奖流水增加返奖金币。

来源：liveshow-proto/prototype/annotations/user.js → order-expense-detail.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 已成功赠送的礼物和已购买门票不支持退款。

来源：liveshow-proto/prototype/annotations/user.js → order-expense-detail.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 数据范围：当前用户所选的单笔礼物或返奖流水，字段使用赠送和开奖时的记录快照。

来源：liveshow-proto/prototype/annotations/user.js → order-expense-detail.html → 业务规则 → 第 3.3 项。

[当前批注原文] 点击业务对象 -> 进入仍可访问的主播或场次信息；对象已失效时仅保留订单快照，不重新发起消费。

来源：liveshow-proto/prototype/annotations/user.js → order-expense-detail.html → 交互 → 第 4.1 项。

- 返回；a；[aria-label="返回"]


## reward-detail.html / 订单详情

模块：钱包与账单；物理页面：liveshow-proto/prototype/pages/user/wallet/reward-detail.html；执行视角：用户。

[当前批注原文] | 类型 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → reward-detail.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → reward-detail.html → 字段 → 第 1.2 项。

[当前批注原文] | 任务奖励 | 明细类型、任务类型（签到任务、观看直播、送出礼物、分享直播间）、奖励金币、获得时间。 |

来源：liveshow-proto/prototype/annotations/user.js → reward-detail.html → 字段 → 第 1.3 项。

[当前批注原文] | 邀请奖励 | 明细类型、奖励金币、获得时间。 |

来源：liveshow-proto/prototype/annotations/user.js → reward-detail.html → 字段 → 第 1.4 项。

[当前批注原文] 任务或邀请奖励到账后生成余额流水；同一奖励不可重复入账。

来源：liveshow-proto/prototype/annotations/user.js → reward-detail.html → 业务规则 → 第 2.1 项。

- 返回；a；[aria-label="返回"]


## ticket-order-detail.html / 订单详情

模块：钱包与账单；物理页面：liveshow-proto/prototype/pages/user/wallet/ticket-order-detail.html；执行视角：用户。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → ticket-order-detail.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → ticket-order-detail.html → 字段 → 第 1.2 项。

[当前批注原文] | 购买门票 | 明细类型、主播名称、直播间 ID、直播场次 ID、门票金额、购买时间。 |

来源：liveshow-proto/prototype/annotations/user.js → ticket-order-detail.html → 字段 → 第 1.3 项。

[当前批注原文] 门票仅对当前直播场次有效；场次结束或被踢出后失效，已支付门票不退款。

来源：liveshow-proto/prototype/annotations/user.js → ticket-order-detail.html → 业务规则 → 第 2.1 项。

- 返回；a；[aria-label="返回"]


## prop-order-detail.html / 订单详情

模块：钱包与账单；物理页面：liveshow-proto/prototype/pages/user/wallet/prop-order-detail.html；执行视角：用户。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → prop-order-detail.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → prop-order-detail.html → 字段 → 第 1.2 项。

[当前批注原文] | 购买道具 | 明细类型、道具类型、道具单价、道具名称、购买时间。 |

来源：liveshow-proto/prototype/annotations/user.js → prop-order-detail.html → 字段 → 第 1.3 项。

[当前批注原文] 购买道具成功后扣减金币并生成余额流水；道具进入当前账号的已拥有列表。

来源：liveshow-proto/prototype/annotations/user.js → prop-order-detail.html → 业务规则 → 第 2.1 项。

- 返回；a；[aria-label="返回"]


## auth-login-register.html / 登录与注册

模块：系统入口；物理页面：liveshow-proto/prototype/pages/user/auth/auth-login-register.html；执行视角：用户。

[当前批注原文] 用户首次或再次进入 App，通过第三方账号、手机号或邮箱进入账号流程。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 字段 → 第 2.2 项。

[当前批注原文] | Google | 第三方一键登录主入口；点击后唤起 Google 授权。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 字段 → 第 2.3 项。

[当前批注原文] | Facebook | 第三方一键登录入口；点击后唤起 Facebook 授权。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 字段 → 第 2.4 项。

[当前批注原文] | Apple ID | 第三方一键登录入口，仅在 iOS 展示；点击后唤起 Apple 授权。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 字段 → 第 2.5 项。

[当前批注原文] | TikTok | 第三方一键登录入口；点击后唤起 TikTok 授权。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 字段 → 第 2.6 项。

[当前批注原文] | 手机号 | 进入手机号密码或短信验证码登录页。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 字段 → 第 2.7 项。

[当前批注原文] | 邮箱 | 进入邮箱密码或邮箱验证码登录页。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 字段 → 第 2.8 项。

[当前批注原文] | 游客进入 | 不创建登录会话，进入游客可访问页面。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 字段 → 第 2.9 项。

[当前批注原文] | 协议确认 | 发起登录前必须同意当前版本《用户协议》和《隐私政策》。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 字段 → 第 2.10 项。

[当前批注原文] 1. Google、Facebook、Apple ID、TikTok 授权成功后，按对应平台账号标识查询 Luma Live 账号。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 所有新注册账号首次授权成功 -> 自动创建账号，生成用户 ID、默认昵称和默认头像，并进入资料补全；已有账号 -> 建立登录会话并进入首页。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 用户取消授权、授权失败或未取得有效账号标识 -> 不创建账号、不建立登录会话，停留本页并提示结果。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 账号状态为封禁 -> 不建立登录会话，停留本页并 Toast 提示“账号已被封禁”；已有会话立即失效，旧用户会话中未成功的请求一律拒绝，已成功操作保留。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 账号处于注销冷静期 -> 不建立常规登录会话，展示注销冷静期弹窗；冷静期内账号及相关数据保留。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. Apple ID 仅在 iOS 展示。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 业务规则 → 第 3.6 项。

[当前批注原文] 7. 游客白名单为首页、主播榜、贡献榜、福利页和邀请好友页；其余页面及账号动作需登录。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 业务规则 → 第 3.7 项。

[当前批注原文] 8. 用户、主播和运营账号均仅支持单设备登录；新设备登录成功后，旧设备会话立即失效；新设备登录失败不影响旧设备现有会话。旧设备迟到的退出请求只能退出原会话，不影响新设备会话。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 业务规则 → 第 3.8 项。

[当前批注原文] 9. 冷静期内又被封禁时不能取消注销，封禁不暂停原七日倒计时；期满仍删除。解封时若尚在冷静期，则沿用原截止时间和取消入口。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 业务规则 → 第 3.9 项。

[当前批注原文] 1. 未勾选协议 -> 点击 Google、Facebook、Apple ID 或 TikTok -> 提示先同意《用户协议》和《隐私政策》，不发起授权。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 已勾选协议 -> 点击任一第三方入口 -> 唤起对应平台授权；授权成功后按新老账号分流。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 第三方授权失败 -> 停留本页并 Toast 提示“登录失败，请重试”；取消授权 -> Toast 提示“已取消授权”。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 授权成功但账号已封禁 -> 停留本页并 Toast 提示“账号已被封禁”。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 交互 → 第 4.4 项。

[当前批注原文] 5. 账号处于注销冷静期 -> 展示可取消截止时间及“暂不取消、取消注销”；取消注销后恢复账号并直接登录。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 交互 → 第 4.5 项。

[当前批注原文] 6. 点击手机号登录 -> 进入手机号登录页。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 交互 → 第 4.6 项。

[当前批注原文] 7. 点击邮箱 -> 进入邮箱登录页。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 交互 → 第 4.7 项。

[当前批注原文] 8. 点击游客进入 -> 不校验登录协议，直接以游客身份进入首页。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 交互 → 第 4.8 项。

[当前批注原文] 9. 旧设备检测到会话失效 -> 提示“账号已在其他设备登录”；确认后清除本地会话并返回登录与注册页，不继续执行原操作。

来源：liveshow-proto/prototype/annotations/user.js → auth-login-register.html → 交互 → 第 4.9 项。

- 游客进入 ›；button；#guestEntry

- G使用 Google 账号；button；[data-provider="Google"]

- 使用手机号；button；#openPhone

- 邮箱登录；button；#openEmail

- Apple 登录；button；[data-provider="Apple ID"][aria-label="Apple 登录"]

- TikTok 登录；button；[data-provider="TikTok"][aria-label="TikTok 登录"]

- Facebook 登录；button；[data-provider="Facebook"][aria-label="Facebook 登录"]

- agreement；input；#agreement

- 《用户协议》；a；[data-policy="用户协议"]

- 《隐私政策》；a；[data-policy="隐私政策"]

- 进入首页；button；#enterApp

- 暂不取消；button；#keepDeletion

- 取消注销；button；#cancelDeletion


## auth-profile-completion.html / 资料补全

模块：系统入口；物理页面：liveshow-proto/prototype/pages/user/auth/auth-profile-completion.html；执行视角：用户。

[当前批注原文] 新用户首次授权成功后补全头像和昵称。

来源：liveshow-proto/prototype/annotations/user.js → auth-profile-completion.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → auth-profile-completion.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → auth-profile-completion.html → 字段 → 第 2.2 项。

[当前批注原文] | 头像 | 默认使用系统头像，可选择预置头像。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-profile-completion.html → 字段 → 第 2.3 项。

[当前批注原文] | 昵称 | 默认使用系统昵称；保存时不能为空，最长 20 个字符。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-profile-completion.html → 字段 → 第 2.4 项。

[当前批注原文] 仅用于新用户首次登录后的资料补全；保存后使用用户填写的资料，跳过则保留系统默认头像和昵称。

来源：liveshow-proto/prototype/annotations/user.js → auth-profile-completion.html → 业务规则 → 第 3.1 项。

[当前批注原文] 1. 保存 -> 校验昵称 -> 保存资料并进入首页。

来源：liveshow-proto/prototype/annotations/user.js → auth-profile-completion.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 跳过 -> 保留系统默认资料并进入首页。

来源：liveshow-proto/prototype/annotations/user.js → auth-profile-completion.html → 交互 → 第 4.2 项。

- 更换头像；button；#avatar

- 更换头像；button；#changeAvatar

- 输入昵称；input；#nickname

- 保存并进入首页；button；#save

- 先跳过 以后再改；button；#skip

- 取消；button；#cancelPicker


## auth-phone-login.html / 手机号登录

模块：系统入口；物理页面：liveshow-proto/prototype/pages/user/auth/auth-phone-login.html；执行视角：用户。

[当前批注原文] 用户使用手机号，通过密码或短信验证码登录。

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 字段 → 第 2.2 项。

[当前批注原文] | 国家或地区区号 | 入口仅展示区号，不显示国旗；默认按设备地区匹配，无法识别时使用印度尼西亚 +62。点击进入独立选择页；不提供中国大陆 +86。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 字段 → 第 2.3 项。

[当前批注原文] | 手机号 | 8-15 位数字。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 字段 → 第 2.4 项。

[当前批注原文] | 验证码 | 6 位数字，有效期 5 分钟；每次重发新码时旧码立即失效，只接受最新码；连续错误 5 次后当前码失效，不锁定账号。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 字段 → 第 2.5 项。

[当前批注原文] | 密码 | 密码登录时必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 从登录入口进入时默认使用短信验证码登录。

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 选择区号后返回本页，保留已输入手机号、登录方式和协议勾选状态。

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 凭证验证成功但账号处于注销冷静期时，不建立常规登录会话，进入登录与注册页展示冷静期弹窗。

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 短信验证码绑定获取时的完整手机号（区号及号码）；更换区号后旧码不能用于新号码，须重新获取。密码输错暂不限制次数或频率；登录失败不影响其他设备原有有效会话。

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 业务规则 → 第 3.4 项。

[当前批注原文] 1. 手机号有效 -> 可获取验证码；发送后倒计时 60 秒，期间不可重复获取。

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 手机号、登录凭证和协议均有效 -> 继续按钮可用；登录成功 -> 进入首页。

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 点击区号 -> 保存当前输入并进入选择国家/地区页；选择或返回后恢复登录表单。

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 点击使用密码登录或短信验证码登录 -> 切换登录方式。

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 交互 → 第 4.4 项。

[当前批注原文] 5. 命中注销冷静期 -> 展示可取消截止时间及取消注销操作。

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 交互 → 第 4.5 项。

[当前批注原文] 6. 密码不匹配提示“账号或密码错误”；验证码不匹配、失效或旧码提示“验证码错误”。

来源：liveshow-proto/prototype/annotations/user.js → auth-phone-login.html → 交互 → 第 4.6 项。

- 返回登录；button；#backEntry

- 选择国家或地区区号；button；#countryCode

- 输入手机号；input；#phone

- 输入 6 位验证码；input；#code

- 获取验证码；button；#sendCode

- 输入密码；input；#password

- 使用密码登录；button；#methodSwitch

- agreement；input；#agreement

- 《用户协议》；a；[data-policy="用户协议"]

- 《隐私政策》；a；[data-policy="隐私政策"]

- 继续；button；#submit

- 进入首页；button；#enterApp


## auth-country-select.html / 选择国家/地区

模块：系统入口；物理页面：liveshow-proto/prototype/pages/user/auth/auth-country-select.html；执行视角：用户。

[当前批注原文] 用户在手机号登录前选择国际区号。

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 字段 → 第 2.2 项。

[当前批注原文] | 搜索 | 支持按国家或地区名称、国际区号搜索；无结果时显示空状态。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 字段 → 第 2.3 项。

[当前批注原文] | 全部地区 | 页面不设置常用地区分组，统一展示当前业务支持的国家或地区、国旗和国际区号；中国大陆 +86 不在可选列表。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 字段 → 第 2.4 项。

[当前批注原文] | 当前选中项 | 使用勾选标识；未选择时按设备地区匹配，无法识别或设备地区为不支持项时使用印度尼西亚 +62。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 可选范围覆盖多地区，不提供中国大陆 +86。

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 区号只影响手机号登录标识，不改变账号地区资料。

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 数据范围：仅展示支持手机号登录的国家或地区；搜索只在可选地区中匹配。

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 按本地化国家或地区名称排序；无法识别设备地区时默认选择印度尼西亚 +62。

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 业务规则 → 第 3.4 项。

[当前批注原文] 1. 输入名称或 +62 等区号 -> 实时过滤全部地区；清空搜索 -> 恢复全部地区。

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 选择地区 -> 保存区号并返回手机号登录页，保留已输入手机号、登录方式和协议勾选状态。

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 点击返回 -> 不改变原区号并返回手机号登录页。

来源：liveshow-proto/prototype/annotations/user.js → auth-country-select.html → 交互 → 第 4.3 项。

- 返回手机号登录；button；#backPhone

- 搜索国家/地区或区号；input；#countrySearch


## auth-email-login.html / 邮箱登录

模块：系统入口；物理页面：liveshow-proto/prototype/pages/user/auth/auth-email-login.html；执行视角：用户。

[当前批注原文] 用户使用邮箱，通过密码或邮箱验证码登录。

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 字段 → 第 2.2 项。

[当前批注原文] | 邮箱 | 必须为有效邮箱地址。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 字段 → 第 2.3 项。

[当前批注原文] | 验证码 | 6 位数字，有效期 5 分钟；每次重发新码时旧码立即失效，只接受最新码；连续错误 5 次后当前码失效，不锁定账号。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 字段 → 第 2.4 项。

[当前批注原文] | 密码 | 密码登录时必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种。 |

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 默认使用邮箱验证码登录。

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 凭证验证成功但账号处于注销冷静期时，不建立常规登录会话，进入登录与注册页展示冷静期弹窗。

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 密码输错暂不限制次数或频率；登录失败不影响其他设备原有有效会话。

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 业务规则 → 第 3.3 项。

[当前批注原文] 1. 邮箱有效 -> 可获取验证码；发送后倒计时 60 秒，期间不可重复获取。

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 邮箱、登录凭证和协议均有效 -> 继续按钮可用；登录成功 -> 进入首页。

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 点击使用密码登录或邮箱验证码登录 -> 切换登录方式。

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 命中注销冷静期 -> 展示可取消截止时间及取消注销操作。

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 交互 → 第 4.4 项。

[当前批注原文] 5. 密码不匹配提示“账号或密码错误”；验证码不匹配、失效或旧码提示“验证码错误”。

来源：liveshow-proto/prototype/annotations/user.js → auth-email-login.html → 交互 → 第 4.5 项。

- 返回登录；button；#backEntry

- 输入邮箱地址；input；#email

- 输入密码；input；#password

- 输入 6 位验证码；input；#code

- 获取验证码；button；#sendCode

- 使用密码登录；button；#methodSwitch

- agreement；input；#agreement

- 《用户协议》；a；[data-policy="用户协议"]

- 《隐私政策》；a；[data-policy="隐私政策"]

- 继续；button；#submit

- 进入首页；button；#enterApp


## profile-edit.html / 资料编辑

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/profile-edit.html；执行视角：用户。

[当前批注原文] 用户修改自己的背景图、头像、昵称和其他个人资料，并保存修改。

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 字段 → 第 2.2 项。

[当前批注原文] | 用户 ID | 系统生成，只读，不可修改。 |

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 字段 → 第 2.3 项。

[当前批注原文] | 背景图 | 选填，仅上传图片。 |

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 字段 → 第 2.4 项。

[当前批注原文] | 头像 | 选填，仅上传图片；修改后须通过内容风控。 |

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 字段 → 第 2.5 项。

[当前批注原文] | 昵称 | 必填，最多 20 个字符；修改后须通过内容风控。 |

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 字段 → 第 2.6 项。

[当前批注原文] | 签名 | 选填，最多 80 个字符。 |

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 字段 → 第 2.7 项。

[当前批注原文] | 性别 | 可选男、女、不公开。 |

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 字段 → 第 2.8 项。

[当前批注原文] | 地区 | 选填，最多 30 个字符。 |

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 字段 → 第 2.9 项。

[当前批注原文] | 生日 | 选填，不得晚于当前日期。 |

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 字段 → 第 2.10 项。

[当前批注原文] 头像、昵称与其他资料分别保存；合规审核通过后生效，不通过时保留原头像或昵称，其他已保存资料不回滚。网络异常先查询各字段实际保存结果，仅重试未成功字段；账号被封禁、进入注销冷静期或最终删除后才返回的审核结果不保存，旧版本结果不得覆盖新提交的资料。

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 业务规则 → 第 3.1 项。

[当前批注原文] 1. 昵称为空 -> 保存按钮不可用；昵称、签名或地区达到最大长度后阻止继续输入，不增加提示。

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 头像或昵称有修改 -> 点击保存后显示 loading 并进行合规校验。

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 校验成功 -> 直接保存；校验失败 -> 提示“头像或昵称不合规”；网络异常 -> 提示“网络异常，请重试”。

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 原型中头像或昵称修改后，每次点击保存均按成功、不合规、网络异常依次循环，失败或异常时保留编辑内容。

来源：liveshow-proto/prototype/annotations/user.js → profile-edit.html → 交互 → 第 4.4 项。

- ‹；button；button:source-17

- 保存；button；#save

- coverFile；input；#coverFile

- 编辑背景图；button；#coverButton

- avatarFile；input；#avatarFile

- 修改头像；button；#avatarButton

- userId；input；#userId

- nickname；input；#nickname

- signature；textarea；#signature

- 男 女 不公开；select；#gender

- region；input；#region

- birthday；input；#birthday


## settings.html / 设置

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/settings.html；执行视角：用户。

[当前批注原文] 用户管理账号安全、通知及语言设置，查看应用信息，退出登录或申请注销账号。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 字段 → 第 2.2 项。

[当前批注原文] | 手机号 | 展示已绑定手机号，国家/地区区号保留，号码中间部分脱敏。 |

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 字段 → 第 2.3 项。

[当前批注原文] | 邮箱 | 展示已绑定邮箱，邮箱账号部分脱敏。 |

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 字段 → 第 2.4 项。

[当前批注原文] | 登录密码 | 仅显示“已设置”或“未设置”；不展示密码内容。第三方登录且未绑定手机号或邮箱时，“设置密码”禁用。 |

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 字段 → 第 2.5 项。

[当前批注原文] | 站外通知 | 开关控制是否发送站外推送，手机系统通知权限另行校验。 |

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 字段 → 第 2.6 项。

[当前批注原文] | 开播提醒 | 当前账号关注的主播开播时，是否接收开播通知；包含消息中心的站内记录与手机站外推送。 |

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 字段 → 第 2.7 项。

[当前批注原文] | 语言 | 用户端与主播端均支持中文、English、Bahasa Indonesia、Bahasa Melayu，默认 Bahasa Indonesia。 |

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 字段 → 第 2.8 项。

[当前批注原文] | 协议入口 | 展示当前有效版本的用户协议和隐私政策。 |

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 字段 → 第 2.9 项。

[当前批注原文] | 注销条件 | 0≤金币余额<100。 |

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 字段 → 第 2.10 项。

[当前批注原文] 1. 手机号、邮箱和登录密码直接展示在设置页；登录页不提供设置、修改或忘记密码入口。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 登录密码归属当前账号；设置后，已绑定手机号和邮箱均可使用同一密码登录。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 第三方登录且未绑定手机号或邮箱时，不能设置密码；下次登录只能继续使用原第三方账号。绑定手机号或邮箱后，才可设置密码。验证码验证通过只绑定当前账号，不另建账号；联系方式已属其他账号时拒绝绑定，不合并资产或关系。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 业务 → 第 3.3 项。

[当前批注原文] 4. 退出登录只清除当前设备登录会话，不删除账号和资产。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 业务 → 第 3.4 项。

[当前批注原文] 5. 站外通知关闭或手机系统通知权限未开启时不发送站外推送；开播提醒开启时仍生成站内消息，互动通知和待处理好友申请不受影响。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 业务 → 第 3.5 项。

[当前批注原文] 6. 开播提醒开启时，当前账号关注的主播开播会生成站内消息；取得手机系统通知权限后另发送站外推送。关闭时两者均不新增，历史站内消息保留；不影响关注关系或主动进入直播间。取关后不再接收该主播后续开播提醒。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 业务 → 第 3.6 项。

[当前批注原文] 7. 金币余额不少于 100 时不可注销；0≤金币余额<100 时可进入确认流程。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 业务 → 第 3.7 项。

[当前批注原文] 8. 提交注销申请后进入七日冷静期；期间账号、资产、社交关系、聊天记录及创建的粉丝团均保留。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 业务 → 第 3.8 项。

[当前批注原文] 9. 冷静期内可取消注销；期满仍未取消时，才解除社交关系、解散创建的粉丝团并最终删除账号及相关数据。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 业务 → 第 3.9 项。

[当前批注原文] 10. 取消注销须在服务端七日截止前成功；取消先成功就阻止删除，删除先完成则不能取消。冷静期退款不暂停删除；删除时独立保留交易账本及负余额，删除后到达的退款、拒付只在账本追加记录，不恢复账号或钱包。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 业务 → 第 3.10 项。

[当前批注原文] 1. 密码已设置 -> 显示“修改密码”；密码未设置且已绑定手机号或邮箱 -> 显示可点击的“设置密码”；第三方登录且两者均未绑定 -> “设置密码”禁用。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 点击语言 -> 从页面底部打开语言选择抽屉；选择后立即更新当前语言并关闭抽屉。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 站外通知从未申请系统授权 -> 点击开关后模拟系统授权弹窗；拒绝后开关保持关闭。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 手机系统授权已拒绝 -> 点击站外通知开关后提示前往手机系统设置；已授权时可直接开启或关闭站外通知。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 交互 → 第 4.4 项。

[当前批注原文] 5. 同一会话内每次点击注销账号，按金币余额不少于 100、0≤金币余额<100 两种情况持续交替；离开设置页后不重置。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 交互 → 第 4.5 项。

[当前批注原文] 6. 两种弹窗均显示三条提示：0≤金币余额<100 可注销、最终注销后解除全部社交关系并解散粉丝团、确认注销后七日内可取消。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 交互 → 第 4.6 项。

[当前批注原文] 7. 金币余额不少于 100 -> 按钮从左到右为“查看余额、取消”。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 交互 → 第 4.7 项。

[当前批注原文] 8. 0≤金币余额<100 -> 按钮从左到右为“确认注销、取消”；点击确认注销 -> 新弹窗自动倒计时 10 秒，仅显示取消按钮。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 交互 → 第 4.8 项。

[当前批注原文] 9. 倒计时结束 -> 提交注销申请，记录七日后的最终删除时间，展示提交结果并退出到登录与注册页；点击取消 -> 停止倒计时，不提交申请。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 交互 → 第 4.9 项。

[当前批注原文] 10. 冷静期内重新登录 -> 在登录与注册页展示可操作弹窗；取消注销后清除待注销状态并进入首页，暂不取消则关闭弹窗。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 交互 → 第 4.10 项。

[当前批注原文] 11. 退出登录 -> 二次确认；确认后返回登录页。

来源：liveshow-proto/prototype/annotations/user.js → settings.html → 交互 → 第 4.11 项。

- ‹；button；button:source-17

- 修改密码已设置›；a；#passwordEntry

- systemNotification；input；#systemNotification

- 语言›；button；#language

- 关于 Luma Live›；button；#about

- 退出登录›；button；#logout

- 注销账号›；button；#deleteAccount

- 取消；button；#dialogCancel

- 确认；button；#dialogConfirm

- 关闭；button；#languageClose

- 中文✓；button；[data-language="zh"]

- English✓；button；[data-language="en"]

- Bahasa Indonesia✓；button；[data-language="id"]

- Bahasa Melayu✓；button；[data-language="ms"]


## views/settings/password-not-set.html / 未设置密码

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/settings.html；执行视角：用户。

[当前批注原文] 当前账号尚未设置登录密码。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/password-not-set.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/password-not-set.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/password-not-set.html → 字段 → 第 2.2 项。

[当前批注原文] | 密码状态 | 显示“未设置”。 |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/password-not-set.html → 字段 → 第 2.3 项。

[当前批注原文] | 操作 | 显示“设置密码”。 |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/password-not-set.html → 字段 → 第 2.4 项。

[当前批注原文] 密码设置完成前，手机号和邮箱仅可使用验证码登录。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/password-not-set.html → 业务 → 第 3.1 项。

[当前批注原文] 点击设置密码 -> 进入设置密码页。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/password-not-set.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- 修改密码已设置›；a；#passwordEntry

- systemNotification；input；#systemNotification

- 语言›；button；#language

- 关于 Luma Live›；button；#about

- 退出登录›；button；#logout

- 注销账号›；button；#deleteAccount

- 取消；button；#dialogCancel

- 确认；button；#dialogConfirm

- 关闭；button；#languageClose

- 中文✓；button；[data-language="zh"]

- English✓；button；[data-language="en"]

- Bahasa Indonesia✓；button；[data-language="id"]

- Bahasa Melayu✓；button；[data-language="ms"]


## account-password-set.html / 设置密码

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/account-password-set.html；执行视角：用户。

[当前批注原文] 已登录且尚未设置密码的用户，通过已绑定手机号或邮箱验证身份后设置登录密码。

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 字段 → 第 2.2 项。

[当前批注原文] | 验证方式 | 可选择已绑定手机号或邮箱；联系方式脱敏展示。 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 字段 → 第 2.3 项。

[当前批注原文] | 验证码 | 必填，6 位数字；仅校验当前选中的手机号或邮箱收到的有效验证码。 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 字段 → 第 2.4 项。

[当前批注原文] | 登录密码 | 必填，8-20 位，至少包含字母、数字、符号中的 2 种。 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 字段 → 第 2.5 项。

[当前批注原文] | 确认密码 | 必填，必须与登录密码一致。 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 设置密码前必须完成当前账号的手机号或邮箱验证。

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 验证码错误、失效或已使用时不设置密码，并保留当前输入。

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 设置成功后，已绑定手机号和邮箱均可使用该密码登录。

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 点击获取验证码 -> 向当前选中的手机号或邮箱发送验证码，按钮进入 60 秒倒计时；倒计时结束后可重新获取。

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 验证码不是 6 位或密码不符合规则 -> 完成按钮不可用。

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 两次密码不一致 -> 不提交并提示；校验成功 -> 设置密码并返回设置页。

来源：liveshow-proto/prototype/annotations/user.js → account-password-set.html → 交互 → 第 4.3 项。

- ‹；button；button:source-17

- 手机号；button；[data-contact="phone"]

- 邮箱；button；[data-contact="email"]

- 输入 6 位验证码；input；#code

- 获取验证码；button；#sendCode

- 至少 8 位；input；#password

- 显示；button；[data-toggle="password"]

- 再次输入密码；input；#confirmPassword

- 显示；button；[data-toggle="confirmPassword"]

- 完成；button；#submit


## account-password-change.html / 修改密码

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/account-password-change.html；执行视角：用户。

[当前批注原文] 已设置密码的用户使用当前密码修改登录密码。

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 字段 → 第 2.2 项。

[当前批注原文] | 当前密码 | 必填，必须与当前有效密码一致。 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 字段 → 第 2.3 项。

[当前批注原文] | 新密码 | 必填，8-20 位，至少包含字母、数字、符号中的 2 种，且不能与当前密码相同。 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 字段 → 第 2.4 项。

[当前批注原文] | 确认新密码 | 必填，必须与新密码一致。 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 当前密码验证失败时不修改密码。

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 修改成功后新密码立即生效，旧密码不可再用于登录；当前会话立即失效并返回登录页，新操作须重新登录。修改前已提交的请求继续处理，不要求重新提交。

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 忘记当前密码时必须通过已绑定手机号或邮箱重置。

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 当前密码错误、新密码不符合规则、新密码与当前密码相同或两次新密码不一致 -> 保留输入并提示对应错误。

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 点击忘记当前密码 -> 进入忘记密码页。

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 校验成功 -> 修改密码并返回登录页。

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 并发改密按服务端成功顺序确认，迟到的旧请求不得覆盖更新后的密码；超时先查原操作结果。

来源：liveshow-proto/prototype/annotations/user.js → account-password-change.html → 交互 → 第 4.4 项。

- ‹；button；button:source-17

- 输入当前密码；input；#currentPassword

- 显示；button；[data-toggle="currentPassword"]

- 至少 8 位；input；#password

- 显示；button；[data-toggle="password"]

- 再次输入新密码；input；#confirmPassword

- 显示；button；[data-toggle="confirmPassword"]

- 忘记当前密码；a；a:source-35

- 保存；button；#submit


## account-password-reset.html / 忘记密码

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/account-password-reset.html；执行视角：用户。

[当前批注原文] 已登录用户忘记当前密码，通过已绑定手机号或邮箱验证身份后重置密码。

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 字段 → 第 2.2 项。

[当前批注原文] | 验证方式 | 可选择已绑定手机号或邮箱；联系方式脱敏展示。 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 字段 → 第 2.3 项。

[当前批注原文] | 验证码 | 必填，6 位数字；仅校验当前选中的手机号或邮箱收到的有效验证码。 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 字段 → 第 2.4 项。

[当前批注原文] | 新密码 | 必填，8-20 位，至少包含字母、数字、符号中的 2 种。 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 字段 → 第 2.5 项。

[当前批注原文] | 确认新密码 | 必填，必须与新密码一致。 |

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 字段 → 第 2.6 项。

[当前批注原文] 1. 重置密码前必须完成当前账号的手机号或邮箱验证。

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 验证码错误、失效或已使用时不重置密码，并保留当前输入。

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 重置成功后新密码立即生效，旧密码不可再用于登录；当前会话立即失效并返回登录页。重置前已提交的请求继续处理，之后的新操作须重新登录。

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 业务 → 第 3.3 项。

[当前批注原文] 1. 点击获取验证码 -> 向当前选中的手机号或邮箱发送验证码，按钮进入 60 秒倒计时；倒计时结束后可重新获取。

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 验证码不是 6 位或密码不符合规则 -> 重置密码按钮不可用。

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 两次密码不一致 -> 不提交并提示；校验成功 -> 重置密码并返回登录页。

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 并发改密或重置按服务端成功顺序确认，迟到的旧请求不得覆盖更新后的密码；超时先查原操作结果。

来源：liveshow-proto/prototype/annotations/user.js → account-password-reset.html → 交互 → 第 4.4 项。

- ‹；button；button:source-17

- 手机号；button；[data-contact="phone"]

- 邮箱；button；[data-contact="email"]

- 输入 6 位验证码；input；#code

- 获取验证码；button；#sendCode

- 至少 8 位；input；#password

- 显示；button；[data-toggle="password"]

- 再次输入新密码；input；#confirmPassword

- 显示；button；[data-toggle="confirmPassword"]

- 重置密码；button；#submit


## views/auth-login-register/deletion-cooling.html / 注销冷静期

模块：系统入口；物理页面：liveshow-proto/prototype/pages/user/auth/auth-login-register.html；执行视角：用户。

[当前批注原文] 用户提交注销申请后七日内再次进入或登录 App。

来源：liveshow-proto/prototype/annotations/user.js → views/auth-login-register/deletion-cooling.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/auth-login-register/deletion-cooling.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/auth-login-register/deletion-cooling.html → 字段 → 第 2.2 项。

[用户已确认规则] | 可取消截止时间 | 注销申请提交时间加七日，格式为 dd/mm/yyyy HH.mm。 |

来源冲突原文（反证，不作为当前预期）：| 可取消截止时间 | 注销申请提交时间加七日，格式为 MM/DD HH:mm。 |

来源：liveshow-proto/prototype/annotations/user.js → views/auth-login-register/deletion-cooling.html → 字段 → 第 2.3 项。

[当前批注原文] | 操作 | 暂不取消、取消注销。 |

来源：liveshow-proto/prototype/annotations/user.js → views/auth-login-register/deletion-cooling.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 冷静期内保留账号、资产、社交关系、聊天记录及创建的粉丝团，不执行最终删除。

来源：liveshow-proto/prototype/annotations/user.js → views/auth-login-register/deletion-cooling.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 冷静期满仍未取消 -> 解除社交关系、解散创建的粉丝团并最终删除账号及相关数据；封禁和退款不暂停七日倒计时。删除后退款只追加独立交易账本记录，不恢复账号或钱包。

来源：liveshow-proto/prototype/annotations/user.js → views/auth-login-register/deletion-cooling.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 取消注销 -> 清除待注销状态，原有数据和关系保持不变。

来源：liveshow-proto/prototype/annotations/user.js → views/auth-login-register/deletion-cooling.html → 业务规则 → 第 3.3 项。

[当前批注原文] 点击暂不取消 -> 关闭弹窗并停留登录与注册页；点击取消注销 -> 清除待注销状态并直接登录。

来源：liveshow-proto/prototype/annotations/user.js → views/auth-login-register/deletion-cooling.html → 交互 → 第 4.1 项。

- 游客进入 ›；button；#guestEntry

- G使用 Google 账号；button；[data-provider="Google"]

- 使用手机号；button；#openPhone

- 邮箱登录；button；#openEmail

- Apple 登录；button；[data-provider="Apple ID"][aria-label="Apple 登录"]

- TikTok 登录；button；[data-provider="TikTok"][aria-label="TikTok 登录"]

- Facebook 登录；button；[data-provider="Facebook"][aria-label="Facebook 登录"]

- agreement；input；#agreement

- 《用户协议》；a；[data-policy="用户协议"]

- 《隐私政策》；a；[data-policy="隐私政策"]

- 进入首页；button；#enterApp

- 暂不取消；button；#keepDeletion

- 取消注销；button；#cancelDeletion


## views/live-plaza/notification-intro.html / 首次登录通知说明

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/live-plaza.html；执行视角：用户。

[当前批注原文] 登录成功后首次进入首页，先向用户说明通知用途。

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-intro.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-intro.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-intro.html → 字段 → 第 2.2 项。

[当前批注原文] | 标题 | 开启通知 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-intro.html → 字段 → 第 2.3 项。

[当前批注原文] | 正文 | 开启后，你可以及时收到关注主播开播、互动消息及平台公告。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-intro.html → 字段 → 第 2.4 项。

[当前批注原文] | 按钮 | 暂不开启、开启通知。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-intro.html → 字段 → 第 2.5 项。

[当前批注原文] 首次登录进入首页时展示；选择开启或暂不开启后，后续登录不再展示。

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-intro.html → 业务规则 → 第 3.1 项。

[当前批注原文] 点击开启通知 -> 模拟系统通知授权弹窗；点击暂不开启 -> 关闭说明且后续登录不再展示。

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-intro.html → 交互 → 第 4.1 项。

- 搜索；button；[aria-label="搜索"]

- 主播榜；button；button:source-24

- 贡献榜；button；button:source-25

- 热门；button；[data-tab="hot"]

- 新人；button；[data-tab="new"]

- 暂不开启；button；#notificationLater

- 开启通知；button；#notificationEnable

- 不允许；button；#permissionDeny

- 允许；button；#permissionAllow

- ⌂首页；a；a:source-47

- ♧福利；a；#welfareTab

- ◌消息；a；[data-guest-protected]

- ♙我的；a；[data-guest-protected]

- ${x}；button；button:source-0


## views/live-plaza/notification-permission.html / 系统通知授权弹窗

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/live-plaza.html；执行视角：用户。

[当前批注原文] 用户在首页同意开启通知后，选择是否授予系统通知权限。

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-permission.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-permission.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-permission.html → 字段 → 第 2.2 项。

[当前批注原文] | 标题 | “Luma Live”想给你发送通知 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-permission.html → 字段 → 第 2.3 项。

[当前批注原文] | 正文 | 通知可能包括提醒、声音和图标标记。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-permission.html → 字段 → 第 2.4 项。

[当前批注原文] | 按钮 | 不允许、允许。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-permission.html → 字段 → 第 2.5 项。

[当前批注原文] 记录当前设备的系统授权结果；拒绝不影响站内通知接收。

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-permission.html → 业务规则 → 第 3.1 项。

[当前批注原文] 模拟手机系统通知授权；允许后记录为已开启，不允许后记录为已拒绝。

来源：liveshow-proto/prototype/annotations/user.js → views/live-plaza/notification-permission.html → 交互 → 第 4.1 项。

- 搜索；button；[aria-label="搜索"]

- 主播榜；button；button:source-24

- 贡献榜；button；button:source-25

- 热门；button；[data-tab="hot"]

- 新人；button；[data-tab="new"]

- 暂不开启；button；#notificationLater

- 开启通知；button；#notificationEnable

- 不允许；button；#permissionDeny

- 允许；button；#permissionAllow

- ⌂首页；a；a:source-47

- ♧福利；a；#welfareTab

- ◌消息；a；[data-guest-protected]

- ♙我的；a；[data-guest-protected]

- ${x}；button；button:source-0


## views/settings/notification-default.html / 系统通知-从未申请

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/settings.html；执行视角：用户。

[当前批注原文] 用户在设置页查看从未申请的系统通知权限，并发起授权。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-default.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-default.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-default.html → 字段 → 第 2.2 项。

[当前批注原文] | 站外通知 | 开关关闭，尚未申请系统授权。 |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-default.html → 字段 → 第 2.3 项。

[当前批注原文] 通知权限属于当前设备；未获授权时不发送站外推送，站内通知仍保留。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-default.html → 业务规则 → 第 3.1 项。

[当前批注原文] 站外通知从未申请系统授权时，点击开关调起模拟系统授权弹窗。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-default.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- 修改密码已设置›；a；#passwordEntry

- systemNotification；input；#systemNotification

- 语言›；button；#language

- 关于 Luma Live›；button；#about

- 退出登录›；button；#logout

- 注销账号›；button；#deleteAccount

- 取消；button；#dialogCancel

- 确认；button；#dialogConfirm

- 关闭；button；#languageClose

- 中文✓；button；[data-language="zh"]

- English✓；button；[data-language="en"]

- Bahasa Indonesia✓；button；[data-language="id"]

- Bahasa Melayu✓；button；[data-language="ms"]


## views/settings/notification-denied.html / 系统通知-已拒绝

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/settings.html；执行视角：用户。

[当前批注原文] 用户在设置页查看已拒绝的系统通知权限，并前往系统设置调整。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-denied.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-denied.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-denied.html → 字段 → 第 2.2 项。

[当前批注原文] | 站外通知 | 开关关闭，当前系统权限已拒绝。 |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-denied.html → 字段 → 第 2.3 项。

[当前批注原文] | 操作 | 暂不开启关闭提示；前往设置用于调整系统权限。 |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-denied.html → 字段 → 第 2.4 项。

[当前批注原文] 系统权限已被拒绝时需在系统设置中调整；开播提醒开关不能代替系统授权。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-denied.html → 业务规则 → 第 3.1 项。

[当前批注原文] 手机系统授权已拒绝时，点击站外通知开关提示前往手机系统设置，提供暂不开启和前往设置。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-denied.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- 修改密码已设置›；a；#passwordEntry

- systemNotification；input；#systemNotification

- 语言›；button；#language

- 关于 Luma Live›；button；#about

- 退出登录›；button；#logout

- 注销账号›；button；#deleteAccount

- 取消；button；#dialogCancel

- 确认；button；#dialogConfirm

- 关闭；button；#languageClose

- 中文✓；button；[data-language="zh"]

- English✓；button；[data-language="en"]

- Bahasa Indonesia✓；button；[data-language="id"]

- Bahasa Melayu✓；button；[data-language="ms"]


## views/settings/notification-granted.html / 系统通知-已授权

模块：我的；物理页面：liveshow-proto/prototype/pages/user/profile/settings.html；执行视角：用户。

[当前批注原文] 用户在设置页查看已开启的系统通知权限。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-granted.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-granted.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-granted.html → 字段 → 第 2.2 项。

[当前批注原文] | 站外通知 | 当前系统权限已授权，开关可独立开启或关闭。 |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-granted.html → 字段 → 第 2.3 项。

[当前批注原文] | 开播提醒 | 控制已关注主播开播时的站内消息和站外推送。 |

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-granted.html → 字段 → 第 2.4 项。

[当前批注原文] 获得系统权限后，仍须开启开播提醒才生成站内开播消息和手机推送；互动通知不受该开关影响。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-granted.html → 业务规则 → 第 3.1 项。

[当前批注原文] 站外通知开关可独立切换；开播提醒开关不受影响。

来源：liveshow-proto/prototype/annotations/user.js → views/settings/notification-granted.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- 修改密码已设置›；a；#passwordEntry

- systemNotification；input；#systemNotification

- 语言›；button；#language

- 关于 Luma Live›；button；#about

- 退出登录›；button；#logout

- 注销账号›；button；#deleteAccount

- 取消；button；#dialogCancel

- 确认；button；#dialogConfirm

- 关闭；button；#languageClose

- 中文✓；button；[data-language="zh"]

- English✓；button；[data-language="en"]

- Bahasa Indonesia✓；button；[data-language="id"]

- Bahasa Melayu✓；button；[data-language="ms"]


## views/live-room/gift.html / 礼物

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 字段 → 第 1.2 项。

[当前批注原文] | 礼物 | 展示名称、图标、单价和可用状态，均由平台配置。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 字段 → 第 1.3 项。

[当前批注原文] | 赠送数量 | 关联启用规则时默认选中后台配置的默认数量；无启用规则时仅支持 ×1。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 字段 → 第 1.4 项。

[当前批注原文] | 金币余额 | 普通用户显示真实金币余额；运营账号只显示所属公会发放的虚拟金币余额。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 字段 → 第 1.5 项。

[当前批注原文] 1. 送礼提交时重新校验礼物仍上架、未过期以及最新可选数量；规则变更使已选数量失效时，提示重选，不自动改成一份或扣币。已成功送出的历史保留。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 幸运礼物送出前按礼物价值校验余额；全部开奖结束后生成两条流水：购买扣减送出价值，返奖增加返奖金币。余额净变动 = 返奖金币－送出价值；主播收益仍按送出价值 × 后台比例计算，默认 1%。同笔开奖使用送出时已生效的奖档、概率和收益比例。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 运营账号没有真实金币；虚拟金币仅可用于赠送普通礼物和定制礼物，不能赠送幸运礼物，不能购买装扮、门票或用于其他消费。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 运营账号送礼只播放公屏消息和礼物效果，其账号及行为数据不进入业务统计、观众列表、榜单或汇总。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 业务 → 第 2.4 项。

[当前批注原文] 5. 运营账号不能加入粉丝团。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 业务 → 第 2.5 项。

[当前批注原文] 6. 成功赠送不可退款；请求失败或余额不足时不开奖、不扣款。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 业务 → 第 2.6 项。

[当前批注原文] 7. 每次赠送使用唯一操作编号；结果未知先查询原记录，同次重试不重复扣币或送礼。幸运礼物逐次开奖分别记录，同笔购买和返奖各只记一次，超时只补未完成步骤。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 业务 → 第 2.7 项。

[当前批注原文] 1. 选择礼物和数量 -> 显示送出价值；幸运礼物送出前只校验余额。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 交互 → 第 3.1 项。

[当前批注原文] 2. 幸运礼物送出 -> 成功送出一次，分别记录购买扣减和返奖增加两条流水；普通/定制礼物成功 -> 直接扣款。成功赠送后播放礼物效果并更新本场贡献。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 交互 → 第 3.2 项。

[当前批注原文] 3. 普通用户余额不足 -> 不开奖、不扣款并打开充值视图；运营账号虚拟金币不足 -> 不显示充值入口并提示联系公会发放。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift.html → 交互 → 第 3.3 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/gift-recharge.html / 充值

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] 用户赠送礼物时金币不足，在直播间内进入快捷充值。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift-recharge.html → 场景 → 第 1.1 项。

[当前批注原文] 1. 充值套餐、赠送金币和支付渠道按当前端及后台配置展示。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift-recharge.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 支付成功后增加金币并生成充值记录；失败、取消或超时不增加余额。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift-recharge.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 运营账号没有真实金币，不可进入本视图或充值；虚拟金币只能由所属公会发放。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift-recharge.html → 业务 → 第 2.3 项。

[当前批注原文] 1. 选择套餐并支付成功 -> 刷新金币余额并返回礼物视图，原礼物不自动补送。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift-recharge.html → 交互 → 第 3.1 项。

[当前批注原文] 2. 关闭或支付失败 -> 返回礼物视图，保留原礼物和数量选择。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/gift-recharge.html → 交互 → 第 3.2 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/fan-club/member-mute-confirm.html / 单人禁言确认

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/fan-club.html；执行视角：主播。

[当前批注原文] 主播在粉丝团成员列表中禁言指定成员前进行确认。

来源：liveshow-proto/prototype/annotations/user.js → views/fan-club/member-mute-confirm.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/fan-club/member-mute-confirm.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/fan-club/member-mute-confirm.html → 字段 → 第 2.2 项。

[当前批注原文] | 确认对象 | 展示本次待禁言成员的昵称。 |

来源：liveshow-proto/prototype/annotations/user.js → views/fan-club/member-mute-confirm.html → 字段 → 第 2.3 项。

[当前批注原文] | 操作 | 取消、确认禁言。 |

来源：liveshow-proto/prototype/annotations/user.js → views/fan-club/member-mute-confirm.html → 字段 → 第 2.4 项。

[当前批注原文] 禁言仅限制该成员在当前粉丝群内发言，不影响团籍、关注和直播间发言权限。

来源：liveshow-proto/prototype/annotations/user.js → views/fan-club/member-mute-confirm.html → 业务规则 → 第 3.1 项。

[当前批注原文] 确认 -> 禁止该成员在群内发言并提示成功；取消或请求失败 -> 保持原状态。

来源：liveshow-proto/prototype/annotations/user.js → views/fan-club/member-mute-confirm.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- 编辑；button；#edit

- 累计最多；button；[data-sort="total"]

- 本月最多；button；[data-sort="month"]

- 最新加入；button；[data-sort="joined"]

- RRinaLv.18灯牌 8粉丝 Lv.11亲密度 8.860加入 2026.06.18◆25.600移除；article；[data-name="Rina"][data-total="25600"][data-month="2150"][data-joined="2026-06-18"]

- 移除；button；button:source-44

- MMayaLv.15灯牌 6粉丝 Lv.9亲密度 6.480加入 2026.06.26◆18.240移除；article；[data-name="Maya"][data-total="18240"][data-month="3460"][data-joined="2026-06-26"]

- 移除；button；button:source-59

- DDewiLv.12灯牌 5粉丝 Lv.7亲密度 4.260加入 2026.07.04◆9.860移除；article；[data-name="Dewi"][data-total="9860"][data-month="1680"][data-joined="2026-07-04"]

- 移除；button；button:source-74

- 安AndiLv.12灯牌 3粉丝 Lv.3亲密度 1.860加入 2026.07.13◆4.820移除；article；[data-name="Andi"][data-total="4820"][data-month="2920"][data-joined="2026-07-13"]

- 移除；button；button:source-89

- 取消；button；#cancel

- 确认移除；button；#confirm


## views/live-room/fan-club-not-joined.html / 粉丝团-未加入

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 字段 → 第 1.2 项。

[当前批注原文] | 粉丝团 | 展示主播粉丝团名称、成员数和当前等级。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 字段 → 第 1.3 项。

[当前批注原文] | 加入条件 | 由主播配置，可包含已关注和累计贡献门槛；累计贡献统计用户给当前主播刷出的全部历史贡献，不按入团时间截断。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 字段 → 第 1.4 项。

[当前批注原文] | 权益 | 展示加入后可获得的群聊、灯牌和等级权益。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 字段 → 第 1.5 项。

[当前批注原文] 1. 运营账号不能进入加入流程或加入粉丝团。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 普通用户须满足全部加入条件，且与主播不存在拉黑关系。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 每位主播一期仅有一个粉丝团；达到 500 人上限后不可加入。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 加入成功后同步获得团籍和群籍；退出后重新加入，粉丝等级和亲密度均从 0 开始。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 业务 → 第 2.4 项。

[当前批注原文] 1. 运营账号进入本视图 -> 拒绝并返回直播间。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 交互 → 第 3.1 项。

[当前批注原文] 2. 条件未满足或加入请求失败 -> 不加入并提示“未满足进群条件”。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 交互 → 第 3.2 项。

[当前批注原文] 3. 加入成功 -> 切换为已加入视图并开放粉丝群入口。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-not-joined.html → 交互 → 第 3.3 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/fan-club-joined.html / 粉丝团-已加入

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-joined.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-joined.html → 字段 → 第 1.2 项。

[当前批注原文] | 粉丝等级 | 用户在当前主播粉丝团内的社群身份等级。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-joined.html → 字段 → 第 1.3 项。

[当前批注原文] | 亲密度 | 用户与当前主播的一对一关系数值。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-joined.html → 字段 → 第 1.4 项。

[当前批注原文] | 团籍状态 | 与粉丝群成员资格同步。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-joined.html → 字段 → 第 1.5 项。

[当前批注原文] 1. 有效团籍用户可进入粉丝群并展示对应灯牌和粉丝等级。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-joined.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 主动退出、被主播移出或账号拉黑 -> 团籍和群籍同时解除，粉丝等级与亲密度清零。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-joined.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 重新加入从 0 开始，不恢复历史等级和亲密度。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-joined.html → 业务 → 第 2.3 项。

[当前批注原文] 查看贡献 -> 进入当前主播贡献榜；退出粉丝团 -> 二次确认后立即更新身份和入口。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-joined.html → 交互 → 第 3.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/comment-muted.html / 被禁言

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] 1. 禁言只限制当前直播场次的公屏发言，不影响观看、送礼和私信。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/comment-muted.html → 业务 → 第 1.1 项。

[当前批注原文] 2. 主播或房管解除禁言后，用户立即恢复发言。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/comment-muted.html → 业务 → 第 1.2 项。

[当前批注原文] 3. 本场未解除禁言时，用户进入同一主播的下一场直播后恢复发言。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/comment-muted.html → 业务 → 第 1.3 项。

[当前批注原文] 输入框显示禁言状态并不可提交；尝试发送时不生成消息、不写入公屏记录。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/comment-muted.html → 交互 → 第 2.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/password-room-restricted.html / 密码房-访问受限

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/password-room-restricted.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/password-room-restricted.html → 字段 → 第 1.2 项。

[当前批注原文] | 房间密码 | 必填，必须为 4-12 个数字；校验当前直播场次的有效密码。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/password-room-restricted.html → 字段 → 第 1.3 项。

[当前批注原文] 1. 同一账号在本场密码验证成功后，退出再进无需重复输入；主播修改密码后验证失效，再进需输入新密码。下一场直播须重新验证。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/password-room-restricted.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 普通用户的账号封禁、双方拉黑或本场踢出优先于密码校验。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/password-room-restricted.html → 业务 → 第 2.2 项。

[当前批注原文] 密码不是 4-12 个数字 -> 保留输入并提示“密码必须是4-12个数字”；密码格式有效但不正确 -> 保留输入并提示“密码错误，请重新输入”；密码正确 -> 进入直播间；关闭 -> 返回来源页。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/password-room-restricted.html → 交互 → 第 3.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/ticket-room-restricted.html / 门票房-访问受限

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/ticket-room-restricted.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/ticket-room-restricted.html → 字段 → 第 1.2 项。

[当前批注原文] | 门票价格 | 主播开播时从后台已启用的价格档位中选择，以金币计价。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/ticket-room-restricted.html → 字段 → 第 1.3 项。

[当前批注原文] | 金币余额 | 普通用户使用当前账号实时真实金币余额；运营账号免票，不读取虚拟金币用于购票。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/ticket-room-restricted.html → 字段 → 第 1.4 项。

[当前批注原文] 1. 门票仅对当前直播场次有效，同场重复进入不重复收费。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/ticket-room-restricted.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 场次结束或被踢出后门票失效；已支付金币不退款。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/ticket-room-restricted.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 普通用户的账号封禁、双方拉黑或本场踢出优先于购票状态。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/ticket-room-restricted.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 运营账号进入门票房时免票，不展示购票弹窗、不生成门票订单、不扣减虚拟金币。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/ticket-room-restricted.html → 业务 → 第 2.4 项。

[当前批注原文] 普通用户进入直播间后由封面图和毛玻璃完全遮挡直播内容，中央显示购票弹窗；余额充足并确认购买 -> 扣减一次真实金币、生成支出记录并移除遮挡；余额不足 -> 不扣款并打开充值入口；取消 -> 返回来源页。运营账号 -> 免票直接进入直播间。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/ticket-room-restricted.html → 交互 → 第 3.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/fan-club-room-restricted.html / 非粉丝团成员-访问受限

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] 非粉丝团成员进入已开启成员限制的密码房。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-room-restricted.html → 场景 → 第 1.1 项。

[当前批注原文] 1. 粉丝团成员限制与热门区域展示相互独立；非成员进入时按成员限制拦截。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-room-restricted.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 已在房内的非成员不退出，离开后再次进入时拦截；有效成员继续校验房间密码。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-room-restricted.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 账号封禁、双方拉黑和本场踢出优先；运营账号可绕过成员限制。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-room-restricted.html → 业务 → 第 2.3 项。

[当前批注原文] 显示直播封面毛玻璃遮挡，标题“无法进入直播间”，提示“访问直播间需先加入主播粉丝团”；点击“返回”回到来源页，无来源时返回首页。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/fan-club-room-restricted.html → 交互 → 第 3.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/blocked-room-restricted.html / 被拉黑或踢出-访问受限

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] 普通用户进入已被主播拉黑或本场踢出的直播间。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/blocked-room-restricted.html → 场景 → 第 1.1 项。

[当前批注原文] 主播黑名单和本场踢出状态优先于密码、门票状态；普通用户不可观看直播、评论或送礼。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/blocked-room-restricted.html → 业务 → 第 2.1 项。

[当前批注原文] 进入直播间后由封面图和毛玻璃完全遮挡直播内容，中央提示“与主播存在拉黑或被踢出关系”；点击“返回” -> 回到来源页，无来源时返回首页。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/blocked-room-restricted.html → 交互 → 第 3.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/audience-online.html / 在线观众-观众列表

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-online.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-online.html → 字段 → 第 1.2 项。

[当前批注原文] | 用户 | 展示头像、昵称及当前身份。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-online.html → 字段 → 第 1.3 项。

[当前批注原文] | 财富等级 | 按累计成功送礼贡献匹配后台财富等级门槛；装扮购买和门票不计。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-online.html → 字段 → 第 1.4 项。

[当前批注原文] | 贡献值 | 展示本场有效贡献值。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-online.html → 字段 → 第 1.5 项。

[当前批注原文] | 房管状态 | 已授权房管展示房管标识。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-online.html → 字段 → 第 1.6 项。

[当前批注原文] 1. 仅展示当前直播场次仍在线的非运营账号观众，进入和离开后实时更新。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-online.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 被踢出用户立即移出列表，且本场不可重新进入。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-online.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 主播、房管和普通观众的可执行操作按当前查看者权限展示。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-online.html → 业务 → 第 2.3 项。

[当前批注原文] 点击用户 -> 打开对应资料卡；切换至房管 -> 展示当前主播已授权房管。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-online.html → 交互 → 第 3.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/audience-managers.html / 在线观众-房管列表

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-managers.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-managers.html → 字段 → 第 1.2 项。

[当前批注原文] | 房管 | 展示头像、昵称、用户 ID 和当前房管人数。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-managers.html → 字段 → 第 1.3 项。

[当前批注原文] | 授权状态 | 按主播与用户的长期房管关系读取，不随场次结束清除。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-managers.html → 字段 → 第 1.4 项。

[当前批注原文] 1. 每位主播最多设置 3 名房管；仅当前仍关注主播的粉丝可设为房管，且目标用户不得与主播互相拉黑。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-managers.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 房管取消关注主播后身份立即自动解除；重新关注不自动恢复。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-managers.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 已授权后任一方建立账号拉黑关系，房管身份自动解除；取消拉黑后不自动恢复。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-managers.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 房管账号被禁用（包括运营账号）后无法登录，已有房管身份立即自动解除。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-managers.html → 业务 → 第 2.4 项。

[当前批注原文] 5. 房管可在主播直播间执行禁言、踢出和屏蔽单条评论。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-managers.html → 业务 → 第 2.5 项。

[当前批注原文] 6. 主播取消授权后立即失去管理权限，不影响其普通观众身份。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-managers.html → 业务 → 第 2.6 项。

[当前批注原文] 主播点击添加 -> 按粉丝名称或用户 ID 搜索未授权粉丝，确认后加入列表；已达 3 人上限时提示“已达3人上限”。点击取消房管 -> 二次确认后移出列表；房管取消关注、因拉黑或账号禁用自动解除 -> 立即更新房管列表和管理权限；普通观众只读查看，不显示授权操作。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/audience-managers.html → 交互 → 第 3.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/profile-viewer.html / 用户资料卡-普通观众

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-viewer.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-viewer.html → 字段 → 第 1.2 项。

[当前批注原文] | 用户资料 | 展示头像、昵称、用户 ID、财富等级和粉丝团身份。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-viewer.html → 字段 → 第 1.3 项。

[当前批注原文] | 关系状态 | 分别读取关注、好友和拉黑关系。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-viewer.html → 字段 → 第 1.4 项。

[当前批注原文] 1. 关注、好友和私信权限分别校验；仅从未建立过好友关系时双方各自最多主动发送 3 条私信，曾为好友但已解除或好友申请处理中时均不可发送。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-viewer.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 任一方拉黑后不能关注、申请好友或私信；已有关注及双方之间的团籍解除，好友关系保留。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-viewer.html → 业务 → 第 2.2 项。

[当前批注原文] 关注或申请好友成功 -> 更新关系状态；举报 -> 进入账号举报流程；点击主页 -> 进入该用户主页。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-viewer.html → 交互 → 第 3.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/profile-moderator.html / 用户资料卡-房管

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：房管。

[当前批注原文] 1. 房管拥有普通资料卡操作，并可对当前场次普通观众执行禁言和踢出。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-moderator.html → 业务 → 第 1.1 项。

[当前批注原文] 2. 房管不能处置主播本人。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-moderator.html → 业务 → 第 1.2 项。

[当前批注原文] 3. 禁言和踢出只作用于当前直播场次。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-moderator.html → 业务 → 第 1.3 项。

[当前批注原文] 禁言或踢出 -> 打开对应确认视图；取消 -> 保持用户当前状态。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-moderator.html → 交互 → 第 2.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/profile-moderator-mute.html / 禁言确认

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：房管。

[当前批注原文] 禁言仅限制目标用户当前场次公屏发言，不影响观看、送礼和私信；下一场默认恢复。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-moderator-mute.html → 业务 → 第 1.1 项。

[当前批注原文] 确认 -> 写入本场禁言状态并更新输入框、资料卡和禁言列表；取消或关闭 -> 不改变状态。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-moderator-mute.html → 交互 → 第 2.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/profile-moderator-remove.html / 踢出确认

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：房管。

[当前批注原文] 踢出只作用于当前直播场次；目标用户下一场可重新进入。门票房被踢出后门票失效且不退款。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-moderator-remove.html → 业务 → 第 1.1 项。

[当前批注原文] 确认 -> 用户立即退出、写入本场踢出状态并从在线列表移除；取消或关闭 -> 不改变状态。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/profile-moderator-remove.html → 交互 → 第 2.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/contribution-rank.html / 本场贡献-贡献榜

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-rank.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-rank.html → 字段 → 第 1.2 项。

[当前批注原文] | 榜单数量 | 完成全部排序后显示前 99 名；第 99 名与第 100 名贡献值相同时，继续按后续条件确定顺序。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-rank.html → 字段 → 第 1.3 项。

[当前批注原文] | 排名 | 依次按本场贡献值、当前主播粉丝团内的粉丝等级、财富等级从高到低排序，仍相同时按用户 ID 数字部分从小到大排序；不设并列名次。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-rank.html → 字段 → 第 1.4 项。

[当前批注原文] | 贡献值 | 贡献值 = 当前场次内非运营账号成功送出的各礼物单价 × 数量之和。幸运礼物按送出礼物价值计算，返奖不冲减贡献值；运营账号及其虚拟金币赠礼不计入。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-rank.html → 字段 → 第 1.5 项。

[当前批注原文] | 我的排名 | 固定显示在榜单底部；进入榜单时显示排名，未进入榜单时显示“-”。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-rank.html → 字段 → 第 1.6 项。

[当前批注原文] 1. 运营账号不进入任何榜单或排行；粉丝等级或财富等级缺失时按 0 级参与排序；排名按完整排序结果连续编号。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-rank.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 失败或撤销赠送不计入。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-rank.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 场次结束后榜单作为历史快照保留。账号注销后保留历史贡献，名称显示“账号已注销”，且不能进入主页。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-rank.html → 业务 → 第 2.3 项。

[当前批注原文] 1. 榜单滚动 -> 我的排名固定在底部。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-rank.html → 交互 → 第 3.1 项。

[当前批注原文] 2. 切换贡献榜或收到礼物 -> 保持当前场次范围；点击用户 -> 打开用户资料卡。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-rank.html → 交互 → 第 3.2 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/contribution-gifts.html / 本场贡献-收到礼物

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-gifts.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-gifts.html → 字段 → 第 1.2 项。

[当前批注原文] | 礼物 | 展示名称、图标和当前场次收到数量，仅统计非运营账号的有效赠送。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-gifts.html → 字段 → 第 1.3 项。

[当前批注原文] | 赠送用户 | 展示本场成功赠送该礼物的非运营账号。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-gifts.html → 字段 → 第 1.4 项。

[当前批注原文] | 贡献值 | 贡献值 = 礼物单价 × 本场成功送出数量；幸运礼物返奖不冲减该值。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-gifts.html → 字段 → 第 1.5 项。

[当前批注原文] 仅统计非运营账号的成功赠送记录；运营账号及其虚拟金币赠礼不进入本明细。幸运礼物展示送出数量和开奖结果，用户净消耗与主播收益按各自口径计算；失败或撤销记录不展示。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-gifts.html → 业务 → 第 2.1 项。

[当前批注原文] 切换至贡献榜 -> 返回同一场次的用户排名；点击赠送用户 -> 打开用户资料卡。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/contribution-gifts.html → 交互 → 第 3.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/more-actions.html / 更多功能（用户）

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] 1. 转发不改变房间准入规则，接收人仍须完成门票、密码和账号关系校验。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/more-actions.html → 业务 → 第 1.1 项。

[当前批注原文] 2. 举报直播仅在直播中生成当前场次举报工单。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/more-actions.html → 业务 → 第 1.2 项。

[当前批注原文] 选择转发 -> 打开 App 内转发面板；选择举报 -> 进入直播举报页；点击遮罩 -> 关闭菜单。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/more-actions.html → 交互 → 第 2.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/share-recipient.html / 转发直播间

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/share-recipient.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/share-recipient.html → 字段 → 第 1.2 项。

[当前批注原文] | 我的消息 | 置顶，可将直播卡片发送给自己。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/share-recipient.html → 字段 → 第 1.3 项。

[当前批注原文] | 好友 | 展示当前有效好友，按用户名搜索筛选。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/share-recipient.html → 字段 → 第 1.4 项。

[当前批注原文] | 复制链接 | 复制当前直播间链接。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/share-recipient.html → 字段 → 第 1.5 项。

[当前批注原文] 点击我的消息或好友 -> 发送直播卡片并提示结果；点击复制链接 -> 复制并提示结果；关闭 -> 返回直播间。接收人打开卡片仍须完成房间准入校验。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/share-recipient.html → 交互 → 第 2.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room/host-profile.html / 主播资料卡

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room.html；执行视角：观众。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/host-profile.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/host-profile.html → 字段 → 第 1.2 项。

[当前批注原文] | 主播资料 | 展示头像、昵称、主播等级、财富等级和用户 ID。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/host-profile.html → 字段 → 第 1.3 项。

[当前批注原文] | 直播状态 | 关联当前直播场次；场次结束后更新为未开播。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/host-profile.html → 字段 → 第 1.4 项。

[当前批注原文] | 关系状态 | 分别读取关注、好友、粉丝团和拉黑关系。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/host-profile.html → 字段 → 第 1.5 项。

[当前批注原文] 用户与主播共用账号和社交关系；拉黑后不能关注、申请好友、私信、观看直播或加入粉丝团。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/host-profile.html → 业务 → 第 2.1 项。

[当前批注原文] 进入主页、关注、申请好友、私信和举报均作用于当前主播账号；状态变更后同步更新直播间入口。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room/host-profile.html → 交互 → 第 3.1 项。

- 切换连麦中视图；button；[data-cohost-toggle][aria-label="切换连麦中视图"]

- SSari+；div；div:source-22

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-28

- 退出直播间；a；[aria-label="退出直播间"]

- 本场贡献榜；button；button:source-37

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- ✦鲜花◎ 10；button；[data-gift="鲜花"]

- ☆星光◎ 50；button；[data-gift="星光"]

- ♩麦克风◎ 100；button；[data-gift="麦克风"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 说点什么...；input；#comment

- 发送；button；#send

- 打开礼物面板；button；#gift

- 关闭全部功能；button；[data-close-all-actions][aria-label="关闭全部功能"]

- 清屏；button；[data-clear-screen]

- 转发；button；[data-share-room]

- 举报；a；[data-report-room]

- 关闭转发；button；[data-close-share][aria-label="关闭转发"]

- 搜索好友用户名；input；[aria-label="搜索好友用户名"]

- 我我的消息发送给自己›；button；[data-share-to="我的消息"]

- 复制链接；button；[data-copy-share]

- ${friend.avatar}${friend.name}${friend.level}›；button；[data-share-to="${friend.name}"]

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 送礼；button；[data-audience-gift][aria-label="送礼"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 充值；button；[data-open-recharge][aria-label="充值"]

- 关闭充值；button；[data-close-recharge][aria-label="关闭充值"]

- 活动1.200 金币额外赠送 1.200Rp 49.000；button；[data-recharge-price="Rp 49.000"]

- 限时2.500 金币额外赠送 2.500Rp 99.000；button；[data-recharge-price="Rp 99.000"]

- 金币100 金币Rp 12.000；button；[data-recharge-price="Rp 12.000"]

- 金币250 金币Rp 25.000；button；[data-recharge-price="Rp 25.000"]

- 金币600 金币Rp 59.000；button；[data-recharge-price="Rp 59.000"]

- 金币1.600 金币Rp 159.000；button；[data-recharge-price="Rp 159.000"]

- 充值；button；[aria-label="充值"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 贡献榜（${Math.min(contributionCount, 99)}）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room-host/contribution-rank.html / 本场贡献-贡献榜

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 字段 → 第 1.2 项。

[当前批注原文] | 统计范围 | 统计当前直播场次内所有产生有效贡献的非运营账号，包含当前在线和已经离线的用户。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 字段 → 第 1.3 项。

[当前批注原文] | 榜单数量 | 完成全部排序后显示前 99 名；第 99 名与第 100 名贡献值相同时，继续按后续条件确定顺序。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 字段 → 第 1.4 项。

[当前批注原文] | 排名 | 依次按本场累计贡献值、当前主播粉丝团内的粉丝等级、财富等级从高到低排序，仍相同时按用户 ID 数字部分从小到大排序；不设并列名次。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 字段 → 第 1.5 项。

[当前批注原文] | 用户身份 | 展示头像、昵称、财富等级、粉丝等级、灯牌和亲密度；无对应身份时不展示。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 字段 → 第 1.6 项。

[当前批注原文] | 禁言状态 | 当前场次被禁言用户展示禁言标识。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 字段 → 第 1.7 项。

[当前批注原文] 1. 本场贡献榜为当前场次累计榜，统计在线和非在线的非运营账号；用户离开直播间后仍保留本场贡献值和排名。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 粉丝等级或财富等级缺失时按 0 级参与排序；排名按完整排序结果连续编号。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 当前场次贡献值按成功送出礼物价值累计；幸运礼物按单价 × 送出数量计算，返奖不冲减贡献值。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 运营账号不进入任何榜单或排行，其虚拟金币赠礼不计入本场贡献；失败或撤销赠送不计入。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 业务 → 第 2.4 项。

[当前批注原文] 5. 场次结束后榜单保留为历史快照。账号注销后保留历史贡献，名称显示“账号已注销”，且不能进入主页。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 业务 → 第 2.5 项。

[当前批注原文] 切换至观众 -> 展示当前在线观众；点击用户 -> 打开主播权限资料卡；私信 -> 进入与该用户的单聊。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/contribution-rank.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/audience-viewers.html / 在线观众-观众列表

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] 主播查看当前直播场次在线观众，按贡献或停留时长识别重点用户并发起私信。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 场景 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 字段 → 第 2.2 项。

[当前批注原文] | 用户 | 展示头像和昵称；仅包含当前仍在线的非运营账号观众。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 字段 → 第 2.3 项。

[当前批注原文] | 财富等级 | 按累计成功送礼贡献匹配后台财富等级门槛；前端展示服务端等级，无数据时不展示。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 字段 → 第 2.4 项。

[当前批注原文] | 灯牌/粉丝等级/亲密度 | 用户属于当前主播粉丝团时展示；无有效团籍时不展示。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 字段 → 第 2.5 项。

[当前批注原文] | 停留时长 | 用户在本场次直播间在线的累计时长。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 字段 → 第 2.6 项。

[当前批注原文] | 在线观众贡献 | 展示本场累计有效贡献值；已经离线的用户不在本列表展示。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 字段 → 第 2.7 项。

[当前批注原文] | 禁言状态 | 当前场次被禁言时展示禁言标识。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 字段 → 第 2.8 项。

[当前批注原文] 1. 在线观众列表只统计当前在线的非运营账号用户；用户离线后从本列表移除，其本场贡献仍保留在本场贡献榜。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 业务 → 第 3.1 项。

[当前批注原文] 2. 列表随进入、离开和踢出实时更新；踢出后立即移除且本场不可重进。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 业务 → 第 3.2 项。

[当前批注原文] 3. 按贡献时，依次按本场贡献值、粉丝等级、财富等级从高到低排序，仍相同时按用户 ID 数字部分从小到大排序。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 业务 → 第 3.3 项。

[当前批注原文] 4. 按停留时长时，依次按本场累计在线时长、本场贡献值、粉丝等级、财富等级从高到低排序，仍相同时按用户 ID 数字部分从小到大排序。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 业务 → 第 3.4 项。

[当前批注原文] 5. 粉丝等级或财富等级缺失时按 0 级参与排序；排序只改变展示顺序，不改变用户身份、权限和处置状态。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 业务 → 第 3.5 项。

[当前批注原文] 6. 房管身份单独维护；取消房管后用户仍可作为普通观众留在列表。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 业务 → 第 3.6 项。

[当前批注原文] 1. 切换贡献 TOP10/观众 -> 在当前弹层切换榜单和在线列表。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 切换按贡献/按停留时长 -> 立即重排，不关闭弹层。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 点击私信 -> 进入与该用户的单聊；发送权限仍按好友和拉黑关系校验。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 点击用户 -> 打开主播权限资料卡；关闭 -> 返回直播间且保留直播状态。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/audience-viewers.html → 交互 → 第 4.4 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/muted-users.html / 禁用用户

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/muted-users.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/muted-users.html → 字段 → 第 1.2 项。

[当前批注原文] | 用户 | 展示头像、昵称及执行禁言时的身份信息。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/muted-users.html → 字段 → 第 1.3 项。

[当前批注原文] | 操作人 | 记录执行禁言的主播或房管。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/muted-users.html → 字段 → 第 1.4 项。

[当前批注原文] | 禁言状态 | 仅关联当前直播场次。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/muted-users.html → 字段 → 第 1.5 项。

[当前批注原文] 1. 仅展示当前场次仍处于禁言状态的用户。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/muted-users.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 场次结束后全部本场禁言失效，下一场默认恢复。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/muted-users.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 用户离开直播间不自动解除禁言；本场重进后继续生效。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/muted-users.html → 业务 → 第 2.3 项。

[当前批注原文] 恢复发言 -> 打开确认视图；确认成功后移出列表并同步更新资料卡和评论输入状态；请求失败时保持禁言并提示“请求失败”。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/muted-users.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/restore-speaking-confirm.html / 恢复发言确认

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] 仅可恢复当前场次仍被禁言的用户；用户已恢复或场次已结束时不重复执行。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/restore-speaking-confirm.html → 业务 → 第 1.1 项。

[当前批注原文] 确认 -> 解除本场禁言、移出禁言列表并恢复公屏输入；取消、关闭或请求失败 -> 保持原状态并给出结果反馈。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/restore-speaking-confirm.html → 交互 → 第 2.1 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/profile-host.html / 观众资料卡-主播

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/profile-host.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/profile-host.html → 字段 → 第 1.2 项。

[当前批注原文] | 用户资料 | 展示头像、昵称、用户 ID、财富等级和粉丝团身份。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/profile-host.html → 字段 → 第 1.3 项。

[当前批注原文] | 房管状态 | 读取该用户与当前主播的长期房管关系。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/profile-host.html → 字段 → 第 1.4 项。

[当前批注原文] | 本场状态 | 展示在线、禁言和踢出状态。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/profile-host.html → 字段 → 第 1.5 项。

[当前批注原文] 1. 主播可使用快捷答谢、私信、@、举报，并设置或取消房管、禁言和踢出。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/profile-host.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 快捷答谢只预填公屏文案，不赠送礼物、不自动发送。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/profile-host.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 房管最多 3 人；仅当前仍关注主播的粉丝可设为房管，双方存在拉黑关系或目标已被踢出时不可新增。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/profile-host.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 房管取消关注主播后身份立即自动解除，重新关注不自动恢复。禁言和踢出只作用于当前场次；房管授权在满足条件时长期有效。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/profile-host.html → 业务 → 第 2.4 项。

[当前批注原文] 点击答谢 -> 关闭资料卡并预填答谢文案；设置或取消房管、禁言或恢复发言、踢出 -> 使用同一确认弹窗；房管达到上限 -> 不执行并提示“已达3人上限”；状态变更后同步更新在线列表、禁言列表和资料卡。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/profile-host.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/thank-message.html / 快捷答谢

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/thank-message.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/thank-message.html → 字段 → 第 1.2 项。

[当前批注原文] | 答谢对象 | 使用当前资料卡用户昵称，并以 @用户名 开头。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/thank-message.html → 字段 → 第 1.3 项。

[当前批注原文] | 答谢语 | 固定预填“谢谢你送的礼物！”，主播可在发送前修改。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/thank-message.html → 字段 → 第 1.4 项。

[当前批注原文] 快捷答谢本质为公屏文案预填，不赠送礼物，不产生礼物记录，也不自动发送。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/thank-message.html → 业务 → 第 2.1 项。

[当前批注原文] 点击答谢 -> 关闭资料卡并返回直播间输入区 -> 预填“@用户名 谢谢你送的礼物！”并聚焦输入框 -> 主播修改或直接点击发送后才写入公屏。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/thank-message.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/focus-viewers.html / 重点观众

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] 1. 展示数据：底部抽屉展示 20 名重点在线观众；顶部入口展示排序后的前 3 名头像。（不包含运营账号）

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/focus-viewers.html →  → 第 1.1 项。

[当前批注原文] 2. 筛选排序：依次按本场贡献值、财富等级、粉丝等级，从高到低排序，仍相同时按用户 ID 数字部分从小到大排序。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/focus-viewers.html →  → 第 1.2 项。

[当前批注原文] 3. 标签：只命中这 20 名重点在线观众，同一个用户可展示多个标签

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/focus-viewers.html →  → 第 1.3 项。

[当前批注原文] 　a. 新粉丝：本场直播首次关注主播，且关注关系仍有效。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/focus-viewers.html →  → 第 1.4 项。

[当前批注原文] 　b. 本场最高：有效贡献值最高的用户。并列最高时均显示该标签。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/focus-viewers.html →  → 第 1.5 项。

[当前批注原文] 　c. 未加入粉丝团：当前未加入该主播粉丝团的用户。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/focus-viewers.html →  → 第 1.6 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/cohost-hosts.html / 连麦主播

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 字段 → 第 1.2 项。

[当前批注原文] | 搜索框 | 提示语为“查询普通房中的主播”；支持按主播 ID 或昵称查询。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 字段 → 第 1.3 项。

[当前批注原文] | 搜索历史 | 搜索框聚焦且未输入内容时，展示当前用户最近 10 条搜索记录。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 字段 → 第 1.4 项。

[当前批注原文] | 主播 | 展示头像、昵称、主播 ID 和当前直播状态。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 字段 → 第 1.5 项。

[当前批注原文] | 邀请状态 | 可为可邀请、邀请中、已接受、已拒绝或已失效。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 字段 → 第 1.6 项。

[当前批注原文] 1. 仅普通房支持连麦，固定两位主播，不支持观众上麦。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 双方须正在直播、均未处于连麦中且不存在账号拉黑关系。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 发起方同一时间只能存在 1 个待处理邀请；接收方可以收到多个邀请。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 业务 → 第 2.3 项。

[当前批注原文] 4. 任一邀请被接受并建立连麦后，双方发出的邀请和收到的邀请均失效。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 业务 → 第 2.4 项。

[当前批注原文] 5. 任一方结束直播或变更为受限房型 -> 不再满足的邀请失效。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 业务 → 第 2.5 项。

[当前批注原文] 搜索框聚焦且内容为空 -> 展示最近 10 条搜索历史；点击历史记录 -> 回填并查询；点击编辑图标 -> 进入编辑状态，可删除单条、清空全部或点击完成退出编辑。提交搜索或从结果发起邀请 -> 关键词去重后移到历史首位，最多保留 10 条。邀请成功 -> 标记邀请中并禁止重复发送；搜索无结果或主播未在普通房直播 -> 显示“查询结果为空或主播未在普通房直播”；请求失败 -> 不生成邀请并提示“请求失败”。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/cohost-hosts-search-result.html / 连麦主播-搜索结果

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts-search-result.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts-search-result.html → 字段 → 第 1.2 项。

[当前批注原文] | 搜索关键词 | 必填，支持主播 ID 或昵称，去除首尾空格后匹配；输入框提示语为“查询普通房中的主播”。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts-search-result.html → 字段 → 第 1.3 项。

[当前批注原文] | 搜索结果 | 展示主播身份、开播状态和可邀请状态。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts-search-result.html → 字段 → 第 1.4 项。

[当前批注原文] 仅返回当前在普通房直播、未连麦且双方无账号拉黑关系的主播。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts-search-result.html → 业务 → 第 2.1 项。

[当前批注原文] 关键词为空 -> 返回未搜索状态；无匹配或主播未在普通房直播 -> 显示“查询结果为空或主播未在普通房直播”；点击结果 -> 发送邀请；已有发出的请求 -> 提示“已有发出请求，请先取消”。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-hosts-search-result.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/cohost-invite-notice.html / 收到连麦邀请

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-invite-notice.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-invite-notice.html → 字段 → 第 1.2 项。

[当前批注原文] | 邀请主播 | 展示头像、昵称和当前待处理邀请数。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-invite-notice.html → 字段 → 第 1.3 项。

[当前批注原文] | 有效状态 | 邀请双方仍在播、未连麦且房型为普通房时有效。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-invite-notice.html → 字段 → 第 1.4 项。

[当前批注原文] 1. 仅展示当前有效邀请；失效邀请立即关闭或从列表移除。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-invite-notice.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 单个邀请提示停留 4 秒；新增邀请更新当前提示，不重复叠加。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-invite-notice.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 同一邀请接受、取消、拒绝仅先成功的一项生效；接受成功后双方其他邀请全部失效。旧通知点击时提示已失效并刷新双方状态，不重复建立连麦。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-invite-notice.html → 业务 → 第 2.3 项。

[当前批注原文] 接受 -> 再次校验条件后建立连麦；拒绝 -> 关闭该邀请；点击提示 -> 打开全部待处理邀请；处理后同步更新数量。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/cohost-invite-notice.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/share-recipient.html / 选择分享对象

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/share-recipient.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/share-recipient.html → 字段 → 第 1.2 项。

[当前批注原文] | 接收对象 | 可选当前主播粉丝群或好友；无权限对象不展示。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/share-recipient.html → 字段 → 第 1.3 项。

[当前批注原文] | 分享内容 | 使用当前直播场次标题、封面和房间入口。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/share-recipient.html → 字段 → 第 1.4 项。

[当前批注原文] 分享不绕过门票、密码、拉黑、封禁和本场踢出校验；接收人仍按进入规则处理。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/share-recipient.html → 业务 → 第 2.1 项。

[当前批注原文] 选择对象并确认 -> 发送直播房间卡片并提示成功；取消或关闭 -> 不生成消息；发送失败 -> 不生成消息并提示“发送失败”。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/share-recipient.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/more-actions.html / 更多功能

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] 1. 美颜参数仅影响主播画面。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/more-actions.html → 业务 → 第 1.1 项。

[当前批注原文] 2. 禁用用户读取当前场次禁言列表。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/more-actions.html → 业务 → 第 1.2 项。

[当前批注原文] 3. 房间密码仅密码房可修改；普通房和门票房入口不可用。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/more-actions.html → 业务 → 第 1.3 项。

[当前批注原文] 4. 清屏仅从主播和用户公屏移除此前评论；后台保留原消息、发送者和时间，可用于举报与复核。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/more-actions.html → 业务 → 第 1.4 项。

[当前批注原文] 选择功能 -> 打开对应设置或视图；转发 -> 进入接收对象视图；点击遮罩或关闭 -> 返回直播间。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/more-actions.html → 交互 → 第 2.1 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host/end-confirm.html / 结束直播确认

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host.html；执行视角：主播。

[当前批注原文] 结束直播会关闭当前场次，使连麦、待处理邀请、门票和本场禁言/踢出状态失效；历史消息、消费、处置和收益记录保留。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/end-confirm.html → 业务 → 第 1.1 项。

[当前批注原文] 确认 -> 结束场次并进入主播结束页；取消或关闭 -> 返回直播间继续直播；重复确认只处理一次。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host/end-confirm.html → 交互 → 第 2.1 项。

- SSari+；div；div:source-21

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-27

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-36

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 知道了；button；#moderationNoticeAction

- 说点什么...；input；#comment

- 发送；button；#send

- 发起主播连麦；button；[data-host-pk][aria-label="发起主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-host-password/more-actions.html / 更多功能

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host-password.html；执行视角：主播。

[当前批注原文] 1. 密码房不提供连麦入口。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/more-actions.html → 业务 → 第 1.1 项。

[当前批注原文] 2. 可使用美颜、禁用用户、修改本场密码、访问范围和转发。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/more-actions.html → 业务 → 第 1.2 项。

[当前批注原文] 3. 主播修改密码后，已通过旧密码验证的在线用户不强制退出；用户退出后再次进入，必须输入新密码。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/more-actions.html → 业务 → 第 1.3 项。

[当前批注原文] 选择访问范围或房间密码 -> 打开对应视图；其他操作沿用主播直播间规则；关闭 -> 返回直播间。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/more-actions.html → 交互 → 第 2.1 项。

- SSari+；div；div:source-20

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-26

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-35

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 关闭；button；[data-close-live-scope][aria-label="关闭"]

- 在广场展示；button；#livePlazaSwitch

- 仅粉丝团成员可进入直播间；button；#liveFanClubOnlySwitch

- 确认；button；#saveLiveVisibleScope

- 说点什么...；input；#comment

- 发送；button；#send

- 主播连麦不可用；button；[data-host-pk][aria-label="主播连麦不可用"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 私信；button；[data-focus-message]

- 私信；button；[data-focus-message]

- 私信；button；[data-focus-message]

- 贡献榜（99）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room-host-password/room-password.html / 房间密码

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host-password.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/room-password.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/room-password.html → 字段 → 第 1.2 项。

[当前批注原文] | 房间密码 | 必填，必须为 4-12 个数字，归属当前直播场次。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/room-password.html → 字段 → 第 1.3 项。

[当前批注原文] 主播修改密码后，已通过旧密码验证的在线用户不强制退出；用户退出后再次进入，必须输入新密码。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/room-password.html → 业务 → 第 2.1 项。

[当前批注原文] 密码不是 4-12 个数字 -> 不保存、保留输入并提示“密码必须是4-12个数字”；保存成功 -> 更新本场有效密码并关闭视图；取消 -> 保留原密码。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/room-password.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-20

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-26

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-35

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 关闭；button；[data-close-live-scope][aria-label="关闭"]

- 在广场展示；button；#livePlazaSwitch

- 仅粉丝团成员可进入直播间；button；#liveFanClubOnlySwitch

- 确认；button；#saveLiveVisibleScope

- 说点什么...；input；#comment

- 发送；button；#send

- 主播连麦不可用；button；[data-host-pk][aria-label="主播连麦不可用"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 私信；button；[data-focus-message]

- 私信；button；[data-focus-message]

- 私信；button；[data-focus-message]

- 贡献榜（99）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room-host-password/access-scope.html / 访问范围

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-host-password.html；执行视角：主播。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/access-scope.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/access-scope.html → 字段 → 第 1.2 项。

[当前批注原文] | 在广场展示 | 开启后在首页热门区域展示，关闭后不展示；无历史时默认开启。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/access-scope.html → 字段 → 第 1.3 项。

[当前批注原文] | 仅粉丝团成员可进入直播间 | 默认读取上次确认值；无历史时默认关闭。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/access-scope.html → 字段 → 第 1.4 项。

[当前批注原文] 1. 仅修改当前密码房的访问范围；两个开关相互独立，并将确认值保存为下次默认值。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/access-scope.html → 业务 → 第 2.1 项。

[当前批注原文] 2. 成员限制只对后续进房生效；已在房内的非成员不退出，离开后再次进入时拦截。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/access-scope.html → 业务 → 第 2.2 项。

[当前批注原文] 3. 成员仍需通过房间密码校验；主播未创建粉丝团时不可开启。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/access-scope.html → 业务 → 第 2.3 项。

[当前批注原文] 点击确认 -> 设置生效并关闭；关闭或点击遮罩 -> 不保存。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-host-password/access-scope.html → 交互 → 第 3.1 项。

- SSari+；div；div:source-20

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-26

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-35

- 打开 Sari 粉丝团，等级 3；button；[aria-label="打开 Sari 粉丝团，等级 3"]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-fan-club-action]

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 关闭；button；[data-close-live-scope][aria-label="关闭"]

- 在广场展示；button；#livePlazaSwitch

- 仅粉丝团成员可进入直播间；button；#liveFanClubOnlySwitch

- 确认；button；#saveLiveVisibleScope

- 说点什么...；input；#comment

- 发送；button；#send

- 主播连麦不可用；button；[data-host-pk][aria-label="主播连麦不可用"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]

- 私信；button；[data-focus-message]

- 私信；button；[data-focus-message]

- 私信；button；[data-focus-message]

- 贡献榜（99）；button；[data-session-tab="contribution"]

- 收到礼物；button；[data-session-tab="gifts"]

- 关闭本场贡献；button；[data-close-session-gift][aria-label="关闭本场贡献"]


## views/live-room-cohost-active/more-actions.html / 更多功能

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-cohost-active.html；执行视角：观众。

[当前批注原文] 1. 连麦中仍可使用美颜、观众管理和转发。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-cohost-active/more-actions.html → 业务 → 第 1.1 项。

[当前批注原文] 2. 连麦期间不得切换为门票房或密码房，也不得再次发起连麦。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-cohost-active/more-actions.html → 业务 → 第 1.2 项。

[当前批注原文] 选择观众管理或转发 -> 打开对应视图且不中断连麦；尝试受限操作 -> 不执行并提示先退出连麦。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-cohost-active/more-actions.html → 交互 → 第 2.1 项。

- SSari+；div；div:source-20

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-26

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-35

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 说点什么...；input；#comment

- 发送；button；#send

- 退出主播连麦；button；[data-host-pk][aria-label="退出主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/live-room-cohost-active/cohost-exit-confirm.html / 退出连麦确认

模块：直播；物理页面：liveshow-proto/prototype/pages/user/live/live-room-cohost-active.html；执行视角：观众。

[当前批注原文] 主动退出只结束双方连麦关系，不结束任何一方的直播场次；本场贡献、消息和观众数据继续累计。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-cohost-active/cohost-exit-confirm.html → 业务 → 第 1.1 项。

[当前批注原文] 确认 -> 双方退出连麦画面并恢复各自单人直播；取消或关闭 -> 保持连麦；请求失败 -> 保持当前画面并提示“退出失败”。

来源：liveshow-proto/prototype/annotations/user.js → views/live-room-cohost-active/cohost-exit-confirm.html → 交互 → 第 2.1 项。

- SSari+；div；div:source-20

- 进入主播主页；a；[aria-label="进入主播主页"]

- 关注主播；button；#follow

- ADMN12.4K；button；button:source-26

- 结束直播；button；#exit

- 本场贡献榜；button；button:source-35

- 更多操作；button；[data-user-more][aria-label="更多操作"]

- icon举报；button；[data-user-report]

- icon踢出直播间；button；[data-user-remove]

- icon拉黑；button；[data-user-block]

- 取消；button；[data-close-user-more]

- 进入用户主页；a；[aria-label="进入用户主页"]

- 加好友；button；[data-user-add][aria-label="加好友"]

- 私信；button；[data-user-message][aria-label="私信"]

- @Ta；button；[data-user-at][aria-label="@Ta"]

- 答谢；button；[data-user-thank][aria-label="答谢"]

- 取消；button；[data-cancel-end]

- 结束直播；button；[data-confirm-end]

- 说点什么...；input；#comment

- 发送；button；#send

- 退出主播连麦；button；[data-host-pk][aria-label="退出主播连麦"]

- 直播设置；button；[data-host-settings][aria-label="直播设置"]

- 打开全部功能；button；#moreActions

- 贡献 TOP10；button；[data-audience-tab="contribution"]

- 观众；button；[data-audience-tab="viewers"]

- 关闭本场观众；button；[data-close-audience][aria-label="关闭本场观众"]

- 按贡献；button；[data-audience-sort="contribution"]

- 按停留时长；button；[data-audience-sort="stay"]

- 重点观众 Lina，财富等级 18；button；[data-priority-viewer="Lina"][aria-label="重点观众 Lina，财富等级 18"]

- 重点观众 Maya，粉丝；button；[data-priority-viewer="Maya"][aria-label="重点观众 Maya，粉丝"]

- 重点观众 Rina，本场贡献 350；button；[data-priority-viewer="Rina"][aria-label="重点观众 Rina，本场贡献 350"]

- 关闭重点观众；button；[data-close-focus][aria-label="关闭重点观众"]

- LLina高财富未转粉Lv.18；button；[data-focus-user="Lina"]

- MMaya新进粉丝粉丝 Lv.9；button；[data-focus-user="Maya"]

- RRina本场贡献高◆ 3.260；button；[data-focus-user="Rina"]


## views/welfare-center/claimed.html / 充值福利-已领取

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/welfare-center.html；执行视角：用户。

[当前批注原文] 用户查看签到和任务奖励均已领取的状态。

来源：liveshow-proto/prototype/annotations/user.js → views/welfare-center/claimed.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/welfare-center/claimed.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/welfare-center/claimed.html → 字段 → 第 2.2 项。

[当前批注原文] | 签到 / 任务奖励 | 展示当前账号的签到及任务奖励。 |

来源：liveshow-proto/prototype/annotations/user.js → views/welfare-center/claimed.html → 字段 → 第 2.3 项。

[当前批注原文] | 领取状态 | 当前视图中均为已领取，不可重复领取。 |

来源：liveshow-proto/prototype/annotations/user.js → views/welfare-center/claimed.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 已领取奖励不可再次领取；领取状态按任务实例保存。

来源：liveshow-proto/prototype/annotations/user.js → views/welfare-center/claimed.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 金币奖励进入钱包，生成余额明细。

来源：liveshow-proto/prototype/annotations/user.js → views/welfare-center/claimed.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 任务配置后续变更不重复补发已领取实例。

来源：liveshow-proto/prototype/annotations/user.js → views/welfare-center/claimed.html → 业务规则 → 第 3.3 项。

[当前批注原文] 1. 已领取项保持禁用，不重复发放资产。

来源：liveshow-proto/prototype/annotations/user.js → views/welfare-center/claimed.html → 交互 → 第 4.1 项。

- 邀请好友+ ◎ 10；a；#inviteEntry

- 充值福利+◆ 30；button；button:source-20

- 签到 ◎ 30；button；#signButton

- 20；button；button:source-52

- 10；button；#taskClaimButton

- 15；button；button:source-70

- ⌂首页；a；#homeTab

- ♧福利；a；a:source-75

- ◌消息；a；[data-guest-protected]

- ♙我的；a；[data-guest-protected]


## views/invite-friends/share-options.html / 邀请好友-选项

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/invite-friends.html；执行视角：用户。

[当前批注原文] 用户选择邀请内容的分享方式。

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/share-options.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/share-options.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/share-options.html → 字段 → 第 2.2 项。

[当前批注原文] | 分享方式 | 复制链接、发送给好友、保存图片。 |

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/share-options.html → 字段 → 第 2.3 项。

[当前批注原文] 分享内容关联当前账号的邀请链接；分享动作本身不计为成功邀请。正式产品通过该链接引导下载安装，首次安装时确定邀请人。

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/share-options.html → 业务规则 → 第 3.1 项。

[当前批注原文] 1. 复制链接 -> 复制当前账号的专属邀请链接并提示“复制成功”。

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/share-options.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 发送给好友 -> 调起手机系统分享面板，分享邀请标题、文案和专属邀请链接。

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/share-options.html → 交互 → 第 4.2 项。

[当前批注原文] 3. 保存图片 -> 生成带邀请信息和二维码的海报，保存到手机相册并提示“图片已保存到相册”；原型同时弹窗展示保存示例。

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/share-options.html → 交互 → 第 4.3 项。

[当前批注原文] 4. 点击取消或遮罩 -> 关闭分享选项。

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/share-options.html → 交互 → 第 4.4 项。

- 返回；a；#backLink

- 邀请好友；button；#inviteButton

- 奖励；button；[data-tab="reward"]

- 邀请记录；button；[data-tab="record"]

- 上一页；button；#previousPage

- 下一页；button；#nextPage

- ⌁复制链接；button；[data-share="复制邀请链接"]

- ↗发送给好友；button；[data-share="发送邀请卡片"]

- ▣保存图片；button；[data-share="保存图片"]

- 取消；button；#shareCancel

- 关闭邀请海报；button；[data-close-poster][aria-label="关闭邀请海报"]

- 完成；button；[data-close-poster]


## views/invite-friends/poster-preview.html / 邀请海报

模块：首页与福利；物理页面：liveshow-proto/prototype/pages/user/home/invite-friends.html；执行视角：用户。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/poster-preview.html → 字段 → 第 1.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/poster-preview.html → 字段 → 第 1.2 项。

[当前批注原文] | 海报 | 展示品牌、邀请人、邀请文案和二维码。 |

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/poster-preview.html → 字段 → 第 1.3 项。

[当前批注原文] | 二维码 | 指向当前用户的专属邀请落地页；原型仅展示视觉示例。 |

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/poster-preview.html → 字段 → 第 1.4 项。

[当前批注原文] 保存图片成功后提示“图片已保存到相册”；原型额外弹窗展示已保存图片，点击完成、关闭或遮罩返回邀请页。

来源：liveshow-proto/prototype/annotations/user.js → views/invite-friends/poster-preview.html → 交互 → 第 2.1 项。

- 返回；a；#backLink

- 邀请好友；button；#inviteButton

- 奖励；button；[data-tab="reward"]

- 邀请记录；button；[data-tab="record"]

- 上一页；button；#previousPage

- 下一页；button；#nextPage

- ⌁复制链接；button；[data-share="复制邀请链接"]

- ↗发送给好友；button；[data-share="发送邀请卡片"]

- ▣保存图片；button；[data-share="保存图片"]

- 取消；button；#shareCancel

- 关闭邀请海报；button；[data-close-poster][aria-label="关闭邀请海报"]

- 完成；button；[data-close-poster]


## views/message-center/fan-group.html / 粉丝团群聊

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/message-center.html；执行视角：用户。

[当前批注原文] 用户在消息中心切换至粉丝团，查看自己的粉丝群会话。

来源：liveshow-proto/prototype/annotations/user.js → views/message-center/fan-group.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/message-center/fan-group.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/message-center/fan-group.html → 字段 → 第 2.2 项。

[当前批注原文] | 会话 | 展示粉丝团名称、主播头像、最后一条消息和未读数。 |

来源：liveshow-proto/prototype/annotations/user.js → views/message-center/fan-group.html → 字段 → 第 2.3 项。

[当前批注原文] | 群成员状态 | 读取当前有效团籍；团籍与群籍同步。 |

来源：liveshow-proto/prototype/annotations/user.js → views/message-center/fan-group.html → 字段 → 第 2.4 项。

[当前批注原文] 粉丝群会话与私信分开；只有有效团籍用户可进入。主动退出、被移出或拉黑主播后立即失去群聊权限。

来源：liveshow-proto/prototype/annotations/user.js → views/message-center/fan-group.html → 业务规则 → 第 3.1 项。

[当前批注原文] 数据范围：当前账号有效团籍对应的粉丝群会话；按最后消息时间倒序，时间相同时按会话 ID 从大到小排序。

来源：liveshow-proto/prototype/annotations/user.js → views/message-center/fan-group.html → 业务规则 → 第 3.2 项。

[当前批注原文] 进入会话 -> 清除当前会话未读数；团籍失效后立即从消息列表移除，不再保留入口。

来源：liveshow-proto/prototype/annotations/user.js → views/message-center/fan-group.html → 交互 → 第 4.1 项。

- 消息；button；[data-pane="chat"]

- 粉丝团；button；[data-pane="fans"]

- ♙；button；button:source-21

- ⌂首页；a；a:source-25

- ♧福利；a；a:source-27

- ◌消息；a；a:source-29

- ♙我的；a；a:source-31

- ${item.icon}${item.title}${item.preview}${clock(item.items[0].time)}${badge(count)}；a；a:source-0


## views/user-home/friend.html / 好友

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/user-home.html；执行视角：用户。

[当前批注原文] 用户查看已建立好友关系的账号主页。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 字段 → 第 2.2 项。

[当前批注原文] | 账号资料 / 社交数据 | 沿用当前用户主页的数据。 |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 字段 → 第 2.3 项。

[当前批注原文] | 好友状态 | 当前双方已建立好友关系，提供删除好友操作。 |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 好友关系建立后双方可持续私信，关注关系仍独立管理。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 删除好友解除双方好友关系，但不自动取消关注；删除操作生效后双方均不可发送消息。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 删除方从自己的消息列表移除该会话并清空自己的历史聊天记录；被删除方保留会话和历史聊天记录，但不可发送消息。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 好友申请处理中仍不可发送；重新成为好友后双方恢复发送，删除方无删除前历史记录，被删除方保留原历史记录。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 删除与发送同时发生时以服务端处理顺序为准；删除生效后的发送一律拒绝。再次删除时仍按本次操作方和被操作方分别处理。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 业务规则 → 第 3.5 项。

[当前批注原文] 6. 任一方拉黑时好友关系保留，但双方立即禁发；拉黑期间仍可查看已有单聊历史，解除全部拉黑后好友立即恢复发送。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 业务规则 → 第 3.6 项。

[当前批注原文] 私信 -> 进入单聊；删除好友 -> 二次确认后更新主页关系状态；关注或取消关注 -> 仅更新关注关系。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/friend.html → 交互 → 第 4.1 项。

- 返回；button；[aria-label="返回"]

- 更多；button；[aria-label="更多"][data-more]

- 粉丝；a；#followersLink

- 关注；a；#followingLink

- 删除好友；button；[data-delete-friend]

- 举报；button；[data-report]

- 拉黑；button；[data-block]

- 取消；button；[data-close-more]

- 取消；button；[data-cancel-delete]

- 确认删除；button；[data-confirm-delete]

- 取消；button；[data-cancel-block]

- 确认拉黑；button；[data-confirm-block]

- +关注；button；[data-follow]

- +加好友；button；[data-add-friend]

- ✉私信；button；[data-message]

- 进入 ${club.hostName} 的主播主页；a；[aria-label="进入 ${club.hostName} 的主播主页"]


## views/user-home/blocked.html / 拉黑

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/user-home.html；执行视角：用户。

[当前批注原文] 用户查看已拉黑账号的主页状态。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/blocked.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/blocked.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/blocked.html → 字段 → 第 2.2 项。

[当前批注原文] | 账号资料 | 沿用当前查看对象的资料。 |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/blocked.html → 字段 → 第 2.3 项。

[当前批注原文] | 拉黑状态 | 当前账号已拉黑该对象，隐藏关注、加好友及私信发送操作；已有好友关系保留。 |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/blocked.html → 字段 → 第 2.4 项。

[当前批注原文] 1. 双方仍可搜索、查看公开主页，但不能关注、申请好友、发送私信或进入对方主持的直播间。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/blocked.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 已有关注、待处理好友申请及加入对方粉丝团的关系立即解除；好友关系保留，已有单聊历史仍可查看。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/blocked.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 解除全部拉黑后原好友立即恢复私信权限；已解除的关注、团籍、粉丝等级或亲密度不自动恢复。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/blocked.html → 业务规则 → 第 3.3 项。

[当前批注原文] 拉黑状态下隐藏关注、加好友和私信发送操作；取消拉黑确认 -> 无反向拉黑时恢复操作，原有好友仍显示好友。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/blocked.html → 交互 → 第 4.1 项。

- 返回；button；[aria-label="返回"]

- 更多；button；[aria-label="更多"][data-more]

- 粉丝；a；#followersLink

- 关注；a；#followingLink

- 删除好友；button；[data-delete-friend]

- 举报；button；[data-report]

- 拉黑；button；[data-block]

- 取消；button；[data-close-more]

- 取消；button；[data-cancel-delete]

- 确认删除；button；[data-confirm-delete]

- 取消；button；[data-cancel-block]

- 确认拉黑；button；[data-confirm-block]

- +关注；button；[data-follow]

- +加好友；button；[data-add-friend]

- ✉私信；button；[data-message]

- 进入 ${club.hostName} 的主播主页；a；[aria-label="进入 ${club.hostName} 的主播主页"]


## views/user-home/block-confirm.html / 拉黑确认

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/user-home.html；执行视角：用户。

[当前批注原文] 用户确认是否拉黑当前查看或聊天的账号。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/block-confirm.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/block-confirm.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/block-confirm.html → 字段 → 第 2.2 项。

[当前批注原文] | 确认对象 | 展示当前要拉黑的账号昵称。 |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/block-confirm.html → 字段 → 第 2.3 项。

[当前批注原文] | 后果说明 | 提示拉黑后的关系和聊天限制。 |

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/block-confirm.html → 字段 → 第 2.4 项。

[当前批注原文] 确认拉黑后同步解除双方关注及加入对方粉丝团的关系，并使好友申请失效；好友关系保留但暂不能私信。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/block-confirm.html → 业务规则 → 第 3.1 项。

[当前批注原文] 确认拉黑 -> 执行并切换为拉黑状态；取消或关闭 -> 不改变现有关系。

来源：liveshow-proto/prototype/annotations/user.js → views/user-home/block-confirm.html → 交互 → 第 4.1 项。

- 返回；button；[aria-label="返回"]

- 更多；button；[aria-label="更多"][data-more]

- 粉丝；a；#followersLink

- 关注；a；#followingLink

- 删除好友；button；[data-delete-friend]

- 举报；button；[data-report]

- 拉黑；button；[data-block]

- 取消；button；[data-close-more]

- 取消；button；[data-cancel-delete]

- 确认删除；button；[data-confirm-delete]

- 取消；button；[data-cancel-block]

- 确认拉黑；button；[data-confirm-block]

- +关注；button；[data-follow]

- +加好友；button；[data-add-friend]

- ✉私信；button；[data-message]

- 进入 ${club.hostName} 的主播主页；a；[aria-label="进入 ${club.hostName} 的主播主页"]


## views/host-home/block-confirm.html / 拉黑确认

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/host-home.html；执行视角：用户。

[当前批注原文] 用户确认是否拉黑当前查看或聊天的账号。

来源：liveshow-proto/prototype/annotations/user.js → views/host-home/block-confirm.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/host-home/block-confirm.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/host-home/block-confirm.html → 字段 → 第 2.2 项。

[当前批注原文] | 确认对象 | 展示当前要拉黑的账号昵称。 |

来源：liveshow-proto/prototype/annotations/user.js → views/host-home/block-confirm.html → 字段 → 第 2.3 项。

[当前批注原文] | 后果说明 | 提示拉黑后的关系和聊天限制。 |

来源：liveshow-proto/prototype/annotations/user.js → views/host-home/block-confirm.html → 字段 → 第 2.4 项。

[当前批注原文] 主播与用户共用账号关系；拉黑后果与用户主页一致。

来源：liveshow-proto/prototype/annotations/user.js → views/host-home/block-confirm.html → 业务规则 → 第 3.1 项。

[当前批注原文] 确认拉黑 -> 执行并切换为拉黑状态；取消或关闭 -> 不改变现有关系。

来源：liveshow-proto/prototype/annotations/user.js → views/host-home/block-confirm.html → 交互 → 第 4.1 项。

- 返回；button；#back

- 更多；button；[aria-label="更多"][data-more]

- ▮▮直播中；button；#liveEntry

- 粉丝；a；#followersLink

- 关注；a；#followingLink

- ♡›；a；#fanClubEntry

- ◇礼物展馆›；a；#giftGalleryEntry

- ♙贡献榜›；a；#rankingEntry

- 删除好友；button；[data-delete-friend]

- 举报；button；[data-report]

- 拉黑；button；[data-block]

- 取消；button；[data-close-more]

- 取消；button；[data-cancel-delete]

- 确认删除；button；[data-confirm-delete]

- 取消；button；[data-cancel-block]

- 确认拉黑；button；[data-confirm-block]

- +关注；button；[data-follow]

- +加好友；button；[data-add-friend]

- ✉私信；button；[data-message]

- 关闭粉丝团；button；[aria-label="关闭粉丝团"]

- 加入粉丝团；button；[data-join-fan-club]


## views/chat-settings/block-confirm.html / 拉黑确认

模块：消息与社交；物理页面：liveshow-proto/prototype/pages/user/social/chat-settings.html；执行视角：用户。

[当前批注原文] 用户确认是否拉黑当前查看或聊天的账号。

来源：liveshow-proto/prototype/annotations/user.js → views/chat-settings/block-confirm.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/chat-settings/block-confirm.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/chat-settings/block-confirm.html → 字段 → 第 2.2 项。

[当前批注原文] | 确认对象 | 展示当前要拉黑的账号昵称。 |

来源：liveshow-proto/prototype/annotations/user.js → views/chat-settings/block-confirm.html → 字段 → 第 2.3 项。

[当前批注原文] | 后果说明 | 提示拉黑后的关系和聊天限制。 |

来源：liveshow-proto/prototype/annotations/user.js → views/chat-settings/block-confirm.html → 字段 → 第 2.4 项。

[当前批注原文] 确认拉黑后按账号拉黑规则解除相关关系。

来源：liveshow-proto/prototype/annotations/user.js → views/chat-settings/block-confirm.html → 业务规则 → 第 3.1 项。

[当前批注原文] 确认拉黑 -> 禁止发送但保留当前会话及历史消息；取消或关闭 -> 不改变现有关系。

来源：liveshow-proto/prototype/annotations/user.js → views/chat-settings/block-confirm.html → 交互 → 第 4.1 项。

- 返回；a；#backLink

- SSariLv.20勋章1勋章2›；a；a:source-18

- 消息免打扰；input；#muteMessages

- 拉黑›；button；#blacklist

- 举报›；button；#report

- 取消；button；[data-cancel]

- 确认；button；[data-confirm]


## views/start-live-settings/category.html / 选类型

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/start-live-settings.html；执行视角：主播。

[当前批注原文] 主播为本场直播选择直播分类。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/category.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/category.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/category.html → 字段 → 第 2.2 项。

[当前批注原文] | 直播分类 | 必选，名称、排序和上下架状态由平台配置。 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/category.html → 字段 → 第 2.3 项。

[当前批注原文] 分类归属本次直播场次；已下架分类不可新选，历史场次仍保留原分类快照。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/category.html → 业务规则 → 第 3.1 项。

[当前批注原文] 数据范围：平台当前已启用的直播分类；按平台配置顺序展示。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/category.html → 业务规则 → 第 3.2 项。

[当前批注原文] 选择分类 -> 回填并关闭视图；关闭未选择 -> 保留原分类。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/category.html → 交互 → 第 4.1 项。

- 返回主播中心；button；[aria-label="返回主播中心"]

- 切换摄像头；button；#cameraSwitch

- cover；input；#cover

- 修改封面；button；[aria-label="修改封面"]

- 今晚唱到你睡着修改主题；button；#titleAction

- 唱歌 ›；button；#categoryEntry

- 普通 ›；button；#roomEntry

- 美颜设置；button；#beautyEntry

- ◉ 开始直播；button；#start

- ×；button；[data-close="titleSheet"]

- titleInput；input；#titleInput

- 保存；button；#saveTitle

- ×；button；[data-close="categorySheet"]

- ×；button；[data-close="roomSheet"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- 设置 4-12 位密码；input；#roomPassword

- 在广场展示；button；#plazaSwitch

- 仅粉丝团成员可进入直播间；button；#fanClubOnlySwitch

- 确认；button；#saveRoom

- 美颜；button；[data-beauty-tab="beauty"]

- 美型；button；[data-beauty-tab="shape"]

- 恢复默认；button；#beautyReset

- ×；button；[data-close="beautySheet"]

- 美颜参数；input；#beautyRange

- ticketPrice；input；[name="ticketPrice"]

- ${item}；button；[data-beauty-item="${item}"]

- ${item}；button；button:source-0


## views/start-live-settings/room-normal.html / 房型（普通）

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/start-live-settings.html；执行视角：主播。

[当前批注原文] 主播在房型设置中选择普通房。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-normal.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-normal.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-normal.html → 字段 → 第 2.2 项。

[当前批注原文] | 房型 | 当前选中普通房，无门票或密码必填项。 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-normal.html → 字段 → 第 2.3 项。

[当前批注原文] 1. 账号可用、与主播无拉黑关系且未被本场踢出的用户可免费进入。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-normal.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 普通房支持固定两位主播连麦，不支持观众上麦。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-normal.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 房型归属本次直播场次，历史场次不随修改变化。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-normal.html → 业务规则 → 第 3.3 项。

[当前批注原文] 选择普通房 -> 清除门票和密码必填校验；确认 -> 回填房型并关闭视图。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-normal.html → 交互 → 第 4.1 项。

- 返回主播中心；button；[aria-label="返回主播中心"]

- 切换摄像头；button；#cameraSwitch

- cover；input；#cover

- 修改封面；button；[aria-label="修改封面"]

- 今晚唱到你睡着修改主题；button；#titleAction

- 唱歌 ›；button；#categoryEntry

- 普通 ›；button；#roomEntry

- 美颜设置；button；#beautyEntry

- ◉ 开始直播；button；#start

- ×；button；[data-close="titleSheet"]

- titleInput；input；#titleInput

- 保存；button；#saveTitle

- ×；button；[data-close="categorySheet"]

- ×；button；[data-close="roomSheet"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- 设置 4-12 位密码；input；#roomPassword

- 在广场展示；button；#plazaSwitch

- 仅粉丝团成员可进入直播间；button；#fanClubOnlySwitch

- 确认；button；#saveRoom

- 美颜；button；[data-beauty-tab="beauty"]

- 美型；button；[data-beauty-tab="shape"]

- 恢复默认；button；#beautyReset

- ×；button；[data-close="beautySheet"]

- 美颜参数；input；#beautyRange

- ticketPrice；input；[name="ticketPrice"]

- ${item}；button；[data-beauty-item="${item}"]

- ${item}；button；button:source-0


## views/start-live-settings/room-ticket.html / 房型（门票房）

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/start-live-settings.html；执行视角：主播。

[当前批注原文] 主播选择门票房并设置本场门票价格。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-ticket.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-ticket.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-ticket.html → 字段 → 第 2.2 项。

[当前批注原文] | 门票价格 | 必选；后台已启用的价格档位全部平铺展示，按后台排序，只能单选。 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-ticket.html → 字段 → 第 2.3 项。

[当前批注原文] 1. 门票房受平台功能开关控制，关闭时不可选择。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-ticket.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 选中的价格保存到当前场次；后台后续调整档位不影响已创建场次。同场重复进入不收费；场次结束或被踢出后失效且不退款。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-ticket.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. 门票房不支持连麦。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-ticket.html → 业务规则 → 第 3.3 项。

[当前批注原文] 选择门票房 -> 平铺展示后台已启用的价格档位；点击档位 -> 切换单选；未选择或档位已停用 -> 不保存并提示“请选择有效的门票价格”；选择有效档位 -> 回填门票房和价格。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-ticket.html → 交互 → 第 4.1 项。

- 返回主播中心；button；[aria-label="返回主播中心"]

- 切换摄像头；button；#cameraSwitch

- cover；input；#cover

- 修改封面；button；[aria-label="修改封面"]

- 今晚唱到你睡着修改主题；button；#titleAction

- 唱歌 ›；button；#categoryEntry

- 普通 ›；button；#roomEntry

- 美颜设置；button；#beautyEntry

- ◉ 开始直播；button；#start

- ×；button；[data-close="titleSheet"]

- titleInput；input；#titleInput

- 保存；button；#saveTitle

- ×；button；[data-close="categorySheet"]

- ×；button；[data-close="roomSheet"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- 设置 4-12 位密码；input；#roomPassword

- 在广场展示；button；#plazaSwitch

- 仅粉丝团成员可进入直播间；button；#fanClubOnlySwitch

- 确认；button；#saveRoom

- 美颜；button；[data-beauty-tab="beauty"]

- 美型；button；[data-beauty-tab="shape"]

- 恢复默认；button；#beautyReset

- ×；button；[data-close="beautySheet"]

- 美颜参数；input；#beautyRange

- ticketPrice；input；[name="ticketPrice"]

- ${item}；button；[data-beauty-item="${item}"]

- ${item}；button；button:source-0


## views/start-live-settings/room-password.html / 房型（密码房）

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/start-live-settings.html；执行视角：主播。

[当前批注原文] 主播选择密码房并配置密码、广场展示和粉丝团成员限制。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 字段 → 第 2.2 项。

[当前批注原文] | 房间密码 | 必填，必须为 4-12 个数字。 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 字段 → 第 2.3 项。

[当前批注原文] | 广场展示 | 开启后在首页热门区域展示，关闭后不展示；无历史时默认开启。 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 字段 → 第 2.4 项。

[当前批注原文] | 仅粉丝团成员可进入直播间 | 开启后仅当前有效粉丝团成员可进入；无历史时默认关闭。 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 字段 → 第 2.5 项。

[当前批注原文] 1. 密码房受平台功能开关控制，关闭时不可选择。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 业务规则 → 第 3.1 项。

[当前批注原文] 2. 密码归属当前场次；密码房不支持连麦。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 业务规则 → 第 3.2 项。

[当前批注原文] 3. “在广场展示”仅控制是否在首页热门区域展示，不参与任何用户准入或拦截判断。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 业务规则 → 第 3.3 项。

[当前批注原文] 4. 账号封禁、拉黑和本场踢出优先于成员及密码校验；运营账号可绕过成员限制。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 业务规则 → 第 3.4 项。

[当前批注原文] 5. 两个开关读取上次确认值；首次使用默认广场展示开启、成员限制关闭。主播未创建粉丝团时不可开启成员限制。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 业务规则 → 第 3.5 项。

[当前批注原文] 1. 密码不是 4-12 个数字 -> 不保存、保留输入并提示“密码必须是4-12个数字”。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 交互 → 第 4.1 项。

[当前批注原文] 2. 切换访问开关后点击确认 -> 保存本场配置和下次默认值并回填；关闭抽屉或点击遮罩 -> 不保存修改。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/room-password.html → 交互 → 第 4.2 项。

- 返回主播中心；button；[aria-label="返回主播中心"]

- 切换摄像头；button；#cameraSwitch

- cover；input；#cover

- 修改封面；button；[aria-label="修改封面"]

- 今晚唱到你睡着修改主题；button；#titleAction

- 唱歌 ›；button；#categoryEntry

- 普通 ›；button；#roomEntry

- 美颜设置；button；#beautyEntry

- ◉ 开始直播；button；#start

- ×；button；[data-close="titleSheet"]

- titleInput；input；#titleInput

- 保存；button；#saveTitle

- ×；button；[data-close="categorySheet"]

- ×；button；[data-close="roomSheet"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- 设置 4-12 位密码；input；#roomPassword

- 在广场展示；button；#plazaSwitch

- 仅粉丝团成员可进入直播间；button；#fanClubOnlySwitch

- 确认；button；#saveRoom

- 美颜；button；[data-beauty-tab="beauty"]

- 美型；button；[data-beauty-tab="shape"]

- 恢复默认；button；#beautyReset

- ×；button；[data-close="beautySheet"]

- 美颜参数；input；#beautyRange

- ticketPrice；input；[name="ticketPrice"]

- ${item}；button；[data-beauty-item="${item}"]

- ${item}；button；button:source-0


## views/start-live-settings/beauty.html / 美颜设置

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/start-live-settings.html；执行视角：主播。

[当前批注原文] 主播开播前调整美颜、美型项目及强度。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/beauty.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/beauty.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/beauty.html → 字段 → 第 2.2 项。

[当前批注原文] | 模式 | 可切换美颜和美型，两组参数独立保存。 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/beauty.html → 字段 → 第 2.3 项。

[当前批注原文] | 项目 | 每个模式单选当前调整项。 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/beauty.html → 字段 → 第 2.4 项。

[当前批注原文] | 强度 | 取值 0-100，默认 50。 |

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/beauty.html → 字段 → 第 2.5 项。

[当前批注原文] 美颜参数只影响主播视频画面，不改变上传封面和历史直播记录。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/beauty.html → 业务规则 → 第 3.1 项。

[当前批注原文] 选择项目并拖动 -> 实时预览；恢复默认 -> 清除选中项并将全部参数重置为 50；完成 -> 保留当前参数并关闭。

来源：liveshow-proto/prototype/annotations/user.js → views/start-live-settings/beauty.html → 交互 → 第 4.1 项。

- 返回主播中心；button；[aria-label="返回主播中心"]

- 切换摄像头；button；#cameraSwitch

- cover；input；#cover

- 修改封面；button；[aria-label="修改封面"]

- 今晚唱到你睡着修改主题；button；#titleAction

- 唱歌 ›；button；#categoryEntry

- 普通 ›；button；#roomEntry

- 美颜设置；button；#beautyEntry

- ◉ 开始直播；button；#start

- ×；button；[data-close="titleSheet"]

- titleInput；input；#titleInput

- 保存；button；#saveTitle

- ×；button；[data-close="categorySheet"]

- ×；button；[data-close="roomSheet"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- roomType；input；[name="roomType"]

- 设置 4-12 位密码；input；#roomPassword

- 在广场展示；button；#plazaSwitch

- 仅粉丝团成员可进入直播间；button；#fanClubOnlySwitch

- 确认；button；#saveRoom

- 美颜；button；[data-beauty-tab="beauty"]

- 美型；button；[data-beauty-tab="shape"]

- 恢复默认；button；#beautyReset

- ×；button；[data-close="beautySheet"]

- 美颜参数；input；#beautyRange

- ticketPrice；input；[name="ticketPrice"]

- ${item}；button；[data-beauty-item="${item}"]

- ${item}；button；button:source-0


## views/live-data/month.html / 月数据

模块：主播中心；物理页面：liveshow-proto/prototype/pages/user/host/live-data.html；执行视角：主播。

[当前批注原文] 主播查看近6个月的直播数据趋势和每月明细。

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 场景描述 → 第 1.1 项。

[当前批注原文] | 字段 | 规则 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 字段 → 第 2.1 项。

[当前批注原文] | --- | --- |

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 字段 → 第 2.2 项。

[当前批注原文] | 月份 | 趋势展示近 6 个自然月；指标卡片展示最近月，每月明细默认展示近 6 月，可选择起止月份。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 字段 → 第 2.3 项。

[当前批注原文] | 累计收益 | 指标卡片为最近月截至更新时的主播收益，明细按各自然月汇总；收益计算口径同日数据。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 字段 → 第 2.4 项。

[当前批注原文] | 有效天数 | 指标卡片为最近月达标天数，明细按各月统计；单日满 3 小时计 1 天，每日最多 1 天。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 字段 → 第 2.5 项。

[当前批注原文] | 开播时长 | 指标卡片为最近月直播时长，明细按各月汇总；进行中场次使用实时值。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 字段 → 第 2.6 项。

[当前批注原文] | 观众人次 | 指标卡片为最近月累计进入人次，明细按各月累计。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 字段 → 第 2.7 项。

[当前批注原文] | 新增粉丝/送礼人数 | 指标卡片为最近月统计值；新增粉丝为新增关注人数-取关人数，可以为负；送礼人数按自然月去重，不跨月合并。 |

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 字段 → 第 2.8 项。

[当前批注原文] 仅统计当前主播在当前公会最近一段有效关系期间已开始的直播场次；进行中数据实时累计，结束后保留历史快照。

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 业务规则 → 第 3.1 项。

[当前批注原文] 趋势按月份正序展示近 6 月；明细按月份倒序。明细月份筛选不改变顶部指标和趋势。

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 业务规则 → 第 3.2 项。

[当前批注原文] 选择起止月份 -> 筛选每月明细；无记录的月份范围显示空态。

来源：liveshow-proto/prototype/annotations/user.js → views/live-data/month.html → 交互 → 第 4.1 项。

- ‹；button；button:source-17

- 日数据；button；[data-mode="day"]

- 月数据；button；[data-mode="month"]

- 10/8/2026~16/8/2026⌄；button；#detailFilter

- 取消；button；#pickerCancel

- 确定；button；#pickerConfirm

- "2026-08-16" ? "disabled" : ""}>${day}；button；[data-date="${key}"]

- 上个月；button；#previousMonth

- 下个月；button；#nextMonth

- 上一年；button；#previousYear

- 下一年；button；#nextYear

- ${metric.label}${metric.value}；button；[data-metric="${metric.key}"]
