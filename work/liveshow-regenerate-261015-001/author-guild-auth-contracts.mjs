import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';
const family='work/liveshow-regenerate-261015-001',script=family+'/author-guild-auth-contracts.mjs';
function author(r,page,extraction){if(r.页面[0]!=='guild-login.html')return[];const items=[],t=r.条款,proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&x.规则标识!==r.规则标识).flatMap(x=>x.来源);
const add=(point,pre,steps,result,data=[],state)=>items.push(currentDesign(r,page,{point,pre,steps,result,data,state,proof,priority:'P1',priorityReason:'身份或会话校验决定能否访问公会业务，错误放行会越权',type:'业务流程',review:`已逐条核对公会登录当前规则“${t}”及同页登录动作与反馈。${point}以真实测试账号及其管理关系构造输入，只观察本端明确结果；双设备用现成两台设备实际登录，不伪造受控故障能力。`}));
const good=['公会长账号C1已启用，可管理启用公会G1'],data=['C1有效密码Aa123456!；C1没有其他登录设备'];const login=['进入公会登录页','输入账号C1','输入密码Aa123456!','点击登录'];
if(t==='一期仅公会长可登录公会端'||t==='使用平台创建的公会长账号')add('启用公会长通过登录校验',good,login,'进入选择公会页',data);
if(t==='运营账号不能登录公会端')add('运营身份拒绝登录',['运营账号O1已启用且密码正确'],['进入公会登录页','输入运营账号O1及正确密码','点击登录'],'保持在公会登录页',[]);
if(t==='一期仅公会长可登录公会端')add('普通主播身份拒绝登录',['主播账号H1已启用且密码正确'],['进入公会登录页','输入主播账号H1及正确密码','点击登录'],'保持在公会登录页',[]);
if(t==='公会长账号自身被停用后不可登录'||t.startsWith('账号已停用 ->')){add('停用公会长不能进入', ['公会长账号C1已停用，密码正确且G1启用'],login,'保持在公会登录页',data);add('停用账号反馈明确原因',['公会长账号C1已停用，密码正确且G1启用'],login,'提示“账号已停用”',data);}
if(t.startsWith('公会停用仅撤销')){add('仍有可管理公会允许登录',['公会长C1已启用，G1停用且G2启用','C1对G1、G2原本均有管理关系'],login,'进入选择公会页',data);add('没有可管理公会拒绝登录',['公会长C1已启用，仅管理G1且G1停用'],login,'保持在公会登录页',data);}
if(t==='新设备登录成功后，旧设备会话立即失效'||t==='公会长账号仅支持单设备登录')add('新设备登录使旧会话失效',[...good,'C1已在设备A登录，设备B未登录'],['在设备B进入公会登录页','输入账号C1及正确密码','点击登录','在设备A刷新公会首页'],'设备A提示“账号已在其他设备登录”',['设备A和B为两台可用测试设备，密码Aa123456!'],{共同业务对象:'公会长C1的设备A会话',来源状态:'有效',触发动作:'设备B成功登录同一公会长账号',执行角色:'公会长',操作端:'公会App',目标状态:'失效',观察端:['公会App']});
if(t==='新设备登录失败不影响旧设备现有会话')add('新设备失败保留旧会话',[...good,'C1已在设备A登录，设备B未登录'],['在设备B进入公会登录页','输入账号C1及错误密码Wrong123!','点击登录','在设备A刷新公会首页'],'设备A仍显示公会首页',['C1正确密码Aa123456!，没有其他会话撤销事件']);
if(t.startsWith('账号或密码错误 ->')||t==='错误时统一提示账号或密码错误')for(const [kind,account,password,setup]of [['密码错误','C1','Wrong123!','C1已启用且正确密码Aa123456!'],['账号不存在','MissingC9','Aa123456!','系统中不存在账号MissingC9']])add(`${kind}采用统一反馈`,[setup],['进入公会登录页',`输入账号${account}`,`输入密码${password}`,'点击登录'],'提示“账号或密码错误”');
if(t.startsWith('旧设备检测到'))add('旧设备失效有原因提示',[...good,'C1已在设备B成功登录，设备A仍停留在原公会首页'],['在设备A刷新公会首页'],'提示“账号已在其他设备登录”');
if(t.startsWith('确认后清除本地会话')){add('确认失效提示返回登录',[...good,'设备A正显示“账号已在其他设备登录”提示'],['在设备A点击确认'],'返回公会登录页');add('确认后受保护入口需重登',[...good,'设备A正显示“账号已在其他设备登录”提示'],['在设备A点击确认','重新打开设备A原公会首页入口'],'保持在公会登录页');}
if(r.模型.类型==='密码格式约束'){
for(const [label,password]of [['7位','Ab1234!'],['22位','Ab1234567890123456789!'],['仅字母','abcdefgh'],['仅数字','12345678'],['仅符号','!!!!!!!!']])add(`密码${label}不能登录`,['已启用公会长C1仅管理启用公会G1'],['进入公会登录页','输入账号C1',`输入密码${password}`,'点击登录'],'提示“账号或密码错误”',['C1有效密码Aa123456!']);
for(const [label,password]of [['8位字母数字','Ab123456'],['20位字母符号','Abcdefghijklmnopqrs!'],['数字符号','1234567!']])add(`合法${label}可以登录`,['已启用公会长C1仅管理启用公会G1',`C1当前密码为${password}`],['进入公会登录页','输入账号C1',`输入密码${password}`,'点击登录'],'进入选择公会页');}
return items;}
console.log(JSON.stringify(await publishSourceContracts(family+'/guild',author,script)));
