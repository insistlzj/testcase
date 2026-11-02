import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(page.endName!=='用户App'||r.页面[0]!=='live-room-host-password.html')return [];
 const hostProof=currentPageEvidence(['live-room-host-password.html']);
 const hostPre=['主播H1(ID2101)本人正常登录，认证通过、有效公会关系及平台和公会直播权限均开启；本人正在密码房场次S1直播，本场原有效密码1234；密码修改与查询服务正常，无并发修改，不改变场次、房型或成员限制'];
 if(r.规则标识==='BR-B94EF1D52D552B'){
  const make=(value,retained)=>({执行角色:'主播H1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:hostProof,验证子项:`本场修改密码非法${value||'空值'}${retained?'保留输入':'显示格式提示'}`,场景:'验证正在直播密码房修改密码的非法输入结果',用例类型:'异常用例',用例契约:{前置条件:hostPre,操作步骤:['进入本人密码房场次S1直播页面','点击直播设置','打开修改密码入口','清空房间密码输入框',...(value?[`输入房间密码${value}`]:[]),'确认本次密码修改',retained?'查看当前房间密码输入内容':'查看本次密码校验提示'],预期结果:[retained?(value?`房间密码输入内容仍为${value}`:'房间密码输入内容仍为空'):'显示提示“密码必须是4-12个数字”']}});
  return [make('',false),...['','123','1234567890123','12a4'].map(value=>make(value,true))];
 }
 if(!['BR-5543310D1E2780','BR-80C7E9B8489598','BR-1EC02C99659F3A'].includes(r.规则标识))return [];
 const proof=[...hostProof,...currentPageEvidence(['live-plaza.html','live-room.html','views/live-room/password-room-restricted.html'])];
 const viewerPre=['普通观众U1(ID2001)本人正常登录，账号可用、与H1无双方拉黑、没有本场踢出限制，不是运营账号；H1(ID2101)认证通过、有效公会关系及双端直播权限开启；S1为密码房，成员限制关闭，本场原有效密码1234，S1不会在本条期间结束','密码修改、准入与场次读取服务正常，没有其他密码、房型、账号或成员限制变更；使用同一U1账号和S1验证本条结果'];
 const make=(newPassword,point,pre,steps,result)=>{
  const action=`主播确认将场次S1有效密码从1234修改为${newPassword}`,state={共同业务对象:'当前直播场次有效密码',来源状态:'S1有效密码1234',触发动作:action,执行角色:'主播H1本人',操作端:'用户App',目标状态:`S1有效密码${newPassword}`,观察端:['用户App']};
  return {执行角色:'普通观众U1本人',目标端:'用户App',页面:['live-room.html'],入口:index.页面['live-room.html'].file,入口证据:proof,验证子项:point,场景:'验证本场密码修改后观众准入与在线状态',用例类型:'业务流程',状态转换:state,外部配合:[{角色:state.执行角色,端:state.操作端,动作:action,时点:'U1执行本条操作之前',共同对象:state.共同业务对象,证据:[0]}],用例契约:{前置条件:[...viewerPre,...pre,`外部配合：${action}；H1已在本人直播设置提交成功，本条执行者U1不操作H1账号`],操作步骤:steps,预期结果:[result]}};
 };
 const enter=password=>['进入直播广场','点击主播H1的场次S1直播卡片','清空房间密码输入框',`输入房间密码${password}`,'确认房间密码校验','查看当前进入的直播场次'];
 if(r.规则标识==='BR-5543310D1E2780')return ['5678','567890123456'].map(password=>make(password,`本场修改密码${password.length}位有效新密码允许进入`,['U1此前没有进入或验证S1，本条只使用H1修改后告知的新密码'],enter(password),'U1进入主播H1的当前直播场次S1'));
 if(r.规则标识==='BR-80C7E9B8489598')return [make('5678','本场修改密码不强制退出旧密码已验证在线观众',['外部修改前U1已使用旧密码1234成功进入S1且持续在线，没有主动返回、断线或后台切换'],['查看原直播页面当前场次'],'U1仍在原直播场次S1内')];
 return [make('5678','本场修改密码后已退出观众旧密码不能重进',['外部修改前U1已用1234进入S1，随后主动返回广场，当前不在S1；本条不沿用原在线连接'],enter('1234'),'U1未进入直播场次S1'),make('5678','本场修改密码后已退出观众新密码可重进',['外部修改前U1已用1234进入S1，随后主动返回广场，当前不在S1；本条不沿用原在线连接'],enter('5678'),'U1进入主播H1的当前直播场次S1')];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-current-session-password-effects.mjs`)));
