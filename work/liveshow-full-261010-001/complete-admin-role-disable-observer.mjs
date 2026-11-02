import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='admin-system-role.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款')||r.条款!=='停用后关联账号立即失去该角色权限')return [];
 const proof=extraction.规则.filter(x=>['admin-system-role.html','admin-system-role-detail.html','admin-system-account-detail.html','admin-gift-list.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const action='内置超级管理员A1本人在管理后台进入角色管理，点击R1角色状态开关，查看影响账号确认弹窗后点击确认';
 const state={共同业务对象:'自定义角色R1启停及A2菜单权限',来源状态:'R1启用，A2仅绑定R1，可访问普通礼物管理',触发动作:action,执行角色:'内置超级管理员A1本人',操作端:'管理后台',目标状态:'R1停用，A2失去R1提供的普通礼物管理权限',观察端:['管理后台']};
 return [{执行角色:'普通后台账号A2本人',目标端:'管理后台',页面:['admin-gift-list.html'],入口:index.页面['admin-gift-list.html'].file,入口证据:proof,验证子项:'角色停用使既有会话A2失去普通礼物权限',场景:'验证角色停用即时限制关联账号原有菜单访问',用例类型:'业务流程',状态转换:state,
 外部配合:[{角色:state.执行角色,端:'管理后台',动作:action,时点:'A2刷新原普通礼物管理页面之前',共同对象:state.共同业务对象,证据:[...r.来源,...proof].map((e,i)=>e.页面==='admin-system-role.html'?i:-1).filter(i=>i>=0)}],
 用例契约:{前置条件:['A2(ID3001)为启用后台账号，仅绑定启用自定义角色R1(ID4001，AlphaRole)；R1已授予普通礼物菜单，A2的有效会话已打开普通礼物管理页；A2不是内置超级管理员','A1为内置超级管理员，R1不是内置角色；状态变更及权限服务正常，无其他账号或角色变更，不重新登录A2',`外部配合：${action}`],操作步骤:['刷新A2原普通礼物管理页','查看A2是否仍能访问本页业务内容'],预期结果:['A2不能继续访问普通礼物管理页业务内容']}}];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-role-disable-observer.mjs`)));
