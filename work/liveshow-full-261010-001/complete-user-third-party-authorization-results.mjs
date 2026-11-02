import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='auth-login-register.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['auth-login-register.html','live-plaza.html','profile.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const providers=[['Google','使用Google账号'],['Facebook','Facebook登录'],['Apple ID','Apple登录'],['TikTok','TikTok登录']];
 const add=(provider,point,pre,steps,result,target='auth-login-register.html')=>items.push({执行角色:`未登录用户U1本人（${provider}登录）`,目标端:'用户App',页面:[target],入口:index.页面[target].file,入口证据:proof,验证子项:`${provider}${point}`,场景:'验证第三方授权发起及返回后的登录页面状态',用例类型:'异常用例',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.条款==='已勾选协议 -> 点击任一第三方入口 -> 唤起对应平台授权')for(const [provider,button] of providers)add(provider,'同意协议后唤起平台授权',[`设备为iOS，当前App无登录会话；${provider}授权环境可用，授权尚未发起；用户U1可以操作本人第三方账号`],['进入登录与注册页','勾选当前版本用户协议和隐私政策',`点击${button}入口`,`查看${provider}授权界面`],`显示${provider}授权界面`);
 if(r.条款==='用户取消授权、授权失败或未取得有效账号标识 -> 不创建账号、不建立登录会话，停留本页并提示结果')for(const [provider,button] of providers)for(const kind of ['用户取消','授权失败','缺少有效账号标识']){
  const pre=[`设备为iOS，App开始时没有登录会话；${provider}授权环境及App回调观察可用；授权接口可准备本次异常返回，不预设App处理结果`,kind==='缺少有效账号标识'?`${provider}回调不含有效平台账号标识；该第三方身份尚未注册Luma Live账号`:kind==='授权失败'?`${provider}授权回调为失败，未返回可用于登录的有效身份`:`${provider}授权页面允许用户本人取消本次授权`];
  const steps=['进入登录与注册页','勾选当前版本用户协议和隐私政策',`点击${button}入口`,kind==='用户取消'?`在${provider}授权界面点击取消授权`:`触发预置的${provider}${kind}回调`,'查看回到App后的当前页面'];
  add(provider,`${kind}后停留登录页`,pre,steps,'当前页面仍为登录与注册页');
 }
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-third-party-authorization-results.mjs`)));
