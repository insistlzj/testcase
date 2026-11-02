import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const out=[],key=r.页面[0];
 if(!['BR-59CADC08C74F49','BR-FD892585314161','BR-A151A0D8207B3A'].includes(r.规则标识))return out;
 const add=(point,pre,steps,result)=>out.push({执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,入口证据:currentPageEvidence([key,'settings.html','profile.html']),验证子项:point,场景:`验证本人通知设置的${point}`,用例类型:'功能需求',用例契约:{前置条件:['普通用户U1(ID1001)本人使用正常账号，当前中文；本条只查看和操作本人的设备通知及设置，无账号资料或提醒事件的并发变化',...pre],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-FD892585314161')add('已拒绝通知提示暂不开启后关闭',['U1当前设备D1系统通知授权已拒绝，本人设置页可访问'],['进入U1本人设置页','点击系统通知入口','点击本次引导弹窗暂不开启按钮','查看本次引导弹窗'],'本次通知设置引导弹窗已关闭');
 if(r.规则标识==='BR-A151A0D8207B3A')for(const [before,after]of [['关闭','开启'],['开启','关闭']])add(`开播提醒改为${after}不替代已拒绝系统授权`,[`U1当前设备D1系统通知授权已拒绝，开播提醒目前${before}；本条只操作App内开播提醒开关，期间不发起通知授权或在手机系统设置调整权限`],['进入U1本人设置页',`点击开播提醒开关将其切换为${after}`,'查看本设备系统通知状态'],'本设备系统通知状态仍为已拒绝');
 if(r.规则标识==='BR-59CADC08C74F49')for(const choice of ['允许','不允许'])add(`另一设备选择${choice}后本设备未申请仍未开启`,[`U1此前在独立设备D1按本轮模拟通知授权流程选择${choice}，D1对应授权结果已保存；本条在独立设备D2执行，D1当前没有有效账号会话`,'D1和D2使用同一移动平台，是相互独立的设备安装环境；D2本次安装从未申请App通知授权，手机系统没有授予该App通知权限；本次U1已正常登录D2，当前会话有效'],['进入D2上U1本人我的页','点击设置入口','查看D2的系统通知状态'],'D2系统通知状态为未开启');
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-notification-device-and-denied-controls.mjs`)));
