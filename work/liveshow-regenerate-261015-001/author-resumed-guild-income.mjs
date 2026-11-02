import fs from'node:fs/promises';import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';import{runGeneratorPreflight,assertGeneratorPreflightCurrent}from'../../scripts/generator-preflight.mjs';import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const b='work/liveshow-regenerate-261015-001',preflight=await runGeneratorPreflight(process.cwd()),prior=JSON.parse(await fs.readFile(b+'/guild/independent-source-contracts.json')),ready=new Set(prior.场景契约.filter(p=>!p.尚缺内容?.length&&p.用例契约).flatMap(p=>p.规则标识));
function author(r,page,extraction){
 if(!['guild-income.html','guild-income-day-detail.html'].includes(r.页面[0])||ready.has(r.规则标识))return[];const rows=[],dayDetail=r.页面[0]==='guild-income-day-detail.html',open=dayDetail?'从公会首页点击查看今日概况进入当日经营详情':`进入${page.name}`,login='公会长已登录并选择当前可管理公会，已记录公会实际ID'+(dayDetail?'；本条所查看自然日为已记录的当前业务自然日':'');
 const add=(description,point,pre,steps,result,calculation=null)=>rows.push({description,point,pre:[login,...pre],steps:[open,...steps],result,calculation});
 const calc=(values,names,unit,range,op='+',final)=>({公式:names.join(op),变量:values.map((数值,i)=>({名称:'v'+i,数值,业务含义:names[i],单位:unit})),表达式:{运算:op,参数:values.map((_,i)=>({变量:'v'+i}))},最终值:final??values.reduce((a,c)=>a+c,0),结果单位:unit,数据范围:range,证据:[0]});
 if(r.规则标识==='BR-E31C6F142EBBEF')for(const view of ['日','月'])add(`验证切换${view}数据后使用对应统计粒度`,'自然周期统计视角',[],[`切换${view}数据`,'查看列表时间粒度'],`列表按自然${view}展示`);
 if(r.规则标识==='BR-32759EF399507B'){
 add('验证公会日业绩首次进入默认本月','日视角初始周期',[],['切换日数据','查看日期筛选'],'日期筛选为本月');
 add('验证日业绩提供当前定义的快捷周期','日视角可选日期集合',[],['切换日数据','点击日期筛选','查看日期选项集合'],'日期选项集合为本周、上周、本月、上月、自定义');
 }
 if(r.规则标识==='BR-F96D57D942E19C'){
 add('验证公会月业绩首次进入默认近半年','月视角初始周期',[],['切换月数据','查看月份筛选'],'月份筛选为近半年');
 add('验证月业绩提供当前定义的月份选项','月视角可选范围',[],['切换月数据','点击月份筛选','查看月份选项集合'],'月份选项集合为近半年、近一年、自定义');
 }
 if(r.规则标识==='BR-37093A061DCF50')add('验证月业绩仅统计所选月份的收益','月份范围与全部历史隔离',['已记录两个相邻实际月份，第一月只有10金币收益，第二月只有20金币收益，其前一个月只有99金币收益，均为本公会关系期间计入收益，无其他收益'],['切换月数据','选择自定义月份','选择已记录的两个相邻月份','点击确定','查看公会收益'],'公会收益=30金币',calc([10,20],['第一月收益','第二月收益'],'金币','所选两个月份'));
 if(['BR-222F8F225FD565','BR-4101CF6ADF47C9','BR-9FDADC8155D8A7'].includes(r.规则标识))for(const view of r.规则标识==='BR-222F8F225FD565'?['日']:r.规则标识==='BR-4101CF6ADF47C9'?['月']:['日','月'])add(`验证公会业绩${view}列表按实际自然周期分行`,'时间行与数据归属',[`已记录两个不同自然${view}，两个周期均有当前公会关系期间的主播收益`],[`切换${view}数据`,`选择包含已记录两个自然${view}的范围`,'查看列表时间列'],`两个已记录自然${view}各显示对应数据行`);
 if(['BR-4DAF5DA945EC5E','BR-BFE2B3327899A2','BR-21B1FF398AA051'].includes(r.规则标识)){
 const unit=r.规则标识==='BR-21B1FF398AA051'?'月':'日',field=r.规则标识==='BR-4DAF5DA945EC5E'?'目标自然日数据行直播场次':'直播场次';
 add(`验证${unit}业绩只计算公会关系有效期间创建的场次`,'开播事件与公会关系计数',[`所查询${unit}范围内只有两场在当前公会有效关系期间创建的直播，另有一场在入会生效前创建；已记录实际开始时间及关系生效时间`],[`切换${unit}数据`,`选择已记录${unit}范围`,`查看${field}`],`${field}为2场`);
 }
 if(r.规则标识==='BR-5F320F17692063')add('验证日业绩按自然日累计时长统计达标主播','单日达标人数阈值',['目标自然日有三名当前公会主播分别累计179分钟、180分钟和181分钟，无其他主播，均在关系有效期间'],['切换日数据','选择该自然日','查看该日达标主播人数'],'该日达标主播人数为2人');
 if(['BR-F585B43ABBD5C7','BR-C00B1C44A8668D'].includes(r.规则标识)){
 const unit=r.规则标识==='BR-F585B43ABBD5C7'?'日':'月';add(`验证${unit}数据行展示主播金币收益而非分成USD`,'自然周期收益资产归属',[`目标自然${unit}当前公会关系期间只有两名主播形成10金币和20金币计入收益，另有100 USD线下分成，无其他收益`],[`切换${unit}数据`,`选择包含目标自然${unit}的范围`,`查看该自然${unit}收益`],'该周期收益=30金币',calc([10,20],['第一主播收益','第二主播收益'],'金币',`目标自然${unit}公会关系有效期间`));
 }
 if(['BR-BF4C4A5EB2F510','BR-73F766EFC9D019'].includes(r.规则标识)){
 const unit=r.规则标识==='BR-BF4C4A5EB2F510'?'日':'月';for(const kind of ['普通礼物','定制礼物','门票'])add(`验证${unit}业绩按${kind}成功消费计入收益`,'成功消费金币的收益口径',[`目标${unit}范围在当前公会有效关系期间仅有${kind}两笔成功消费10金币和20金币，没有运营账号、幸运礼物及其他收益`],[`切换${unit}数据`,`选择已记录${unit}范围`,'查看公会收益'],'公会收益=30金币',calc([10,20],['第一笔成功消费','第二笔成功消费'],'金币',`当前公会所选${unit}范围${kind}`));
 }
 if(r.规则标识==='BR-F22315EC1A50D2')for(const returned of [0,999]){
 const c={公式:'赠送价值×赠送时比例÷百分比换算基数',变量:[{名称:'value',数值:2000,业务含义:'成功送出幸运礼物价值',单位:'金币'},{名称:'ratio',数值:1,业务含义:'赠送时配置比例',单位:'%'},{名称:'scale',数值:100,业务含义:'百分比换算基数',单位:'%'}],表达式:{运算:'/',参数:[{运算:'*',参数:[{变量:'value'},{变量:'ratio'}]},{变量:'scale'}]},最终值:20,结果单位:'金币',数据范围:'所选日期当前公会关系有效期间非运营账号幸运礼物',证据:[0]};
 add(`验证幸运礼物返奖${returned}金币不改变赠送时收益`,'赠送快照比例与返奖隔离',[`所选日期只有非运营账号成功送出幸运礼物价值2000金币，赠送时比例1%，返奖${returned}金币；后续配置已改为2%，无其他收益`],['切换日数据','选择该日期','查看公会收益'],'公会收益=20金币',c);rows.at(-1).data=['百分比换算基数100%'];
 }
 if(r.规则标识==='BR-545453F327AB89')add('验证运营虚拟金币不进入公会收益','真实与虚拟资产隔离',['所选日期只有非运营账号成功赠送普通礼物20金币，另有运营账号虚拟金币成功赠送99金币，无其他收益'],['切换日数据','选择该日期','查看公会收益'],'公会收益为20金币');
 if(r.规则标识==='BR-5DA4BEF9004768')add('验证月行开播人数按本公会主播去重','月累计主播集合',['目标自然月第一主播直播2天、第二主播直播1天，均为本公会有效关系期间；另有第三主播仅在其他公会直播，无其他直播'],['切换月数据','选择包含该月的范围','查看目标月开播人数'],'目标月开播人数为2人');
 if(['BR-DBF7D34BE8BA1A','BR-050EE5C3F1EEAD'].includes(r.规则标识)){
 const unit=r.规则标识==='BR-DBF7D34BE8BA1A'?'日':'月';add(`验证${unit}汇总有效天累加主播自然日而非人数`,'有效天累计与跨公会隔离',[`所选${unit}范围第一主播有两个自然日各在当前公会直播180分钟，第二主播有一天在当前公会直播180分钟，第三主播仅同日分别在当前及其他公会直播120分钟；除此无其他直播`],[`切换${unit}数据`,`选择已记录${unit}范围`,'查看达成有效天'],'达成有效天为3天');
 }
 if(r.规则标识==='BR-22D219783B3160')for(const metric of ['公会收益','直播场次','开播人数','达成有效天'])add(`验证指标卡片切换到${metric}趋势`,'经营趋势指标选择',[],[`点击${metric}指标卡片`,'查看趋势对应指标'],`趋势对应指标为${metric}`);
 if(['BR-65671E1C24038F','BR-4CABB3B0D08F21'].includes(r.规则标识)){
 const unit=r.规则标识==='BR-65671E1C24038F'?'日':'月';add(`验证点击公会${unit}业绩进入对应周期主播业绩`,'经营周期明细导航',[`已记录一个有业绩数据的实际自然${unit}`],[`切换${unit}数据`,`点击已记录自然${unit}数据行`,'查看主播业绩日期范围'],`主播业绩日期范围为所点击的完整自然${unit}`);
 }
 if(r.规则标识==='BR-D37E8408F6289C')add('验证当日经营详情显示所查询自然日','经营日期对象归属',['已记录有主播数据的当前业务自然日'],['查看当前经营日期'],'当前经营日期为已记录的当前业务自然日');
 if(r.规则标识==='BR-AD7A3E556D48ED')for(const field of ['头像','名称'])add(`验证当日经营列表使用主播当前${field}`,'账号资料与历史日期分离',[`已记录目标主播当前${field}，与直播发生时旧资料不同；所查看日期有该主播直播`],[`查看目标主播${field}`],`目标主播${field}为已记录的当前账号${field}`);
 if(r.规则标识==='BR-F27B9DA4F3A060')add('验证当日经营列表使用主播实际ID','同名主播账号区分',['所查看自然日有两名同名主播，已记录不同的实际ID'],['查看两名主播ID'],'两名主播各显示对应已记录的实际ID');
 if(r.规则标识==='BR-060CAFFA97DC62')add('验证当日经营主播等级采用累计收益等级','主播等级与财富等级分离',['已核对目标主播非运营来源分成前累计收益、当前后台主播等级门槛及匹配等级，匹配等级与其财富等级不同'],['查看目标主播等级'],'主播等级为已记录的累计收益匹配等级');
 if(['BR-5FEFC39269918B','BR-D0311BFCAF336B'].includes(r.规则标识)){
 const field=r.规则标识==='BR-5FEFC39269918B'?'目标主播当日收益':'全部主播当日收益';add(`验证${field}使用当日金币统计`,'当日经营收益集合',[`所查看自然日${r.规则标识==='BR-5FEFC39269918B'?'仅目标主播':'当前公会全部主播'}在公会关系有效期间只有两笔计入收益10金币和20金币，无其他收益`],[`查看${field}`],`${field}=30金币`,calc([10,20],['第一笔计入收益','第二笔计入收益'],'金币',field));
 }
 if(r.规则标识==='BR-97FDB2D27EA473')add('验证当日经营按主播累计时长统计达标人数','当日有效天的主播去重',['所查看自然日第一主播两场累计180分钟，第二主播一场179分钟，第三主播一场181分钟，均为本公会有效关系期间，无其他直播'],['查看达标人数'],'达标人数为2人');
 if(r.规则标识==='BR-F0733AB75D3177')for(const state of ['已开播','未开播'])add(`验证经营列表切换${state}筛选`,'当日开播集合分离',['目标自然日当前公会仅两名主播，第一名已结束一场直播，第二名全天无直播；已记录各自实际ID'],[`切换${state}`,'查看主播列表'],`主播列表仅包含${state==='已开播'?'第一名':'第二名'}主播`);
 if(r.规则标识==='BR-502EAD43B2751A')for(const field of ['主播ID','日期'])add(`验证当日经营点击主播传递${field}`,'主播经营明细参数映射',['已记录当前查看自然日及目标主播实际ID，当前列表包含目标主播'],['点击目标主播',`查看主播数据的${field==='日期'?'日期范围':field}`],field==='日期'?'主播数据日期范围为已记录的当前查看自然日':'主播数据的主播ID为已记录的目标主播实际ID');
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&['BR-BF4C4A5EB2F510','BR-F22315EC1A50D2','BR-545453F327AB89','BR-73F766EFC9D019','BR-D0311BFCAF336B','BR-DC9A64F2130076'].includes(x.规则标识)||dayDetail&&x.规则标识==='BR-E8640A33AF5A65').flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,data:row.data||[],proof,priority:row.calculation?'P1':'P2',priorityReason:row.calculation?'金币收益核对及赠送快照比例直接影响经营统计':'公会经营的日期、身份、统计集合及明细导航一致性',type:row.calculation?'逻辑校验':'功能需求',review:`按当前条款“${r.条款}”逐结果设计。所列收益与时长为测试准备，不是新业务阈值；实际公会关系、日期和主播ID必须先记录。金币收益、USD分成、开播人数、直播场次和有效天各用自身集合；幸运礼物采用赠送时配置快照，返奖与后续比例变更不回算。本轮只核对明确筛选标签，不补写近半年起止日的未定义细节。导航日期通过已存在的日期范围观察，不推定隐藏字段可见；未涵盖的复合分支保留未覆盖。`}));
}
console.log(JSON.stringify(await publishSourceContracts(b+'/guild',author,b+'/author-resumed-guild-income.mjs')));await assertGeneratorPreflightCurrent(process.cwd(),preflight);const sp=b+'/guild/semantic-scenario-designs.json',s=JSON.parse(await fs.readFile(sp));s.生成前检查={...preflight,适用设计:'当前公会业绩及经营详情明确分支，不表示完整语义覆盖'};await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=b+'/guild/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
