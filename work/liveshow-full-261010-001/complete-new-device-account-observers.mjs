import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',states=JSON.parse(await fs.readFile(`${family}/reviewed-state-transitions.json`)).状态转换;
for(const end of ['user','guild']){
 function author(r,page,extraction,index){
  const user=end==='user';if(r.规则标识!==(user?'BR-92F5C7976FCCEA':'BR-87757744A4EBF1'))return [];
  const observe=user?'profile.html':'guild-switch.html',state=states.find(s=>s.状态转换标识===(user?'ST-A1F4932B3056FF89':'ST-513AAE88B7882416'));
  const pre=user?['U1(ID1001，Alpha)是已存在的正常普通用户，绑定本人手机号+60123456789，密码Old1234!，不处于封禁或注销冷静期','U1在设备D1已登录用户App，设备D2未登录；由U1本人在两设备操作；两设备网络、登录和资料查询服务正常，无第三设备登录、主动退出或账号资料变化']:['A1(ID1001，AlphaOwner)为平台创建且启用的公会长，登录账号Chief123、密码Old1234!，管理启用公会G1(ID3001，AlphaGuild)','A1在设备D1已登录公会App，设备D2未登录；两设备网络与登录服务正常，无第三设备登录、公会停用、账号停用或资料变更'];
  const steps=user?['在设备D2进入手机号登录页面','在设备D2点击使用密码登录按钮','在设备D2点击选择国家或地区区号入口','在设备D2选择马来西亚+60','在设备D2输入手机号123456789','在设备D2输入密码Old1234!','在设备D2勾选用户协议和隐私政策','在设备D2点击继续按钮','在设备D2进入本人我的页面','在设备D2查看用户ID']:['在设备D2进入公会登录页面','在设备D2输入登录账号Chief123','在设备D2输入密码Old1234!','在设备D2点击登录按钮','在设备D2查看选择公会页面的当前公会长ID'];
  return [{执行角色:user?'普通用户':'公会长',目标端:user?'用户App':'公会App',页面:[observe],入口:index.页面[observe].file,入口证据:currentPageEvidence(user?['profile.html','auth-login-register.html','auth-phone-login.html','auth-country-select.html']:['guild-login.html','guild-switch.html']),验证子项:user?'D2成功登录后显示本人用户ID':'D2成功登录后显示本人公会长ID',场景:'验证同一账号在新设备建立本人登录会话',用例类型:'业务流程',状态转换标识:state.状态转换标识,状态转换:Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,state[k]])),用例契约:{前置条件:pre,操作步骤:steps,预期结果:[user?'设备D2本人我的页面用户ID为1001':'设备D2选择公会页面当前公会长ID为1001']}}];
 }
 console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-new-device-account-observers.mjs`)}));
}
