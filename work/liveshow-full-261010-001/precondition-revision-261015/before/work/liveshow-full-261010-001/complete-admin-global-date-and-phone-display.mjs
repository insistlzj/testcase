import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 const line=r.来源[0]?.位置.split(':').at(-1);if(!['14590','14592'].includes(line))return [];
 const proof=extraction.规则.filter(x=>['admin-user-list.html','admin-user-detail.html'].includes(x.页面[0])&&!x.来源.some(e=>e.证据类型==='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const add=(point,pre,steps,result)=>items.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-user-detail.html'],入口:index.页面['admin-user-detail.html'].file,入口证据:proof,验证子项:point,场景:'验证后台已登记用户资料字段采用全局显示口径',用例类型:'功能需求',说明:'当前原文明确为管理后台全局显示规则；实际观察位置为用户详情，来源扫描的末页上下文不作为本用例操作入口；本端其他字段未以此用例声明全部覆盖',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 const base=['A1为正常登录且可查看用户资料的平台管理员；U1(ID1001，Alpha)是已注册正常普通用户，U2(ID1002，Beta)为另一用户；详情与用户数据服务正常，无资料更新；测试环境业务时间为2027-01-14，以下日期均已发生'];
 if(line==='14590')for(const [value,display] of [['2026-12-08 14:30','8/12/2026 14.30'],['2027-01-13 23:59','13/1/2027 23.59'],['2026-02-01 14:30','1/2/2026 14.30']])add(`注册日期${value}按后台日月年展示`,[...base,`U1首次注册时间为${value}，按后台业务时间准备；U2注册时间为2026-10-13 18:40；未把本机地区格式作为预期`],['进入U1(ID1001，Alpha)用户详情','查看基础资料中的注册时间'],`U1注册时间显示为${display}`);
 if(line==='14592')add('后台U1手机号完整显示不脱敏',[...base,'U1已绑定手机号+6281234567890，U2手机号+6289876543210；该用户详情手机号没有明确的脱敏例外要求'],['进入U1(ID1001，Alpha)用户详情','查看基础资料中的手机号'],'U1手机号完整显示为+6281234567890');
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-global-date-and-phone-display.mjs`)));
