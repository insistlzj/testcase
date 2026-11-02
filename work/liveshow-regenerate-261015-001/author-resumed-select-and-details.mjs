import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';
const base='work/liveshow-regenerate-261015-001';
function author(r,page,extraction){
 const rows=[],isGuild=page.endName==='公会App';
 const add=(description,point,pre,steps,result,priority='P2')=>rows.push({description,point,pre,steps,result,priority});
 if(r.页面[0]==='guild-violation-host-select.html'){
  const login='公会长已登录且有当前公会违规记录及主播选择权限',open='从违规记录的主播筛选进入选择主播';
  if(r.规则标识==='BR-F58EDEE3228DF7')for(const field of ['名称','ID'])add(`验证违规主播筛选支持${field}中间片段匹配`,'候选主体的模糊检索',[login,`可选主播仅有名称为海风主播甲的目标主播和名称为山河主播乙的对照主播；已记录两者不同的实际ID，目标主播ID中间片段与对照主播不匹配`],[open,`输入${field==='名称'?'风主播':'已记录的目标主播ID中间片段'}`,'查看搜索结果'],'搜索结果仅包含目标主播');
  if(r.规则标识==='BR-CD2EBCEB49AC62')for(const field of ['头像','名称'])add(`验证违规主播选择使用当前${field}`,'候选主体资料一致性',[login,`目标主播可选择，已记录其当前账号${field}，与历史资料不同`],[open,`查看目标主播${field}`],`目标主播${field}与已记录的当前账号${field}一致`);
  if(r.规则标识==='BR-E538B91BAB8E63')add('验证同名可选主播由实际ID区分','同名主体识别',[login,'存在两名同名可选主播，已分别记录两者不同的实际系统ID'],[open,'查看两名同名主播的ID'],'两名主播各显示对应已记录的实际系统ID');
  if(r.规则标识==='BR-1CEC7722F3855D')for(const field of ['搜索结果人数','已选主播数'])add(`验证${field}使用各自统计集合`,'检索与选择计数隔离',[login,'搜索前仅选中1名主播，关键词海风恰好匹配另两名未选主播'],[open,'输入海风',`查看${field}`],`${field}为${field==='搜索结果人数'?2:1}人`);
  if(r.规则标识==='BR-28713C982BD9FC')add('验证无筛选时全选纳入全部可选主播','整体选择集合',[login,'当前可选主播恰有3名，均未选中，搜索框为空'],[open,'点击全选主播','查看选中的主播集合'],'选中的主播集合包含全部3名可选主播');
  if(r.规则标识==='BR-15AC0D77920D25')add('验证全部选中后提供取消全选操作','全选操作状态',[login,'当前可选主播恰有3名且均已选中，搜索框为空'],[open,'查看全选操作文字'],'全选操作文字为取消全选');
  if(r.规则标识==='BR-C16C9E3FFF7CBA')add('验证选择第二名主播保留第一名选择','多主体选择累积',[login,'当前有两名不同可选主播，均未选中'],[open,'点击第一名主播','点击第二名主播','查看选中集合'],'选中集合同时包含两名主播');
  if(r.规则标识==='BR-2436ABA4C9053F')for(const field of ['已选主播','原其他筛选条件'])add(`验证返回违规记录保留${field}`,'筛选上下文回填',[login,'违规记录页面已设置并记录一项当前支持的非主播筛选条件，有两名不同可选主播'],[open,'点击第一名主播','点击第二名主播','点击返回违规记录',`查看${field}`],field==='已选主播'?'主播筛选包含刚选中的两名主播':'原非主播筛选条件与进入前记录一致');
 }
 const login='普通用户已登录当前账号且可以查看自己的账单';
 if(r.规则标识==='BR-3ABF8C244E72F1')for(const task of ['签到任务','观看直播','送出礼物','分享直播间']){
  add(`验证${task}奖励详情对应所选奖励来源`,'奖励任务来源映射',[login,`当前账号有一笔${task}已到账奖励和一笔其他类型任务奖励，均已生成可打开的余额流水`],[`从余额流水打开${task}奖励详情`,'查看任务类型'],`任务类型为${task}`);
 }
 if(['BR-3ABF8C244E72F1','BR-06B95FF182DDEE'].includes(r.规则标识)){
  const kind=r.规则标识==='BR-3ABF8C244E72F1'?'任务奖励':'邀请奖励';
  for(const [field,value,pre]of [['明细类型',kind,`所选为一笔${kind}到账流水`],['奖励金币','7金币',`所选${kind}实际到账7金币，另有一笔11金币的对照奖励`],['获得时间','该笔奖励已记录的实际到账时间',`所选${kind}已到账，已记录其实际到账时间，另笔奖励的到账时间不同`]])add(`验证${kind}详情${field}对应本笔入账`,'单笔奖励记录隔离',[login,pre],[`从余额流水打开所选${kind}详情`,`查看${field}`],`${field}为${value}`);
 }
 if(r.规则标识==='BR-C725163C526832')for(const [field,prep,expected]of [
  ['明细类型','所选为一笔已支付门票订单','购买门票'],['主播名称','目标订单购买时主播名称为海风主播甲；另笔订单主播名称不同','海风主播甲'],['直播间ID','已记录目标订单与另一订单各自不同的实际直播间ID','目标订单已记录的实际直播间ID'],['直播场次ID','已记录同直播间两个不同场次的门票订单实际场次ID','目标订单已记录的实际直播场次ID'],['门票金额','目标订单实际支付10金币，另笔对照门票订单支付20金币','10金币'],['购买时间','已记录目标订单实际购买时间，另一笔对照订单购买时间不同','目标订单已记录的实际购买时间']
 ])add(`验证门票订单详情${field}归属本次购买`,'门票交易快照隔离',[login,prep],['从门票余额流水打开目标门票订单详情',`查看${field}`],`${field}为${expected}`);
 if(r.规则标识==='BR-B9BAF9B36CC8EB')for(const [field,prep,expected]of [
  ['明细类型','所选为一笔已购买道具订单','购买道具'],['道具类型','目标订单购买头像框，对照订单购买气泡','头像框'],['道具单价','目标订单实际购买单价10金币，另笔对照道具订单单价20金币','10金币'],['道具名称','目标订单购买名为海风头像框的道具，另笔购买其他名称道具','海风头像框'],['购买时间','已记录目标道具订单实际购买时间，另一订单购买时间不同','目标道具订单已记录的实际购买时间']
 ])add(`验证道具订单详情${field}对应所选商品`,'道具购买记录隔离',[login,prep],['从道具余额流水打开目标道具订单详情',`查看${field}`],`${field}为${expected}`);
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]||(!isGuild&&x.页面[0]==='balance-detail.html')).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priorityReason:'主体ID、交易归属和业务筛选集合需要与实际记录一致',type:'功能需求',review:`依当前条款“${r.条款}”核对。系统ID与时间使用实际记录，未以数据别名冒充真实输入。筛选只测试本页明确支持的名称、ID、多选和回填；不推定搜索后全选的跨结果范围。账单详情仅检查对应交易已有字段，不在只读详情页编造购买、入账或查看规则动作；未覆盖的业务生命周期继续保留。每条前置只准备当前观察字段需要的目标及对照记录。`}));
}
for(const slug of ['guild','user'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(base+'/'+slug,author,base+'/author-resumed-select-and-details.mjs')}));
