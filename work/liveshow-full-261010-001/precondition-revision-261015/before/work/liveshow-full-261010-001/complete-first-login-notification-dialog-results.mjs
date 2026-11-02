import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const key=r.页面[0],out=[],intro='views/live-plaza/notification-intro.html',permission='views/live-plaza/notification-permission.html';
 if(![intro,permission].includes(key))return out;
 const add=(point,pre,steps,result,pages=[key,'live-plaza.html'])=>out.push({执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,入口证据:currentPageEvidence(pages),验证子项:point,场景:`验证首次登录通知流程的${point}`,用例类型:'功能需求',用例契约:{前置条件:['普通用户U1(ID1001)本人使用正常账号和当前中文界面；当前设备D1系统通知授权从未申请，本条只操作U1自己的登录、通知及设置，无其他设备并发授权变更',...pre],操作步骤:steps,预期结果:[result]}});
 const first='U1本次已首次登录成功并刚进入首页，通知用途说明正显示；本条尚未选择开启或暂不开启';
 const opened='U1本次首次登录首页，在用途说明选择开启通知，当前模拟系统通知授权弹窗正显示，尚未选择允许或不允许；本条核对需求规定的模拟授权结果';
 if(r.规则标识==='BR-C32430E128A58D')add('首次通知用途说明标题',[first],['查看通知用途说明标题'],'通知用途说明标题为“开启通知”');
 if(r.规则标识==='BR-C618778D4E0D4F')add('首次通知用途说明正文',[first],['查看通知用途说明正文'],'说明正文为“开启后，你可以及时收到关注主播开播、互动消息及平台公告。”');
 if(r.规则标识==='BR-EA16CA29E34C88')add('首次通知用途说明操作集合',[first],['查看通知用途说明的可执行操作'],'通知用途说明提供暂不开启及开启通知两项操作');
 if(r.规则标识==='BR-F9AA214CED8DE9')add('首次有效登录进入首页展示通知说明',['U1此前尚未成功登录，账号已绑定有效Google授权，当前在登录与注册页；授权及首页服务正常'],['勾选当前用户协议及隐私政策','点击Google登录入口','确认U1原Google账号的本次有效授权','查看首页通知用途说明'],'首次成功登录进入首页时显示通知用途说明',[intro,'live-plaza.html','auth-login-register.html']);
 if(r.规则标识==='BR-FA68216E02340B')add('首次选择开启通知显示模拟授权',[first],['点击开启通知按钮','查看本次授权弹窗'],'显示本次模拟系统通知授权弹窗',[intro,permission,'live-plaza.html']);
 if(r.规则标识==='BR-2C86C48BE22681')add('首次暂不开启关闭通知说明',[first],['点击暂不开启按钮','查看首页通知用途说明'],'首页当前通知用途说明已关闭');
 if(r.规则标识==='BR-FE56CE1C8DE758')for(const choice of ['开启通知','暂不开启'])add(`首次选择${choice}后再次登录不重现说明`,[first,'U1已绑定有效Google授权，账号及登录服务正常；本条期间无账号注销或重置说明状态'],[`点击${choice}按钮`,...(choice==='开启通知'?['点击模拟授权弹窗不允许按钮']:[]),'进入U1本人我的页','点击设置入口','点击退出登录','点击二次确认退出登录按钮','勾选当前用户协议及隐私政策','点击Google登录入口','确认U1原Google账号的本次有效授权','查看重新登录后的首页通知用途说明'],'重新登录后首页不再次显示通知用途说明',[intro,permission,'live-plaza.html','settings.html','my-profile.html','auth-login-register.html']);
 if(r.规则标识==='BR-87FA275651AE24')add('首页模拟系统授权标题',[opened],['查看本次模拟授权弹窗标题'],'本次模拟授权标题为“Luma Live”想给你发送通知');
 if(r.规则标识==='BR-DA8B3D9FB5BFC1')add('首页模拟系统授权正文',[opened],['查看本次模拟授权弹窗正文'],'本次模拟授权正文为“通知可能包括提醒、声音和图标标记。”');
 if(r.规则标识==='BR-C7F093458D590D')add('首页模拟系统授权操作集合',[opened],['查看本次模拟授权弹窗的可执行操作'],'本次模拟授权提供不允许及允许两项操作');
 if(r.规则标识==='BR-1B279597B105B9')for(const [choice,state]of [['允许','已开启'],['不允许','已拒绝']])add(`首页模拟授权${choice}后设置状态为${state}`,[opened],[`点击本次模拟授权弹窗${choice}按钮`,'进入U1本人我的页','点击设置入口','查看本设备系统通知状态'],`本人设置页系统通知状态为${state}`,[permission,'live-plaza.html','settings.html','my-profile.html']);
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-first-login-notification-dialog-results.mjs`)));
