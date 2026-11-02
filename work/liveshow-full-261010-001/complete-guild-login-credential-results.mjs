import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-login.html'||r.条款!=='账号或密码错误 -> 停留当前页并提示“账号或密码错误”')return [];
 const base=['平台创建且启用的公会长C1登录账号Chief123，正确密码Old1234!；当前未登录，无其他设备会话，账号与公会未停用；登录服务及网络正常','公会端不存在登录账号NoChief123的公会长或管理账号；普通用户账号User123及运营账号Op123不用于本条'];
 return [['不存在账号','NoChief123','Old1234!'],['正确账号错误密码','Chief123','Wrong1234!']].flatMap(([kind,account,password])=>['提示','停留'].map(observe=>({执行角色:'尝试公会长登录的C1本人',目标端:'公会App',入口:page.file,验证子项:`公会${kind}登录${observe}`,场景:`验证公会登录凭据${kind}时的${observe}结果`,用例类型:'逻辑校验',用例契约:{前置条件:base,操作步骤:[`输入登录账号${account}`,`输入密码${password}`,'点击登录按钮',observe==='提示'?'查看本次登录提示':'查看当前页面'],预期结果:[observe==='提示'?'提示“账号或密码错误”':'当前页面仍为公会登录页']}})));
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-login-credential-results.mjs`)}));
