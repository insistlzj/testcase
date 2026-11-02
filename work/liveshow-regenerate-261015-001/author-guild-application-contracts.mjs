import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';
const family='work/liveshow-regenerate-261015-001',script=family+'/author-guild-application-contracts.mjs';
function author(r,page,extraction){
 const key=r.页面[0],t=r.条款,f=r.字段,items=[];
 if(!['guild-switch.html','guild-home.html','guild-join-review.html','guild-join-review-detail.html','guild-leave-review.html','guild-leave-review-detail.html'].includes(key))return items;
 const add=(point,pre,steps,result,data=[],{type='功能需求',state,proof=[]}={})=>items.push(currentDesign(r,page,{point,pre,steps,result,data,type,state,proof,priority:type==='业务流程'?'P1':'P2',priorityReason:type==='业务流程'?'申请审核或公会切换改变后续处理范围，需防止处理错对象':'读取当前公会及申请数据，不改变账号资产与审核结果',review:`按当前条款“${t}”逐项核对${point}。仅保留公会长身份和当前公会或申请的必要状态；输入值单列，观察“${result}”，不把其他公会或历史申请的结果预先当作本单结果。`}));
 const login='公会长已登录并管理当前启用公会G1';
 const open=[`进入${page.name}`];
 if(key==='guild-switch.html'){
  if(t==='仅展示当前账号可管理且处于启用状态的公会')add('仅列出可管理的启用公会',['公会长已登录'],[...open,'查看可选择公会'],'可选择公会集合仅为G1',['G1启用且当前账号可管理，G2停用但账号原有管理关系，G3启用但账号无管理权限；无其他公会']);
  if(f==='当前公会'&&t.includes('当前选中的公会显示')){
   add('当前公会标记',['公会长已登录','当前选择G1，另有可管理的启用公会G2'],[...open,'查看G1的标记'],'G1显示“当前公会”');
   add('其他公会选择入口',['公会长已登录','当前选择G1，另有可管理的启用公会G2'],[...open,'查看G2的操作入口'],'G2显示选择入口');
  }
  if(t.includes('选择公会 -> 更新当前公会'))add('选择后切换当前公会',['公会长已登录','当前选择G1，另有可管理的启用公会G2'],[...open,'选择G2','查看首页公会ID'],'首页当前公会ID为G2',['G1名称GuildOne，G2名称GuildTwo；两者公会ID不同'],{type:'业务流程',state:{共同业务对象:'公会长当前管理公会',来源状态:'选择G1',触发动作:'选择可管理的启用公会G2',执行角色:'公会长',操作端:'公会App',目标状态:'选择G2',观察端:['公会App']}});
  if(f==='名称 / 用户 ID'&&t.includes('当前登录公会长')){
   add('当前公会长名称',['公会长已登录'],[...open,'查看账号名称'],'账号名称为ChiefAlpha',['当前登录公会长ID1001、昵称ChiefAlpha；G1名称GuildOne']);
   add('当前公会长ID',['公会长已登录'],[...open,'查看账号ID'],'账号ID为1001',['当前登录公会长ID1001；当前公会ID2001，避免把公会ID当作账号ID']);
  }
 }
 if(key==='guild-home.html'){
  if(f==='通知标记'&&t==='仅平台系统公告未读时显示'){
   add('未读系统公告显示红点',[login,'存在一条未读平台系统公告'],[...open,'查看通知标记'],'通知入口显示未读标记');
   add('无未读公告不显示红点',[login,'全部平台系统公告已读，仍有待处理入会申请'],[...open,'查看通知标记'],'通知入口不显示未读标记');
  }
  if(f==='入会申请 / 退会申请角标'&&t==='0 时隐藏，超过 99 显示 99+')for(const kind of ['入会','退会'])for(const [n,result]of [[0,`${kind}申请入口不显示角标`],[99,`${kind}申请角标为99`],[100,`${kind}申请角标为99+`]])add(`${kind}角标数量${n}`,[login,`当前公会${kind}待处理申请为${n}条`],[...open,`查看${kind}申请角标`],result,[`${kind==='入会'?'待公会初审':'待公会处理'}申请数量${n}条，其他阶段申请不计入该角标`]);
  if(f==='入会申请 / 退会申请角标'&&t.includes('进入列表不清零'))for(const kind of ['入会','退会'])add(`查看${kind}列表不清角标`,[login,`当前${kind}待处理申请为2条`],[...open,`点击${kind}申请`,'返回首页',`查看${kind}申请角标`],`${kind}申请角标仍为2`);
  if(f==='直播中'&&t.includes('去重主播数'))add('直播中按当前主播去重',[login,'当前公会只有H1、H2两名主播'],[...open,'查看直播中人数'],'直播中人数为1人',['H1当前直播中且有一条更早已结束场次；H2当前未直播，只有历史直播记录']);
  if(f==='达成有效天'&&t.includes('满 3 小时'))add('有效天三小时边界',[login,'当前公会仅有本组主播'],[...open,'查看达成有效天人数'],'达成有效天人数为2人',['H1当日累计179分钟，H2当日180分钟，H3当日181分钟；均有真实有效直播记录且不是运营账号']);
 }
 const join=key.startsWith('guild-join'),leave=key.startsWith('guild-leave');
 if((join||leave)&&key.endsWith('review.html')){
  if(f==='状态 Tab / 数量'&&t.includes('展示审核中'))for(const status of ['审核中','已通过','已驳回','已失效'])add(`${status}列表筛选`,[login,'当前公会每个状态各有一笔申请'],[...open,`选择${status}`,'查看申请列表'],`列表仅显示状态为${status}的申请`,['四笔申请分别属于不同申请人U1、U2、U3、U4；无其他申请']);
  if(join&&f==='状态'&&t==='审核中包含待公会审核和平台审核中')add('审核中包含两个处理阶段',[login,'当前公会有公会初审中A1、平台审核中A2、已驳回A3'],[...open,'选择审核中','查看申请列表'],'申请集合仅为A1、A2',['A1申请人ID1001、A2为1002、A3为1003']);
 }
 if(key==='guild-join-review-detail.html'){
  const detail=[login,'目标为当前公会的入会申请A1，申请人U1(ID1001)'];
  if(f==='申请公会'&&t==='本次申请目标公会名称')add('申请目标公会名称',detail,[...open,'查看申请公会'],'申请公会显示GuildOne',['A1申请目标G1名称GuildOne；U1历史驳回申请的目标G2名称GuildOld']);
  if(f==='姓名'&&t.includes('区别于账号昵称'))add('实名与昵称区分',detail,[...open,'查看姓名'],'姓名显示TestPerson',['U1账号昵称Alpha，A1提交实名TestPerson']);
  if(f==='电话'&&t==='申请人提交的联系电话')add('联系电话使用申请材料',detail,[...open,'查看电话'],'电话对应+62 81234567890',['A1提交电话国家区号+62、本地号81234567890；U1账号绑定号码不同']);
  if(f==='节点时间'&&t==='未发生不显示')add('未发生的审核不显示时间',[...detail,'A1仍待公会初审，尚未平台审核'],[...open,'查看平台审核节点时间'],'平台审核节点不显示完成时间');
  if(t==='通过 -> 二次确认 -> 提交平台终审'){
   add('公会初审通过进入平台审核',[...detail,'A1处于待公会审核'],[...open,'点击通过','点击确认通过','查看平台审核节点'],'平台审核节点状态为审核中',[],{type:'业务流程',proof:extraction.规则.filter(x=>x.页面[0]===key&&x.条款.includes('自动进入平台审核')).flatMap(x=>x.来源),state:{共同业务对象:'入会申请A1',来源状态:'待公会审核',触发动作:'公会长确认初审通过',执行角色:'公会长',操作端:'公会App',目标状态:'平台审核中',观察端:['公会App','用户App','管理后台']}});
   add('通过前显示二次确认',[...detail,'A1处于待公会审核'],[...open,'点击通过','查看确认弹窗'],'显示通过确认弹窗');
  }
  if(t==='驳回 -> 填写可选理由 -> 结束申请')for(const reason of ['', '材料信息不一致'])add(reason?'填写理由驳回':'不填理由可驳回',[...detail,'A1处于待公会审核'],[...open,'点击驳回',reason?`输入驳回理由“${reason}”`:'清空驳回理由','点击确认驳回','查看公会审核节点'],'公会审核节点状态为已驳回',[],{type:'业务流程'});
  if(t==='已处理的旧单公会审核结果只读')for(const status of ['已通过','已驳回'])add(`${status}旧单不可再审核`,[...detail,`A1的公会初审已${status==='已通过'?'通过':'驳回'}`],[...open,'查看公会审核操作区域'],'不显示可执行的通过或驳回入口');
 }
 if(key==='guild-leave-review-detail.html'){
  const pre=[login,'当前公会主播H1(ID1001)有一笔退会申请L1'];
  if(f==='退会原因'&&t==='主播提交的退会原因')add('退会原因采用申请内容',pre,[...open,'查看退会原因'],'退会原因显示“个人时间安排调整”',['L1由H1提交，退会原因个人时间安排调整']);
  if(f==='失效原因 / 时间'&&t.includes('主播已被公会移除'))add('移除后显示失效原因',[...pre,'L1待审核期间H1已被公会移除'],[...open,'查看失效原因'],'失效原因显示“主播已被公会移除”');
  if(f==='驳回理由'&&t.includes('未填显示'))add('退会驳回空理由占位',[...pre,'L1已被驳回且未填写理由'],[...open,'查看驳回理由'],'驳回理由显示“未填写”');
  if(t==='已处理记录只读')for(const status of ['已通过','已驳回','已失效'])add(`${status}退会申请只读`,[...pre,`L1状态为${status}`],[...open,'查看审核操作区域'],'不显示可执行的通过或驳回入口');
 }
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/guild',author,script)));
