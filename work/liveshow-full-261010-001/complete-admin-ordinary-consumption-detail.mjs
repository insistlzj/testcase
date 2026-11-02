import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-consumption-order-detail.html')return [];
 const out=[],base=['平台管理员A1正常登录且具备消费订单查看权限；普通用户U1(ID1001)的消费订单均已成功，收款主播H1(ID2001)、消费发生时所属公会G1(ID3001)、直播场次S1(ID4001)，房间号9001与场次ID不同','准备普通礼物订单C01，赠送时快照名称鲜花甲、单价10金币、数量3；定制礼物订单C02快照名称定制甲、单价20金币、数量2；门票订单C03快照名称门票甲、单价30金币、数量1；无退款或并发记录变更'];
 const entry=extraction.规则.filter(x=>x.页面[0]==='admin-consumption-order.html'&&/只读订单|消费类型/.test(x.条款)).flatMap(x=>x.来源);
 const steps=id=>['进入消费订单列表',`输入消费订单号${id}`,'点击查询按钮',`点击订单${id}的详情入口`];
 const add=(point,pre,s,result,extra={})=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证管理员查看已完成消费订单时${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:s,预期结果:[result]},入口证据:entry,...extra});
 if(r.条款==='取消费发生时商品快照')for(const [field,value] of [['商品名称','鲜花甲'],['数量','3'],['单价','10金币']])add(`消费详情${field}采用原快照`,['鲜花甲商品当前配置已更名为鲜花乙且单价改为99金币，C01历史订单快照不变'],[...steps('C01'),`查看商品${field}`],`${field}为${value}`);
 if(r.条款==='普通、定制、门票按单价 × 数量')for(const [kind,id,price,num] of [['普通礼物','C01',10,3],['定制礼物','C02',20,2],['门票','C03',30,1]])add(`${kind}详情扣减按单价数量`,[],[...steps(id),'查看扣减金币'],`扣减金币计算结果为${price}*${num}=${price*num}金币`,{计算:{公式:'扣减金币=单价*数量',数据范围:`成功消费订单${id}`,结果单位:'金币',证据:[0],变量:[{名称:'P',数值:price,单位:'金币/份',业务含义:'消费发生时单价'},{名称:'N',数值:num,单位:'份',业务含义:'成功购买或赠送数量'}],表达式:{运算:'*',参数:[{变量:'P'},{变量:'N'}]},最终值:price*num}});
 if(r.条款==='普通、定制、门票 = 扣减金币')for(const [kind,id,result] of [['普通礼物','C01',30],['定制礼物','C02',40],['门票','C03',30]])add(`${kind}详情主播收益等于扣减`,[],[...steps(id),'查看主播收益'],`主播收益为${result}金币`);
 if(r.条款==='主播、公会和直播场次 ID')for(const [field,id] of [['主播ID',2001],['公会ID',3001],['直播场次ID',4001]])add(`消费去向${field}对应原消费`,[],[...steps('C01'),'点击消费去向按钮',`查看${field}`],`${field}为${id}`);
 if(r.条款==='消费订单只读且不可退款'){
  add('消费订单详情字段只读',[],[...steps('C01'),'查看订单字段的编辑能力'],'消费订单字段不可编辑');
  add('消费订单详情没有退款操作',[],[...steps('C01'),'查看订单的可用操作'],'消费订单详情没有退款操作入口');
 }
 if(r.条款==='不得执行消费退款')add('消费详情不可发起消费退款',[],[...steps('C01'),'查看订单的可用操作'],'消费订单详情没有退款操作入口');
 return out;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-ordinary-consumption-detail.mjs`)}));
