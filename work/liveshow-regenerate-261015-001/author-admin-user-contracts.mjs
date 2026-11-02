import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';
const family='work/liveshow-regenerate-261015-001',script=family+'/author-admin-user-contracts.mjs';
function author(r,page,extraction){
 const key=r.页面[0],t=r.条款,f=r.字段,items=[];if(!['admin-user-list.html','admin-user-detail.html'].includes(key))return items;
 const proof=extraction.规则.filter(x=>x.页面[0]===key&&x.字段===f&&x.规则标识!==r.规则标识).flatMap(x=>x.来源);
 const add=(point,pre,steps,result,data=[],type='功能需求',state)=>items.push(currentDesign(r,page,{point,pre,steps,result,data,type,proof,state,priority:type==='业务流程'?'P1':'P2',priorityReason:type==='业务流程'?'账号处置改变登录资格，需防止错误封禁或解封':'本条只读取指定用户的真实资料和已发生记录',review:`已核对当前原文“${t}”。${point}只使用管理员身份及目标用户状态；以测试数据中的原始字段或关系事件确定“${result}”，不把后台查询当作替用户执行操作。`}));
 const pre=['平台管理员已登录','目标为普通用户U1，ID1001'];
 const open=key==='admin-user-list.html'?['进入用户列表','输入用户ID1001','点击查询']:['进入用户列表','输入用户ID1001','点击查询','点击U1的详情'];
 if(f==='金币余额'&&t==='当前真实金币余额')for(const value of [100,0,-50])add(`真实余额显示${value}`,pre,[...open,'查看金币余额'],`U1金币余额为${value}金币`,[`U1真实金币账户余额${value}金币；另有运营账号O1虚拟金币余额900金币，U1没有虚拟金币账户`]);
 if(key==='admin-user-list.html'&&f==='用户信息'&&t.includes('昵称和全局唯一')){
  add('当前昵称对应查询用户',pre,[...open,'查看用户昵称'],'U1昵称为Alpha',['U1当前昵称Alpha，另一账号ID1002昵称Beta']);
  add('查询行显示唯一用户ID',pre,[...open,'查看用户ID'],'用户ID为1001',['U1当前昵称Alpha，另一账号ID1002昵称Beta']);
 }
 if(key==='admin-user-list.html'&&f==='所属公会'&&t.includes('当前有效关系'))add('公会只取当前有效关系',[...pre,'U1当前已加入公会G1'],[...open,'查看所属公会'],'所属公会显示GuildOne',['G1名称GuildOne；U1此前已退出公会G2(GuildOld)，G2历史关系保留']);
 if(key==='admin-user-detail.html'&&f==='关注 / 粉丝'&&t==='当前有效关系')for(const tab of ['关注','粉丝']){
  const source=tab==='关注'?'U1当前关注U2、U3，已取消关注U4；U5仅关注U6':'U2、U3当前关注U1，U4已取消关注U1；U5仅关注U6';
  add(`${tab}只含有效对象`,pre,[...open,`点击${tab}`,`查看${tab}对象`],`U1的${tab}对象仅为U2、U3`,[source+'；范围内无其他有效关系','U2、U3、U4、U5、U6的用户ID依次为1002、1003、1004、1005、1006']);
  add(`${tab}没有有效关系为空`,[...pre,`U1当前没有有效${tab}关系`],[...open,`点击${tab}`,`查看${tab}对象`],`U1的${tab}列表为空`,['U1的历史关系已全部取消；U2与U3之间仍有关注，不能计入U1']);
 }
 if(key==='admin-user-list.html'&&t==='查询 -> 条件取交集')add('用户公会条件取交集',['平台管理员已登录','查询数据为U1、U2、U3三名普通用户'],['进入用户列表','输入用户昵称Alpha','输入公会名称GuildOne','点击查询','查看结果用户'],'查询结果仅为U1',['U1(ID1001)昵称AlphaOne且当前公会GuildOne；U2(ID1002)昵称AlphaTwo且公会GuildTwo；U3(ID1003)昵称Beta且公会GuildOne；本次范围无其他用户']);
 if(key==='admin-user-list.html'&&t==='导出 -> 当前筛选结果')add('导出与当前筛选一致',['平台管理员已登录','仅U1属于公会GuildOne，U2属于GuildTwo'],['进入用户列表','输入公会名称GuildOne','点击查询','点击导出','查看导出数据中的用户ID'],'导出用户ID集合仅为1001',['U1的ID1001，U2的ID1002；范围无其他用户']);
 if(t.includes('填写原因并确认 -> 更新并留痕'))for(const [action,source,target]of [['封禁','正常','封禁'],['解封','封禁','正常']]){
  add(`${action}更新当前状态`,['平台管理员已登录',`目标用户U1(ID1001)当前状态为${source}`],[...open,`点击${action}`,'输入原因“测试处置复核”','点击确认','查看账号状态'],`U1账号状态为${target}`,[],'业务流程',{共同业务对象:'用户账号U1',来源状态:source,触发动作:`管理员确认${action}`,执行角色:'平台管理员',操作端:'管理后台',目标状态:target,观察端:['管理后台','用户App']});
 }
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/admin',author,script)));
