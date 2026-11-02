import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page,extraction,index){
 const key=rule.页面[0],t=rule.条款,out=[];if(!['account-password-set.html','account-password-change.html','account-password-reset.html'].includes(key))return out;
 const set=key==='account-password-set.html',change=key==='account-password-change.html',kind=set?'设置':change?'修改':'重置',button=set?'完成':change?'保存':'重置密码';
 const fixture=`执行角色为正常普通用户U1，当前已登录；已绑定手机号+60 123456789与邮箱user1@example.test，不在注销冷静期；${set?'尚未设置登录密码':'当前有效密码为Old1234!'}，没有并发密码变更；当前语言中文`;
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'用户',目标端:'用户App',入口:page.file,用例契约:{前置条件:[fixture,...pre],操作步骤:[`进入${page.name}页面`,...steps],预期结果:[result]},验证子项:point,场景:`验证${page.name}的${point}`,用例类型:'业务流程',...extra});
 const proof=(p)=>[...index.页面[p].entryEvidence.map(e=>({路径:rule.来源[0].路径,SHA256:rule.来源[0].SHA256,位置:`MainBasis统一需求文档.md:${e.行}`,原文:e.原文,证明内容:'同端实际登录或退出入口'})),...extraction.规则.filter(r=>r.页面[0]===p&&(/登录成功 -> 进入首页|点击使用密码登录|退出登录/.test(r.条款))).flatMap(r=>r.来源)];
 if(t.includes(`校验成功 -> ${kind}密码并返回设置页`))for(const channel of change?['当前密码']:['手机号','邮箱']){
  const steps=change?['输入当前密码“Old1234!”']: [`点击${channel}验证方式`,'点击获取验证码按钮','输入本次有效验证码“534621”'];
  add(`${channel}验证${kind}密码返回设置`,[change?'当前密码验证服务正常':`本次获取验证码服务向当前已绑定${channel}发出验证码534621，该码当前有效且尚未使用`],[...steps,'输入新密码“New1234!”','输入确认密码“New1234!”',`点击${button}按钮`,'查看当前页面'],'返回设置页面',{状态转换:{共同业务对象:'用户登录密码',来源状态:set?'尚未设置':'已有有效密码Old1234!',触发动作:`通过${channel}验证后${kind}密码`,执行角色:'用户',操作端:'用户App',目标状态:'新密码New1234!生效',观察端:['用户App']}});
 }
 if(t==='设置成功后，已绑定手机号和邮箱均可使用该密码登录'||t===`${kind}成功后新密码立即生效，旧密码不可再用于登录`){
  for(const channel of ['手机号','邮箱']){
   const login=channel==='手机号'?'auth-phone-login.html':'auth-email-login.html';
   const before=change?['输入当前密码“Old1234!”']:['点击手机号验证方式','点击获取验证码按钮','输入本次有效验证码“534621”'];
   const shared=[...before,'输入新密码“New1234!”','输入确认密码“New1234!”',`点击${button}按钮`,'点击退出登录入口','点击退出登录确认按钮',`点击${channel}登录入口`,'点击使用密码登录按钮',...(channel==='手机号'?['点击选择国家或地区区号入口','选择马来西亚+60','输入手机号“123456789”']:['输入邮箱“user1@example.test”']),'勾选用户协议和隐私政策'];
   const extra={页面:[login],入口证据:[...proof('settings.html'),...proof(login)],入口:index.页面[login].file};
   add(`${kind}后${channel}使用新密码成功`,[set||!change?'本次获取手机号验证码534621有效且尚未使用':'当前密码验证服务正常；其他登录凭据及服务均可成功处理'],[...shared,'输入密码“New1234!”','点击继续按钮','查看当前页面'],'进入首页页面',extra);
   if(!set)add(`${kind}后${channel}旧密码不能登录`,['本次获取手机号验证码534621有效且尚未使用；此后的登录服务正常，账号未封禁且未进入注销冷静期'],[...shared,'输入密码“Old1234!”','点击继续按钮','查看当前页面'],`仍停留在${channel}登录页面`,{...extra,用例类型:'异常用例'});
  }
 }
 if(!change&&t===`验证码错误、失效或已使用时不${kind}密码，并保留当前输入`)for(const [state,code]of [['错误','123456'],['失效','534621'],['已使用','534621']])add(`${kind}验证码${state}保留输入`,[`U1当前选择已绑定手机号，验证码534621已发出且服务确认该码${state==='错误'?'有效，但输入123456不匹配':state==='失效'?'已过有效期':'此前已成功使用'}`],[`输入验证码“${code}”`,'输入新密码“New1234!”','输入确认密码“New1234!”',`点击${button}按钮`,'查看新密码输入框'],'新密码输入框仍为“New1234!”',{用例类型:'异常用例'});
 if(!change&&t===`验证码不是 6 位或密码不符合规则 -> ${button}按钮不可用`){
  for(const code of ['12345','1234567'])add(`${kind}验证码${code.length}位按钮不可用`,['当前选择已绑定手机号，已发出有效验证码534621'],[`输入验证码“${code}”`,'输入新密码“New1234!”','输入确认密码“New1234!”',`查看${button}按钮状态`],`${button}按钮为不可用`,{用例类型:'异常用例'});
  for(const value of ['Ab12345','Ab1234567890123456789','12345678','abcdefgh'])add(`${kind}密码${value}按钮不可用`,['当前选择已绑定手机号，已发出有效验证码534621'],['输入验证码“534621”',`输入新密码“${value}”`,`输入确认密码“${value}”`,`查看${button}按钮状态`],`${button}按钮为不可用`,{用例类型:'异常用例'});
 }
 return out;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-password-lifecycle-contracts.mjs`)}));
