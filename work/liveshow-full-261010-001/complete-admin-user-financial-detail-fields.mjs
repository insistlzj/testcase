import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='管理后台'||r.页面[0]!=='admin-user-detail.html')return [];
 const base=['平台管理员P1已登录，具备用户列表、详情和流水查看权限；U1(ID1001，AlphaUser)账号正常，查询与流水服务正常且已同步，无并发记录变更','另有U2(ID1002，BetaUser)的其他充值和消费记录，用于排除非目标用户；本条只核对U1既有记录，不执行充值、退款或消费'];
 const open=tab=>['进入用户列表','清空用户ID搜索框','输入用户ID1001','点击查询按钮','点击U1行的详情入口',`点击${tab}Tab`];
 const out=[],add=(point,pre,steps,result)=>out.push({执行角色:'平台管理员P1',目标端:'管理后台',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['admin-user-list.html','admin-user-detail.html']),验证子项:point,场景:'验证单用户详情所选真实流水的业务字段',用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-831CC5A0DBBB67'){
  const pre=['U1唯一充值流水R1对应订单ID4001，订单支付成功且已到账；基础金币100、赠送金币20，实际支付渠道为Google支付渠道；订单状态为支付成功；U2订单R2(ID4002)与R1不同'];
  for(const [field,result]of [['充值订单','R1对应充值订单ID4001'],['基础金币','R1基础金币为100'],['赠送金币','R1赠送金币为20'],['渠道','R1展示Google支付渠道'],['状态','R1状态为支付成功']])add(`U1充值R1${field}取本订单`,pre,[...open('充值流水'),`查看R1的${field}`],result);
 }
 if(r.规则标识==='BR-BF2033237ECD86'){
  const pre=['U1唯一真实金币消费记录R1：在主播H1(ID2001，AlphaHost)的直播场次S1(ID6001)成功赠送普通礼物Rose(ID7001)，数量3件，采用单价10金币，实际扣减30金币；记录已成功结算','另有U2给主播H2(ID2002，BetaHost)的场次S2(ID6002)赠送其他礼物的记录R2，用于排除用户、主播、场次和商品混用；U1没有撤销或失败的消费混入本条'];
  for(const [field,result]of [['商品','R1商品对应普通礼物Rose'],['数量','R1赠送数量为3件'],['扣减金币','R1扣减金币为30'],['主播','R1主播信息对应H1(AlphaHost)'],['直播场次','R1直播场次信息对应H1的场次S1']])add(`U1消费R1${field}取本记录`,pre,[...open('消费流水'),`查看R1的${field}`],result);
  add('U1消费R1记录在详情中只读',pre,[...open('消费流水'),'查看R1记录区域的可用操作'],'R1记录区域不提供编辑或修改操作');
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-user-financial-detail-fields.mjs`)));
