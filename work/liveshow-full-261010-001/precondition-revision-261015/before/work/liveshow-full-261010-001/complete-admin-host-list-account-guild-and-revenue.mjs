import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.页面[0]!=='admin-host-list.html')return [];
 const out=[],pre=['平台管理员A1本人正常登录并具备主播列表查询权限；H1(ID1001，AlphaHost)已认证通过，当前G1(ID3001，公会甲)关系有效，账号正常，平台与公会直播开关均开启，数据已同步，无并发审核、关系或资产变更；H2(ID1002)是另一主播，不能混入H1记录'];
 const steps=['进入主播列表','点击重置按钮','输入主播ID1001','点击查询按钮'];
 const add=(point,extra,actions,result,replace=false)=>out.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-host-list.html'],入口:page.file,入口证据:currentPageEvidence(['admin-host-list.html']),验证子项:point,场景:'验证当前主播行的账号状态关系与金币收益',用例类型:'逻辑校验',用例契约:{前置条件:replace?extra:[...pre,...extra],操作步骤:[...steps,...actions],预期结果:[result]}});
 if(r.规则标识==='BR-BAEC077B65FCA9')add('转会后主播列表公会取当前G2',['A1本人已登录并具备主播列表查看权限；H1(ID1001，AlphaHost)已认证通过且账号正常，原G1关系已结束，当前G2(ID3002，公会乙)关系有效；平台及公会有效，数据已同步，无并发关系变更'],['查看H1所属公会'],'H1所属公会为当前公会乙G2',true);
 if(r.规则标识==='BR-126BD40EAF20A2')for(const status of ['正常','封禁'])for(const p of ['开启','关闭'])for(const g of ['开启','关闭'])add(`账号${status}平台${p}公会${g}不改账号状态`,[`A1本人已登录并具备主播列表查看权限；H1(ID1001，AlphaHost)已认证通过，G1关系有效；H1账号当前${status}，平台直播开关${p}，公会直播开关${g}，公会管理权限未锁定；这些开关值不等于最终可开播权限，本条只核对账号状态；数据已同步，没有并发处置`],['查看H1账号状态'],`H1账号状态为${status}`,true);
 if(r.规则标识==='BR-E50D1ED33A56CE')for(const [type,amount]of [['普通礼物',100],['定制礼物',20],['门票',50]])add(`主播列表${type}成功消费计入收益`,[`H1仅有本条一笔非运营账号${type}成功实际支付${amount}金币，全部记录已结算，无其他消费、收益或虚拟金币；H2另有999金币收益，不属于H1`],['查看H1金币收益'],`H1金币收益为${amount}金币`);
 if(r.规则标识==='BR-8EC5FA6FDAF55E')add('主播列表幸运收益不减返奖',['H1仅有非运营账号幸运礼物成功送出价值1000金币，赠送时收益比例1%，返奖900金币；没有其他收益或消费，全部统计已完成'],['查看H1金币收益'],'H1金币收益为10金币');
 if(r.规则标识==='BR-FC5ECE282B5A0A')add('主播列表运营虚拟消费不增加收益',['H1仅有非运营账号成功普通礼物实际支付100金币和运营账号虚拟赠礼500金币；无其他收益，全部统计已完成'],['查看H1金币收益'],'H1金币收益仍为100金币');
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-host-list-account-guild-and-revenue.mjs`)));
