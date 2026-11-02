import fs from'node:fs/promises';import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';import{runGeneratorPreflight,assertGeneratorPreflightCurrent}from'../../scripts/generator-preflight.mjs';import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',preflight=await runGeneratorPreflight(process.cwd());
const prior=JSON.parse(await fs.readFile(base+'/guild/independent-source-contracts.json')),ready=new Set(prior.场景契约.filter(p=>!p.尚缺内容?.length&&p.用例契约).flatMap(p=>p.规则标识));
function author(r,page,extraction){
 if(r.页面[0]!=='guild-host-summary.html'||ready.has(r.规则标识))return[];
 const rows=[],login='公会长已登录并进入当前可管理公会的目标主播数据页，已记录目标主播实际ID';
 const add=(description,point,pre,steps,result,calculation=null)=>rows.push({description,point,pre:[login,...pre],steps,result,calculation});
 const calc=(values,names,unit,range)=>({公式:names.join('+'),变量:values.map((数值,i)=>({名称:'v'+i,数值,业务含义:names[i],单位:unit})),表达式:{运算:'+',参数:values.map((_,i)=>({变量:'v'+i}))},最终值:values.reduce((a,b)=>a+b,0),结果单位:unit,数据范围:range,证据:[0]});
 if(r.规则标识==='BR-C66408BC1FAEEF')for(const field of ['头像','名称'])add(`验证主播数据使用当前账号${field}`,'主播当前资料映射',[`已记录目标主播当前账号${field}，与其旧资料不同`],['查看目标主播'+field],`目标主播${field}与已记录的当前账号${field}一致`);
 if(r.规则标识==='BR-3FE32773F5CB78')add('验证主播数据身份标识对应目标账号','唯一ID的对象归属',['已记录目标主播及同名对照主播不同的实际ID'],['查看主播ID'],'主播ID为已记录的目标主播实际ID');
 if(r.规则标识==='BR-2EDE97320F5B41')add('验证主播等级采用收益等级而非财富等级','等级体系与门槛映射',['已从当前后台主播等级配置记录目标主播适用的累计收益门槛及预期等级；目标主播非运营来源分成前累计收益已核对，匹配的主播等级与其财富等级不同'],['查看主播等级'],'主播等级为已记录的累计收益门槛匹配等级');
 if(['BR-A0C69EFED8A2EA','BR-4A0730299AEE42'].includes(r.规则标识))add('验证主播数据主页入口进入目标主播详情','资料导航对象传递',[],['点击主页入口','查看主播详情的主播ID'],'主播详情的主播ID为已记录的目标主播实际ID');
 if(r.规则标识==='BR-8671675C0E4097'){
 add('验证首次进入主播日数据默认筛选本月','日数据初始日期范围',[],['重新进入目标主播数据页','切换日数据','查看日期范围'],'日期范围为当前业务自然月');
 for(const range of ['本周','上周','本月','上月'])add(`验证日数据选择${range}后更新日期范围`,'快捷周期选择',[],['切换日数据','点击日期筛选',`选择${range}`,'查看日期范围'],`日期范围为业务日历对应的${range}`);
 add('验证主播日数据使用自定义日期范围','手动日期范围回填',['已选取有目标主播数据的同月两个不同实际日期，已记录开始日与结束日'],['切换日数据','点击日期筛选','选择自定义','选择已记录的开始日和结束日','点击确定','查看日期范围'],'日期范围与已记录的开始日和结束日一致');
 }
 if(r.规则标识==='BR-80665CEA0AF622')add('验证月数据页不提供月份筛选操作','日月视角的控件适用范围',[],['切换月数据','查看月份筛选控件'],'不显示月份筛选控件');
 if(r.规则标识==='BR-BDF0FD864B648E')for(const view of ['日','月'])add(`验证${view}数据汇总同周期多场直播时长`,'累计分钟转换为小时分钟',[`目标主播在所查看的同一自然${view}内只有两场直播，分别30分钟和40分钟，均处于当前公会关系有效期间`],[`切换${view}数据`,`查看目标自然${view}的直播时长`],'累计直播时长=70分钟（显示为1小时10分钟）',calc([30,40],['第一场时长','第二场时长'],'分钟',`目标主播在当前公会所查看自然${view}的两场直播`));
 if(r.规则标识==='BR-2B9FC4F2704AC8')for(const view of ['日','月'])add(`验证${view}收益汇总公会关系有效期间金币`,'主播收益与分成资产隔离',[`目标主播在所查看自然${view}内只有两笔计入当前公会关系的收益10金币和20金币，另有线下分成100 USD，无其他收益`],[`切换${view}数据`,`查看目标自然${view}收益`],'主播收益=30金币',calc([10,20],['第一笔收益','第二笔收益'],'金币',`目标主播在当前公会所查看自然${view}的计入收益`));
 if(r.规则标识==='BR-BCD41C4A1AB167')add('验证入会前收益不并入当前公会主播数据','公会关系生效时间边界',['目标主播本自然日入会生效前有10金币收益，生效后有20金币收益，无其他收益；已记录实际生效时间'],['切换日数据','选择该自然日','查看当日主播收益'],'当日主播收益为20金币');
 if(r.规则标识==='BR-55292BEFB16864')for(const view of ['日','月']){
 add(`验证点击${view}数据行传递目标主播`,'主播记录查询对象传递',[`目标主播有可点击的${view}数据行，已记录该行日期`],[`切换${view}数据`,`点击已记录日期的${view}数据行`,'查看直播记录的主播筛选'],'直播记录的主播筛选仅包含已记录的目标主播');
 add(`验证点击${view}数据行传递对应日期范围`,'周期钻取范围传递',[`目标主播有可点击的${view}数据行，已记录该行日期`],[`切换${view}数据`,`点击已记录日期的${view}数据行`,'查看直播记录的日期范围'],`直播记录日期范围为所点击行对应的完整自然${view}`);
 }
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&['BR-8671675C0E4097','BR-7411644F049E8C','BR-BCD41C4A1AB167','BR-55292BEFB16864'].includes(x.规则标识)).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priority:row.calculation?'P1':'P2',priorityReason:row.calculation?'主播收益和时长统计口径影响经营核对':'主播身份、日期筛选及明细导航的功能一致性',type:row.calculation?'逻辑校验':'功能需求',review:`直接依据当前条款“${r.条款}”。每条只验证一个字段、统计结果或导航参数；准备数据绑定当前实际主播与公会关系，所列数值仅为测试输入。日/月数据仅在对应自然周期累计，金币不是USD分成。等级配置作为执行前已核对的准备，不假设公会端可修改后台门槛。钻取主播与日期范围分开观察，不把样例值当默认业务规则。`}));
}
console.log(JSON.stringify(await publishSourceContracts(base+'/guild',author,base+'/author-resumed-host-summary.mjs')));
await assertGeneratorPreflightCurrent(process.cwd(),preflight);const sp=base+'/guild/semantic-scenario-designs.json',s=JSON.parse(await fs.readFile(sp));s.生成前检查={...preflight,适用设计:'当前主播数据页未完成来源；不表示整批语义完成'};await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=base+'/guild/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
