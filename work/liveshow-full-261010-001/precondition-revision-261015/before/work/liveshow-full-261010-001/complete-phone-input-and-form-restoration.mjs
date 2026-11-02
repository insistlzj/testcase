import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='用户App'||!['auth-phone-login.html','auth-country-select.html'].includes(r.页面[0]))return [];
 const base={执行角色:'待登录普通用户U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['auth-phone-login.html','auth-country-select.html'])};
 const make=(point,pre,steps,result,type='功能需求')=>({...base,验证子项:point,场景:'验证手机号登录的输入校验与区号选择状态恢复',用例类型:type,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 const clean=['当前设备没有登录会话，App语言为中文；手机号登录及国家选择查询服务正常；本次无并发登录或验证码发送，未处于发送倒计时'];
 if(r.规则标识==='BR-EA75D13ACE5419')return [make('手机号首次进入默认验证码方式',clean,['进入登录与注册页面','点击手机号登录入口','查看当前登录凭证输入方式'],'当前登录方式为短信验证码登录')];
 if(r.规则标识==='BR-CDEAA9734430B8')return [['MY','+60','设备地区马来西亚'],['无法识别','+62','设备地区不可识别']].map(([region,code,point])=>make('手机号入口'+point+'默认区号',[...clean,`设备地区为${region}；手机号登录支持地区包含印度尼西亚+62与马来西亚+60，当前没有保存的区号选择`],['进入登录与注册页面','点击手机号登录入口','查看国家或地区区号入口'],`区号入口显示${code}`));
 if(r.规则标识==='BR-5B13A20074B696')return [make('手机号区号入口不附国旗',[...clean,'当前选中区号为马来西亚+60'],['进入手机号登录页面','查看区号入口'],'区号入口不显示国旗')];
 if(r.规则标识==='BR-62A1B06971D121'||r.规则标识==='BR-EC609E624D32F3')return [7,8,15,16].map(n=>{const phone='8'.repeat(n),valid=n>=8&&n<=15;return make(`手机号${n}位获取验证码可用性`,[...clean,'当前区号为+62，手机号输入框为空'],['进入手机号登录页面',`输入手机号${phone}`,'查看获取验证码按钮'],`获取验证码按钮${valid?'可用':'不可用'}`,valid?'逻辑校验':'异常用例');});
 if(r.规则标识==='BR-DB296F084F086D')return [['空','',false],['七位','Ab1234!',false],['八位字母数字','Ab123456',true],['八位字母符号','Abcdef!?',true],['八位数字符号','123456!?',true],['八位三类','Ab1234!?',true],['二十位','Abc1234567890123456!',true],['二十一位','Abc12345678901234567!',false],['仅字母','abcdefgh',false],['仅数字','12345678',false],['仅符号','!@#$%^&*',false]].map(([label,pwd,valid])=>make(`手机号密码${label}继续按钮可用性`,[...clean,'手机号81234567890、区号+62有效；当前协议已勾选，当前使用密码登录；密码输入框为空'],['查看当前密码登录表单',...(pwd?[`输入密码${pwd}`]:['清空密码输入框']),'查看继续按钮'],`继续按钮${valid?'可用':'不可用'}`,valid?'逻辑校验':'异常用例'));
 if(r.规则标识==='BR-23F6AB7B2A3FE0')return [make('手机号切换为密码凭证方式',clean,['进入手机号登录页面','点击使用密码登录','查看登录凭证方式'],'当前登录方式为密码登录'),make('手机号从密码切回验证码方式',clean,['进入手机号登录页面','点击使用密码登录','点击短信验证码登录','查看登录凭证方式'],'当前登录方式为短信验证码登录')];
 if(r.规则标识==='BR-CFB13EB6F41A95')return ['密码','短信验证码'].flatMap(mode=>[true,false].flatMap(checked=>{
  const pre=[...clean,`当前位于手机号登录页面，原区号+62，手机号81234567890已输入，登录方式为${mode}登录，协议${checked?'已勾选':'未勾选'}；支持地区包含马来西亚+60`];
  const steps=['点击区号入口','选择马来西亚+60'];
  const values=[['新区号','区号入口显示+60'],['协议状态',`协议复选框保持${checked?'勾选':'未勾选'}状态`]];
  if(mode==='密码'&&checked)values.push(['手机号','手机号输入框保持81234567890'],['密码方式','当前登录方式保持密码登录']);
  return values.map(([field,result])=>make(`选择区号后${mode}协议${checked?'勾选':'未勾选'}${field}`,pre,[...steps,`查看返回后${field}`],result,'业务流程'));
 }));
 if(r.规则标识==='BR-F2712E0D5F7F40')return ['密码','短信验证码'].flatMap(mode=>[true,false].flatMap(checked=>{
  const pre=[...clean,`当前位于手机号登录页面，原区号+62，手机号81234567890已输入，登录方式为${mode}登录，协议${checked?'已勾选':'未勾选'}`];
  return [['手机号','手机号输入框保持81234567890'],['登录方式',`当前登录方式保持${mode}登录`],['协议状态',`协议复选框保持${checked?'勾选':'未勾选'}状态`]].map(([field,result])=>make(`返回区号选择后${mode}协议${checked?'勾选':'未勾选'}${field}`,pre,['点击区号入口','点击返回手机号登录',`查看返回后${field}`],result,'业务流程'));
 }));
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-phone-input-and-form-restoration.mjs`)));
