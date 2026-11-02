import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[];if(page.endName!=='用户App'||r.条款!=='- 用户身份和主播身份共用账号、个人资料、社交关系及金币资产。')return out;
 const action='对U1当前入会申请A01完成平台终审通过';
 const pre=['执行角色为用户U1本人，当前正常登录用户App；用户ID1001、昵称用户甲，好友仅有唯一昵称好友乙的U2，真实金币120','U1原无主播身份，入会申请A01已通过公会G1初审并待平台终审；账号正常，无其他资料、关系、资产修改或消费',`外部配合平台管理员A1${action}；本条观察前平台审核已成功，身份变化已同步，仍使用U1原有用户账号会话`];
 const proof=(key,re)=>extraction.规则.filter(x=>x.页面[0]===key&&re.test(x.条款)).flatMap(x=>x.来源);
 for(const [point,key,steps,result]of [
  ['成为主播保留同一账号ID','profile.html',['进入本人我的页面','查看本人用户ID'],'本人用户ID仍为1001'],
  ['成为主播保留原昵称','profile.html',['进入本人我的页面','查看本人昵称'],'本人昵称仍为“用户甲”'],
  ['成为主播保留原金币资产','profile.html',['进入本人我的页面','查看真实金币余额'],'真实金币余额仍为120金币'],
  ['成为主播保留原好友关系','friend-list.html',['进入本人我的页面','点击好友数量入口','查看本人好友列表'],'好友列表仍包含昵称“好友乙”']
 ])out.push({执行角色:'用户本人',目标端:'用户App',页面:[key],入口:index.页面[key].file,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证主播身份生效后${point}的同账号数据`,用例类型:'业务流程',入口证据:[...proof('profile.html',/用户 ID|好友|可用金币|共用同一/),...proof('friend-list.html',/昵称|好友/)],外部配合:[{角色:'平台管理员',端:'管理后台',动作:action,时点:'U1上述账号资料、好友和余额基线建立后，本条观察前',共同对象:'U1申请A01及其共用账号',证据:[0]}]});
 for(const [field,value]of [['签名','个人签名甲'],['性别','女'],['地区','Kuala Lumpur'],['生日','2000-01-02']])out.push({执行角色:'用户本人',目标端:'用户App',页面:['profile-edit.html'],入口:index.页面['profile-edit.html'].file,用例契约:{前置条件:[...pre,`平台终审前U1已保存${field}为“${value}”，平台审核期间没有资料更新`],操作步骤:['进入本人我的页面','点击编辑资料入口',`查看${field}当前值`],预期结果:[`${field}仍为“${value}”`]},验证子项:`成为主播保留原${field}`,场景:`验证主播身份生效后原有${field}资料保持`,用例类型:'业务流程',入口证据:proof('profile-edit.html',new RegExp(field)),外部配合:[{角色:'平台管理员',端:'管理后台',动作:action,时点:'U1原资料已保存后，本条观察前',共同对象:'U1申请A01及其个人资料',证据:[0]}]});
 for(const [kind,key,person]of [['关注','my-following.html','关注甲'],['粉丝','follower-list.html','粉丝乙']])out.push({执行角色:'用户本人',目标端:'用户App',页面:[key],入口:index.页面[key].file,用例契约:{前置条件:[...pre,`平台终审前U1已有且只有一名${kind}关系对象，唯一昵称为“${person}”；平台审核期间没有关注或取关操作`],操作步骤:['进入本人我的页面',`点击${kind}数量入口`,`查看本人${kind}列表`],预期结果:[`本人${kind}列表仍包含昵称“${person}”`]},验证子项:`成为主播保留原${kind}关系`,场景:`验证主播身份生效后原有${kind}关系保持`,用例类型:'业务流程',入口证据:[...proof('profile.html',new RegExp(kind)),...proof(key,/昵称|账号/)],外部配合:[{角色:'平台管理员',端:'管理后台',动作:action,时点:'U1原关注及粉丝关系已建立后，本条观察前',共同对象:'U1申请A01及其社交关系',证据:[0]}]});
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-shared-host-account-results.mjs`)}));
