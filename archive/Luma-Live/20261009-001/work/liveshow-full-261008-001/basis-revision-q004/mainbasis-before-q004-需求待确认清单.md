# 需求待确认清单

> 本清单只保留当前证据不能确定的产品决定。确认前不得把候选方案写成正式预期；与问题无关的已确认场景继续生成。

## Q-001 后台系统参数与审计页面范围

- 已知：系统概要确认平台承担参数配置和审计职责；当前批注含系统参数、参数详情、审计记录、审计详情四个页面。四个 HTML 存在，但未登记在当前查看器页面树或后台导航。
- 未知：上述四页是否属于本次替换原型的可交付范围，以及正式入口。
- 待决策：本期是否保留四个页面？若保留，请将真实入口登记到当前后台导航/查看器；若不保留，请确认适用版本或废弃范围。
- 影响：仅管理后台上述页面与导航测试；其他后台模块不受阻断。
- 来源：系统概要；管理后台 context Q-001；当前 admin.js 结构化批注。

### 未登记页面的当前批注（仅风险背景，不作为本期正式验收规则）

## 入口范围待确认

### admin-system-parameter.html
#### 业务

[入口范围待确认 Q-001] 1. 参数仅影响生效时间之后创建的业务记录；历史记录保留原参数版本。
来源：liveshow-proto/prototype/annotations/admin.js → admin-system-parameter.html → 业务 → 第1项。

[入口范围待确认 Q-001] 2. 仅具备系统参数权限的后台账号可编辑、启用或停用参数。
来源：liveshow-proto/prototype/annotations/admin.js → admin-system-parameter.html → 业务 → 第2项。

### admin-system-parameter-detail.html
#### 业务

[入口范围待确认 Q-001] 1. 参数支持立即或未来生效；同一参数以生效时间最近且已启用的配置为准。
来源：liveshow-proto/prototype/annotations/admin.js → admin-system-parameter-detail.html → 业务 → 第1项。

[入口范围待确认 Q-001] 2. 保存参数不覆盖历史值，系统保留变更前后内容、操作人和时间。
来源：liveshow-proto/prototype/annotations/admin.js → admin-system-parameter-detail.html → 业务 → 第2项。

### admin-system-audit.html
#### 业务

[入口范围待确认 Q-001] 1. 账号、角色、参数及其他关键业务操作自动写入审计日志。
来源：liveshow-proto/prototype/annotations/admin.js → admin-system-audit.html → 业务 → 第1项。

[入口范围待确认 Q-001] 2. 审计日志仅支持查询和查看，不允许编辑或删除。
来源：liveshow-proto/prototype/annotations/admin.js → admin-system-audit.html → 业务 → 第2项。

### admin-system-audit-detail.html
#### 字段

[入口范围待确认 Q-001] | 字段 | 规则 |
来源：liveshow-proto/prototype/annotations/admin.js → admin-system-audit-detail.html → 字段 → 第1项。

[入口范围待确认 Q-001] | --- | --- |
来源：liveshow-proto/prototype/annotations/admin.js → admin-system-audit-detail.html → 字段 → 第2项。

[入口范围待确认 Q-001] | 字段变更 | 展示业务对象关键字段的变更前后值；未变更字段不重复展示。 |
来源：liveshow-proto/prototype/annotations/admin.js → admin-system-audit-detail.html → 字段 → 第3项。


## Q-002 已确认 SKU 分成规则的当前页面入口

- 已确认：创建主播/公会/平台三方比例规则；比例合计 100%，单项非负；保存后生效，编辑日期由系统记录；每个礼物 SKU 绑定一条规则并校验绑定数量。具体分成金额仍由财务线下核算。
- 当前差异：替换后的查看器未登记规则配置页，原文件 admin-guild-share-config.html 不存在。
- 待决策：已确认的规则配置是否仍在本期范围？若保留，请提供当前后台页面/入口及保存后的可观察结果；若移出本期，请确认适用版本。此问题不重新询问已确认的三方比例和 SKU 绑定规则。
- 影响：管理后台商品分成配置入口；线下核算、结果上传及其他后台页面可独立测试。
- 来源：已确认 REQ-002；管理后台 context 的已确认业务补充和 Q-002。

## Q-003 幸运礼物钱包流水时点与分录

- 已知依据：`context/系统概要 .md` 第 346、352–357 行规定连续赠送及幸运礼物实际消耗；`prototype/annotations/user.js` 的礼物业务批注说开奖全部结束后一次按净消耗结算、不先扣全额；同文件余额明细与消费订单批注又说购买流水扣礼物价值、返奖流水增加金币并分别生成两条。
- 冲突：若“结算一次”仅指原子计算，而账务记为扣全额与返奖两笔，可以同时成立；但原型批注还有“一次流水”的表述，现不能凭推断选择一笔净额还是两笔分录。
- 待决策问题：幸运礼物 x1/x10/x100 送出与开奖的实际钱包记账时点、用户可见流水笔数和每笔金额是什么？净消耗为负时按同一规则如何记录？
- 影响：用户 App 礼物与余额明细、管理后台消费订单/报表及跨端资金一致性；主播收益按送出价值乘后台比例这一明确分支可独立测试。
- 状态：待确认。

- 来源：系统概要第 3.5.3 节；用户端 context 幸运礼物及钱包明细批注。
