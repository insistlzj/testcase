import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='admin-system-role.html'||r.条款!=='启停 -> 确认影响账号后执行')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='admin-system-role.html'&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 return ['启用','停用'].flatMap(before=>['确认','取消','关闭'].map(action=>{
 const after=before==='启用'?'停用':'启用',point=`后台角色R1从${before}切换${after}后${action}的状态`;
 return {执行角色:'内置超级管理员S1本人',目标端:'管理后台',页面:['admin-system-role.html'],入口:index.页面['admin-system-role.html'].file,验证子项:point,场景:`验证${point}`,用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:[`内置超级管理员S1本人已使用有效后台会话；自定义角色R1(ID4001，名称测试审核角色甲)当前${before}，不是内置角色；普通账号A2(ID3001)、A3(ID3002)绑定R1，其他账号不绑定R1；没有并发角色或账号绑定变更；本条只验证角色状态，不以状态结果证明关联账号权限已生效`],操作步骤:['进入后台角色列表','点击重置按钮','输入角色名称测试审核角色甲','点击查询按钮',`点击R1角色状态开关使其${after}`,'查看确认弹窗中当前影响账号的信息',action==='关闭'?'点击角色状态变更弹窗关闭按钮':`点击角色状态变更${action}按钮`,'点击重置按钮','输入角色名称测试审核角色甲','点击查询按钮','查看R1(ID4001)角色状态'],预期结果:[`R1角色状态为${action==='确认'?after:before}`]}};
 }));
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-role-status-confirm-cancel.mjs`)}));
