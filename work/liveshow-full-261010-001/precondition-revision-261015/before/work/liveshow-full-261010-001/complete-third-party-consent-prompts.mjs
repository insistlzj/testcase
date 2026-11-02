import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.规则标识!=='BR-05D8517612289A'||page.endName!=='用户App')return [];
 return [['Google','使用 Google 账号'],['Facebook','Facebook 登录'],['Apple ID','Apple 登录'],['TikTok','TikTok 登录']].map(([platform,control])=>({执行角色:'待登录普通用户U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['auth-login-register.html']),验证子项:`${platform}未同意协议显示同意提示`,场景:'验证第三方登录前未同意当前协议的明确提示',用例类型:'异常用例',用例契约:{前置条件:[`当前设备为${platform==='Apple ID'?'iOS':'支持该第三方入口的平台'}，App语言为中文；未建立登录会话，当前版本用户协议和隐私政策复选框未勾选；界面及协议查询正常，无并发授权`],操作步骤:['进入登录与注册页面',`点击${control}入口`,'查看协议校验提示'],预期结果:['提示先同意《用户协议》和《隐私政策》']}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-third-party-consent-prompts.mjs`)));
