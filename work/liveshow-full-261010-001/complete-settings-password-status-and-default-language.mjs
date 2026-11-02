import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='settings.html')return [];
 const out=[],add=(point,pre,steps,result)=>out.push({执行角色:'用户本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证本人设置页${point}的结果`,用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.条款==='仅显示“已设置”或“未设置”'){
  add('设置页已有密码显示已设置',['普通用户U1(ID1001)本人正常登录，账号已设置当前有效密码Abc12345!；没有密码修改或重置请求'],['进入本人设置页','查看登录密码状态'],'登录密码状态为已设置');
  add('设置页已绑定未设密码显示未设置',['普通用户U1(ID1001)本人通过已绑定Google第三方身份正常登录，已绑定本人手机号+6281234567890，尚未设置登录密码；没有密码或联系方式变更'],['进入本人设置页','查看登录密码状态'],'登录密码状态为未设置');
  add('设置页纯第三方登录密码仍未设置',['普通用户U2(ID1002)本人通过已绑定Google第三方身份正常登录，既未绑定手机号也未绑定邮箱，且尚未设置登录密码；没有密码或联系方式变更'],['进入本人设置页','查看登录密码状态'],'登录密码状态为未设置');
 }
 if(r.条款==='用户端与主播端均支持中文、English、Bahasa Indonesia、Bahasa Melayu，默认 Bahasa Indonesia')add('首次未选语言采用印尼语默认',['普通用户U1(ID1001)本人首次正常登录，新安装App且未作过语言选择，账号侧也没有已保存语言偏好；本条不从旧设备继承偏好'],['进入本人设置页','点击语言入口','查看当前选中语言'],'当前选中语言为Bahasa Indonesia');
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-settings-password-status-and-default-language.mjs`)}));
