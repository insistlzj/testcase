import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='account-password-set.html')return [];
 const out=[],base=['普通用户U1正常登录且尚未设置密码，本人已绑定手机号+60123456789和邮箱qa001@example.test，两种联系方式均有效','当前服务及网络正常，没有联系方式或密码的并发变更'];
 const add=(point,pre,steps,result)=>out.push({执行角色:'普通用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证用户设置密码时${point}的当前验证方式`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:['进入设置密码页',...steps],预期结果:[result]}});
 if(r.条款==='可选择已绑定手机号或邮箱')for(const [from,to] of [['手机号','邮箱'],['邮箱','手机号']])add(`密码验证从${from}切换${to}`,[],[`点击${from}验证方式`,`点击${to}验证方式`,'查看当前选中的验证方式'],`当前选中的验证方式为${to}`);
 if(r.条款==='联系方式脱敏展示')for(const [kind,value] of [['手机号','+60123456789'],['邮箱','qa001@example.test']])add(`设置密码${kind}隐藏完整值`,[],[`点击${kind}验证方式`,`查看所选${kind}的联系方式展示`],`联系方式不完整显示“${value}”`);
 if(r.条款==='倒计时结束后可重新获取')for(const kind of ['手机号','邮箱'])add(`${kind}验证码六十秒后可再获取`,['第一次验证码获取已成功，使用受控业务时钟观察；没有切换验证方式或发起其他验证码请求'],[`点击${kind}验证方式`,'点击获取验证码按钮','查看60秒倒计时直至结束','查看获取验证码按钮'],'获取验证码按钮可点击');
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-password-contact-selection.mjs`)}));
