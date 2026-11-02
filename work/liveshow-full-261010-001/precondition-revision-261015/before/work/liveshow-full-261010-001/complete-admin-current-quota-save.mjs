import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001',pageName='admin-operation-guild-controls.html';
function author(r,page,extraction,index){
 if(r.页面[0]!==pageName||r.字段!=='单账号月度额度'||r.条款!=='单个运营账号自然月累计可获虚拟金币上限'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>x.页面[0]===pageName&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 return [10,40,60,150].map(limit=>({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:[pageName],入口:page.file,验证子项:`G1单账号额度100改${limit}后保存配置`,场景:'验证平台保存新月度额度后重新读取本公会配置',用例类型:'业务流程',入口证据:proof,
 用例契约:{前置条件:['平台管理员A1本人已使用有效会话且有运营账号公会额度配置权限；启用公会G1(ID7001)及O1(ID1001)存在，当前没有并发配置修改、发放或消费',
  '当前业务自然月为2026年10月；原单账号月度额度100，公会月度额度200；O1本月已成功发放20、余额40；G1本月累计已发放150，其中O1为20、其他账号130；额度保存与查询服务正常'],
  操作步骤:['进入后台运营账号公会管理权限与额度页','输入公会ID7001','点击查询按钮','点击G1配置额度入口',`输入单账号月度额度${limit}`,'查看公会月度额度保持200','点击保存按钮','刷新G1查询结果','点击G1配置额度入口','查看已保存单账号月度额度'],预期结果:[`G1已保存单账号月度额度为${limit}虚拟金币`]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-current-quota-save.mjs`)));
