import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='search.html'||r.条款!=='关键词为空 -> 提示输入，不进入搜索结果页')return [];
 return [{执行角色:'普通用户',目标端:'用户App',入口:page.file,用例契约:{前置条件:['普通用户U1正常登录，当前在搜索页，搜索框为空且没有提交其他搜索'],操作步骤:['清空搜索框','提交搜索','查看当前输入提示'],预期结果:['搜索页提示需要输入关键词']},验证子项:'空关键词提示必填',场景:'验证未输入搜索词时的输入提示',用例类型:'输入校验'}];
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-search-empty-prompt.mjs`)}));
