import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-user-detail.html'||r.条款!=='充值退款扣回原订单全部到账金币，但不撤销已完成消费')return [];
 const out=[],action='使原充值订单P1的全额退款处理成功完成',base=['平台管理员A1已登录且有用户查询与详情访问权限，当前已打开普通用户U1(ID9901)详情','U1原余额0，唯一支付成功充值订单P1到账基础金币80和赠送金币20，共100金币；随后唯一普通礼物订单C1已成功扣减80真实金币，当前余额20；没有其他充值、返奖、奖励、消费、退款或并发变更',`外部配合测试工具${action}；仅退款P1一次，本条重新查询前第三方退款结果、金币扣回及记录同步均完成；管理员在本条只查询，没有退款操作按钮`];
 const proof=extraction.规则.filter(x=>x.页面[0]==='admin-user-detail.html'&&['金币余额','消费流水'].includes(x.字段)||x.页面[0]==='admin-user-list.html'&&x.字段==='累计消费').flatMap(x=>x.来源),list=['点击返回用户列表入口','点击重置按钮','输入用户ID9901','点击查询按钮'],detail=[...list,'点击用户9901的详情入口'];
 const external={角色:'测试工具',端:'测试工具',动作:action,时点:'本条重新查询前，退款、金币扣回与记录同步完成',共同对象:'U1充值订单P1及真实金币账户',证据:[0]};
 const add=(point,steps,result,extra={})=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证原充值订单退款后${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:base,操作步骤:steps,预期结果:[result]},入口证据:proof,外部配合:[external],...extra});
 add('退款扣回基础及赠送全部金币',[...detail,'查看用户9901的金币余额'],'U1金币余额计算结果为20-(80+20)=-80金币',{计算:{公式:'退款后余额 = 退款前余额 - 原订单基础金币 - 原订单赠送金币',数据范围:'唯一充值订单P1和U1真实金币账户',结果单位:'金币',证据:[0],变量:[{名称:'B',数值:20,单位:'金币',业务含义:'退款前余额'},{名称:'R',数值:80,单位:'金币',业务含义:'P1基础到账金币'},{名称:'G',数值:20,单位:'金币',业务含义:'P1赠送到账金币'}],表达式:{运算:'-',参数:[{变量:'B'},{运算:'+',参数:[{变量:'R'},{变量:'G'}]}]},最终值:-80}});
 add('退款保留原完成消费流水',[...detail,'点击消费流水Tab','查看订单C1'],'消费流水仍包含已成功扣减80金币的普通礼物订单C1');
 add('退款不撤销原累计消费',[...list,'查看用户9901的累计消费'],'U1累计消费仍为80金币',{页面:['admin-user-list.html']});
 return out;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-refund-retains-completed-consumption.mjs`)}));
