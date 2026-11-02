import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-settings.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const base=['公会长A1本人使用当前有效会话登录公会G1(ID7001)，公会长昵称为公会长甲；公会及公会长账号均有效；服务正常，本条没有并发账号、会话或公会变更'];
 const proof=extraction.规则.filter(x=>['guild-settings.html','guild-login.html','guild-home.html','guild-operation-accounts.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const make=(point,steps,result,target,pre=[])=>({执行角色:'公会长A1本人',目标端:'公会App',页面:[target],入口:index.页面[target].file,验证子项:point,场景:'验证当前公会账号会话及本会运营账号搜索范围',用例类型:'功能需求',入口证据:proof,用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 if(r.页面[0]==='guild-settings.html'&&['二次确认后清除会话并返回登录页','退出登录 -> 二次确认 -> 清除会话并返回登录页'].includes(r.条款))return [make('公会长确认退出返回登录页',['进入公会设置页','点击退出登录入口','点击确认弹窗退出登录按钮','查看当前页面'],'当前页面为公会登录页','guild-login.html'),make('公会长取消退出保留原账号',['进入公会设置页','点击退出登录入口','点击退出登录确认弹窗取消按钮','查看设置页公会长名称'],'当前公会长名称为公会长甲','guild-settings.html'),make('公会长取消退出保留管理公会',['进入公会设置页','点击退出登录入口','点击退出登录确认弹窗取消按钮','查看设置页公会ID'],'当前管理公会ID为7001','guild-settings.html')];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-logout-and-operation-search.mjs`)}));
