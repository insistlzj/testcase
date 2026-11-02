import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='interaction-notifications.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['interaction-notifications.html','friend-list.html'].includes(x.页面[0])&&!x.来源.some(e=>e.证据类型==='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const add=(decision)=>{
  const action=`好友申请接收方U2本人在用户App进入互动通知，点击U1发出的J1申请的${decision}按钮`;
  const state={共同业务对象:'U1向U2发出的好友申请J1',来源状态:'待处理',触发动作:action,执行角色:'好友申请接收方U2本人',操作端:'用户App',目标状态:decision==='同意'?'已同意':'已拒绝',观察端:['用户App']};
  items.push({执行角色:'好友申请发起方U1本人',目标端:'用户App',页面:['interaction-notifications.html'],入口:index.页面['interaction-notifications.html'].file,入口证据:proof,验证子项:`接收方${decision}后申请人收到J1结果`,场景:'验证好友申请处理结果送达原申请人',用例类型:'业务流程',状态转换:state,外部配合:[{角色:state.执行角色,端:'用户App',动作:action,时点:'U1刷新互动通知之前',共同对象:state.共同业务对象,证据:[...r.来源,...proof].map((_,i)=>i)}],用例契约:{前置条件:['U1(ID1001，Alpha)和U2(ID1002，Beta)为正常登录普通用户，无封禁、注销、拉黑，双方从未成为好友；U1向U2发出的J1待处理，双方没有其他申请；通知和关系服务正常，无并发处理','U1正在本人互动通知页面；U3向U4发出的J2为另一申请，用于区分申请对象',`外部配合：${action}`],操作步骤:['刷新U1本人互动通知页面','查看U1向Beta发出的J1处理结果'],预期结果:[`U1收到J1的已${decision}结果`]}});
 };
 if(['同意 -> 建立好友关系并通知申请人','拒绝 -> 不建立关系并通知申请人'].includes(r.条款)){
  const decision=r.条款.startsWith('同意')?'同意':'拒绝';
  const action=`好友申请接收方U2本人在用户App进入互动通知，点击U1发出的J1申请的${decision}按钮`;
  const state={共同业务对象:'U1向U2发出的好友申请J1',来源状态:'待处理',触发动作:action,执行角色:'好友申请接收方U2本人',操作端:'用户App',目标状态:decision==='同意'?'已同意':'已拒绝',观察端:['用户App']};
  items.push({执行角色:'好友申请发起方U1本人',目标端:'用户App',页面:['friend-list.html'],入口:index.页面['friend-list.html'].file,入口证据:proof,验证子项:`接收方${decision}后申请人好友列表${decision==='同意'?'新增':'不包含'}U2`,场景:'验证好友申请处理后的申请人关系状态',用例类型:'业务流程',状态转换:state,外部配合:[{角色:state.执行角色,端:'用户App',动作:action,时点:'U1打开本人好友列表之前',共同对象:state.共同业务对象,证据:[...r.来源,...proof].map((_,i)=>i)}],用例契约:{前置条件:['U1(ID1001，Alpha)和U2(ID1002，Beta)为正常登录普通用户，无封禁、注销、拉黑，双方从未成为好友；U1向U2发出的J1待处理，双方没有其他申请；通知和关系服务正常，无并发处理','U1已有好友U3(ID1003，Gamma)，没有与U2的好友关系；本人好友列表搜索为空',`外部配合：${action}`],操作步骤:['进入U1本人好友列表','查看Beta对应的好友关系'],预期结果:[`U1好友列表${decision==='同意'?'包含':'不包含'}U2(ID1002，Beta)`]}});
 }
 if(r.条款==='同意 -> 建立好友关系并通知申请人')add('同意');
 if(r.条款==='拒绝 -> 不建立关系并通知申请人'){
  add('拒绝');
  items.push({执行角色:'好友申请接收方U2本人',目标端:'用户App',页面:['friend-list.html'],入口:index.页面['friend-list.html'].file,入口证据:proof,验证子项:'拒绝J1后接收方未建立U1好友关系',场景:'验证拒绝好友申请的关系结果',用例类型:'业务流程',用例契约:{前置条件:['U2(ID1002，Beta)为正常登录普通用户；U1(ID1001，Alpha)向U2发出的J1待处理，双方从未成为好友且无拉黑；U2已有好友U3(ID1003，Gamma)，好友和通知服务正常，无并发申请处理'],操作步骤:['进入U2本人互动通知页面','点击U1的J1拒绝按钮','进入U2本人好友列表','查看Alpha是否为当前好友'],预期结果:['U2好友列表不包含U1(ID1001，Alpha)']}});
 }
 if(r.条款==='同意或拒绝成功 -> 被申请人原记录更新状态，申请人收到结果'){add('同意');add('拒绝');}
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-friend-applicant-results.mjs`)));
