import fs from'node:fs/promises';import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';import{runGeneratorPreflight,assertGeneratorPreflightCurrent}from'../../scripts/generator-preflight.mjs';import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const b='work/liveshow-regenerate-261015-001',preflight=await runGeneratorPreflight(process.cwd()),prior=JSON.parse(await fs.readFile(b+'/guild/independent-source-contracts.json')),ready=new Set(prior.场景契约.filter(p=>!p.尚缺内容?.length&&p.用例契约).flatMap(p=>p.规则标识));
function author(r,page,extraction){
 if(r.页面[0]!=='guild-all-violations.html'||ready.has(r.规则标识))return[];const rows=[],login='公会长已登录并选择当前可管理公会，已记录目标主播实际ID',open='进入违规记录';const add=(description,point,pre,steps,result)=>rows.push({description,point,pre:[login,...pre],steps:[open,...steps],result});
 if(r.规则标识==='BR-B0F42B27BE48C8')for(const type of ['直播间违规','账号违规'])add(`验证违规范围切换为${type}后隔离记录集合`,'违规来源范围选择',['当前公会目标主播在所选日期各有一笔直播间违规及账号违规，已记录各自不同的违规类型与时间'],['点击违规范围',`选择${type}`,'查看违规记录集合'],`违规记录集合仅包含已记录的${type}记录`);
 if(r.规则标识==='BR-32CA43E23E8A8B'){
 add('验证违规列表初始选择全部主播','默认主播范围',[],['查看主播筛选'],'主播筛选为全部主播');
 add('验证违规查询支持同时选择两个主播','多主播筛选集合',['当前公会有三名不同主播的违规记录，已记录各自实际ID；所选日期包含三者记录'],['点击主播筛选','选择前两名主播','点击完成','查看违规记录所属主播集合'],'记录所属主播集合仅包含已选择的前两名主播');
 }
 if(r.规则标识==='BR-47ED2C5DCD24D9')add('验证清空主播选择后提示选择主播','空主播查询状态',['当前主播筛选为全部主播'],['点击主播筛选','点击取消全选','点击完成','查看主播选择提示'],'显示选择主播提示');
 if(r.规则标识==='BR-08067BC0807FF2')add('验证违规日期范围包含起止两日','违规时间筛选边界',['已记录同一自然月内开始日、结束日和其前后相邻日的四笔直播间违规，各有不同类型可区分，无其他记录'],['选择直播间违规','点击日期范围','选择已记录开始日和结束日','点击确定','查看违规记录集合'],'违规记录集合仅包含开始日与结束日两笔已记录违规');
 if(r.规则标识==='BR-E41573EAF53EAA')add('验证更改违规日期后刷新记录','日期条件变更',['目标主播在两个不同实际自然日各有一笔直播间违规，已记录各自不同的类型与时间，无其他记录'],['选择直播间违规','点击日期范围','选择第一个已记录自然日','点击确定','点击日期范围','选择第二个已记录自然日','点击确定','查看违规记录集合'],'违规记录集合仅包含第二个已记录自然日的违规');
 if(r.规则标识==='BR-30114AD6F28066')for(const field of ['名称','ID'])add(`验证违规记录的${field}归属对应账号`,'违规对象资料映射',[`当前范围内有两名不同主播的违规记录，已分别记录对应实际账号${field}`],[`查看两笔违规的账号${field}`],`两笔违规各显示对应已记录的账号${field}`);
 if(r.规则标识==='BR-5E492BA89BD709')add('验证公会违规记录使用平台配置的类型名称','平台违规类型映射',['已核对目标违规记录关联的实际平台违规类型及当前名称，当前查询包含该记录'],['查看目标违规类型'],'目标违规类型为已记录的对应平台配置名称');
 if(r.规则标识==='BR-F8681FAE72C808')for(const type of ['直播间违规','账号违规'])add(`验证${type}使用对应业务时间`,'举报时间与发生时间区分',[`目标${type}记录的${type==='直播间违规'?'举报':'发生'}时间与处置时间不同，已分别记录；当前日期范围包含两者`],[`选择${type}`,'查看目标违规时间'],`目标违规时间为已记录的${type==='直播间违规'?'举报':'发生'}时间`);
 if(r.规则标识==='BR-A624F6DC77F796')for(const action of ['警告','关闭场次','关闭直播权限','账号封禁'])add(`验证违规记录显示已执行的${action}结果`,'处置结果类型映射',[`已记录本公会目标账号一笔完成${action}处置的违规及实际类型、时间，当前范围包含该记录`],['查看目标违规的处理结果'],`目标违规处理结果为${action}`);
 if(r.规则标识==='BR-8FC10143A6A1C9')add('验证没有处置结果的违规使用横线占位','未处置与已处置区分',['已核实目标违规当前没有处置结果，已记录实际对象、类型与时间，当前范围包含该记录'],['查看目标违规处理结果'],'目标违规处理结果显示“-”');
 if(r.规则标识==='BR-E078D969CA6151')add('验证主播范围日期条件共同筛选违规记录','组合条件交集',['已记录目标主播在目标自然日的目标直播间违规，另有同主播同日账号违规、其他主播同日直播间违规、同主播其他日期直播间违规；无其他记录'],['选择直播间违规','点击主播筛选','选择仅目标主播','点击完成','点击日期范围','选择已记录的目标自然日','点击确定','查看违规记录集合'],'违规记录集合仅包含已记录的目标直播间违规');
 if(r.规则标识==='BR-374BD5E2A1BA94')add('验证违规主播入口进入对应主播详情','违规对象导航映射',['当前列表含目标主播违规，已记录目标主播实际ID'],['点击目标违规主播','查看主播详情的主播ID'],'主播详情的主播ID为已记录的目标主播实际ID');
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&['BR-B0F42B27BE48C8','BR-32CA43E23E8A8B','BR-08067BC0807FF2','BR-30114AD6F28066','BR-F8681FAE72C808'].includes(x.规则标识)).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priority:'P2',priorityReason:'公会违规记录的查询、对象身份及处置结果展示一致性',type:'功能需求',review:`依据当前条款“${r.条款}”设计。执行者只有公会长，后台处置是已准备且已核实的记录，不在公会端伪造管理员操作。所选对象、违规范围和实际业务时间确定查询结果，直播间举报时间与账号发生时间不混用；本条只观察公会端已证明存在的字段和入口。封禁会话下线、关播即时影响及禁止重新开播仍需各观察端投影，不由处置文字展示判定通过。`}));
}
console.log(JSON.stringify(await publishSourceContracts(b+'/guild',author,b+'/author-resumed-guild-violations.mjs')));await assertGeneratorPreflightCurrent(process.cwd(),preflight);const sp=b+'/guild/semantic-scenario-designs.json',s=JSON.parse(await fs.readFile(sp));s.生成前检查={...preflight,适用设计:'当前公会违规记录查询和展示，不证明跨端处置行为或完整覆盖'};await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=b+'/guild/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
