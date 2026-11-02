import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['admin-system-account.html','admin-system-account-detail.html'].includes(r.页面[0]))return [];
 const base=['内置超级管理员S1本人使用当前有效后台会话，可编辑普通后台账号A2；A2(ID3001，登录名qa3001，姓名审核甲)与A3(ID3002，登录名qa3002，姓名审核乙)均已创建、启用并绑定启用角色R1；不修改内置账号，没有并发资料或角色变更',
 '本条固定业务时钟为2026年10月13日11:00:00；A2最近一次成功登录为10月12日09:00:00，此后10月13日08:00:00的一次失败登录未形成成功登录；A2最近一次实际资料变更为10月12日10:00:00，之后没有资料或状态变更'];
 const proof=extraction.规则.filter(x=>['admin-system-account.html','admin-system-account-detail.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const make=(point,pre,steps,result)=>({执行角色:'编辑普通后台账号的内置超级管理员S1本人',目标端:'管理后台',页面:['admin-system-account.html'],入口:index.页面['admin-system-account.html'].file,验证子项:point,场景:`验证后台账号A2的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},入口证据:proof});
 const open=['进入后台账号列表','点击A2(ID3001)编辑入口'];
 const find=['返回后台账号列表','点击重置按钮','输入账号或姓名搜索值qa3001','点击查询按钮'];
 const renamed=[...open,'清空姓名输入框','输入姓名审核甲新','点击保存按钮',...find];
 if(r.页面[0]==='admin-system-account-detail.html'&&r.字段==='所属角色'&&r.条款==='必选启用角色，权限继承角色配置')return [make('后台编辑账号采用新启用角色',['另有启用角色R2审核新，A2原角色为R1；R2在本条保存期间保持启用'],[...open,'打开所属角色选择框','选择启用角色R2审核新','点击保存按钮',...find,'查看A2(ID3001)所属角色'],'A2所属角色为R2审核新'),make('后台编辑账号不保存停用角色',['另有停用角色R3旧审核，A2原角色为R1；R3在本条保存期间保持停用'],[...open,'打开所属角色选择框','尝试选择停用角色R3旧审核；无法选择时保持R1，不改选其他角色','点击保存按钮',...find,'查看A2(ID3001)所属角色'],'A2所属角色仍为R1')];
 if(r.字段==='登录 / 更新时间'&&r.条款==='最近成功登录时间 / 最近资料或状态变更时间')return [make('后台A2登录时间不采用失败登录',[],['进入后台账号列表','查看A2(ID3001)登录时间'],'A2登录时间为2026年10月12日09:00:00'),make('后台A2保存姓名更新变更时间',['姓名审核甲新是本次目标姓名，本条前尚未用于A2'],[...renamed,'查看A2(ID3001)更新时间'],'A2更新时间为2026年10月13日11:00:00'),make('后台A2确认停用更新变更时间',[],['进入后台账号列表','点击A2(ID3001)账号状态开关使其停用','输入状态原因本条测试停用','点击状态变更确认按钮',...find,'查看A2(ID3001)更新时间'],'A2更新时间为2026年10月13日11:00:00')];
 if(r.页面[0]==='admin-system-account-detail.html'&&r.条款==='保存 -> 校验唯一性和角色 -> 更新')return [make('后台编辑姓名保存本次新值',['姓名审核甲新是本次目标姓名，本条前尚未用于A2'],[...renamed,'查看A2(ID3001)姓名'],'A2姓名为审核甲新'),make('后台编辑登录名重复不替换旧值',[],[...open,'清空后台账号输入框','输入后台账号qa3002','点击保存按钮',...find,'查看A2(ID3001)后台账号'],'A2后台账号仍为qa3001'),make('后台编辑账号采用新启用角色',['另有启用角色R2审核新，A2原角色为R1；R2在本条保存期间保持启用'],[...open,'打开所属角色选择框','选择启用角色R2审核新','点击保存按钮',...find,'查看A2(ID3001)所属角色'],'A2所属角色为R2审核新'),make('后台编辑账号不保存停用角色',['另有停用角色R3旧审核，A2原角色为R1；R3在本条保存期间保持停用'],[...open,'打开所属角色选择框','尝试选择停用角色R3旧审核；无法选择时保持R1，不改选其他角色','点击保存按钮',...find,'查看A2(ID3001)所属角色'],'A2所属角色仍为R1')];
 if(r.页面[0]==='admin-system-account-detail.html'&&r.字段==='后台账号 / 姓名'&&r.条款==='均必填')return [make('后台编辑登录名为空保留原账号',[],[...open,'清空后台账号输入框','点击保存按钮',...find,'查看A2(ID3001)后台账号'],'A2后台账号仍为qa3001'),make('后台编辑姓名为空保留原姓名',[],[...open,'清空姓名输入框','点击保存按钮',...find,'查看A2(ID3001)姓名'],'A2姓名仍为审核甲')];
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-account-edit-and-time-results.mjs`)}));
