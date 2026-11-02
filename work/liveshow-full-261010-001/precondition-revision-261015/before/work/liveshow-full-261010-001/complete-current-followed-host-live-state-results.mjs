import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-followed-host-live-state-results.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.规则标识!=='BR-2EF050595607A0')return [];
 const proof=currentPageEvidence(['my-following.html','profile.html','live-room-host.html','start-live-settings.html','live-plaza.html']);const out=[];
 for(const phase of ['尚未开播','实际开播','实际结束']){
  const action=phase==='实际结束'?'在本人普通房S1点击结束直播并完成二次确认':'在本人有效开播设置点击开始直播并完成3秒倒计时';
  const pre=['普通用户U1(ID1001)本人正常登录，当前本人有效关注仅有主播H1(ID3001，主播甲)及H2(ID3002，主播乙)，搜索词为空；二人均正常已认证、有效公会关系和双重直播权限开启；H2原普通房S2仍在播，本条只操作H1，关系与账号不并发改变',
   phase==='实际结束'?'H1原普通房S1(ID7001)正在直播，U1关注列表原显示主播甲直播中，H1本次还未结束；H2在整个操作期间持续主持原S2':'H1原未开播且没有有效直播场次，H2仍持续主持S2；H1合法主题、封面、分类和普通房配置已准备，相机麦克风权限已授予，开播、推流与查询服务正常',
   'U1本人关注列表查询正常且采用当前服务结果，客户端在线、网络正常；本条不从历史记录或静态Mock判定当前场次；无缓存影响或新场次并发替换'];
  if(phase!=='尚未开播')pre.push('外部配合：主播H1本人'+action+'，操作成功且当前场次及关注列表查询同步完成；不预设U1列表当前开播状态');
  for(const [who,status]of [['H1',phase==='实际开播'?'直播中':'未开播'],...(phase==='实际结束'?[['H2','直播中']]:[])])out.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:['my-following.html'],入口:page.file,验证子项:'关注列表H1'+phase+'后'+who+'当前状态',场景:'验证已关注主播的当前场次状态独立更新',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:pre,操作步骤:['进入本人我的页','点击查看我的关注入口','查看'+(who==='H1'?'主播甲H1':'主播乙H2')+'当前开播状态'],预期结果:[(who==='H1'?'主播甲H1':'主播乙H2')+'显示“'+status+'”']},...(phase==='尚未开播'?{}:{外部配合:[{角色:'主播H1本人',端:'用户App',动作:action,时点:phase==='实际结束'?'原S1仍在播时二次确认结束，U1在结束与查询同步后观察':'原没有有效场次时实际开播，U1在新S1创建与查询同步后观察',共同对象:'H1当前普通房直播场次S1',证据:[...r.来源,...proof].map((e,i)=>phase==='实际结束'?e.页面==='live-room-host.html'&&/结束直播.*二次确认/.test(e.原文)?i:-1:e.页面==='start-live-settings.html'&&/开始直播|倒计时/.test(e.原文)?i:-1).filter(i=>i>=0)}]})});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
