import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-password.html')return [];
 const out=[],base=['公会长A1本人正常登录公会App，登录账号Chief123，当前有效密码Old1234!，当前管理启用公会G1；A1账号未停用且仅在本设备使用','没有并发密码修改或其他设备登录；本条服务正常，账号设置及公会登录入口可用'];
 const proofs=extraction.规则.filter(x=>x.页面[0]==='guild-password.html'||['guild-settings.html','guild-login.html'].includes(x.页面[0])&&/二次确认|清除会话|登录校验通过|账号或密码错误|平台创建/.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'公会长',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证公会长修改本人密码时${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},入口证据:proofs,...extra});
 const fill=(old,pwd,confirm=pwd)=>['进入公会修改密码页面',old===null?'清空当前密码输入框':`输入当前密码${old}`,pwd===null?'清空新密码输入框':`输入新密码${pwd}`,confirm===null?'清空确认新密码输入框':`输入确认新密码${confirm}`,'点击确认修改按钮'];
 const logout=['点击返回账号设置入口','点击退出登录按钮','在退出确认弹窗点击退出登录按钮','输入公会登录账号Chief123'];
 if(r.条款==='新密码不符合格式 -> 保留输入并提示密码规则')for(const [label,pwd] of [['七位','Ab12345'],['二十一位','Ab1234567890123456789'],['仅数字','12345678'],['仅字母','abcdefgh'],['仅符号','!!!!!!!!']])add(`公会新密码${label}提示格式规则`,[],[...fill('Old1234!',pwd),'查看密码校验提示'],'显示新密码格式规则提示');
 if(r.条款==='校验成功后更新密码并返回账号设置'){
  for(const [label,pwd] of [['八位字母数字','Ab123456'],['二十位字母数字','Ab123456789012345678'],['字母符号','Abcdef!!'],['数字符号','123456!!']])add(`公会${label}新密码可修改`,[],[...fill('Old1234!',pwd),'查看提交后的页面'],'返回账号设置页面');
  add('公会修改后的新密码可登录',[],[...fill('Old1234!','New1234!'),'点击退出登录按钮','在退出确认弹窗点击退出登录按钮','输入公会登录账号Chief123','输入公会登录密码New1234!','点击登录按钮','查看登录后的页面'],'进入选择公会页面',{页面:['guild-login.html'],入口:index.页面['guild-login.html'].file});
  add('公会修改后的旧密码不能登录',[],[...fill('Old1234!','New1234!'),'点击退出登录按钮','在退出确认弹窗点击退出登录按钮','输入公会登录账号Chief123','输入公会登录密码Old1234!','点击登录按钮','查看登录错误提示'],'显示“账号或密码错误”',{页面:['guild-login.html'],入口:index.页面['guild-login.html'].file});
 }
 if(r.条款==='必填，必须与当前密码一致')add('公会当前密码为空不更新密码',[],[...fill(null,'New1234!'),...logout,'输入公会登录密码Old1234!','点击登录按钮','查看登录后的页面'],'进入选择公会页面',{页面:['guild-login.html'],入口:index.页面['guild-login.html'].file});
 if(r.条款==='必填，8-20 位，至少包含字母、数字、符号中的 2 种，且不能与当前密码相同')add('公会新密码为空不更新密码',[],[...fill('Old1234!',null,null),...logout,'输入公会登录密码Old1234!','点击登录按钮','查看登录后的页面'],'进入选择公会页面',{页面:['guild-login.html'],入口:index.页面['guild-login.html'].file});
 if(r.条款==='必填，必须与新密码一致')for(const [label,confirmation] of [['为空',null],['不一致','Other123!']])add(`公会确认新密码${label}不更新密码`,[],[...fill('Old1234!','New1234!',confirmation),...logout,'输入公会登录密码Old1234!','点击登录按钮','查看登录后的页面'],'进入选择公会页面',{页面:['guild-login.html'],入口:index.页面['guild-login.html'].file});
 if(r.条款==='当前密码错误 -> 保留输入并提示“当前密码错误”')add('公会旧密码错误后保留新密码两项',[],[...fill('Wrong123!','New1234!'),'输入当前密码Old1234!','点击确认修改按钮','查看提交后的页面'],'返回账号设置页面');
 if(r.条款==='请求失败 -> 保留输入并提示“保存失败”')add('公会修改失败不重填可重试', ['测试服务配合本条首次保存请求返回失败且未更新密码；收到失败提示后第二次保存请求恢复正常，不刷新页面'],[...fill('Old1234!','New1234!'),'查看保存失败提示','点击确认修改按钮','查看第二次提交后的页面'],'返回账号设置页面');
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-password-input-and-effective-results.mjs`)}));
