import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='auth-profile-completion.html')return [];
 const pre=['执行角色为首次登录的普通新账号U1，当前正在资料补全页面，系统默认昵称为系统用户甲，头像为系统默认头像；账号未封禁、未处于注销冷静期','当前没有其他设备登录、资料修改或内容风控拦截，本次不更换头像'];
 const item=(point,steps,result,observation=page.file,proof=[])=>({执行角色:'首次登录普通用户U1本人',目标端:'用户App',入口:page.file,页面:[Object.keys(index.页面).find(k=>index.页面[k].file===observation)],验证子项:point,场景:`验证首次登录资料补全的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:proof});
 const profile=index.页面['profile.html'];
 const proof=extraction.规则.filter(x=>x.页面?.[0]==='profile.html'&&x.条款.includes('展示当前账号头像')).flatMap(x=>x.来源);
 if(r.条款==='保存 -> 校验昵称 -> 保存资料并进入首页'){
  return ['甲','甲乙丙丁戊己庚辛壬癸甲乙丙丁戊己庚辛壬癸'].flatMap(name=>{
   const steps=['清空昵称输入框',`输入昵称${name}`,'点击保存并进入首页按钮'];
   return [item(`首次补全${name.length}字昵称保存进入首页`,[...steps,'查看当前页面'],'当前页面为首页'),item(`首次补全${name.length}字昵称保存本人资料`,[...steps,'从首页进入本人我的页面','查看U1本人的昵称'],`U1本人的昵称为${name}`,profile.file,proof)];
  });
 }
 if(r.条款==='跳过 -> 保留系统默认资料并进入首页')return [
  item('首次补全跳过进入首页',['清空昵称输入框','输入尚未保存的昵称临时昵称乙','点击先跳过以后再改按钮','查看当前页面'],'当前页面为首页'),
  item('首次补全跳过保留系统昵称',['清空昵称输入框','输入尚未保存的昵称临时昵称乙','点击先跳过以后再改按钮','从首页进入本人我的页面','查看U1本人的昵称'],'U1本人的昵称为系统用户甲',profile.file,proof),
  item('首次补全跳过保留系统头像',['记录资料补全页初始系统默认头像','点击先跳过以后再改按钮','从首页进入本人我的页面','比较U1本人头像与本次补全页初始系统默认头像'],'U1本人的头像与本次补全页初始系统默认头像一致',profile.file,proof)
 ];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-first-login-profile-paths.mjs`)}));
