import{publishSourceContracts}from'./source-contract-publisher.mjs';
import{currentDesign}from'./reviewed-current-design.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-resumed-admin-config.mjs';
function author(r,page,extraction){
 const rows=[],id=r.规则标识;
 const login='平台管理员已登录且拥有当前配置的查看和编辑权限';
 const add=(description,point,pre,steps,result,data=[],priority='P2')=>rows.push({description,point,pre,steps,result,data,priority,type:'功能需求'});
 const open=`进入${page.name}并打开记录R1`;
 const reopen=['点击保存','返回配置列表','重新打开记录R1'];
 const names={
  'BR-BE69C08679963A':'违规类型','BR-94F23E8804BEE6':'礼物','BR-9EF7FF127A8D65':'幸运礼物','BR-0871733FE2298A':'道具','BR-AAB29B9A70EAF8':'任务'
 };
 if(names[id])for(const language of ['中文','英语','印尼语','马来语'])add(`验证${names[id]}的${language}名称必填`,'四语名称逐语言必填',[login,`已有可编辑${names[id]}R1，四语名称均合法且${language}名称为原名称，其余必填数据有效`],[open,`清空${language}名称`,...reopen,`查看${language}名称`],`${language}名称仍为原名称`);
 if(id==='BR-BE69C08679963A')for(const language of ['中文','英语','印尼语','马来语'])add(`验证违规类型的${language}名称不能与其他类型重复`,'同语言名称唯一性',[login,`可编辑类型R1的${language}名称为名称甲，另一类型R2的同语言名称为名称乙，其余字段有效`],[open,`输入${language}名称为名称乙`,...reopen,`查看${language}名称`],`${language}名称仍为名称甲`);
 const positive={
  'BR-D529FF7F9D8B40':['违规类型','排序'],
  'BR-998640F1C2ECEB':['礼物','单价'],
  'BR-2D13C226B64106':['幸运礼物','开奖次数'],
  'BR-80DA7E27F8256F':['道具','单价'],
  'BR-7B3941D3B1AC33':['公会推荐','排序权重']
 };
 if(positive[id]){const[obj,field]=positive[id];for(const value of [0,-1,1.5])add(`验证${obj}${field}不接受${value}`,'正整数约束',[login,`可编辑${obj}R1的${field}为100，其余配置合法且相互一致`],[open,`输入${field}${value}`,...reopen,`查看${field}`],`${field}仍为100`,[],['单价','开奖次数'].includes(field)?'P1':'P2');}
 if(id==='BR-9810643753E6BF')for(const property of ['预置','自定义'])add(`验证${property}违规类型创建后类型属性不可切换`,'类型属性不可变',[login,`已有${property}违规类型R1`],[open,'查看类型属性编辑状态'],'类型属性不可编辑');
 if(id==='BR-163C498AE572BE')add('验证预置违规类型不能停用','预置类型状态固定',[login,'R1为已启用的预置违规类型'],[open,'查看状态编辑控件'],'状态固定为启用且不可修改');
 for(const [rule,field]of [['BR-E6844291BE2B51','礼物ID'],['BR-0533270F306F53','道具ID'],['BR-1BD890CFF06AF1','任务ID'],['BR-5D388AF683E822','类型ID']])if(id===rule)add(`验证编辑已有记录时${field}只读`,'系统标识编辑保护',[login,'已有记录R1'],[open,`查看${field}编辑状态`],`${field}不可编辑`);
 if(id==='BR-804790D4DAF3E8'){
  for(const values of ['0,10','-1,10','1.5,10','1,1'])add(`验证赠送数量列表${values}不能保存`,'赠送数量元素校验',[login,'R1当前赠送数量为1、10、100，默认值1；关联礼物有效且不存在其他启用规则冲突'],[open,`输入赠送数量列表${values}`,...reopen,'查看赠送数量列表'],'赠送数量列表仍为1、10、100',[],'P1');
  add('验证拖动赠送数量后的次序可以保存','赠送数量拖动顺序',[login,'R1当前赠送数量依次为1、10、100，默认值1且其他字段合法'],[open,'拖动100至1之前',...reopen,'查看赠送数量列表'],'赠送数量依次为100、1、10');
 }
 if(id==='BR-3DCE218023B7A7')add('验证默认赠送数量仅能选择当前数量列表中的值','默认赠送数量选项范围',[login,'R1赠送数量列表为1、10、100'],[open,'打开默认赠送数量选项','查看可选值'],'可选值仅包含1、10、100');
 if(id==='BR-162651C87EC39B')add('验证未关联礼物的赠送数量规则不能保存','关联礼物至少一项',[login,'R1当前仅关联礼物G1，数量和默认值合法'],[open,'取消选择礼物G1',...reopen,'查看关联礼物'],'关联礼物仍包含G1');
 if(id==='BR-3B956D20553F90')add('验证一个礼物不能关联两个启用的赠送数量规则','启用数量规则互斥',[login,'启用规则R2已关联礼物G1；停用规则R1关联G2，数量和默认值合法'],[open,'选择关联礼物G1','选择启用状态',...reopen,'查看R1状态'],'R1仍为停用',[],'P1');
 if(id==='BR-742E0A36402F4A')for(const value of [0,-1,1.5,10])add(`验证观看任务条件${value}不满足正整数唯一约束时不能保存`,'任务条件合法性',[login,'R1为观看任务，现有达成条件10、20及其奖励均合法，其余字段合法'],[open,`输入第二条达成条件${value}`,...reopen,'查看第二条达成条件'],'第二条达成条件仍为20',[],'P1');
 if(id==='BR-99F01DC1116969')for(const value of [0,-1,1.5])add(`验证任务奖励金币${value}不能保存`,'奖励正整数约束',[login,'R1为观看任务，第一条奖励为10金币，其余配置均合法'],[open,`输入第一条奖励${value}`,...reopen,'查看第一条奖励'],'第一条奖励仍为10金币',[],'P1');
 if(id==='BR-5CEEAF1C5E8ECF'){
  add('验证签到条件必须从第一天开始','签到起始天约束',[login,'R1为签到任务，当前条件为1、2、3且奖励均合法'],[open,'输入第一条达成条件2','输入第二条达成条件3','输入第三条达成条件4',...reopen,'查看签到达成条件'],'签到达成条件仍为1、2、3',[],'P1');
  add('验证签到条件不能跳过中间天数','签到天数连续约束',[login,'R1为签到任务，当前条件为1、2、3且奖励均合法'],[open,'输入第三条达成条件4',...reopen,'查看签到达成条件'],'签到达成条件仍为1、2、3',[],'P1');
  add('验证观看任务条件保存后按数值升序排列','非签到任务条件排序',[login,'R1为观看任务，条件10、20、30的奖励均为10金币，其余字段合法'],[open,'输入第一条达成条件30','输入第二条达成条件10','输入第三条达成条件20',...reopen,'查看达成条件次序'],'达成条件依次为10、20、30');
 }
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priorityReason:row.priority==='P1'?'影响虚拟金币配置、奖励或启用规则，错误保存可能改变资产结果':'配置完整性、唯一性或只读约束直接决定该功能正确性',review:`核对当前条款“${r.条款}”和同页保存、字段入口。本条只验证“${row.result}”。使用已有记录隔离新增所需资源；其他字段保持合法。先实际提交待测修改，再重新打开观察保存值，不以未经规定的报错文案、按钮禁用或模拟发送作为预期。前置中的原配置仅是状态准备，不提前执行本条被测修改。`}));
}
console.log(JSON.stringify(await publishSourceContracts(base+'/admin',author,script)));
