import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='account-password-change.html'||r.条款!=='当前密码错误、新密码不符合规则、新密码与当前密码相同或两次新密码不一致 -> 保留输入并提示对应错误')return [];
 return [
 ['当前密码错误对应提示','Wrong1234!','New1234!','New1234!','当前密码验证错误的提示'],
 ['新密码纯数字对应规则提示','Old1234!','12345678','12345678','新密码不符合复杂度要求的提示'],
 ['新旧密码相同对应提示','Old1234!','Old1234!','Old1234!','新密码不能与当前密码相同的提示'],
 ['两次新密码不一致对应提示','Old1234!','New1234!','New5678!','两次新密码不一致的提示']
 ].map(([point,old,value,confirm,result])=>({执行角色:'普通用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证用户修改登录密码时${point}能说明实际输入错误`,用例类型:'异常用例',用例契约:{前置条件:['普通用户U1本人正常登录，已设置有效密码Old1234!，具有修改本人密码入口；当前无并发密码变更','当前语言中文，密码校验服务及网络正常；本条只触发指定输入错误，不触发服务异常'],操作步骤:['进入修改密码页',`输入当前密码${old}`,`输入新密码${value}`,`输入确认新密码${confirm}`,'点击保存按钮','查看校验错误提示'],预期结果:[`显示${result}`]}}));
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-password-change-error-prompts.mjs`)}));
