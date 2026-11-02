import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const k=r.页面[0];if(k!=='views/live-room-host-password/room-password.html'||r.条款!=='用户退出后再次进入，必须输入新密码')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]===k&&x.条款.startsWith('保存成功 ->')).flatMap(x=>x.来源),admit=extraction.规则.filter(x=>x.页面[0]==='views/live-room/password-room-restricted.html'&&/密码格式有效|密码正确/.test(x.条款)).flatMap(x=>x.来源);
 const pre=['普通观众U1本人账号正常，双方无拉黑、本场未被踢出，成员限制关闭','H1密码房场次S1持续直播；U1此前用旧密码1234成功进入S1，主播之后已将本场密码更新为5678并成功保存，U1尚未离开直播间','本条执行前最新密码5678已同步，随后没有场次结束、密码修改、封禁或其他准入调整'];
 return [false,true].map(success=>{const key=success?'live-room.html':'views/live-room/password-room-restricted.html';return {执行角色:'观众',目标端:'用户App',页面:[key],入口:index.页面[key].file,验证子项:success?'退出后使用新密码准入':'退出后旧密码不再准入',场景:`验证已通过旧密码的U1离开本场后再次使用${success?'新':'旧'}密码的结果`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:['在U1当前S1观众直播页点击返回入口回到来源首页','重新点击H1本场S1密码房直播卡片',`输入房间密码${success?'5678':'1234'}`,'提交密码准入请求','查看当前准入结果'],预期结果:[success?'当前显示本场S1的观众直播画面':'提示“密码错误，请重新输入”']},入口证据:[...proof,...admit,...extraction.规则.filter(x=>x.页面[0]==='live-room.html'&&x.条款.includes('返回')).flatMap(x=>x.来源)]};});
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-password-room-reentry-after-change.mjs`)}));
