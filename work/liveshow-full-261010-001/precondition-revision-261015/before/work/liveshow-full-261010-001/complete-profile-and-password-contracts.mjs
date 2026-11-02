import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page,extraction,index){
 const key=rule.页面[0],t=rule.条款,items=[];
 if(!['auth-profile-completion.html','account-password-change.html','settings.html','admin-recharge-package-detail.html'].includes(key))return items;
 const add=(point,pre,steps,result,extra={})=>items.push({执行角色:'用户',目标端:'用户App',入口:page.file,用例契约:{前置条件:['执行角色为普通账号U1，当前界面语言为中文',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}的${point}`,用例类型:'业务流程',...extra});
 if(key==='auth-profile-completion.html'){
  if(t==='保存 -> 校验昵称 -> 保存资料并进入首页')add('首次补全保存进入首页',['U1为新注册账号，当前首次登录后正在资料补全页面'],['输入昵称“新用户甲”','点击保存按钮','查看当前页面'],'进入首页',{页面:['live-plaza.html']});
  if(t==='跳过 -> 保留系统默认资料并进入首页')add('跳过首次补全进入首页',['U1为新注册账号，当前首次登录后正在资料补全页面'],['点击跳过入口','查看当前页面'],'进入首页',{页面:['live-plaza.html']});
  if(rule.字段==='昵称'&&t==='保存时不能为空，最长 20 个字符'){
   add('首次补全空昵称不进首页',['U1首次登录后正在资料补全页面，头像有效'],['清空昵称','点击保存按钮','查看当前页面'],'仍停留在资料补全页面');
   add('首次补全二十字昵称保存',['U1首次登录后正在资料补全页面，头像有效'],[`输入昵称“${'新'.repeat(20)}”`,'点击保存按钮','点击我的导航入口','查看当前昵称'],`当前昵称为“${'新'.repeat(20)}”`,{页面:['profile.html'],入口证据:extraction.规则.filter(r=>r.页面[0]==='profile.html'&&r.字段==='用户资料').flatMap(r=>r.来源)});
  }
 }
 if(key==='settings.html'){
  if(t==='确认后返回登录页')add('退出登录确认返回登录',['U1已登录且当前会话有效'],['进入设置页面','点击退出登录入口','点击确认退出按钮','查看当前页面'],'返回登录与注册页',{页面:['auth-login-register.html']});
  if(t==='退出登录 -> 二次确认')add('取消退出仍可访问我的',['U1当前已登录，金币余额为50且昵称为“用户甲”'],['进入设置页面','点击退出登录入口','点击取消按钮','点击返回我的入口','查看用户ID'],'我的页面当前用户ID为U1',{页面:['profile.html'],入口证据:extraction.规则.filter(r=>r.页面[0]==='profile.html'&&r.字段==='用户资料').flatMap(r=>r.来源)});
 }
 if(key==='account-password-change.html'){
  if(t==='当前密码错误、新密码不符合规则、新密码与当前密码相同或两次新密码不一致 -> 保留输入并提示对应错误')for(const [point,current,newpass,confirm]of[
   ['错误当前密码不提交','Wrong1234','New12345','New12345'],
   ['新密码不能等于旧密码','Old12345','Old12345','Old12345'],
   ['两次新密码不一致','Old12345','New12345','New98765'],
   ['纯数字新密码不提交','Old12345','12345678','12345678'],
  ])add(point,['U1已登录且当前有效密码为Old12345，无并发密码修改'],['进入修改密码页面',`输入当前密码“${current}”`,`输入新密码“${newpass}”`,`输入确认新密码“${confirm}”`,'点击保存按钮','查看当前密码输入框'],`当前密码输入框仍保留“${current}”`);
  if(t==='校验成功 -> 修改密码并返回设置页')add('合法修改密码返回设置',['U1已登录且当前有效密码为Old12345，无并发密码修改'],['进入修改密码页面','输入当前密码Old12345','输入新密码New12345','输入确认新密码New12345','点击保存按钮','查看当前页面'],'返回设置页',{页面:['settings.html']});
 }
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-profile-and-password-contracts.mjs`)}));
