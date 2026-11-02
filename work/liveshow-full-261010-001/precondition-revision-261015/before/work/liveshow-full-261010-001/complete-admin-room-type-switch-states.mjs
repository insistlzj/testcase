import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='admin-feature-switch.html'||r.条款!=='切换开关 -> 立即更新房型状态')return [];
 return ['门票房','密码房'].flatMap(type=>['开启','关闭'].map(to=>({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:`${to}${type}更新后台当前状态`,场景:`验证后台${type}开关${to}后的当前状态`,用例类型:'逻辑校验',用例契约:{前置条件:[`平台管理员A1正常登录并具备直播房型配置权限，当前${type}功能${to==='开启'?'关闭':'开启'}，另一房型开关保持原状态；无其他管理员并发配置`],操作步骤:['进入直播房型配置页',`${to}${type}开关`,`查看${type}当前状态`],预期结果:[`后台${type}当前状态为${to}`]}})));
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-room-type-switch-states.mjs`)}));
