import fs from 'node:fs/promises';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/author-settings-session-and-deletion.mjs',check=await runGeneratorPreflight(process.cwd());
const normal='普通测试用户U1已在当前设备登录，账号正常且未申请注销，已记录实际用户ID；无其他设备登录、封禁、改密或并发账号操作';
const credentials='U1已绑定+62实际测试手机号，已记录号码，当前有效密码为Test1234!；设备地区为印度尼西亚，本轮未修改凭证';
const settings=['进入我的','点击设置'];
const logout=[...settings,'点击退出登录','点击退出确认弹窗中的退出'];
const login=['点击使用手机号','点击使用密码登录','输入已记录的U1手机号','输入密码Test1234!','勾选同意当前用户协议和隐私政策','点击继续'];
const cold='普通测试账号U1已通过正常申请进入七日注销冷静期，当前设备未登录；原服务端截止时间T已按当前需求显示格式独立记录，执行期间距离截止仍超过一天，无并发取消、删除或封禁';
const state=(source,action,target)=>({共同业务对象:'测试用户U1的账号及当前设备会话（记录实际用户ID）',来源状态:source,触发动作:action,执行角色:'用户',操作端:'用户App',目标状态:target,观察端:['用户App']});
const logoutState=state('账号正常且当前设备已登录','用户二次确认退出登录','当前设备未登录，账号与资产保留');
const keepState=state('冷静期凭证验证成功且弹窗可操作，未建立常规会话','用户点击暂不取消注销','冷静期未取消，弹窗关闭且未建立常规会话');
const cancelState=state('冷静期凭证验证成功且弹窗可操作，未建立常规会话','用户点击取消注销','待注销状态清除且当前设备正常登录');
const rows=[];const add=(rule,file,description,point,pre,steps,result,st=null,trigger=[])=>rows.push({rule,file,description,point,pre,steps,result,st,trigger});
add('BR-EFCBC994FC8521','auth-login-register.html','验证确认退出后返回登录与注册入口','确认退出后的页面归属',[normal],logout.concat('查看当前页面'),'当前页面为登录与注册页',logoutState,logout);
add('BR-083508D97CB5E2','settings.html','验证取消退出确认后保留当前设置页','退出登录的取消分支',[normal],[...settings,'点击退出登录','点击退出确认弹窗中的取消','查看当前页面'],'当前页面仍为设置页',state('当前设备已登录且退出确认弹窗已打开','用户点击退出确认弹窗中的取消','退出未确认，保留设置页'),['点击退出确认弹窗中的取消']);
add('BR-149816DD49C9D3','profile.html','验证退出后原凭证重新登录仍属于同一账号','退出登录保留账号身份',[normal,credentials],[...logout,...login,'进入我的','查看用户ID'],'用户ID仍为已记录的U1实际ID',logoutState,logout);
add('BR-149816DD49C9D3','profile.html','验证退出后重新登录保留原金币余额','退出登录保留金币资产',[normal,credentials,'U1当前可用金币120，执行期间无充值、消费、退款、奖励、转账或其他余额变更'],[...logout,...login,'进入我的','查看金币余额'],'金币余额仍为120',logoutState,logout);
for(const balance of [99,100])for(const [label,result]of [
 ['余额门槛','注销弹窗包含0≤金币余额<100才可注销的提示'],
 ['社交关系解除','注销弹窗包含最终注销后解除全部社交关系的提示'],
 ['粉丝团解散','注销弹窗包含最终注销后解散创建粉丝团的提示'],
 ['冷静期取消','注销弹窗包含确认注销后七日内可取消的提示']
])add('BR-CFD7F6A4558F95','settings.html',`验证余额${balance}金币的注销弹窗说明${label}`,'注销弹窗的'+label,[normal,`U1当前金币余额为${balance}，期间无余额变更`],[...settings,'点击注销账号',`查看${label}提示`],result);
add('BR-EB1393B8423144','auth-login-register.html','验证注销倒计时结束后提交申请并退出当前会话','注销提交后的页面归属',[normal,'U1当前金币余额50，无并发余额或注销状态变更'],[...settings,'点击注销账号','点击确认注销','查看10秒倒计时结束后的当前页面'],'当前页面为登录与注册页',state('账号正常、未申请注销且当前设备已登录','用户确认注销并让10秒倒计时结束','账号进入七日冷静期且当前设备退出登录'),['点击确认注销','查看10秒倒计时结束后的当前页面']);
add('BR-5C5B2FF908F936','auth-login-register.html','验证冷静期选择暂不取消后关闭操作弹窗','暂不取消的弹窗关闭',[cold,credentials],[...login,'点击暂不取消','查看注销冷静期弹窗'],'注销冷静期弹窗已关闭',keepState,['点击暂不取消']);
add('BR-5C5B2FF908F936','auth-login-register.html','验证暂不取消不会清除待注销状态','暂不取消后的状态保留',[cold,credentials],[...login,'点击暂不取消',...login,'查看注销冷静期弹窗'],'再次显示注销冷静期弹窗',keepState,['点击暂不取消']);
add('BR-5C5B2FF908F936','live-plaza.html','验证在截止前取消注销后恢复正常首页','取消注销恢复登录',[cold,credentials],[...login,'点击取消注销','查看当前页面'],'当前页面为首页',cancelState,['点击取消注销']);
add('BR-5C5B2FF908F936','live-plaza.html','验证取消注销后再次登录不再命中冷静期','取消注销状态持久化',[cold,credentials],[...login,'点击取消注销',...logout,...login,'查看当前页面'],'当前页面为首页',cancelState,['点击取消注销']);
add('BR-AD75231DBA134D','auth-login-register.html','验证冷静期内解封后继续使用原取消截止时间','解封不重置注销截止时间',[credentials,'U1已有待注销申请，原服务端截止时间T已独立记录；随后曾被封禁并由平台正常解封，当前已解封且尚距原T超过一天，未取消或重新申请注销，当前设备未登录'],[...login,'查看注销冷静期弹窗的可取消截止时间'],'可取消截止时间仍为原记录T',state('待注销账号已解封，原七日截止尚未到达','用户使用原有效凭证登录','展示沿用原截止时间的可取消冷静期弹窗'),login);
const review='退出与注销是不同生命周期，确认退出后只检查当前会话页面，原凭证重登录后分别核对账号ID和120金币；不假定支持双设备同时保持有效会话。取消注销的即时首页与重登录后不再命中冷静期分别观察，暂不取消仅关闭弹窗，不清除原待注销状态。所有冷静期测试独立准备原截止T且远离截止边界，不伪造精确服务端时间控制；解封后的截止T采用申请时原记录，不能抄本次弹窗值。注销弹窗提示只证明提示内容，不证明已经删除社交关系或解散粉丝团。倒计时提交仅使用50金币正常测试账号，不执行真实删除；测试用例均未运行。';
console.log(await publishSourceContracts(d,(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{
 const ids=['BR-16DB6BC46F76EE'];if(row.pre.includes(credentials))ids.push('BR-F5B22B2161BDF1','BR-23F6AB7B2A3FE0','BR-EC88414B27DEEB','BR-DF8353B348339B');if(row.file==='profile.html')ids.push(row.point.includes('金币')?'BR-62BA6FC15825B3':'BR-DDCEE2D65BB89F');if(row.st===logoutState)ids.push('BR-149816DD49C9D3','BR-EFCBC994FC8521');if(row.rule==='BR-EB1393B8423144')ids.push('BR-597597FDB1B01F');
 const p=currentDesign(r,index.页面[row.file],{description:row.description,point:row.point,pre:row.pre,steps:row.steps,result:row.result,proof:x.规则.filter(q=>ids.includes(q.规则标识)).flatMap(q=>q.来源),priority:row.st?'P1':'P2',priorityReason:row.st?'账号会话、注销状态及原资产不得被退出或取消流程错误处理':'注销前应明确展示余额门槛、最终影响和取消期限',type:row.st?'业务流程':'功能需求',review,...(row.st?{state:row.st}:{})});p.页面=[row.file];if(row.st){p.状态转换标识='ST-'+fingerprint(row.st).slice(0,16).toUpperCase();p.投影类型='触发动作';p.投影依据={触发操作步骤:row.trigger,结果观察端:['用户App']};}return p;
}),script));
console.log(await refineContracts('user',()=>undefined));await assertGeneratorPreflightCurrent(process.cwd(),check);
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const sp=base+'/'+end+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=root.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
