import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='admin-host-list.html'||r.条款!=='最终权限 = 账号可用且公会有效且认证通过且平台开启且公会开启')return [];
 return [
 ['所有资格与双重权限有效','正常','开启','开启','开启'],
 ['封禁账号阻止最终开播权限','封禁','开启','开启','关闭'],
 ['平台关闭阻止最终开播权限','正常','关闭','开启','关闭'],
 ['公会关闭阻止最终开播权限','正常','开启','关闭','关闭']
 ].map(([point,status,platform,guild,result])=>({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证主播H1最终开播权限在${point}条件下的计算`,用例类型:'逻辑校验',用例契约:{前置条件:['平台管理员A1已登录且具有主播列表查询权限，主播及权限数据已同步','主播H1的ID1001，认证已通过且当前与公会G1关系有效；当前未开播，没有并发权限或账号变更',`H1账号状态为${status}，平台直播权限${platform}，公会直播权限${guild}；本条公会有效指H1当前有效关系，不将公会运营启停状态误当成退出关系`],操作步骤:['进入主播列表','点击重置','在主播筛选中输入ID1001','账号状态与开播权限筛选均选择全部状态','点击查询','查看H1最终开播权限'],预期结果:[`H1最终开播权限为${result}`]}}));
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-host-permission-conjunction.mjs`)}));
