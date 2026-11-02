import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='account-password-set.html')return [];
 const out=[],base=['普通用户U1正常登录且尚未设置密码，已绑定本人手机号及邮箱；当前无并发密码设置','已在设置密码页选择本人已绑定手机号，获取有效且未使用验证码534621，校验服务正常；本次输入和提交不超过验证码有效期'];
 const add=(point,password,code,steps,result)=>out.push({执行角色:'普通用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证首次设置密码时${point}的提交结果`,用例类型:'逻辑校验',用例契约:{前置条件:base,操作步骤:['进入设置密码页','选择已绑定手机号验证方式',code===null?'清空验证码输入框':`输入验证码${code}`,`输入登录密码${password}`,`输入确认密码${password}`,...steps],预期结果:[result]},入口证据:extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/8-20|2 种|6 位|有效验证码/.test(x.条款)).flatMap(x=>x.来源)});
 if(r.条款==='校验成功 -> 设置密码并返回设置页')for(const [point,password] of [['密码八位字母数字可设置','Ab123456'],['密码二十位字母数字可设置','Ab123456789012345678'],['密码字母符号可设置','Abcdef!!'],['密码数字符号可设置','123456!!']]){
  if(point.includes('二十')&&password.length!==20)throw Error('二十位密码数据长度错误');
  add(point,password,'534621',['点击完成按钮','查看设置完成后的页面'],'返回设置页面');
 }
 if(r.条款==='验证码不是 6 位或密码不符合规则 -> 完成按钮不可用'){
  add('空验证码禁止完成设置','Ab123456',null,['查看完成按钮'],'完成按钮不可用');
  add('六位非数字验证码禁止完成设置','Ab123456','abcxyz',['查看完成按钮'],'完成按钮不可用');
  add('仅符号密码禁止完成设置','!!!!!!!!','534621',['查看完成按钮'],'完成按钮不可用');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-password-set-valid-inputs.mjs`)}));
