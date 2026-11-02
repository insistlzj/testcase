import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],k=r.页面[0],t=r.条款,proof=(key,re)=>extraction.规则.filter(x=>x.页面[0]===key&&re.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:page.endName==='管理后台'?'平台管理员':'公会长',目标端:page.endName,入口:page.file,用例契约:{前置条件:[`执行角色为${page.endName==='管理后台'?'平台管理员':'公会长'}，当前账号具有${page.name}的访问及本条操作权限`,...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}在${point}场景下的业务结果`,用例类型:'业务流程',...extra});
 if(k==='admin-user-detail.html'&&t==='用户 ID、昵称、手机号、地区、注册时间和账号状态取当前值')for(const [field,current,old]of [['用户ID','1001','1002'],['昵称','当前用户甲','旧用户乙'],['地区','Kuala Lumpur','Jakarta']])add(`用户详情${field}取当前资料`,[`当前查看普通用户U1，系统当前${field}为“${current}”；另一账号或历史资料${field}为“${old}”，无并发资料更新`],['进入用户U1详情',`查看基础资料中的${field}`],`${field}显示“${current}”`);
 if(k==='admin-operation-account-detail.html'&&t==='平台启停或锁定 -> 确认后留痕'){
  for(const target of ['停用','启用']){
   const old=target==='停用'?'启用':'停用',pre=`运营账号O1归属G1，平台当前状态${old}，没有其他并发处置；本次平台状态请求成功`,open=['进入运营账号O1详情',`点击账号状态开关使目标为${target}`];
   add(`平台确认${target}运营账号`,[pre],[...open,'点击确认按钮','查看账号状态'],`运营账号O1平台状态为${target}`,{入口证据:proof('admin-operation-accounts.html',/平台可独立停用/),状态转换:{共同业务对象:'运营账号平台状态',来源状态:old,触发动作:`平台确认${target}`,执行角色:'平台管理员',操作端:'管理后台',目标状态:target,观察端:['管理后台']}});
   add(`平台取消${target}保持原状态`,[pre],[...open,'点击取消按钮','查看账号状态'],`运营账号O1平台状态仍为${old}`);
  }
  for(const target of ['关闭','开启']){
   const old=target==='关闭'?'开启':'关闭',pre=`运营账号O1归属G1，账号平台启用，公会管理权限当前${old}；本次权限请求成功且没有并发调整`;
   add(`平台${target}运营账号公会管理权限`,[pre],['进入运营账号O1详情',`点击公会管理权限开关使目标为${target}`,'点击确认按钮','查看公会管理权限'],`O1公会管理权限为${target}`,{入口证据:proof(k,/开启或关闭/)});
  }
 }
 if(k==='admin-operation-guild-controls.html'&&t==='配置额度 -> 单月累计上限小于或等于单月单账号上限时不保存，并提示“单月累计上限须大于单月单账号上限”')for(const n of [99,100])add(`公会额度${n}不大于单账号100拒保存`,['G1原公会月度额度1000，单账号月度额度100；当前在配置G1额度弹窗'],[`输入公会月度额度${n}`,'输入单账号月度额度100','点击保存按钮','查看额度校验提示'],'提示“单月累计上限须大于单月单账号上限”');
 if(k==='admin-operation-guild-controls.html'&&t==='已发放金币不追回，本月剩余额度最低为 0'){
  const pre=['当前业务日为2026年10月12日，G1本月已成功向唯一运营账号O1发放250虚拟金币，O1已成功消费50，当前余额200；没有其他发放、消费或并发变更','G1原月度额度1000、单账号额度500；本次保存公会额度100、单账号额度20成功'],steps=['进入G1运营账号额度限制页面','点击G1配置额度按钮','输入公会月度额度100','输入单账号月度额度20','点击保存按钮'];
  add('额度降低不追回既有虚拟余额',pre,[...steps,'查看G1账户余额累计'],'G1账户余额累计仍为200虚拟金币',{入口证据:proof(k,/账户余额|全部运营账号当前/)});
  add('已发放超过新月额度剩余归零',pre,[...steps,'查看G1本月剩余额度'],'本月剩余额度计算结果为max(100-250,0)=0虚拟金币',{入口证据:proof(k,/max/),计算:{公式:'本月剩余额度 = max(公会月度额度 - 本月累计已发放, 0)',数据范围:'G1当前自然月真实成功发放，额度改为100后',结果单位:'虚拟金币',证据:[0],变量:[{名称:'L',数值:100,单位:'虚拟金币',业务含义:'新公会月度额度'},{名称:'I',数值:250,单位:'虚拟金币',业务含义:'本月已成功发放'},{名称:'Z',数值:0,单位:'虚拟金币',业务含义:'最低剩余额度'}],表达式:{运算:'max',参数:[{运算:'-',参数:[{变量:'L'},{变量:'I'}]},{变量:'Z'}]},最终值:0}});
 }
 if(k==='guild-operation-account-compose.html'&&t==='确认创建 -> 按平台最新额度重新校验账号格式、唯一性和初始发放数量 -> 创建账号、记入发放额度并返回列表'){
  const observer='guild-operation-accounts.html',pre=['公会长A1当前管理启用公会G1，准备有效头像PNG“运营甲.png”；名称运营甲，登录账号Operate123在全平台尚不存在，初始密码123456//，启用状态','G1当前单账号月度额度1000、公会月度额度10000，本月尚未发放；本次初始发放100，创建服务成功且没有并发额度调整'];
  const steps=['进入新建运营账号页面','上传有效头像运营甲.png','输入名称运营甲','输入登录账号Operate123','输入初始密码123456//','选择账号状态启用','输入初始发放金币100','点击确认创建按钮'];
  add('创建成功列表新增本人公会运营账号',pre,[...steps,'查看当前公会运营账号列表'],'当前公会运营账号列表包含登录账号Operate123',{页面:[observer],入口:index.页面[observer].file,入口证据:proof(observer,/登录账号|本公会|当前公会/),状态转换:{共同业务对象:'运营账号',来源状态:'账号尚不存在',触发动作:'公会成功创建账号',执行角色:'公会长',操作端:'公会App',目标状态:'已创建且启用',观察端:['公会App']}});
  add('创建时初始发放计入新账号余额',pre,[...steps,'查看Operate123的虚拟金币余额'],'Operate123虚拟金币余额为100',{页面:[observer],入口:index.页面[observer].file,入口证据:proof(observer,/余额|发放/)});
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-management-results.mjs`)}));
