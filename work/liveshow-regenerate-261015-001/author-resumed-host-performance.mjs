import fs from'node:fs/promises';import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';import{runGeneratorPreflight,assertGeneratorPreflightCurrent}from'../../scripts/generator-preflight.mjs';import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',check=await runGeneratorPreflight(process.cwd()),prior=JSON.parse(await fs.readFile(base+'/guild/independent-source-contracts.json')),ready=new Set(prior.场景契约.filter(p=>!p.尚缺内容?.length&&p.用例契约).flatMap(p=>p.规则标识));
function author(r,page,extraction){
 const file=r.页面[0];if(!['guild-host-list.html','guild-host-data.html'].includes(file)||ready.has(r.规则标识))return[];
 const rows=[],login='公会长已登录并选择当前可管理公会，已记录目标主播实际ID',open=`进入${page.name}`;
 const add=(description,point,pre,steps,result,calculation=null)=>rows.push({description,point,pre:[login,...pre],steps:[open,...steps],result,calculation});
 const sum=(values,names,unit,range)=>({公式:names.join('+'),变量:values.map((数值,i)=>({名称:'v'+i,数值,业务含义:names[i],单位:unit})),表达式:{运算:'+',参数:values.map((_,i)=>({变量:'v'+i}))},最终值:values.reduce((a,b)=>a+b,0),结果单位:unit,数据范围:range,证据:[0]});
 if(['BR-0D3B7FCF4B8624','BR-375A2E179F7E41'].includes(r.规则标识))add('验证自定义周期包含开始日和结束日的收益','日期范围端点包含性',['已记录同一自然月内不同的开始日和结束日；所查询对象仅在开始日、结束日各有10金币、20金币收益，在范围前后相邻日各有99金币收益，均为当前公会关系期间数据'],['选择自定义日期','选择已记录的开始日和结束日','点击确定','查看主播收益'],'主播收益=30金币',sum([10,20],['开始日收益','结束日收益'],'金币','当前所选对象在起止日期内的计入收益'));
 if(['BR-EA002D81A1BB81','BR-E3E07D25A3F417','BR-9024E807747F91'].includes(r.规则标识))add('验证日期改变后使用新周期收益','筛选变更后的统计刷新',['当前所选对象昨日只有10金币收益，今日只有20金币收益，无其他收益'],['选择昨日','查看主播收益','选择今日','查看主播收益'],'当前主播收益为20金币');
 if(['BR-FA9231269ED9C1','BR-BAC0CB65D28411','BR-B43425F80889BA'].includes(r.规则标识))add('验证首次进入经营列表默认查询今日','初始自然日筛选',[],['查看日期范围'],'日期范围为当前业务自然日');
 if(['BR-B178A52B4DDC8F','BR-B43425F80889BA'].includes(r.规则标识))add('验证经营列表提供明确的日期筛选选项','日期筛选可选集合',[],['点击日期筛选','查看日期选项集合'],'日期选项集合为今日、昨日、本周、上周、本月、上月、自定义');
 if(r.规则标识==='BR-C07A7C1CB04CE9')for(const key of ['昵称','ID'])add(`验证主播业绩按实际${key}查询`,'主播查询条件与对象匹配',[`当前公会有两名主播，已记录目标主播唯一${key}，与对照主播不同`],['点击搜索主播',`输入已记录的目标主播完整${key}`,'确认搜索','查看主播列表'],'主播列表仅包含目标主播');
 if(r.规则标识==='BR-E117ACAED52699')for(const field of ['头像','名称'])add(`验证业绩列表使用当前主播${field}`,'当前账号资料归属',[`目标主播在当前范围有业绩，已记录其当前${field}，与旧资料不同`],[`查看目标主播${field}`],`目标主播${field}与已记录的当前资料一致`);
 if(r.规则标识==='BR-899887FD3CAA02')add('验证业绩列表按系统唯一ID区分同名主播','同名账号身份映射',['当前范围内有两名同名主播的业绩，已分别记录不同的实际ID'],['查看两名主播ID'],'两名主播各显示已记录的对应实际ID');
 if(r.规则标识==='BR-1E1E55A19181F9')add('验证业绩列表主播等级独立于财富等级','分成前收益等级映射',['已核对目标主播非运营来源分成前累计收益、当前后台等级门槛及匹配等级，匹配的主播等级与其财富等级不同'],['查看目标主播等级'],'主播等级为已记录的累计收益门槛匹配等级');
 if(r.规则标识==='BR-CA7ED8265C657C')add('验证已退会主播保留原公会期间业绩','退会后的历史数据归属',['目标主播当前已退会，在所查询日期属于当前公会时有20金币收益，退会后有99金币收益；查询范围包含两者，无其他收益'],['选择包含两笔收益的日期范围','查看目标主播收益'],'目标主播收益为20金币');
 if(['BR-A55CFD47BB5520','BR-CABADA839F9F5B','BR-297BAD6ED43355','BR-8F460F0FA9EEE1'].includes(r.规则标识)){
 const scope=r.规则标识==='BR-A55CFD47BB5520'?'目标主播在所选周期':r.规则标识==='BR-CABADA839F9F5B'?'当前公会全部主播在所选周期':r.规则标识==='BR-297BAD6ED43355'?'仅所选择的目标主播在所选周期':'目标直播场次';
 add('验证经营收益汇总计入金币而非USD分成','收益资产与统计对象隔离',[`${scope}仅有计入收益的10金币和20金币，另有运营号送礼99金币及线下分成100 USD，无其他收益`],r.规则标识==='BR-8F460F0FA9EEE1'?['查看已记录目标场次的收益']:['选择已记录的目标日期范围','查看主播收益'],'主播收益=30金币',sum([10,20],['第一笔计入收益','第二笔计入收益'],'金币',scope));
 }
 if(r.规则标识==='BR-479C0BC5C779BC')for(const [field,result]of [['主播收益','20金币'],['开播人数','1人'],['达标人数','1人']])add(`验证日期切换后刷新${field}`,'经营指标的周期一致性',['当前公会昨日有两名不同主播各直播180分钟并各有10金币收益，今日只有其中一名主播直播180分钟并有20金币收益，无其他直播及收益'],['选择昨日',`查看${field}`,'选择今日',`查看${field}`],`${field}为${result}`);
 if(r.规则标识==='BR-E8B9B38FBECB83')add('验证达标人数按达到有效天的主播去重','跨日达标主播集合',['所选两日内第一主播每天直播180分钟，第二主播只在其中一天直播180分钟，第三主播两天各179分钟，均为当前公会关系期间，无其他主播'],['选择已记录的两日范围','查看达标人数'],'达标人数为2人');
 if(r.规则标识==='BR-3E3FD8B47340B9')for(const m of [179,180,181])add(`验证当日累计${m}分钟的主播是否达标`,'自然日有效天时长边界',[`当前日期只有目标主播有直播，关系有效期间当日两场合计${m}分钟，无其他时长`],['选择该自然日','查看达标人数'],`达标人数为${m<180?0:1}人`);
 if(r.规则标识==='BR-B39117BB328EF7')add('验证直播时的公会关系决定业绩归属','跨公会收益时间边界',['同一目标主播在所选周期先属于当前公会并有20金币收益，转入其他公会后有99金币收益，无其他收益'],['选择该周期','查看目标主播收益'],'目标主播收益为20金币');
 if(r.规则标识==='BR-217D227455D8D2')add('验证点击业绩主播行进入对应主播数据','经营数据导航对象',[],['点击已记录目标主播行','查看主播数据中的主播ID'],'主播数据中的主播ID为已记录的目标主播实际ID');
 if(r.规则标识==='BR-B274A91A8A170A')add('验证直播记录默认纳入当前公会全部主播','初始主播筛选范围',[],['查看主播筛选'],'主播筛选为全部主播');
 if(r.规则标识==='BR-F25702ABA460B9')add('验证重新选择直播主播不丢失日期范围','主播选择与日期筛选隔离',['已在直播记录选择并记录非今日日期范围，当前公会有两名可选主播'],['点击主播筛选','选择两名主播','点击完成','查看日期范围'],'日期范围与进入选择页前记录一致');
 if(r.规则标识==='BR-53DD48F9716C2C')add('验证从主播日数据进入直播记录使用该日范围','跨页面筛选传递',['已从目标主播日数据点击某一实际自然日的数据行，已记录该自然日'],['查看直播记录的日期范围'],'日期范围为刚点击的完整自然日');
 if(r.规则标识==='BR-EFC6E6BB2166D2')add('验证直播记录使用本场标题','场次标题快照归属',['目标主播有两场标题不同的实际直播记录，已记录各场次ID与标题'],['查看两场直播的标题'],'两场各显示已记录的对应本场标题');
 if(r.规则标识==='BR-614E7E3B2ED74D')for(const room of ['普通','门票','密码'])add(`验证直播记录标识${room}房型`,'直播场次房型区分',[`目标场次开播使用${room}房型，已记录实际场次ID`],['查看目标场次的房型标识'],`目标场次房型标识为${room}`);
 if(r.规则标识==='BR-2A7DE7921869BB')for(const many of [false,true])add(`验证${many?'多':'单'}主播查询的身份观察位置`,'查询视角的主播归属',[`已记录实际主播ID并选择${many?'两名不同主播':'仅一名目标主播'}，所选日期有对应直播场次`],[`查看${many?'各场次行':'顶部'}主播信息`],many?'各场次行的主播信息对应已记录的所属主播':'顶部主播信息对应已记录的唯一目标主播');
 if(r.规则标识==='BR-37BD772734EA14')add('验证场次显示实际开播时间而非结束时间','场次时间字段语义',['已记录目标已结束场次不同的实际开始时间和结束时间'],['查看目标场次开始时间'],'开始时间为已记录的实际开播时间');
 if(r.规则标识==='BR-09AF1D93809608')add('验证场次累计70分钟按小时分钟显示','场次时长单位转换',['目标场次累计直播70分钟，已记录其实际场次ID'],['查看目标场次时长'],'场次时长显示为1小时10分钟');
 if(r.规则标识==='BR-2AA59CF6513306')add('验证直播场次数按所选主播及创建日期统计','场次计数的对象与时间范围',['所选日期内目标主播创建2场直播，另有一场在开始日前创建并跨入所选日期；未选中主播在所选日期创建3场，无其他场次'],['选择仅目标主播','选择已记录日期范围','查看直播场次数'],'直播场次数为2场');
 if(r.规则标识==='BR-138C5BD1AEDC27')add('验证同一主播两次开播生成不同场次','长期主播与单次直播身份区分',['目标主播在所选日期已先后完成两次独立开播，已记录两次实际开始时间'],['选择仅目标主播','选择该日期','查看对应直播场次集合'],'对应两次开播分别存在独立直播场次');
 if(r.规则标识==='BR-E40755CAC5D9A3')for(const field of ['主播ID','日期','场次ID'])add(`验证进入场次详情传递${field}`,'直播详情导航参数映射',[`已记录目标场次实际主播ID、开始日期及场次ID，当前筛选包含该场次`],['点击目标场次',`查看直播场次详情的${field==='日期'?'开播时间中的日期':field}`],`详情${field}与已记录的目标场次${field}一致`);
 const proof=extraction.规则.filter(x=>x.页面[0]===file&&['BR-B39117BB328EF7','BR-CABADA839F9F5B','BR-F25702ABA460B9','BR-375A2E179F7E41','BR-E40755CAC5D9A3','BR-297BAD6ED43355'].includes(x.规则标识)||r.规则标识==='BR-E40755CAC5D9A3'&&['BR-05058A37B3AF50','BR-0C9B6FC3C89B4A','BR-1FFB6B4E5789FE'].includes(x.规则标识)).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priority:row.calculation?'P1':'P2',priorityReason:row.calculation?'经营收益口径和资产归属影响对账':'主播业绩、自然日有效天及场次查询的功能一致性',type:row.calculation?'逻辑校验':'功能需求',review:`依据当前条款“${r.条款}”设计。当前公会长只查询已准备的本公会主播和场次，不假设可执行其他端动作。统计值是明确隔离的测试数据，金币与USD分成、运营号与真实收益、同一主播与单次场次分别处理。跨日场次按创建日期统计，不把重叠时长当创建场次。原型固定20或未刷新仅为实现缺口，不写成业务预期；结束后跨记录保留的复合规则仍保留未完成，不以本条字段显示替代完整覆盖。`}));
}
console.log(JSON.stringify(await publishSourceContracts(base+'/guild',author,base+'/author-resumed-host-performance.mjs')));await assertGeneratorPreflightCurrent(process.cwd(),check);const sp=base+'/guild/semantic-scenario-designs.json',s=JSON.parse(await fs.readFile(sp));s.生成前检查={...check,适用设计:'主播业绩与直播记录当前明确分支，不证明完整覆盖'};await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=base+'/guild/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
