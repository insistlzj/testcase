import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const ids=['BR-535D6FE334E65D','BR-E89F5CE00E54D5','BR-2B2CA2BA3189BC','BR-2BA7690F12C69C','BR-03D7B3E87D9E38'];if(!ids.includes(r.规则标识))return [];
 const proof=extraction.规则.filter(x=>['group-manage-owner.html','group-manage-member.html','fan-group-chat.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);proof.push(...currentPageEvidence(['group-manage-owner.html','group-manage-member.html','fan-group-chat.html','host-center.html','fan-club-settings.html']));
 const base=['主播H1(ID3001，主播甲)本人正常登录，是有效粉丝团F1（甲团）的所属主播及群主；F1当前公告为“旧公告甲”；H2拥有另一个F2（乙团），F2公告为“乙团公告”；两团及查询保存服务正常，无并发公告编辑或成员关系变化',
  '普通成员U1(ID1001)为F1有效成员，U2(ID1002)仅为F2有效成员；平台未限制群聊，均未禁言；本条不切换其他账号，涉及成员观察时由U1本人客户端读取'];
 const open=['进入H1本人主播中心','点击粉丝团管理入口','进入F1群聊','点击群管理入口','点击编辑群公告入口'];
 const out=[];const add=(point,steps,result,pre=[],extra={})=>out.push({执行角色:'主播H1本人（F1群主视角）',目标端:'用户App',入口:page.file,页面:['group-manage-owner.html'],验证子项:point,场景:'验证所属主播编辑群公告的输入、保存与放弃结果',用例类型:'功能需求',入口证据:proof,用例契约:{前置条件:[...base,...pre],操作步骤:[...open,...steps],预期结果:[result]},...extra});
 if(r.规则标识==='BR-535D6FE334E65D'){
  add('群主编辑公告回填F1旧值',['查看当前编辑弹窗的公告输入内容'],'公告输入内容为“旧公告甲”');
  add('群主公告输入支持换行',['清空公告输入框','输入第一行“甲乙”后换行并输入第二行“丙丁”','查看当前公告输入内容'],'公告输入内容分两行为“甲乙”和“丙丁”');
  add('群主公告输入计数采用三字',['清空公告输入框','输入公告“甲乙丙”','查看当前公告字符计数'],'公告字符计数为3');
  add('群主公告201字符不能全部保留',['清空公告输入框','输入公告“'+'甲'.repeat(201)+'”','查看公告输入框保留的字符数量'],'公告输入框不能保留201个字符');
 }
 if(r.规则标识==='BR-E89F5CE00E54D5')for(const [label,text]of [['空字符串',''],['三个半角空格','   ']])add(`群主公告${label}不能保存`,['清空公告输入框',...(text?[`输入公告“${text}”`]:[]),'查看当前保存操作的可用性'],'当前空白公告不能保存');
 if(r.规则标识==='BR-03D7B3E87D9E38')for(const n of [199,200])add(`群主公告${n}字符完整保存`,['清空公告输入框',`输入公告“${'甲'.repeat(n)}”`,'点击公告保存按钮','重新打开F1公告编辑弹窗','查看重新读取的当前公告内容'],`F1当前公告内容为连续${n}个甲字符`);
 if(r.规则标识==='BR-2B2CA2BA3189BC'){
  add('群主有效公告保存关闭编辑弹窗',['清空公告输入框','输入公告“甲团新公告”','点击公告保存按钮','查看当前公告编辑弹窗'],'当前公告编辑弹窗已关闭');
  add('群主有效公告保存更新F1当前内容',['清空公告输入框','输入公告“甲团新公告”','点击公告保存按钮','查看当前F1群管理公告'],'F1当前公告为“甲团新公告”',[],{状态转换:{共同业务对象:'主播H1所属粉丝团F1的公告',来源状态:'F1公告为旧公告甲',触发动作:'H1编辑为甲团新公告并保存成功',执行角色:'主播H1本人',操作端:'用户App',目标状态:'F1公告为甲团新公告',观察端:['用户App']}});
  const action='在本人F1群管理中编辑公告为“甲团新公告”并点击保存';
  out.push({执行角色:'普通成员U1本人（F1成员视角）',目标端:'用户App',入口:index.页面['group-manage-member.html'].file,页面:['group-manage-member.html'],验证子项:'群主更新公告后F1成员读取新内容',场景:'验证有效团籍成员看到所属群主实际保存的公告',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:[...base,'U1本人正常登录且有F1有效团籍，触发前已通过F1群聊进入成员群管理，旧公告可读取；本条由U1操作自己的客户端','外部配合：所属主播H1'+action+'，该次保存成功且成员查询已完成同步；U1保持原有效团籍和会话，期间没有其他公告变更'],操作步骤:['进入U1本人F1群聊','点击群管理入口','查看F1群公告'],预期结果:['F1成员当前可查看的公告为“甲团新公告”']},外部配合:[{角色:'所属主播H1本人',端:'用户App',动作:action,时点:'U1原有效团籍不变，成员读取前群主保存与查询同步完成',共同对象:'H1所属F1的当前公告',证据:[...r.来源,...proof].map((e,i)=>e.页面==='group-manage-owner.html'&&e.原文.includes('保存后关闭弹窗并更新公告')?i:-1).filter(i=>i>=0)}]});
 }
 if(r.规则标识==='BR-2BA7690F12C69C')for(const action of ['取消','关闭'])add(`群主公告${action}放弃修改`,['清空公告输入框','输入公告“未保存的修改”',`点击公告编辑弹窗${action}按钮`,'重新打开F1公告编辑弹窗','查看重新读取的当前公告内容'],'F1当前公告仍为“旧公告甲”');
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-group-announcement-results.mjs`)));
