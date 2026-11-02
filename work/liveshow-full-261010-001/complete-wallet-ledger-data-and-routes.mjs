import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='balance-detail.html')return [];
 const out=[],base=['普通用户U1(ID1001)本人正常登录；账单数据已成功入账且本条期间没有新增流水或修改订单'],add=(point,pre,steps,result,extra={})=>out.push({执行角色:'普通用户本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证本人金币流水${point}的结果`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 if(r.条款==='金币充值、任务奖励、邀请奖励、幸运礼物返奖、赠送普通礼物、赠送定制礼物、赠送幸运礼物、购买门票、购买道具、充值退款')for(const type of r.条款.split('、'))add(`本人${type}流水类型`,[`U1仅有金币流水T1(ID10001)，由一笔已成功完成的${type}业务生成；其订单关联与金币变动有效，没有其他流水`],['进入余额明细页','查看T1变动类型'],`T1变动类型为${type}`);
 if(r.条款==='正数表示余额增加，负数表示余额减少'){
  add('金币增加流水显示正数',['U1仅有已成功入账任务奖励流水T1(ID10001)，奖励10金币'],['进入余额明细页','查看T1变动金币'],'T1变动金币为正10金币');
  add('金币扣减流水显示负数',['U1仅有已成功赠送普通礼物生成的流水T1(ID10001)，实际扣减10金币'],['进入余额明细页','查看T1变动金币'],'T1变动金币为负10金币');
 }
 if(r.条款==='数据范围：当前登录账号的金币流水')add('金币流水不混入其他账号',['U1仅有任务奖励流水T1(ID10001)，U2(ID1002)仅有任务奖励流水T2(ID10002)；两条均已入账且当前列表没有筛选排除'],['进入余额明细页','查看金币流水列表'],'金币流水列表仅包含U1的T1');
 if(r.条款==='扣减类流水排在上方，增加类流水排在下方')add('金币扣减分组优先于增加',['U1仅有扣减流水T1(ID10001，普通礼物10金币，10/10/2026 10.00)和增加流水T2(ID10002，任务奖励20金币，12/10/2026 10.00)；日期不同用于区分分组优先和全局时间排序'],['进入余额明细页','查看两条流水的上下顺序'],'金币流水从上到下为T1、T2');
 if(r.条款==='同一组内按发生时间倒序，时间相同按流水 ID 从大到小'){
  for(const kind of ['扣减','增加']){
   const business=kind==='扣减'?'成功普通礼物扣减':'已入账任务奖励';
   add(`${kind}流水同时间按ID倒序`,[`U1仅有同一${kind}组的T1(ID10001)、T2(ID10002)、T3(ID10003)，三条均为${business}10金币，发生时间均为12/10/2026 10.00`],['进入余额明细页',`查看${kind}组流水顺序`],`${kind}组流水从上到下为T3、T2、T1`);
   add(`${kind}流水先按发生时间倒序`,[`U1仅有同一${kind}组的T1(ID10003，12/10/2026 09.00)、T2(ID10002，12/10/2026 10.00)、T3(ID10001，12/10/2026 11.00)，三条均为${business}10金币，ID顺序与时间相反`],['进入余额明细页',`查看${kind}组流水顺序`],`${kind}组流水从上到下为T3、T2、T1`);
  }
 }
 if(r.条款==='点击流水 -> 按类型进入充值、奖励、礼物、门票或道具详情'){
  const routes=[['金币充值','order-income-detail.html'],['充值退款','order-income-detail.html'],['任务奖励','reward-detail.html'],['邀请奖励','reward-detail.html'],['赠送普通礼物','order-expense-detail.html'],['赠送定制礼物','order-expense-detail.html'],['赠送幸运礼物','order-expense-detail.html'],['幸运礼物返奖','order-expense-detail.html'],['购买门票','ticket-order-detail.html'],['购买道具','prop-order-detail.html']];
  for(const [type,key]of routes)add(`${type}流水进入对应明细`,[`U1金币流水T1(ID10001)关联已成功完成的${type}业务O1，另有同类型O2对应T2(ID10002)；两笔记录各自有效，本条点击T1`],['进入余额明细页','点击T1流水','查看当前明细页面'],`当前页面为${index.页面[key].name}`,{页面:[key],入口:index.页面[key].file,入口证据:extraction.规则.filter(x=>x.页面[0]===key).slice(0,1).flatMap(x=>x.来源)});
 }
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-wallet-ledger-data-and-routes.mjs`)}));
