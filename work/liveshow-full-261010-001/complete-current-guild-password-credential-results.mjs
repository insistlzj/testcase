import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-guild-password-credential-results.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,ex,index){
 const proof=currentPageEvidence(['guild-password.html','guild-settings.html','guild-login.html','guild-switch.html']);
 const pre=['公会长C1(ID4001)本人已登录公会App，管理启用公会G1(ID3001)，登录账号Chief123，当前有效密码Old1234!；账号自身启用，唯一设备会话有效，没有并发密码修改、平台重置或其他设备登录',
 '密码更新、退出和登录服务正常，当前应用中文；测试环境不自动填充或自动提交任何密码，每次登录使用本条明确指定凭据；新密码New1234!满足长度及字符类别且不同于当前密码'];
 const make=(point,steps,result)=>({执行角色:'公会长C1本人',目标端:'公会App',页面:['guild-password.html'],入口:index.页面['guild-password.html'].file,入口证据:proof,验证子项:point,场景:'验证实际密码更新或必填校验后的账号凭据',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 const login=(password)=>['进入账号设置页','点击退出登录入口','点击二次确认退出登录按钮','在公会登录页输入账号Chief123','输入密码'+password,'点击登录按钮','查看登录结果'];
 const fill=(old,newp)=>['进入公会修改密码页',old?'输入当前密码'+old:'清空当前密码输入框',newp?'输入新密码'+newp:'清空新密码输入框','输入确认新密码'+(newp||'New1234!'),'点击确认修改按钮'];
 if(r.来源.some(e=>e.位置==='MainBasis统一需求文档.md:8774')&&r.条款.includes('校验成功后更新密码'))return [
  make('公会有效修改后新凭据实际登录成功',[...fill('Old1234!','New1234!'),...login('New1234!')],'进入选择公会页'),
  make('公会有效修改后旧凭据实际登录被拒绝',[...fill('Old1234!','New1234!'),...login('Old1234!')],'提示“账号或密码错误”')];
 if(r.规则标识==='BR-003C17FF1ECC4E')return [make('公会当前密码空值不更新有效凭据',[...fill('','New1234!'),...login('Old1234!')],'进入选择公会页')];
 if(r.规则标识==='BR-DC2EF4E5A059EF')return [make('公会新密码空值不更新有效凭据',[...fill('Old1234!',''),...login('Old1234!')],'进入选择公会页')];
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(family+'/guild',author,script)));
