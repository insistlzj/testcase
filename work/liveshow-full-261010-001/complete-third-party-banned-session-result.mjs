import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='auth-login-register.html'||r.条款!=='授权成功但账号已封禁 -> 停留本页并 Toast 提示“账号已被封禁”')return [];
 return ['Google','Facebook','Apple ID','TikTok'].map(provider=>({执行角色:'用户',目标端:'用户App',入口:page.file,验证子项:`${provider}封禁授权后停留登录页`,场景:`验证${provider}有效授权不能为封禁账号建立用户App会话`,用例类型:'业务流程',用例契约:{前置条件:['执行者为待登录普通用户，当前未建立用户App登录会话；账号U1(ID1001)已封禁，第三方身份已绑定U1；当前设备支持本条登录入口，已同意当前版本用户协议及隐私政策',`测试配合${provider}服务返回已绑定封禁账号U1的有效授权标识；授权不是取消或失败，U1没有并发解除封禁`],操作步骤:['进入登录与注册页',`点击使用${provider}账号入口`,'查看授权返回后的当前页面'],预期结果:['当前页面仍为登录与注册页']},外部配合:[{角色:provider+'授权服务',端:'第三方授权服务',动作:'第三方服务返回已绑定封禁账号U1的有效授权标识',时点:'点击第三方登录入口后的本次有效授权回调',共同对象:'本次第三方账号标识与Luma Live账号绑定',证据:[0]}],状态转换:{共同业务对象:'用户App登录会话',来源状态:'未建立登录会话，第三方身份绑定的账号已封禁',触发动作:'封禁账号第三方授权成功返回',执行角色:'用户',操作端:'用户App',目标状态:'仍未建立登录会话',观察端:['用户App']}}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-third-party-banned-session-result.mjs`)}));
