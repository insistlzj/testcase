import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],k=r.页面[0],t=r.条款,proof=(key,re)=>extraction.规则.filter(x=>x.页面[0]===key&&re.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'用户',目标端:'用户App',入口:page.file,用例契约:{前置条件:['执行角色为已正常登录的普通用户U1，本条只查看U1自己的通知与资料，当前中文',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}在${point}场景下的业务结果`,用例类型:'逻辑校验',...extra});
 if(k==='settings.html'&&r.字段==='手机号'&&t.includes('号码中间部分脱敏')){
  const pre=['U1当前绑定马来西亚手机号，区号+60，原完整号码123456789，当前在本人设置页'];
  add('设置手机号保留绑定区号',pre,['查看设置页手机号的国家地区区号'],'手机号区号显示+60');
  add('设置手机号隐藏完整原始号码',pre,['查看设置页手机号展示内容'],'手机号展示内容不包含完整原始号码123456789');
 }
 if(k==='settings.html'&&r.字段==='邮箱'&&t.includes('邮箱账号部分脱敏'))add('设置邮箱隐藏完整账号部分',['U1当前绑定邮箱privateuser123@example.test，当前在本人设置页'],['查看设置页邮箱展示内容'],'邮箱展示内容不包含完整账号部分privateuser123');
 if(k==='views/settings/notification-granted.html'&&t==='点击系统通知 -> 提示“系统通知已开启”')add('已授权点击系统通知给出状态提示',['当前设备系统通知权限已开启，U1当前在本人设置页'],['点击系统通知入口','查看当前提示'],'提示“系统通知已开启”',{页面:['settings.html']});
 if(k==='views/settings/notification-granted.html'&&t==='开播提醒开关可独立切换')for(const target of ['开启','关闭'])add(`已授权时开播提醒切换为${target}`,[`当前设备系统通知权限已开启，U1原开播提醒${target==='开启'?'关闭':'开启'}，当前在本人设置页`],[`点击开播提醒开关使其${target}`,'查看开播提醒开关'],`开播提醒开关为${target}`,{页面:['settings.html']});
 const action='成功开始普通房场次S1，直播标题为“新直播甲”';
 const external=[{角色:'主播',端:'用户App',动作:action,时点:'本条观察前，U1指定关注关系和提醒开关已生效后',共同对象:'主播H1场次S1开播事件',证据:[0]}];
 const base=['H1已认证且正常，当前公会关系与平台及公会开播权限有效；测试环境已完成本次开播事件的通知处理',`外部配合主播H1${action}，当前S1仍直播；期间没有其他主播开播事件`];
 if(k==='live-notifications.html'&&t==='主播开播时，仅向当时仍关注该主播且开启开播提醒的账号生成站内消息')for(const permission of ['未开启','已拒绝'])add(`系统权限${permission}仍生成站内开播提醒`,['U1关注H1且开播提醒开启，原开播提醒列表为空',`当前设备系统通知权限${permission}`,...base],['进入消息中心','点击开播提醒入口','查看开播记录'],'开播记录包含标题“新直播甲”',{外部配合:external,入口证据:proof(k,/系统通知权限不影响站内记录/)});
 if(k==='live-notifications.html'&&t==='开播提醒关闭后不再生成新的站内记录或站外推送'){
  const pre=['U1仍关注H1，开播提醒在本次H1开播前已关闭；当前设备系统通知权限已开启','原列表只有H1旧场次S0的记录，标题“旧直播甲”，S0已结束',...base];
  add('提醒关闭不新增本站内记录',pre,['进入消息中心','点击开播提醒入口','查看开播记录'],'开播记录不包含标题“新直播甲”',{外部配合:external});
 }
 if(k==='live-notifications.html'&&t==='已经生成的历史记录保留')add('关闭提醒保留旧开播记录',['U1仍关注H1，当前开播提醒已关闭，当前设备系统权限未开启','原列表已生成H1旧场次S0记录，标题“旧直播甲”，S0已结束；无删除记录行为'],['进入消息中心','点击开播提醒入口','查看开播记录'],'开播记录包含标题“旧直播甲”');
 if(k==='live-notifications.html'&&t==='取关后不再接收该主播后续开播提醒')add('取关后不新增该主播开播记录',['U1开播提醒开启，但已在本次开播前取消对H1的关注；原列表为空',...base],['进入消息中心','点击开播提醒入口','查看开播记录'],'开播记录不包含标题“新直播甲”',{外部配合:external});
 if(k==='live-notifications.html'&&t==='同一场直播只生成一条开播记录')add('同场开播生成单条记录',['U1当前关注H1且开播提醒开启，原列表为空',...base],['进入消息中心','点击开播提醒入口','查看标题新直播甲的记录数量'],'标题“新直播甲”的开播记录数量为1',{外部配合:external});
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-notification-and-privacy-results.mjs`)}));
