import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',index=JSON.parse(await fs.readFile(`${family}/user/mainbasis-page-index.json`));
await fs.access(`${family}/user/test-fixtures/P1.jpg`);
function author(r,page){
 if(r.规则标识!=='BR-A7739DFC845D0F')return [];
 const out=[],base=['普通用户U1(ID1001)本人账号正常，已在2026年10月12日10:00提交注销申请；当前2026年10月13日10:00，仍在七日冷静期内，原金币99；原Google有效授权后，当前显示本次冷静期弹窗','U1提交申请前已保存的资料与关系可供核对；本条期间没有昵称、头像、生日、社交、绑定、密码或其他数据的并发变更'];
 const add=(point,observe,pre,steps,result,extra=[])=>out.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:[observe,'views/auth-login-register/deletion-cooling.html',...extra],入口:index.页面[observe].file,入口证据:currentPageEvidence([observe,'profile.html','views/auth-login-register/deletion-cooling.html','auth-login-register.html',...extra]),验证子项:point,场景:`验证取消注销后${point}`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:['点击本次冷静期弹窗取消注销按钮',...steps],预期结果:[result]}});
 for(const [field,value,result]of [['生日','2000年1月1日','本人生日期间仍对应2000年1月1日'],['性别','女','本人性别仍为女'],['签名','原签名甲','本人签名仍为“原签名甲”']])add(`保留本人原${field}`,'profile-edit.html',[`U1注销申请前已保存${field}为${value}；本次仅查看原有资料`],['进入U1本人我的页','点击编辑资料入口',`查看本人${field}字段`],result);
 add('保留本人原生效头像','profile.html',['U1注销申请前原生效头像为本轮user/test-fixtures/P1.jpg，已完成风控并成功保存，无待审核的新头像'],['进入U1本人我的页','查看本人当前头像'],'本人头像仍为原本轮P1.jpg');
 add('保留本人原关注关系','my-following.html',['U1注销申请前本人有效关注列表只有U3(ID2003，AlphaFollow)，U3账号仍正常；U1与U3不存在黑名单关系'],['进入U1本人我的页','点击查看我的关注入口','查看当前本人关注账号集合'],'本人关注账号集合仍仅为AlphaFollow');
 add('保留本人原粉丝关系','follower-list.html',['U1注销申请前本人粉丝只有U4(ID2004，AlphaFan)，U4账号仍正常且未取消关注U1；U1与U4不存在黑名单关系'],['进入U1本人我的页','点击查看粉丝列表入口','查看当前本人粉丝账号集合'],'本人粉丝账号集合仍仅为AlphaFan');
 add('保留本人原黑名单关系','blacklist-management.html',['U1注销申请前本人黑名单只有U5(ID2005，AlphaBlocked)，本条期间没有解除拉黑操作'],['进入U1本人我的页','点击黑名单入口','查看当前本人黑名单账号集合'],'本人黑名单账号集合仍仅为AlphaBlocked');
 for(const phone of [true,false])add(`保留原${phone?'手机号':'邮箱'}密码登录凭据`,'profile.html',['U1注销申请前已绑定手机号+6281234567890、邮箱alpha.cancel@example.test，已设置有效密码Cancel1234!；绑定和密码当前可用，本条认证服务正常'],['进入U1本人我的页','点击设置入口','点击退出登录','点击二次确认退出登录按钮','勾选当前用户协议及隐私政策',...(phone?['点击使用手机号入口','点击密码登录Tab','输入U1原手机号81234567890，使用当前印度尼西亚区号+62']:['点击邮箱登录入口','输入U1原邮箱alpha.cancel@example.test']),'输入U1原密码Cancel1234!','点击登录按钮','进入本人我的页','查看本人用户ID'],'本人用户ID仍为1001',[phone?'auth-phone-login.html':'auth-email-login.html','settings.html']);
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-cancel-deletion-original-profile-and-relations.mjs`)));
