import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page,extraction){
 const key=rule.页面[0],t=rule.条款,items=[];if(!['admin-system-role.html','admin-system-role-detail.html','admin-system-account.html','admin-system-account-detail.html'].includes(key))return items;
 const actorProof=extraction.规则.find(r=>r.页面[0]===key&&r.条款.includes('超级管理员'))?.来源||[];
 const add=(point,pre,steps,result,extra={})=>items.push({执行角色:'超级管理员',目标端:page.endName,入口:page.file,用例契约:{前置条件:['执行角色为内置超级管理员，已正常登录管理后台',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}的${point}`,用例类型:'功能需求',入口证据:actorProof,...extra});
 if(key==='admin-system-role-detail.html'){
  const open=['进入自定义角色R1编辑页'];
  if(t==='角色名称'&&rule.字段==='角色名称')return items;
  if(t==='必填且全局唯一'){
   add('空角色名称禁止保存',['新建自定义角色，至少已选择一个当前叶子菜单权限'],['进入新建角色页面','清空角色名称输入框','点击保存按钮'],'新角色未保存',{用例类型:'异常用例'});
   add('重复角色名称禁止保存',['已存在角色名称“审核专员”；新建角色已选择菜单权限'],['进入新建角色页面','输入角色名称“审核专员”','点击保存按钮'],'重复名称的新角色未保存',{用例类型:'异常用例'});
  }
  if(t==='新建系统生成，编辑只读')add('编辑角色ID只读',['自定义角色R1已创建并有系统分配ID'],[...open,'查看角色ID字段可编辑状态'],'角色ID字段只读');
  if(t==='已选择数 = 勾选叶子权限数')add('叶子权限计数',['自定义角色R1当前所有菜单权限均未勾选；从当前权限树选择两个不同的叶子项并记录为L1、L2'],[...open,'勾选叶子权限L1','勾选叶子权限L2','查看已选择数'],'已选择数为2',{用例类型:'逻辑校验'});
  if(t==='勾选父级联动全部子级')add('勾选父级选中其全部子级',['自定义角色R1的主播管理父级及其当前展示的全部子级均未勾选'],[...open,'勾选主播管理父级','查看主播管理子级权限'],'主播管理当前展示的全部子级均已勾选');
  if(t==='取消全部子级同步取消父级')add('取消全部子级取消父级',['自定义角色R1的主播管理父级及其全部子级当前均已勾选'],[...open,'取消勾选主播管理的全部子级','查看主播管理父级勾选状态'],'主播管理父级未勾选');
  if(t==='内置超级管理员默认全部权限且不可修改'){
   add('内置角色全部权限',['当前查看内置超级管理员角色'],['进入内置超级管理员角色详情','查看权限树'],'全部菜单权限均已勾选');
   add('内置角色权限只读',['当前查看内置超级管理员角色'],['进入内置超级管理员角色详情','查看权限树可编辑状态'],'权限树不可修改');
  }
  if(t==='全选或全不选 -> 更新权限树'){
   add('全选权限树',['自定义角色R1当前仅部分叶子项已勾选'],[...open,'点击全选按钮','查看权限树'],'全部菜单叶子权限均已勾选');
   add('全不选清空权限树',['自定义角色R1当前全部叶子项已勾选'],[...open,'点击全不选按钮','查看已选择数'],'已选择数为0');
  }
 }
 if(key==='admin-system-role.html'){
  if(t==='当前绑定该角色的后台账号数')add('关联账号只计当前绑定',['自定义角色R1当前绑定A1、A2；A3已改绑R2；A4仅绑定R2'],['进入角色列表','查看R1关联账号数'],'R1关联账号数为2',{用例类型:'逻辑校验'});
  if(t==='内置超级管理员角色拥有全部权限，不可修改或停用')add('内置超级管理员角色不可停用',['内置超级管理员角色当前启用'],['进入角色列表','查看内置超级管理员角色状态操作'],'不允许停用内置超级管理员角色',{用例类型:'异常用例'});
 }
 if(key==='admin-system-account.html'&&t==='系统内置超级管理员账号不可停用')add('内置超级管理员账号不可停用',['内置超级管理员账号当前启用'],['进入后台账号列表','查看内置超级管理员账号状态操作'],'不允许停用内置超级管理员账号',{用例类型:'异常用例'});
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-system-role-contracts.mjs`)}));
