export function designAdminConfig(add){
 const a=(page,title,point,pre,steps,result,refs,priority='P2')=>add({end:'管理后台',page,role:'平台运营',title,point,pre,steps,result,refs,priority,priorityReason:priority==='P1'?'本条直接决定付费、奖励或可用配置能否生效。':'本条检查配置字段、表单校验和操作反馈。'});
 // Explicitly reviewed field constraints; no inference from HTML maxLength or sample values.
 for(const [page,field,ref]of[
 ['admin-gift-detail.html','单价','SRC-5606f2e794a3679d'],['admin-lucky-gift-detail.html','单次消耗','SRC-34d0c9d5ca9cec02'],['admin-lucky-gift-detail.html','开奖次数','SRC-1c1e2d37fe4bf29e'],['admin-prop-detail.html','单价','SRC-b10a3ffddb4ea192'],['admin-recharge-package-detail.html','充值金币','SRC-adbeef94f7fc199f'],['admin-task-detail.html','奖励金币','SRC-cc77c6820c532373'],['admin-ticket-price-level-detail.html','门票价格','SRC-90dc1e92d97dc8c5'],['admin-ticket-price-level-detail.html','排序','SRC-038dcd1bdbefc969'],['admin-guild-recommendation-detail.html','排序权重','SRC-e5c8bd6e30f2d9a5']])for(const value of ['0','-1','1,5'])a(page,`${field}为${value}不接受`,`${field}正整数校验`,['当前配置其他必填字段有效；若为充值套餐，对应平台商品已选择'],[`输入${field} ${value}`,'点击保存'],`不能保存${field}为${value}的配置`,[ref]);
 for(const [page,ref]of[['admin-gift-detail.html','SRC-d1989da16a8bb268'],['admin-lucky-gift-detail.html','SRC-bd189174454a1951'],['admin-prop-detail.html','SRC-5091e2b4f9601078'],['admin-task-detail.html','SRC-0d1b175fbd0bc85c'],['admin-live-type.html','SRC-df2a9afe3f5fd991']])for(const lang of ['中文','英语','印尼语','马来语'])a(page,`${lang}名称缺失时不能保存`,`${lang}配置名称必填`,['其余字段及其他语言名称均有效'],[`清空${lang}名称`,'点击保存'],`不能保存缺失${lang}名称的配置`,[ref]);
 for(const [page,ref]of[['admin-gift-detail.html','SRC-6a104f27fd6b02f1'],['admin-lucky-gift-detail.html','SRC-bd189174454a1951'],['admin-prop-detail.html','SRC-e93d1cf50adf3fc9']])a(page,'删除必填图标后不能直接保存','配置图标必填',['当前配置已有有效图标，其余字段有效'],['删除图标','点击保存'],'不能保存缺少图标的配置',[ref]);
 for(const [page,ref,field]of[['admin-gift-detail.html','SRC-8104e086ef2d8fa7','定制礼物'],['admin-task-detail.html','SRC-fc1d202f34ef7ba0','任务']])for(const [label,end]of[['相等','10:00'],['早于','09:59']])a(page,`${field}结束时间${label}开始时间不能保存`,`${field}生效时间校验`,['配置类型及其他字段有效，日期均为明日'],['输入开始时间 10:00',`输入结束时间 ${end}`,'点击保存'],'不能保存结束时间不晚于开始时间的配置',[ref]);
 for(const [label,condition,expected]of[['生效前','当前时间早于生效时间','未生效'],['有效期内','当前时间已达生效时间且早于失效时间','上架中'],['失效后','当前时间已达失效时间','已下架']])a('admin-custom-gift.html',`定制礼物${label}状态`,'定制礼物排期状态',[condition,'定制礼物未被提前下架'],['刷新定制礼物列表'],`目标礼物显示${expected}`,['SRC-d49d62c3629e34b6','SRC-d9a4354e134a923c'],'P1');
 a('admin-custom-gift.html','提前下架覆盖定制礼物自动排期','定制礼物提前下架',['目标礼物处于有效投放期'],['点击目标礼物下架','点击确认','刷新列表'],'目标礼物显示已下架',['SRC-d49d62c3629e34b6','SRC-b241259b8ed65dd2'],'P1');
 for(const value of [-1,0,100,101])a('admin-lucky-gift-config.html',`幸运收益比例${value}%保存边界`,'幸运礼物主播收益比例范围',['本账号可编辑幸运礼物收益比例'],['点击收益比例编辑',`输入收益比例 ${value}`,'点击保存'],value<0||value>100?'不保存超出0%至100%的收益比例':`保存后收益比例显示${value}%`,['SRC-2d44490902b2a459','SRC-e6f55f39eb06dba7'],'P1');
 for(const [label,values]of[['合计99%','0金币档50%，10金币档49%'],['合计101%','0金币档50%，10金币档51%'],['负数概率','0金币档-1%，10金币档101%']])a('admin-lucky-gift-detail.html',`幸运概率${label}不生效`,'幸运概率合计校验',['礼物其他字段有效'],[`输入奖励档概率：${values}`,'点击保存'],'该概率配置不能保存生效',['SRC-e77b64c0cbe25e18','SRC-72965894bfd7f54a'],'P1');
 a('admin-lucky-gift-detail.html','重复奖励金币档不能保存','幸运奖励档去重',['礼物其他字段有效'],['输入两个奖励档的金币均为10，概率分别50%','点击保存'],'不能保存重复奖励金币档',['SRC-22388921c69d94cc'],'P1');
 for(const value of ['-1','1,5'])a('admin-lucky-gift-detail.html',`奖励金币${value}不接受`,'幸运奖励非负整数校验',['其他字段有效，概率总和为100%'],[`输入某档奖励金币 ${value}`,'点击保存'],'不能保存非负整数范围之外的奖励金币',['SRC-22388921c69d94cc']);
 a('admin-prop-detail.html','道具可佩戴起始日不得早于当天','道具生效日期下界',['其余字段有效，结束日期为明日'],['选择可佩戴开始日期为昨日','点击保存'],'不能保存开始日期早于当天的道具',['SRC-711d6073fe10ee10']);
 a('admin-prop-detail.html','道具可佩戴结束日必须晚于开始日','道具可佩戴日期区间',['其余字段有效'],['选择开始日期和结束日期均为明日','点击保存'],'不能保存结束日等于开始日的道具',['SRC-711d6073fe10ee10']);
 a('admin-prop-detail.html','新建道具默认30天日期区间','道具默认可佩戴期限',['当前为新建道具'],['查看可佩戴期限'],'显示当天至当天后第30天',['SRC-711d6073fe10ee10']);
 a('admin-prop-detail.html','道具类型限定现有三类','道具类型选择范围',['当前为新建道具'],['展开道具类型选择'],'仅可选勋章、气泡、头像框',['SRC-a15539e598047dd9','SRC-b87fdc31a151d0c9']);
 const count='admin-gift-send-count-rule-detail.html';
 for(const [label,values]of[['无数量','空列表'],['重复','1、10、10'],['非正数','0、10'],['小数','1、1,5']])a(count,`购买份数${label}不能保存`,'礼物购买份数校验',['已选择一个未绑定其他启用规则的礼物'],[`填写赠送数量为${values}`,'点击保存'],'不能保存该赠送数量配置',['SRC-646b7bbc75932ff9','SRC-99127ab3b291cb69']);
 a(count,'礼物已有关联启用规则时拦截冲突','赠送数量启用冲突',['礼物 G01 已绑定启用规则 R01；本次新建 R02'],['选择适用礼物 G01','输入赠送数量 1、10','启用当前规则','点击保存'],'规则 R02 不能启用保存',['SRC-45e435ce73360270','SRC-fbec3be9b09ed90e'],'P1');
 a(count,'未选择礼物不能保存数量规则','购买份数适用礼物必选',['数量为1、10，未选择任何适用礼物'],['点击保存'],'不能保存没有适用礼物的规则',['SRC-45e435ce73360270']);
 const placement='admin-placement-detail.html';
 a(placement,'轮播达到5项后不能增加第6项','轮播内容数量上限',['当前配置已有5项轮播内容'],['点击添加轮播内容'],'轮播列表仍最多5项',['SRC-e6533c82295c8ddb']);
 a(placement,'只剩1项时禁止删除','轮播内容数量下限',['当前配置仅有1项轮播内容'],['查看该项的删除操作'],'唯一轮播项不可删除',['SRC-e2540fa05ceb969f']);
 for(const saved of [true,false])a(placement,`${saved?'已保存':'未保存'}轮播项删除确认`,'轮播项删除确认条件',[`当前有2项轮播内容，目标项${saved?'已保存':'为本次新添尚未保存'}`],['点击目标项删除'],saved?'展示删除确认':'目标未保存项直接移除',['SRC-e2540fa05ceb969f']);
 for(const type of ['APP已有页面','活动长图页面'])a(placement,`轮播选择${type}切换目标控件`,'轮播跳转目标输入方式',['当前有一个轮播内容项'],[`选择跳转类型${type}`],type==='APP已有页面'?'展示目标页面选择器':'展示活动长图上传入口',['SRC-e9bbe5e67c6ab7b0','SRC-25eb238706a9b22a']);
 a(placement,'同位置不同配置排期重叠不能保存','展示位置排期冲突',['配置 A 占用福利中心轮播位，9月20日至9月25日；本次配置 B 的素材和目标完整'],['选择福利中心轮播位','选择展示周期9月25日至9月28日','点击保存'],'配置 B 因同位置日期重叠不能保存',['SRC-823f4c568bbc89f2','SRC-1312ebd012396b7c'],'P1');
 a(placement,'同配置两项共享排期不判冲突','同配置轮播共用排期',['当前位置无其他有效配置；本配置有两项素材与目标均完整'],['选择展示周期明日至后天','点击保存'],'两项内容作为同一配置保存，不报相互排期冲突',['SRC-1312ebd012396b7c','SRC-52bea7986f9163e5']);
 a(placement,'轮播缺失素材定位到错误行','轮播逐行素材校验',['共有3项，只有第2项缺少展示素材，其余字段完整'],['点击保存'],'第2项被标示为缺少展示素材，不能保存配置',['SRC-a26775c4978a4ee6','SRC-52bea7986f9163e5']);
 const recharge='admin-recharge-package-detail.html';
 a(recharge,'充值套餐必须启用至少一个平台','充值平台必选',['其他套餐字段有效；iOS、Android均未启用'],['点击保存'],'不能保存未启用任何平台的套餐',['SRC-b6e63b69aae4aebf'],'P1');
 for(const platform of ['iOS','Android']){
  a(recharge,`${platform}未选商店商品时金币不可编辑`,`${platform}金币编辑前提`,[`已启用${platform}但未选择商品`],[`查看${platform}充值金币和赠送金币输入框`],'对应金币输入框不可用',['SRC-61cdebdb8329f63b']);
  a(recharge,`${platform}商品回显价格和地区只读`,`${platform}商店价格来源`,[`已准备${platform}商品，商店价格为IDR 15000，地区为印度尼西亚`],[`选择该${platform}商店商品`],'价格和地区回显IDR 15000及印度尼西亚且不可手动修改',['SRC-0c66a74e82797a7a','SRC-d55a26651bfe5716']);
  a(recharge,`${platform}商品ID不能重复绑定`,`${platform}商品绑定唯一性`,[`商品 P01 已绑定另一个套餐；本次创建新套餐`],[`选择${platform}商品 P01`,'填写有效金币配置','点击保存'],'不能将 P01 再次绑定到新套餐',['SRC-c6debf4e6c39704d'],'P1');
  a(recharge,`关闭${platform}后对应输入不可用`,`${platform}套餐关闭状态`,[`当前两个平台均已启用并有有效商品`],[`关闭${platform}平台开关`],`${platform}的商品和金币输入不可用`,['SRC-8708af26b46a0b0b']);
 }
 for(const field of ['档位','价格','币种','地区'])a(recharge,`双平台商品${field}不一致不能保存`,`双平台${field}一致性`,[`两个平台均已启用，所选商品仅${field}不一致，其余关联属性一致；金币字段有效`],['点击保存'],'双平台商品不一致被拦截',['SRC-087ce2d2c9637344','SRC-ea4cf73f30d9d47b'],'P1');
 a(recharge,'常规套餐不限购且无有效期限制','常规套餐购买限制',['当前处于套餐编辑页'],['选择套餐类型常规'],'限购次数和有效时间显示不限',['SRC-8227bce6a1163dd2']);
 a(recharge,'活动套餐默认限购一次','活动套餐限购默认值',['当前类型为常规套餐'],['选择套餐类型活动'],'限购次数默认为1次',['SRC-dccf743d40a15d90']);
 a(recharge,'活动套餐默认一个月有效期','活动套餐默认有效时间',['当前类型为常规套餐，已记录切换时当前时间'],['选择套餐类型活动'],'有效时间默认为从切换时当前时间起一个月',['SRC-dccf743d40a15d90']);
 for(const value of ['-1','1,5'])a(recharge,`赠送金币${value}不能保存`,'充值赠送金币非负整数校验',['已选有效商店商品；其他必填项有效'],[`输入赠送金币 ${value}`,'点击保存'],'不接受该赠送金币数值',['SRC-adbeef94f7fc199f']);
 const task='admin-task-detail.html';
 for(const [label,values]of[['无条件','空列表'],['重复阈值','10、10'],['零阈值','0'],['负阈值','-1']])a(task,`任务达成条件${label}不能保存`,'任务阈值校验',['其他必填字段有效'],[`填写达成条件阈值为${values}`,'点击保存'],'不保存该达成条件配置',['SRC-3252e7c24370caeb','SRC-d93c44224736d146']);
 a(task,'任务动作切换后重置指标和周期','任务动作关联配置',['当前动作已选择对应指标及周期；目标动作支持不同指标'],['切换用户动作'],'指标和周期重新按新动作可用组合展示',['SRC-dabea6e4a1a00a3c','SRC-d93c44224736d146']);
 const level='admin-level-config.html';
 for(const tab of ['主播等级','财富等级','粉丝等级','粉丝团等级']){
  a(level,`${tab}一级门槛固定为0`,`${tab}一级门槛保护`,[],[`切换${tab} Tab`,'查看1级金币数值'],'1级金币数值固定0且不可编辑',['SRC-79c57b58f3d28bcb','SRC-9376b0d200c04982']);
  a(level,`${tab}新增等级连续编号`,`${tab}新增等级序号`,[`当前${tab}已有1至3级`],[`切换${tab} Tab`,'点击新增等级'],'新增4级且金币数值为空',['SRC-fb5475333eb234a2']);
  for(const value of ['100','99'])a(level,`${tab}三级门槛${value}不高于二级100`,`${tab}门槛递增校验`,[`当前${tab}的2级门槛为100，各等级勋章图有效`],[`切换${tab} Tab`,`输入3级金币门槛 ${value}`,'点击保存'],'禁止保存并定位到3级错误',['SRC-9376b0d200c04982']);
  a(level,`${tab}缺少勋章图不能保存`,`${tab}勋章图必填`,[`当前${tab}数值有效，只有2级缺少勋章图`],[`切换${tab} Tab`,'点击保存'],'提示2级缺少勋章图并阻止保存',['SRC-0444fb226ddf17a4']);
 }
 a(level,'切换等级Tab保留未保存输入','等级配置跨Tab编辑保留',['主播等级2级原门槛100；尚未保存修改'],['切换主播等级 Tab','输入2级门槛 200','切换财富等级 Tab','切换主播等级 Tab'],'主播等级2级门槛输入仍为200',['SRC-983fffee488e43e9']);
 a(level,'取消勋章图片选择保留原图片','勋章图片取消选择',['主播等级2级已有有效图片 A'],['点击2级上传勋章图','取消图片选择'],'2级仍显示原图片 A',['SRC-1785b566a51e48b2']);
 for(const file of ['文本文件','损坏图片'])a(level,`${file}不能替换有效勋章图`,'勋章图片有效性',['主播等级2级已有有效图片 A'],['点击2级上传勋章图',`选择${file}`],'提示重新选择，原有效图片 A 保留',['SRC-1785b566a51e48b2']);
 a('admin-ticket-price-level.html','最后一个启用门票档位不可停用','门票档位最低可用数',['只有档位 T01 为启用状态'],['点击停用 T01'],'T01 停用被阻止',['SRC-0ed87f5918f5fe50'],'P1');
 a('admin-ticket-price-level-detail.html','门票金币价格不可重复','门票价格唯一性',['已有档位 T01 价格100金币；当前创建另一个档位'],['输入门票价格 100','输入排序 2','点击保存'],'不能保存重复价格档位',['SRC-90dc1e92d97dc8c5','SRC-ab2729ae69bfe7d3']);
 for(const field of ['敏感词','分类','替换内容'])a('admin-sensitive-words-detail.html',`敏感词配置${field}必填`,`敏感词${field}校验`,['其他字段有效，已选择公屏场景'],[`清空${field}`,'点击保存'],'不能保存缺失'+field+'的配置',['SRC-affce27eecc613ec','SRC-40d324f06aa01c1c','SRC-3de15bd8a14f3201']);
 a('admin-sensitive-words-detail.html','敏感词至少选择一个场景','敏感词使用场景必选',['其他字段有效；未选择任何使用场景'],['点击保存'],'不能保存无使用场景的规则',['SRC-62d66da4c13f6624']);
 a('admin-sensitive-words-detail.html','相同匹配规则下敏感词不能重复','敏感词匹配键唯一性',['已有包含匹配词条 QA敏感词；其余字段有效'],['输入敏感词 QA敏感词','选择包含匹配','点击保存'],'不能保存重复词条',['SRC-affce27eecc613ec']);
}
