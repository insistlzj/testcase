import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction){
 if(page.endName!=='管理后台'||r.页面[0]!=='admin-user-list.html')return [];
 const base=['平台管理员P1已登录并具备用户列表查看权限；普通用户U1(ID1001，AlphaUser)账号正常；当前列表无其他状态、财富或日期过滤条件','订单、流水和统计服务正常，全部已结算记录已同步；样本只有本条列明的记录，不存在并发充值、退款、返奖或消费；U2(ID1002)的其他交易不属于U1'];
 const proof=[...currentPageEvidence(['admin-user-list.html']),...extraction.规则.filter(x=>x.条款==='- 统一使用美元显示并结算').flatMap(x=>x.来源)];
 const out=[],add=(point,records,field,result)=>out.push({执行角色:'平台管理员P1',目标端:'管理后台',页面:r.页面,入口:page.file,入口证据:proof,验证子项:point,场景:`验证U1${field}的实际业务统计口径`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...records],操作步骤:['进入用户列表','清空用户ID搜索框','输入用户ID1001','点击查询按钮',`查看U1行的${field}`],预期结果:[result]}});
 if(r.规则标识==='BR-CAA130F070238B'){
  add('U1累计充值只合计两笔支付成功实付',['U1充值订单R1支付成功、实付2.00美元，R2支付成功、实付3.50美元，均没有退款；R3支付失败、拟支付10美元但实际未收款，R4支付中、拟支付20美元尚未收款；U2另有成功订单R5实付99美元'],'累计充值','U1累计充值金额为5.50美元');
  add('U1无成功充值时累计实付为零',['U1只有支付失败的R1和支付中的R2，均没有实际收款或到账；U2有成功充值订单R3实付99美元；U1没有任何其他支付成功充值订单'],'累计充值','U1累计充值金额为0美元');
 }
 if(r.规则标识==='BR-643E47D405C420'){
  add('U1累计消费按四类实际扣减减幸运返奖',['U1已有四笔成功真实金币消费：普通礼物R1扣减30金币、定制礼物R2扣减50金币、门票R3扣减20金币、幸运礼物R4扣减10金币；R4全部开奖已结束、实际返奖合计5金币且结算已完成；这些金额是本条已准备记录，不声明礼物默认价格或返奖概率'],'累计消费','U1累计消费为105金币');
  add('U1幸运返奖超过礼物扣减时降低累计消费',['U1已有普通礼物成功消费R1扣减30金币及幸运礼物成功消费R2扣减10金币；R2全部开奖已结束、实际返奖合计20金币且结算已完成；U1没有其他消费或返奖，不涉及未确认的钱包分录数量或结算时点'],'累计消费','U1累计消费为20金币');
 }
 if(r.规则标识==='BR-67CE9567E1EE44'){
  add('U1失败消费的拟金额不加入累计',['U1普通礼物成功消费R1实际扣减30金币；另有送礼请求F1对应拟消费70金币但最终失败，实际扣减0金币，没有成功赠送或返奖；本条失败记录不假定存在用户金币扣减流水'],'累计消费','U1累计消费仍为30金币');
  add('U1撤销消费的拟金额不加入累计',['U1普通礼物成功消费R1实际扣减30金币；另有交易请求C1对应拟消费40金币但最终撤销，实际净扣减0金币，没有成功赠送或返奖；本条撤销交易不是已成功礼物的退款，不准备不存在的礼物退款入口'],'累计消费','U1累计消费仍为30金币');
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-user-recharge-and-consumption-totals.mjs`)));
