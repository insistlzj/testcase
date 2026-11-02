import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],k=r.页面[0],t=r.条款;if(k!=='views/my-decoration/purchase-confirm.html')return out;
 const pre=['执行角色为普通用户U1本人，正常登录且不是运营账号；商城P1为有效上架、允许购买的永久头像框，单价100金币，U1尚未获得','U1当前真实金币余额100，已打开P1购买确认弹窗；没有其他收支、商品状态或持有状态变更'];
 const proof=(key,re)=>extraction.规则.filter(x=>x.页面[0]===key&&re.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,key,extraPre,steps,result,extra={})=>out.push({执行角色:'普通用户',目标端:'用户App',页面:[key],入口:index.页面[key].file,用例契约:{前置条件:[...pre,...extraPre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证装扮购买确认中${point}的业务结果`,用例类型:'业务流程',入口证据:[...proof('my-decoration.html',/已拥有|去佩戴|已获得/),...proof('profile.html',/可用金币|金币资产/)],...extra});
 if(t==='普通用户取消 -> 关闭弹窗且不购买'){
  add('取消装扮购买关闭确认弹窗','my-decoration.html',[],['点击购买确认弹窗的取消按钮','查看购买确认弹窗'],'购买确认弹窗已关闭');
  add('取消装扮购买不新增持有道具','my-decoration.html',[],['点击购买确认弹窗的取消按钮','点击已拥有入口','点击头像框分类','查看本人已拥有头像框列表'],'本人已拥有头像框列表不包含P1');
 }
 if(t==='购买 -> 再次校验商品状态、真实金币余额和持有状态，校验通过后扣款并加入已拥有'){
  add('成功购买扣减本次道具价格','profile.html',['测试配合本次购买校验通过并返回成功，扣款在点击购买后执行'],['点击购买确认弹窗的购买按钮','点击继续购买按钮','进入本人我的页面','查看真实金币余额'],'真实金币余额计算结果为100-100=0金币',{计算:{公式:'购买后余额 = 购买前余额 - 本次道具价格',数据范围:'U1本次单件P1成功购买且无其他收支',结果单位:'金币',证据:[0],变量:[{名称:'B',数值:100,单位:'金币',业务含义:'购买前真实余额'},{名称:'P',数值:100,单位:'金币',业务含义:'本次道具价格'}],表达式:{运算:'-',参数:[{变量:'B'},{变量:'P'}]},最终值:0}});
  add('成功购买新增本人道具持有','my-decoration.html',['测试配合本次购买校验通过并返回成功，点击购买前尚未获得P1'],['点击购买确认弹窗的购买按钮','点击去佩戴按钮','查看本人已拥有头像框列表'],'本人已拥有头像框列表包含P1',{状态转换:{共同业务对象:'普通用户道具持有权',来源状态:'尚未拥有P1',触发动作:'金币购买P1成功',执行角色:'普通用户',操作端:'用户App',目标状态:'已拥有P1',观察端:['用户App']}});
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-decoration-ownership-results.mjs`)}));
