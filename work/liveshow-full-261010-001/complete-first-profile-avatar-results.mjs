import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='用户App'||r.页面[0]!=='auth-profile-completion.html')return [];
 const base={执行角色:'新注册普通用户U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['auth-profile-completion.html','live-plaza.html','profile.html'])};
 const pre=['U1首次第三方授权已成功建立账号并进入资料补全页，查询与资料保存服务正常，无并发修改；本次系统默认昵称为User2001，默认头像A0使用本轮test-fixtures/D1.png，预置可选头像A1使用test-fixtures/U1-new.jpg，两张图片内容不同且可正常解码'];
 const make=(point,steps,result)=>({...base,验证子项:point,场景:'验证新用户首次资料补全的头像和保存去向',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 const choose=['点击更换头像','选择预置头像A1'];
 if(r.规则标识==='BR-BF746D53322F93')return [make('首次补全默认头像采用系统A0',['查看资料补全页的当前头像'],'当前头像为本次系统默认头像A0'),make('首次补全选择预置A1更新头像',[...choose,'查看资料补全页的当前头像'],'当前头像预览为所选预置头像A1')];
 if(r.规则标识==='BR-EFE3EF1608E194')return [make('首次补全保存采用所选A1头像',[...choose,'清空昵称输入框','输入昵称Alpha2001','点击保存并进入首页','点击我的入口','查看本人头像'],'本人头像为所选预置头像A1'),make('首次补全修改后跳过仍用系统A0',[...choose,'清空昵称输入框','输入昵称Alpha2001','点击先跳过以后再改','点击我的入口','查看本人头像'],'本人头像仍为系统默认头像A0'),make('首次补全修改后跳过仍用系统昵称',[...choose,'清空昵称输入框','输入昵称Alpha2001','点击先跳过以后再改','点击我的入口','查看本人昵称'],'本人昵称仍为系统默认昵称User2001')];
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-first-profile-avatar-results.mjs`)));
