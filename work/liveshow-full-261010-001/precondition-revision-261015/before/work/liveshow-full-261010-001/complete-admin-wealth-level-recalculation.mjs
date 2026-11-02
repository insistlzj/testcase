import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='admin-level-config.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['admin-level-config.html','admin-user-list.html','admin-user-detail.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const base=['具有运营配置及用户管理权限的平台管理员A1本人已登录；普通用户U1(ID1001，昵称AlphaLevel)真实金币成功送礼贡献累计150，来自50金币普通礼物和100金币定制礼物，不含失败、撤销或运营账号虚拟金币；无充值成长值、其他消费成长值或并发贡献变化，初始财富等级为2，当前真实金币余额30',
 '财富等级当前整组只有1、2、3级，已保存门槛0、100、200，各行已有有效JPG勋章图；本条只修改3级门槛，其他类型、门槛和图片不修改，配置保存及等级重算服务正常'];
 const make=(point,steps,result,target)=>({执行角色:'有运营配置及用户管理权限的平台管理员A1本人',目标端:'管理后台',页面:[target],入口:index.页面[target].file,验证子项:point,场景:'验证已有财富等级随有效门槛保存重算及原余额保留',用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:base,操作步骤:steps,预期结果:[result]}});
 const save=n=>['进入等级配置页','点击财富等级Tab','清空3级金币门槛输入框',`输入3级金币门槛${n}`,'点击保存按钮'];
 if(['已有门槛修改并保存后，立即按新配置重算对应类型的已有等级','累计值大于或等于门槛即达标，同时满足多档时取最高等级，允许一次跨越多级'].includes(r.条款))return [149,150,151].map(n=>make(`财富已有贡献150重算三级门槛${n}`,[...save(n),'进入用户列表','点击重置按钮','输入用户ID1001','点击查询按钮','查看U1(ID1001)财富等级'],`U1财富等级为${n<=150?3:2}`,'admin-user-list.html'));
 if(r.条款==='每行配置一个等级对应的金币门槛及图片（粉丝等级为灯牌图，其余为勋章图），此处配置不直接增加收益、送礼贡献或钱包金币')return [make('财富门槛重算不增加用户真实余额',[...save(150),'进入用户列表','点击重置按钮','输入用户ID1001','点击查询按钮','点击U1(ID1001)详情入口','查看U1真实金币余额'],'U1真实金币余额仍为30','admin-user-detail.html')];
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-wealth-level-recalculation.mjs`)}));
