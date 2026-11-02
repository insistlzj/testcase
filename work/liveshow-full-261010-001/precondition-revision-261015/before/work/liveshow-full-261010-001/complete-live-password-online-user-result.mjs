import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const k=r.页面[0],t=r.条款;
 if(k!=='views/live-room-host-password/room-password.html'||t!=='主播修改密码后，已通过旧密码验证的在线用户不强制退出')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]===k&&x.条款.startsWith('保存成功 ->')).flatMap(x=>x.来源);
 return [{执行角色:'观众',目标端:'用户App',页面:['live-room.html'],入口:index.页面['live-room.html'].file,验证子项:'本场修改密码保留已验证在线观众',场景:'验证H1更新当前密码房密码后已经通过旧密码进入的U1仍在本场观看',用例类型:'业务流程',用例契约:{前置条件:['执行者为普通观众U1本人，账号正常且未被拉黑、本场未被禁言或踢出','H1密码房场次S1正在直播，成员限制关闭，当前密码1234，U1已通过1234进入S1且当前仍在线','外部配合主播H1修改本场有效密码为5678并保存成功，场次持续直播且没有其他准入或权限变化'],操作步骤:['在U1已进入的S1观众直播页查看当前直播画面','等待外部配合H1本场密码保存成功','查看U1当前直播画面'],'预期结果':['U1仍在本场S1的观众直播画面']},外部配合:[{角色:'主播',端:'用户App',动作:'修改本场有效密码为5678并保存成功',时点:'U1已通过旧密码进入S1之后，观察修改后直播画面之前',共同对象:'H1密码房直播场次S1',证据:[r.来源.length]}],入口证据:[...proof,...extraction.规则.filter(x=>x.页面[0]==='live-room.html'&&/密码房|直播画面/.test(x.字段+' '+x.条款)).flatMap(x=>x.来源)],状态转换:{共同业务对象:'密码房当前在线观众准入',来源状态:'U1已通过本场旧密码且在线',触发动作:'主播成功修改本场密码',执行角色:'观众',操作端:'用户App',目标状态:'U1仍在线且不被强制退出',观察端:['用户App']}}];
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-live-password-online-user-result.mjs`)}));
