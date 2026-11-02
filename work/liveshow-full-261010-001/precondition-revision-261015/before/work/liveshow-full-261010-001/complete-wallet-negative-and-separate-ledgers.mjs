import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='balance-detail.html')return [];
 const out=[],base=['普通用户U1(ID1001)本人正常登录，当前查看本人的金币账号；本条没有并发收支、自动充值或其他人改变本条对象'],add=(point,pre,steps,result,extra={})=>out.push({执行角色:'普通用户本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证本人金币账务${point}的结果`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 if(r.条款==='余额可为负，负余额时不可消费，后续充值先抵扣负值'){
  const key='live-room.html',proof=extraction.规则.filter(x=>/views\/live-room\/gift/.test(x.页面[0])&&/余额|赠送|普通|定制|幸运/.test(x.条款)).flatMap(x=>x.来源);
  for(const amount of [-1,-100])for(const type of ['普通','定制','幸运'])add(`负余额${amount}不能送${type}礼物`,[`U1可用真实金币余额为${amount}；U1已进入H1有效普通房S1并打开礼物面板，无封禁、拉黑、踢出或送礼限制；${type}礼物L1(ID10001)单价10金币，上架未过期且可选数量1；本条不进行充值`],[`选择${type}礼物L1`,'选择赠送数量1','点击赠送按钮','关闭本次余额不足打开的充值视图','查看礼物面板当前金币余额'],`当前金币余额仍为${amount}`,{页面:[key],入口:index.页面[key].file,入口证据:proof});
 }
 if(r.条款==='幸运礼物购买和返奖分别生成流水'){
  const pre=['U1已完成一笔幸运礼物L1成功赠送与开奖，礼物价值10金币，返奖5金币，购买扣减与返奖均已结算；本条赠送前没有金币流水且不存在其他账务变化'];
  add('幸运赠送与返奖分别生成两条',pre,['进入余额明细页','查看当前金币流水数量'],'当前金币流水数量为2条');
  add('幸运购买流水记录独立扣减',pre,['进入余额明细页','查看赠送幸运礼物流水的变动金币'],'赠送幸运礼物流水的变动金币为负10金币');
  add('幸运返奖流水记录独立增加',pre,['进入余额明细页','查看幸运礼物返奖流水的变动金币'],'幸运礼物返奖流水的变动金币为正5金币');
 }
 if(r.条款==='充值订单主动或被动退款以独立金币扣减流水体现')for(const way of ['主动','被动']){
  const pre=[`U1充值订单RC1已支付成功并到账100金币，已有原充值增加流水T1(ID10001)；该订单随后已完成${way}退款并成功扣回100金币，原订单和退款各自有效；U1没有其他流水，退款操作已在外部完成，本条用户端只查看`];
  add(`${way}退款追加独立扣减流水`,pre,['进入余额明细页','查看当前金币流水数量'],'当前金币流水数量为2条');
  add(`${way}退款不改原充值流水`,pre,['进入余额明细页','查看原充值流水T1变动金币'],'原充值流水T1仍为正100金币');
  add(`${way}退款流水显示扣回金币`,pre,['进入余额明细页','查看充值退款流水的变动金币'],'充值退款流水的变动金币为负100金币');
 }
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-wallet-negative-and-separate-ledgers.mjs`)}));
