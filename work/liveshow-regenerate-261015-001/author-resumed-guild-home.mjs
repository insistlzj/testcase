import fs from'node:fs/promises';import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';import{runGeneratorPreflight,assertGeneratorPreflightCurrent}from'../../scripts/generator-preflight.mjs';import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',preflight=await runGeneratorPreflight(process.cwd()),prior=JSON.parse(await fs.readFile(base+'/guild/independent-source-contracts.json')),ready=new Set(prior.场景契约.filter(p=>!p.尚缺内容?.length&&p.用例契约?.前置条件?.length).flatMap(p=>p.规则标识));
function author(r,page,extraction){
 if(ready.has(r.规则标识))return[];
 const rows=[],login='公会长已登录并选择当前可管理的启用公会，已记录该公会实际ID',open=`进入${page.name}`;
 const add=(description,point,pre,steps,result,calculation=null,state)=>rows.push({description,point,pre:[login,...pre],steps,result,calculation,state});
 const sum=(data,values,names,unit='金币')=>({公式:names.join('+'),变量:values.map((数值,i)=>({名称:'v'+i,数值,业务含义:names[i],单位:unit})),表达式:{运算:'+',参数:values.map((_,i)=>({变量:'v'+i}))},最终值:values.reduce((a,b)=>a+b,0),结果单位:unit,数据范围:data,证据:[0]});
 if(r.规则标识==='BR-A8CFD6113BFB0D')for(const field of ['Logo','名称','ID'])add(`验证公会首页${field}属于当前管理公会`,'多公会管理身份映射',[`当前公会长可管理两个公会，已分别记录不同的实际${field}，当前已选择其中目标公会`],[open,`查看公会${field}`],`公会${field}为已记录的目标公会实际${field}`);
 if(r.规则标识==='BR-7AF1E3F6EE5B71')add('验证首页切换公会进入选择页','管理公会切换入口',[],[open,'点击切换公会','查看当前页面'],'当前页面为选择公会');
 if(r.规则标识==='BR-49F123776DCD2C')for(const unread of [0,1])add(`验证平台公告未读${unread}条时通知标记`,'系统公告未读提示',[`当前公会长有${unread}条平台系统公告未读，没有审批待办`],[open,'查看通知标记'],unread?'显示通知未读标记':'不显示通知未读标记');
 if(r.规则标识==='BR-84E63B4487F918')add('验证审批待办不触发系统通知未读标记','公告与审批提醒隔离',['当前公会长没有平台系统公告未读，当前公会有2笔待审核申请'],[open,'查看通知标记'],'不显示通知未读标记');
 if(r.规则标识==='BR-69639659463744')for(const type of ['入会','退会'])add(`验证${type}角标仅统计待本公会处理申请`,'本级申请待办计数',[type==='入会'?'当前公会仅2笔待公会初审入会申请，另有3笔待平台终审及1笔已通过入会申请':'当前公会仅2笔待公会审核退会申请，另有3笔已通过及1笔已驳回退会申请'],[open,`查看${type}申请角标`],`${type}申请角标为2`);
 if(r.规则标识==='BR-84A5274705034C')for(const type of ['入会','退会'])for(const n of [0,1,99,100])add(`验证${type}待办${n}笔时角标边界`,'待办数量展示上界',[`当前公会恰有${n}笔待本公会处理的${type}申请`],[open,`查看${type}申请角标`],n===0?`${type}申请角标隐藏`:`${type}申请角标为${n>99?'99+':n}`);
 if(r.规则标识==='BR-FB8150274FD385')for(const type of ['入会','退会'])add(`验证只进入${type}列表不清除待办角标`,'查看与审核处理区分',[`当前公会有2笔待本公会处理的${type}申请，期间未审核或失效`],[open,`进入${type}申请列表`,'返回公会首页',`查看${type}申请角标`],`${type}申请角标仍为2`);
 if(r.规则标识==='BR-F0385CB171B151')add('验证首页账号设置归属当前登录公会长','账号与公会身份区分',['已记录当前公会长实际账号身份'],[open,'点击账号设置','查看设置资料所属账号'],'设置资料所属账号为已记录的当前公会长');
 if(r.规则标识==='BR-5C860B2B84D349')add('验证公会当日收益汇总主播金币而非分成金额','当日收益资产口径',['当前公会在本页统计自然日内只有两位主播形成收益10金币和20金币，无其他当日收益；另有公会线下结算100 USD'],[open,'查看当日收益'],'当日收益=30金币',sum('当前公会本业务自然日主播收益，不含USD线下分成',[10,20],['第一主播当日收益','第二主播当日收益']));
 if(r.规则标识==='BR-3BAB0635517DC0')add('验证首页直播中人数只统计当前在播主播','实时开播与历史场次区分',['当前公会有2名不同主播正在直播，另有1名仅有已结束场次、1名尚未开播，期间直播状态不变'],[open,'查看直播中人数'],'直播中人数为2人');
 if(r.规则标识==='BR-AB0FE24D30F2B7')add('验证首页有效天人数按各主播当日累计时长判断','有效天人数阈值与去重',['本页当前自然日只有三名主播有直播时长：第一名两场合计180分钟，第二名179分钟，第三名181分钟；均为本公会有效关系期间数据'],[open,'查看达成有效天人数'],'达成有效天人数为2人');
 if(r.规则标识==='BR-E8640A33AF5A65')add('验证今日概况入口携带当前业务日期','当日经营详情入口',[],[open,'点击查看今日概况','查看详情日期'],'详情日期为首页当前统计自然日');
 if(r.规则标识==='BR-9BA9F68D9B3F95')for(const field of ['头像','名称'])add(`验证账号设置${field}来自当前登录公会长`,'公会长个人资料映射',[`已记录当前登录公会长实际${field}，与其管理公会${field}不同`],[open,`查看公会长${field}`],`公会长${field}为已记录的当前登录账号${field}`);
 if(r.规则标识==='BR-EED2183E689A18')add('验证语言面板提供当前四种业务语言','语言可选范围',[],[open,'点击语言','查看可选语言集合'],'可选语言集合为中文、English、Bahasa Indonesia、Bahasa Melayu');
 if(['BR-C7C44E691A06FA','BR-D3E76C9D2CB627'].includes(r.规则标识))add('验证账号设置进入独立修改密码页','密码管理入口',[],[open,'点击修改密码','查看当前页面'],'当前页面为修改密码');
 if(r.规则标识==='BR-585FD2CE20663B'){
  add('验证退出登录先要求二次确认','退出会话的确认门槛',[],[open,'点击退出登录','查看确认弹窗'],'显示退出登录确认弹窗');
  add('验证确认退出后返回公会登录页','会话退出后的页面去向',[],[open,'点击退出登录','确认退出登录','查看当前页面'],'当前页面为公会登录页',null,{共同业务对象:'公会长当前设备会话',来源状态:'已登录',触发动作:'公会长确认退出登录',执行角色:'公会长',操作端:'公会App',目标状态:'未登录',观察端:['公会App']});
 }
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priority:'P2',priorityReason:'公会身份、待办计数、收益口径及账号设置的功能一致性',type:row.calculation?'逻辑校验':'功能需求',review:`依据当前条款“${r.条款}”设计。本条执行者始终是当前公会长，公会标识与个人账号资料分别映射；实际ID先记录，不以数据别名替代。审批待办不当作平台公告，查看列表不等于完成审核。角标边界来自明确99+规则，数值是测试数据。有效天按当日3小时判断，不把公会金币收益当USD分成；语言仅核对可选项，不推定持久化和翻译行为。新设备登录、修改密码和会话清除的数据层验证保持原独立覆盖，不由本条页面去向代替。`}));
}
console.log(JSON.stringify(await publishSourceContracts(base+'/guild',author,base+'/author-resumed-guild-home.mjs')));
await assertGeneratorPreflightCurrent(process.cwd(),preflight);const p=base+'/guild/semantic-scenario-designs.json',s=JSON.parse(await fs.readFile(p));s.生成前检查={...preflight,适用设计:'当前未完成来源的公会首页与账号设置设计；不表示全部来源语义已完成'};await fs.writeFile(p,JSON.stringify(s,null,2)+'\n');const mp=base+'/guild/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
