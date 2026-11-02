import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='用户App'||r.页面[0]!=='customer-service.html')return [];
 const base=['普通用户U1(ID1001)账号正常且已登录；客户联系方式查询服务正常，当前运营已生效的官方WhatsApp号码为+6281234567890，客服邮箱support@example.com；剪贴板权限可用','系统剪贴板已准备旧文本OldText，用于排除沿用旧复制结果；操作期间配置不变，不发起WhatsApp聊天或邮件发送'];
 const out=[],add=(point,pre,steps,result)=>out.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['profile.html','customer-service.html']),验证子项:point,场景:'验证实际官方客服联系信息的展示及复制',用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-F11259821BD925')for(const [field,value]of [['WhatsApp','+6281234567890'],['官方客服邮箱','support@example.com']]){
  add(`复制${field}得到当前配置内容`,base,['进入联系客服页面',`点击${field}复制入口`,'使用测试设备剪贴板读取工具查看本次复制文本'],`剪贴板文本为“${value}”`);
  add(`复制${field}显示已复制提示`,base,['进入联系客服页面',`点击${field}复制入口`,'查看本次操作提示'],'提示“已复制”');
 }
 if(r.规则标识==='BR-71028989D3986A')for(const [field,value,old]of [['WhatsApp','+6289876543210','+6281234567890'],['官方客服邮箱','help@example.com','support@example.com']])add(`客服配置更新后${field}采用新值`,['普通用户U1(ID1001)当前正常登录，已查看过旧客服配置，旧值为WhatsApp +6281234567890和邮箱support@example.com',`本条测试配置服务已提供运营正式生效的新${field}值“${value}”，旧值“${old}”已被替代；应用取得新配置且查询已同步，接口服务正常；不假定运营后台存在配置按钮或固定推送时延`],['点击客服页面返回按钮','重新进入联系客服页面',`查看${field}展示值`],`${field}显示“${value}”`);
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-customer-service-copy-and-current-values.mjs`)));
