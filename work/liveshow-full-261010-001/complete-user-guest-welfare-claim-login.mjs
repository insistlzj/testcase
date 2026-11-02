import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.规则标识!=='BR-F6CEE93E794967')return [];
 return ['观看直播','送出礼物','分享直播间'].map(kind=>({执行角色:'未登录游客本人',目标端:'用户App',页面:['auth-login-register.html'],入口:index.页面['auth-login-register.html'].file,入口证据:currentPageEvidence(['welfare-center.html','auth-login-register.html']),验证子项:`游客${kind}领奖进入登录`,场景:'验证未登录游客在福利页发起领奖时的登录要求',用例类型:'业务流程',用例契约:{前置条件:['本机没有已登录账号或有效登录会话，当前身份为未登录游客','后台开启观看直播、送出礼物及分享直播间三个任务，福利页存在本条任务奖励入口；认证与页面服务正常，本次不执行登录'],操作步骤:['进入福利中心',`点击${kind}任务奖励入口`,'查看当前页面'],预期结果:['当前进入登录与注册页']}}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-guest-welfare-claim-login.mjs`)}));
