import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.规则标识!=='BR-CABEA6107FAE99')return [];
 return ['手机号','邮箱'].map(contact=>({执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,入口证据:currentPageEvidence(['settings.html','account-password-set.html']),验证子项:`仅绑定${contact}验证后可设置密码`,场景:`验证本人只绑定${contact}时可完成密码设置`,用例类型:'业务流程',用例契约:{前置条件:['普通用户U1本人通过已绑定Google第三方身份正常登录，当前在本人设置页，尚未设置登录密码；账号正常、无注销申请或并发联系方式及密码变更',contact==='手机号'?'U1仅绑定本人手机号+60123456789，邮箱未绑定':'U1仅绑定本人邮箱qa001@example.test，手机号未绑定',`本次验证码服务为当前已绑定${contact}提供验证码534621，有效且未使用；新密码New1234!符合8-20位及至少两类字符要求`],操作步骤:['点击设置密码入口',`点击${contact}验证方式`,'点击获取验证码按钮','输入本次有效验证码534621','输入新密码New1234!','输入确认密码New1234!','点击完成按钮','查看返回的本人设置页登录密码状态'],预期结果:['本人设置页登录密码状态为已设置']}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-single-bound-contact-password-settings.mjs`)));
