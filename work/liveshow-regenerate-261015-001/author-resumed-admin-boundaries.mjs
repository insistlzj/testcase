import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-resumed-admin-boundaries.mjs';
const variable=(名称,数值,业务含义,单位)=>({名称,数值,业务含义,单位}),v=变量=>({变量});
function author(r,page,extraction){const rows=[],id=r.规则标识,login='平台管理员已登录且拥有当前配置的查看和编辑权限',open=`进入${page.name}并打开R1`,reopen=['点击保存','返回配置列表','重新打开R1'];
 const add=(description,point,pre,steps,result,{data=[],calculation=null,priority='P2',type='功能需求'}={})=>rows.push({description,point,pre,steps,result,data,calculation,priority,type});
 const fields={'BR-D529FF7F9D8B40':['违规类型','排序'],'BR-998640F1C2ECEB':['礼物','单价'],'BR-80DA7E27F8256F':['道具','单价'],'BR-7B3941D3B1AC33':['公会推荐','排序权重']};
 if(fields[id]){const[obj,field]=fields[id];add(`验证${obj}${field}允许保存最小正整数1`,'正整数合法下界',[login,`R1为可编辑${obj}且${field}原值100，其余必填字段有效`],[open,`输入${field}1`,...reopen,`查看${field}`],`${field}为1`,{priority:field==='单价'?'P1':'P2'});}
 if(id==='BR-C9A9F5C1F4EF8F'||id==='BR-B5725A6550C3A5')for(const value of [0,-1])add(`验证${page.name}排序权重可保存${value}`,'整数权重包含零和负值',[login,'R1可编辑且其他必填配置合法'],[open,`输入排序权重${value}`,...reopen,'查看排序权重'],`排序权重为${value}`);
 if(id==='BR-ABDF4F1BD500E6')add('验证删除礼物必填图标后不能保存配置','必填资源删除保护',[login,'R1原图标为图片A且其他必填配置合法'],[open,'点击删除礼物图标',...reopen,'查看礼物图标'],'礼物图标仍为图片A');
 if(id==='BR-BC64103F2B5333')for(const relation of ['相同','早于'])add(`验证定制礼物失效时间${relation}生效时间不能保存`,'定制礼物时间先后关系',[login,'R1为定制礼物，原生效时间2030年1月1日、失效时间2030年2月1日，其余字段合法'],[open,`输入失效时间2030年${relation==='相同'?'1月1日':'前一年12月31日'}`,...reopen,'查看失效时间'],'失效时间仍为2030年2月1日');
 if(id==='BR-576FB46DE7E1C9')add('验证道具期限开始日不能早于当天','道具期限过去日期限制',[login,'R1原期限为当天至30天后，其余字段合法'],[open,'选择期限开始日期为昨天',...reopen,'查看期限开始日期'],'期限开始日期仍为当天');
 if(id==='BR-6FA1D1A187FFEF')add('验证选择不限后道具期限保存为永久','道具永久期限',[login,'R1可编辑且其他必填配置合法'],[open,'选择期限不限',...reopen,'查看期限'],'期限为永久');
 if(id==='BR-3DCE218023B7A7')for(const quantity of [1,10,100])add(`验证可将当前数量列表中的${quantity}设置为默认值`,'默认赠送数量合法选项',[login,'R1数量列表为1、10、100，关联礼物有效且无启用冲突'],[open,`选择默认赠送数量${quantity}`,...reopen,'查看默认赠送数量'],`默认赠送数量为${quantity}`);
 if(id==='BR-0F2D32BB766C9E')for(const amount of [-1,1.5])add(`验证幸运礼物奖档金币${amount}不能保存`,'幸运礼物奖励整数下界',[login,'R1两个奖档原奖励为0金币和1金币，概率各50%，单价3金币、开奖1次，其他配置合法'],[open,`输入第一档奖励金币${amount}`,...reopen,'查看第一档奖励金币'],'第一档奖励金币仍为0金币',{priority:'P1'});
 if(id==='BR-10938FEC2467AA')add('验证幸运礼物奖档金币不能重复','幸运礼物奖档唯一性',[login,'R1两个奖档原奖励为0金币和1金币，概率各50%，单价3金币、开奖1次，其他配置合法'],[open,'输入第一档奖励金币1',...reopen,'查看第一档奖励金币'],'第一档奖励金币仍为0金币',{priority:'P1'});
 if(id==='BR-7616F1C8432500')for(const probability of [49,51])add(`验证两档概率${probability}%与50%合计不等于100%时不能保存`,'幸运礼物概率合计校验',[login,'R1两档原概率各50%，其余配置合法'],[open,`输入第一档中奖概率${probability}%`,...reopen,'查看第一档中奖概率'],'第一档中奖概率仍为50%',{priority:'P1'});
 if(id==='BR-237BAA8A69AC56')for(const [cost,a,b,expected]of [[3,50,50,16.7],[10,75,25,2.5],[1,100,0,0],[1,0,100,100]]){
  const vars=[variable('zero',0,'第一档奖励','金币'),variable('one',1,'第二档奖励','金币'),variable('a',a,'第一档中奖概率','%'),variable('b',b,'第二档中奖概率','%'),variable('cost',cost,'单次开奖消耗','金币'),variable('precision',1,'向上取整精度','小数位')];
  const expression={运算:'ceil',参数:[{运算:'/',参数:[{运算:'+',参数:[{运算:'*',参数:[v('zero'),v('a')]},{运算:'*',参数:[v('one'),v('b')]}]},v('cost')]},v('precision')]};
  add(`验证单次消耗${cost}金币且中奖概率${a}%与${b}%时RTP向上取整结果`,'RTP公式和小数精度',[login,`R1礼物单价${cost}金币、开奖1次，两个奖档奖励分别为0金币、1金币，其他配置合法`],[open,`输入第一档中奖概率${a}%`,`输入第二档中奖概率${b}%`,'查看实时RTP'],`RTP=${expected}%`,{data:[`第一档奖励0金币、概率${a}%；第二档奖励1金币、概率${b}%；单次消耗${cost}金币；按1小数位向上取整。概率以百分数代入后，概率除100与RTP乘100相抵`],calculation:{公式:'ceil((第一档奖励×第一档百分数+第二档奖励×第二档百分数)/单次消耗,1)',数据范围:'本次编辑配置R1的两个奖档，不混入其他幸运礼物',结果单位:'%',变量:vars,表达式:expression,最终值:expected},priority:'P1',type:'逻辑校验'});
 }
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priorityReason:row.priority==='P1'?'涉及礼物价格、中奖概率和返奖配置，错误直接影响虚拟资产':'字段合法边界、必填资源和生效日期约束',review:`逐条核对“${r.条款}”。“${row.result}”只验证一个保存字段或公式输出。整数排序允许0和负数，不与正整数价格混用；时间验证只改变一个时间。RTP从单价及开奖次数明确单次消耗，实际修改两档概率触发实时计算，不虚构可编辑单次消耗输入；所有概率和奖励变量均明确列入测试数据并独立复算。`}));
}
console.log(JSON.stringify(await publishSourceContracts(base+'/admin',author,script)));
