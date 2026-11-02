import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['BR-54C0A397DA4DBF','BR-AFFC911DD8DF3B','BR-37642E261D4242'].includes(r.规则标识))return [];
 const proof=extraction.规则.filter(x=>['live-room.html','live-room-host.html','start-live-settings.html','views/live-room/comment-muted.html','views/live-room-host/muted-users.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);proof.push(...currentPageEvidence(['live-room.html','live-room-host.html','start-live-settings.html','live-plaza.html','live-end-host.html']));
 const common=['正常已认证主播H1(ID3001，主播甲)与启用G1关系有效，双重直播权限开启，普通房场次S1(ID7001)正在直播且在广场展示；普通观众U1(ID1001，观众甲)、U2(ID1002，观众乙)均正常非运营账号，触发前正在S1在线正常观看且被S1禁言；没有其他场次或历史待恢复禁言',
  'U1由H1执行本场禁言，U2由有效房管M1执行；M1仍关注H1且授权有效；H1本场禁言列表仅有U1和U2两人；两人无踢出、黑名单、账号拉黑或其他评论限制，平台不执行账号或权限处置，客户端前台、网络及查询同步正常'];
 const out=[];
 if(r.规则标识==='BR-54C0A397DA4DBF'){
  const action='在本人S1观众直播页点击退出直播间入口并成功离开';
  out.push({执行角色:'主播H1本人',目标端:'用户App',入口:page.file,页面:['views/live-room-host/muted-users.html'],验证子项:'U1离开S1后本场禁言列表保留两人',场景:'验证观众离开不解除本场禁言状态',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:[...common,'H1本人已正常登录并主持S1；外部配合：普通观众U1'+action+'，退出成功及列表查询已同步；U2仍在线，本场未结束，H1或房管未执行恢复发言'],操作步骤:['打开本人S1全部功能菜单','点击本场禁言列表入口','查看全部禁言用户ID集合'],预期结果:['本场禁言用户ID集合仍包含且仅包含1001和1002']},外部配合:[{角色:'普通观众U1本人',端:'用户App',动作:action,时点:'S1仍在直播且U1已被本场禁言时执行；H1观察前退出与查询同步完成',共同对象:'U1在H1场次S1的本场禁言',证据:[...r.来源,...proof].map((e,i)=>e.页面==='live-room.html'&&e.原文.includes('退出直播间')?i:-1).filter(i=>i>=0)}]});
 }
 if(r.规则标识==='BR-AFFC911DD8DF3B')out.push({执行角色:'普通观众U1本人',目标端:'用户App',入口:index.页面['live-room.html'].file,页面:['views/live-room/comment-muted.html'],验证子项:'U1退出重进S1后评论仍不可提交',场景:'验证原禁言观众本人离场再进入同一场次仍受限',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:[...common,'U1本人正常登录且当前S1观众页可退出；H1在整个操作期间持续主持原S1，没有S2、权限处置、解除禁言或其他关系变化'],操作步骤:['点击本人S1退出直播间入口','进入直播广场','点击主播甲当前普通房S1卡片','查看本场公屏评论提交状态'],预期结果:['本场评论不可提交']},状态转换:{共同业务对象:'U1在H1普通房场次S1的本场禁言',来源状态:'U1在S1被禁言，当前在线',触发动作:'U1本人退出并重新进入原S1',执行角色:'普通观众U1本人',操作端:'用户App',目标状态:'U1原S1禁言继续有效',观察端:['用户App']}});
 if(r.规则标识==='BR-37642E261D4242')for(const [user,id,name]of [['U1',1001,'观众甲'],['U2',1002,'观众乙']]){
  const action='在S1点击结束直播并二次确认，随后使用有效本场配置开始新的普通房S2';
  out.push({执行角色:`普通观众${user}本人`,目标端:'用户App',入口:index.页面['live-room.html'].file,页面:['live-room.html'],验证子项:`S1结束后原禁言${user}在S2正常发言`,场景:'验证原主播和房管两种本场禁言在下一场均不继承',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:[...common,`${user}本人使用原有效会话，原S1公屏没有正文“${user}下一场验证”；本条不会主动要求恢复原S1禁言`,
    '外部配合：主播H1'+action+'，两次操作成功且场次查询已完成同步；新S2使用有效普通房配置、完成相机麦克风授权和开播倒计时，测试服务登记场次ID7002，原S1ID7001已结束；不预设新S2禁言名单或本人的发言结果',
    '新S2没有任何本场禁言或其他评论限制处置；本次发送前该账号距离上次公屏发送超过2秒，正文未匹配任何启用敏感词；发送与消息查询服务正常，没有其他相同正文消息'],操作步骤:['进入直播广场','点击主播甲新普通房S2卡片',`输入公屏评论“${user}下一场验证”`,'点击发送按钮','查看本人当前S2公屏消息'],预期结果:[`S2公屏新增发送人为${name}的“${user}下一场验证”评论`]},外部配合:[{角色:'主播H1本人',端:'用户App',动作:action,时点:'原S1仍在播且U1及U2禁言有效时结束；新S2开始与场次同步完成后本人进入S2',共同对象:'H1原S1与本次新普通房S2及U1/U2本场禁言',证据:[...r.来源,...proof].map((e,i)=>e.页面==='live-room-host.html'&&e.原文.includes('二次确认后执行')||e.页面==='start-live-settings.html'&&/开始直播|3 秒/.test(e.原文)?i:-1).filter(i=>i>=0)}],状态转换:{共同业务对象:'H1原S1的全部本场禁言（U1由主播执行、U2由房管执行）',来源状态:'S1正在直播，U1和U2的本场禁言均有效',触发动作:'H1二次确认结束原S1',执行角色:'主播H1本人',操作端:'用户App',目标状态:'原S1全部禁言失效，U1和U2在新S2默认恢复发言',观察端:['用户App']}});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-current-session-mute-lifetime.mjs`)));
