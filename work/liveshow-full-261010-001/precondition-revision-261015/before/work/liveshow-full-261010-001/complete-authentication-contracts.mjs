import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page,extraction,index){
 const key=rule.页面[0],t=rule.条款,items=[];
 if(!['auth-login-register.html','auth-phone-login.html','auth-email-login.html'].includes(key))return items;
 const add=(point,pre,steps,result,extra={})=>items.push({执行角色:'用户',目标端:'用户App',入口:page.file,用例契约:{前置条件:['执行角色为待登录普通用户，当前未建立登录会话',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}的${point}`,用例类型:'业务流程',...extra});
 if(key==='auth-login-register.html'){
  const providers=['Google','Facebook','Apple ID','TikTok'],entry=p=>p==='Apple ID'?'Apple 登录':p==='Google'?'使用 Google 账号':`${p} 登录`;
  const device=p=>p==='Apple ID'?'当前设备为iOS':'当前设备支持该第三方登录入口';
  if(t.startsWith('未勾选协议 ->'))for(const p of providers)add(`${p}未同意协议不授权`,[device(p),'当前版本用户协议与隐私政策未勾选'],['进入登录与注册页面',`点击${entry(p)}入口`,`查看${p}授权页是否出现`],`未唤起${p}授权页`);
  if(t==='Apple ID 仅在 iOS 展示'){
   add('iOS展示Apple入口',['当前设备为iOS'],['进入登录与注册页面','查看Apple登录入口'],'显示Apple登录入口');
   add('Android不展示Apple入口',['当前设备为Android'],['进入登录与注册页面','查看Apple登录入口'],'不显示Apple登录入口');
  }
  const flows=[
   ['已有账号 -> 建立登录会话并进入首页','已有账号授权成功','第三方服务返回已绑定正常账号U1的有效授权标识','登录后进入首页', 'live-plaza.html'],
   ['所有新注册账号首次授权成功 -> 自动创建账号，生成用户 ID、默认昵称和默认头像，并进入资料补全','首次授权进入补全','第三方服务返回从未绑定任何Luma Live账号的有效授权标识','进入资料补全页面','auth-profile-completion.html'],
   ['第三方授权失败 -> 停留本页并 Toast 提示“登录失败，请重试”','第三方授权失败','第三方服务返回授权失败结果','提示“登录失败，请重试”',key],
   ['取消授权 -> Toast 提示“已取消授权”','用户取消授权','第三方服务返回用户取消授权结果','提示“已取消授权”',key],
   ['授权成功但账号已封禁 -> 停留本页并 Toast 提示“账号已被封禁”','封禁账号禁止登录','第三方服务返回已绑定封禁账号U1的有效授权标识','提示“账号已被封禁”',key],
   ['账号处于注销冷静期 -> 展示可取消截止时间及“暂不取消、取消注销”','冷静期进入取消注销弹窗','第三方服务返回已绑定注销冷静期账号U1的有效授权标识','显示注销冷静期弹窗',key],
  ];
  for(const [clause,point,action,result,observer]of flows)if(t===clause)for(const p of providers){
   if(observer!==key&&!index.页面[observer])continue;
   add(`${p}${point}`,[device(p),'已同意当前版本用户协议和隐私政策',`测试配合${action}；账号无其他登录设备或并发处置`],['进入登录与注册页面',`点击${entry(p)}入口`,'查看App返回结果'],result,{...(observer!==key?{页面:[observer]}:{}),外部配合:[{角色:`${p}授权服务`,端:'第三方授权服务',动作:action,时点:'点击第三方登录入口后的本次授权回调',共同对象:'本次第三方账号标识与Luma Live账号绑定',证据:[0]}]});
  }
  if(t==='取消注销后恢复账号并直接登录')add('冷静期确认取消注销直接登录',['已有账号U1处于注销冷静期，本次已成功验证有效登录凭据，当前显示注销冷静期弹窗，尚未过取消截止时间'],['点击取消注销按钮','查看App当前页面'],'进入首页',{页面:['live-plaza.html'],状态转换:{共同业务对象:'用户账号注销流程',来源状态:'注销冷静期',触发动作:'确认取消注销',执行角色:'用户',操作端:'用户App',目标状态:'账号恢复且登录',观察端:['用户App']}});
 }
 if(key==='auth-phone-login.html'||key==='auth-email-login.html'){
  const phone=key==='auth-phone-login.html',contact=phone?'手机号':'邮箱',value=phone?'81234567890':'user.one@example.com',mode=phone?'短信验证码登录':'邮箱验证码登录';
  const valid=[`U1为已绑定${contact}的正常已有账号，${phone?'国家区号为+62，':''}${contact}为${value}，当前未登录且非注销冷静期`,'已同意当前版本协议，当前使用验证码登录'];
  const start=[`进入${page.name}页面`,phone?'选择国家区号+62':`查看${mode}方式`,`输入${contact}“${value}”`];
  if(rule.字段==='验证码'&&t==='6 位数字，有效期 5 分钟'){
   add(`${contact}验证码未满五分钟可登录`,[...valid,'服务端为本次绑定联系方式发出验证码123456；当前受控业务时点距发出4分59秒，验证码未用过且无错误尝试'],[...start,'输入验证码123456','点击继续按钮','查看App当前页面'],'进入首页',{页面:['live-plaza.html']});
   add(`${contact}验证码超五分钟失效`,[...valid,'本次验证码123456已发出5分1秒，未用过且无错误尝试；所有输入格式合法'],[...start,'输入验证码123456','点击继续按钮','查看App当前页面'],`仍停留在${page.name}页面`,{用例类型:'异常用例'});
  }
  if(rule.字段==='验证码'&&t==='连续错误 5 次后当前验证码失效')add(`${contact}第五次错误使验证码失效`,[...valid,'本次正确验证码123456发出未满5分钟，已连续输入错误验证码000000四次，之后尚未重新获取验证码'],[...start,'输入错误验证码000000','点击继续按钮','输入正确验证码123456','点击继续按钮','查看App当前页面'],`仍停留在${page.name}页面`,{用例类型:'异常用例'});
  if(t==='发送后倒计时 60 秒，期间不可重复获取')add(`${contact}获取后倒计时内禁重复`,[...valid,'当前可以获取新验证码，联系方式有效'],[...start,'点击获取验证码按钮','查看获取验证码按钮状态'],'获取验证码按钮不可用');
  if(t==='凭证验证成功但账号处于注销冷静期时，不建立常规登录会话，进入登录与注册页展示冷静期弹窗')add(`${contact}冷静期显示注销弹窗`,[`U1已绑定有效${contact}${value}且处于注销冷静期，当前未登录；本次验证码123456有效且未使用，已同意当前版本协议`],[...start,'输入验证码123456','点击继续按钮','查看App当前页面'],'显示注销冷静期弹窗',{页面:['auth-login-register.html']});
 }
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-authentication-contracts.mjs`)}));
