import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.规则标识!=='BR-67BE6AB2FC605C'||page.endName!=='用户App')return [];
 const proof=key=>extraction.规则.filter(x=>x.页面[0]===key).flatMap(x=>x.来源),out=[];
 for(const amount of [-1,-100]){
  const pre=[`普通用户U1(ID1001)账号正常且已登录；当前真实金币余额${amount}金币，余额查询正常且已同步，没有并发收支；U1不是运营账号`];
  out.push({执行角色:'普通观众U1本人',目标端:'用户App',页面:['views/live-room/ticket-room-restricted.html'],入口:index.页面['views/live-room/ticket-room-restricted.html'].file,入口证据:[...currentPageEvidence(['live-room.html','views/live-room/ticket-room-restricted.html']),...proof('views/live-room/ticket-room-restricted.html')],验证子项:`负余额${amount}购票进入充值入口`,场景:'验证负真实金币余额不能购买门票',用例类型:'异常用例',用例契约:{前置条件:[...pre,'主播H1当前门票场次S1正在直播，实际已启用票价20金币；U1尚未购票，无账号封禁、双方拉黑或本场踢出等更高优先级限制；本条仅尝试购票，不发起充值支付'],操作步骤:['进入H1当前门票直播场次S1','点击购票确认按钮','查看余额不足后的入口'],预期结果:['打开充值入口']}});
  out.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:['views/my-decoration/insufficient.html'],入口:index.页面['views/my-decoration/insufficient.html'].file,入口证据:[...currentPageEvidence(['my-decoration.html','views/my-decoration/insufficient.html']),...proof('my-decoration.html'),...proof('views/my-decoration/insufficient.html')],验证子项:`负余额${amount}购买装扮仅有取消及充值按钮`,场景:'验证负真实金币余额不能进入装扮购买确认',用例类型:'异常用例',用例契约:{前置条件:[...pre,'头像框P1名称Frame甲已上架且允许购买，金币价格20，当前在可佩戴期限内；U1尚未持有P1；商城服务正常，本条不发起充值支付'],操作步骤:['进入本人我的装扮页面','点击装扮商城Tab','点击头像框分类','点击Frame甲商品','查看弹窗操作按钮'],预期结果:['弹窗操作按钮仅为“取消”和“去充值”']}});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-negative-wallet-ticket-and-decoration.mjs`)));
