import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const key=r.页面[0];if(!['admin-system-account.html','admin-system-account-detail.html','admin-system-role.html'].includes(key))return [];
 const proof=extraction.规则.filter(x=>['admin-system-account.html','admin-system-account-detail.html','admin-system-role.html','admin-system-role-detail.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const base=['执行角色为内置超级管理员S1本人，当前有效后台会话可操作系统配置；服务正常，没有并发创建、改名、角色或状态修改'];
 const make=(point,pre,steps,result,target=key)=>({执行角色:'内置超级管理员S1本人',目标端:'管理后台',页面:[target],入口:index.页面[target].file,验证子项:point,场景:`验证后台系统配置的${point}`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(key==='admin-system-account-detail.html'&&r.字段==='账号 ID'&&r.条款==='新建系统生成，编辑只读')return [make('已创建后台A2账号ID不可编辑',['普通后台账号A2(ID3001，登录名qa3001)已创建，不是内置超级管理员'],['进入后台账号列表','点击A2(ID3001)编辑入口','查看账号ID字段的可编辑状态'],'账号ID字段只读')];
 if(key==='admin-system-account-detail.html'&&r.条款==='超级管理员内置账号的账号、角色和状态不可修改')return [['登录账号','账号'],['所属角色','角色'],['账号状态','状态']].map(([label,field])=>make(`内置后台账号${field}只读`,['当前对象为系统内置超级管理员账号S1，处于启用状态'],['进入内置超级管理员S1账号详情',`查看${label}的可编辑状态`],`${label}不可修改`));
 if(key==='admin-system-account.html'&&r.字段==='账号 ID'&&r.条款==='系统生成，全局唯一')return [make('两个新后台账号生成不同ID',['启用自定义角色R1已存在并允许绑定；全平台没有登录名NavSys123或NavSys456；本条分别创建姓名系统测试甲、系统测试乙，初始密码均Valid123!'],['进入后台账号列表','点击新建入口','输入后台账号NavSys123','输入姓名系统测试甲','选择启用角色R1','输入初始密码Valid123!','点击保存按钮','返回后台账号列表','点击新建入口','输入后台账号NavSys456','输入姓名系统测试乙','选择启用角色R1','输入初始密码Valid123!','点击保存按钮','在后台账号列表定位NavSys123和NavSys456','查看两条新账号的账号ID'],'NavSys123与NavSys456的账号ID不同')];
 if(key==='admin-system-role.html'&&r.字段==='角色 ID'&&r.条款==='系统生成，全局唯一')return [make('两个新后台角色生成不同ID',['全平台没有角色名称标识测试甲或标识测试乙；从当前菜单权限树选取一个可勾选叶子菜单并记录为L1；两个新角色均使用本条相同L1权限'],['进入角色列表','点击新建入口','输入角色名称标识测试甲','勾选叶子菜单L1','点击保存按钮','返回角色列表','点击新建入口','输入角色名称标识测试乙','勾选叶子菜单L1','点击保存按钮','在角色列表定位标识测试甲和标识测试乙','查看两条新角色的角色ID'],'标识测试甲与标识测试乙的角色ID不同')];
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-system-identifiers-and-builtin-readonly.mjs`)}));
