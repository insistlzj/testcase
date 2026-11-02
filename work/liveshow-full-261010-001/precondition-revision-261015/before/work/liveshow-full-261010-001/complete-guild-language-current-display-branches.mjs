import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-settings.html'||r.条款!=='选择后更新当前语言显示')return [];
 return ['中文','English','Bahasa Indonesia','Bahasa Melayu'].map(language=>({执行角色:'公会长',目标端:'公会App',入口:page.file,验证子项:`${language}语言切换`,场景:`验证公会账号选择${language}后显示本次语言`,用例类型:'逻辑校验',用例契约:{前置条件:['执行角色为公会长，当前账号可正常登录公会App','当前应用语言与本次目标语言不同'],操作步骤:['进入账号设置页面','点击语言入口',`选择${language}`,'查看账号设置中的当前语言显示'],预期结果:[`当前语言显示${language}`]},入口证据:extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&x.字段==='语言').flatMap(x=>x.来源)}));
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-language-current-display-branches.mjs`)}));
