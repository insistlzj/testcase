import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='用户App'||r.页面[0]!=='profile-edit.html')return [];
 const base={执行角色:'普通用户U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['profile.html','profile-edit.html'])};
 const pre=['U1(ID2001)正常登录，原昵称Alpha2001、签名OldText、头像为本轮U1.jpg、背景图为本轮背景甲.png；资料读取及保存服务正常，头像和昵称保持原值，无并发修改；本轮背景乙.png为可正常解码且与原背景内容不同的PNG图片'];
 const make=(point,steps,result)=>({...base,验证子项:point,场景:'验证可选个人资料图片的保存',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:['进入我的页面','点击编辑资料入口',...steps,'点击保存按钮','重新进入本人编辑资料页面',`查看${point}对应图片`],预期结果:[result]}});
 if(r.规则标识==='BR-6A6C8B004C02D7')return [make('本人背景合法图片保存',['点击编辑背景图按钮','上传本轮test-fixtures/背景乙.png图片'],'本人已保存背景图为本轮背景乙.png'),make('本人不另选背景也可保存其他资料',['清空签名输入框','输入签名NewText'],'本人背景图仍为本轮背景甲.png')];
 if(r.规则标识==='BR-6C0E2A28C6809E')return [make('本人不另选头像也可保存其他资料',['清空签名输入框','输入签名NewText'],'本人头像仍为本轮U1.jpg')];
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-profile-optional-image-save.mjs`)));
