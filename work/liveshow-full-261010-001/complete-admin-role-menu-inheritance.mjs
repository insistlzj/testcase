import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='admin-system-role-detail.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['admin-system-role.html','admin-system-role-detail.html','admin-system-account-detail.html','admin-gift-list.html','admin-custom-gift.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 if(r.条款==='与后台一级、二级菜单一致')return [{执行角色:'内置超级管理员A1本人',目标端:'管理后台',页面:['admin-system-role-detail.html'],入口:index.页面['admin-system-role-detail.html'].file,入口证据:proof,验证子项:'角色权限树对应后台完整菜单路径',场景:'验证菜单权限节点与当前后台业务菜单对应',用例类型:'逻辑校验',用例契约:{前置条件:['A1为内置超级管理员且当前会话有效，具有全部后台权限；当前后台菜单配置已生效且无并发菜单变更；R1(ID4001)为可编辑自定义角色'],操作步骤:['展开当前后台所有一级菜单','查看并记录一级及二级菜单完整路径集合M','进入角色管理并点击R1编辑入口','点击全部展开按钮','查看权限树全部一级及二级节点路径集合T','对比集合M和T'],预期结果:['权限树节点路径集合T与后台菜单路径集合M完全相同']}}];
 if(r.条款!=='保存 -> 校验名称和权限 -> 对关联账号立即生效')return [];
 return ['授予','撤销','空名拒绝','重名拒绝'].map(kind=>{
  const granted=kind!=='授予',rejected=kind.endsWith('拒绝'),external=`内置超级管理员A1本人在管理后台进入角色管理并点击R1(ID4001)编辑入口，${kind==='空名拒绝'?'清空角色名称':kind==='重名拒绝'?'清空角色名称并输入其他角色R2已使用的BetaRole':'保持唯一角色名称AlphaRole'}，${kind==='授予'?'勾选':'取消勾选'}普通礼物叶子菜单权限，保留定制礼物权限并点击保存`;
  const citations=[...r.来源,...proof].map((e,i)=>e.页面==='admin-system-role-detail.html'?i:-1).filter(i=>i>=0),allowed=kind==='授予'||rejected;
  const core={共同业务对象:'自定义角色R1的普通礼物菜单授权',来源状态:`R1启用，普通礼物权限${granted?'开启':'关闭'}，定制礼物权限开启`,触发动作:external,执行角色:'内置超级管理员A1本人',操作端:'管理后台',目标状态:`R1普通礼物权限${allowed?'开启':'关闭'}，关联账号A2即时继承当前授权`,观察端:['管理后台']};
  return {执行角色:'普通后台账号A2本人',目标端:'管理后台',页面:['admin-gift-list.html'],入口:index.页面['admin-gift-list.html'].file,入口证据:proof,验证子项:`角色普通礼物权限${kind}对A2生效`,场景:'验证关联后台账号即时继承角色保存结果',用例类型:'业务流程',状态转换:core,
   外部配合:[{角色:'内置超级管理员A1本人',端:'管理后台',动作:external,时点:'A2刷新定制礼物页之前',共同对象:core.共同业务对象,证据:citations}],
   用例契约:{前置条件:[`A2(ID3001)为启用的普通后台账号，所属角色仅为启用的自定义R1(ID4001，AlphaRole)；R1当前普通礼物权限${granted?'开启':'关闭'}，定制礼物权限开启；R2(ID4002)使用唯一名称BetaRole；A2已有有效会话并停留在已授权的定制礼物页，不是内置超级管理员`,
    'A1为内置超级管理员，可编辑自定义R1；没有其他角色、账号状态或菜单变更；R1变更请求及授权服务已经处理完毕；不预设A2刷新后的授权结果',`外部配合：${external}`],
    操作步骤:['刷新A2当前定制礼物页',allowed?'点击普通礼物菜单入口':'点击仍可执行的普通礼物菜单入口；入口不存在或不可执行时跳过点击','查看普通礼物页是否可访问'],预期结果:[allowed?'A2可访问普通礼物管理页':'A2不能访问普通礼物管理页']}};
 });
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-role-menu-inheritance.mjs`)));
