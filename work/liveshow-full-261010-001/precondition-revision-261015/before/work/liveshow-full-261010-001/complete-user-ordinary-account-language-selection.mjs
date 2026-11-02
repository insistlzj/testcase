import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.规则标识!=='BR-D57B4C521A7AF1'||r.条款!=='选择后立即更新当前语言并关闭抽屉')return [];
 const proof=currentPageEvidence(['settings.html','profile.html']),items=[];
 for(const language of ['中文','English','Bahasa Indonesia','Bahasa Melayu']){
  const pre=[`普通用户U1(ID1001)本人正常登录，没有主播或运营账号身份；当前语言为${language==='中文'?'English':'中文'}；设置服务正常，无并发语言修改、账号切换或退出登录`],steps=['进入本人我的页','点击本人设置入口','点击语言按钮',`点击${language}语言选项`];
  for(const [label,last,result]of [['更新当前语言','查看本人当前语言',`本人当前语言为${language}`],['关闭语言抽屉','查看语言选择抽屉是否仍打开','语言选择抽屉已关闭']])items.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:['settings.html'],入口:page.file,入口证据:proof,验证子项:`普通用户选择${language}${label}`,场景:'验证普通用户本人选择受支持语言后独立状态结果',用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:[...steps,last],预期结果:[result]}});
 }
 return items;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-ordinary-account-language-selection.mjs`)}));
