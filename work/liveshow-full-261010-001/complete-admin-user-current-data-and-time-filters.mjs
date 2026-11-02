import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-user-list.html')return [];
 const out=[],base=['平台管理员P1已登录且有用户查询和导出权限；当前用户管理页已打开，使用独立测试数据，无资料、等级、注册时间或状态并发变更','当前查询范围中仅有普通用户U1(ID9901)、U2(ID9902)、U3(ID9903)、U4(ID9904)、U5(ID9905)；昵称分别为测试甲、测试乙、测试丙、测试丁、测试戊，财富等级分别为1、2、3、4、5；账号均正常，未加入公会','首次注册时间分别为2026-10-10 00:00:00、2026-10-11 12:00:00、2026-10-12 00:00:00、2026-10-09 23:59:59、2026-10-13 00:00:00；本条业务时区一致'],reset=['点击重置按钮','选择全部账号状态'];
 const add=(point,steps,result,pre=[],extra={})=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证后台用户管理${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 if(r.条款==='头像、昵称和全局唯一用户 ID'){
  add('用户列表昵称采用当前资料',[...reset,'输入用户ID9901','点击查询按钮','查看9901的昵称'],'9901的昵称为测试甲');
  add('用户列表标识采用用户ID',[...reset,'输入用户昵称测试甲','点击查询按钮','查看测试甲的用户ID'],'测试甲的用户ID为9901');
 }
 if(r.条款==='当前等级')add('用户列表财富等级采用当前等级',[...reset,'输入用户ID9901','点击查询按钮','查看9901的财富等级'],'9901的财富等级为1',['U1历史财富等级曾为2，当前已生效等级为1，本条不执行等级变更']);
 if(r.条款==='时间筛选首尾均包含'){
  const steps=[...reset,'选择注册开始日期2026-10-10','选择注册结束日期2026-10-12','点击查询按钮'];
  for(const [point,id,present]of [['注册起始时点包含',9901,true],['注册结束时点包含',9903,true],['注册范围内部包含',9902,true],['注册起始之前排除',9904,false],['注册结束之后排除',9905,false]])add(point,[...steps,`查看用户ID${id}的查询结果`],`查询结果${present?'包含':'不包含'}用户ID${id}`);
 }
 if(r.条款==='导出 -> 当前筛选结果'){
  const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&x.条款==='查询 -> 条件取交集').flatMap(x=>x.来源);
  for(const [point,ids]of [['导出保留筛选内用户','9901、9902、9903'],['导出排除筛选外用户','9904、9905']])add(point,[...reset,'选择注册开始日期2026-10-10','选择注册结束日期2026-10-12','点击查询按钮','执行导出操作','打开本次成功导出的文件','查看导出的用户ID'],point.includes('保留')?`导出数据包含用户ID${ids}`:`导出数据不包含用户ID${ids}`,['导出服务和下载目录可用，仅打开本次导出文件，不读取其他批次或历史导出'],{入口证据:proof});
 }
 return out;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-user-current-data-and-time-filters.mjs`)}));
