import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='views/auth-login-register/deletion-cooling.html'||r.条款!=='点击暂不取消 -> 关闭弹窗并停留登录与注册页')return [];
 const pre=['执行角色为申请注销的普通账号U1本人，测试时钟为2026-10-13 10:00，注销申请提交于2026-10-12 10:00，截止时间为2026-10-19 10:00；当前处于七日冷静期，尚未取消注销，账号没有封禁或其他设备会话','U1刚使用本人有效登录凭据通过验证，当前登录与注册页面显示取消注销弹窗，尚未进入首页'];
 return [['冷静期暂不取消关闭弹窗','当前取消注销弹窗已关闭'],['冷静期暂不取消停留登录页','当前页面仍为登录与注册页']].map(([point,result])=>({执行角色:'注销冷静期普通账号U1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['点击暂不取消按钮','查看当前页面及弹窗'],预期结果:[result]}}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-cooling-defer-paths.mjs`)}));
