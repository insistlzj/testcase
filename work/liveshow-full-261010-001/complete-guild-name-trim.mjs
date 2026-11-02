import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='guild-profile.html'||r.条款!=='必填，去除首尾空格后最多 40 字')return [];
 return [1,40].map(n=>{const name='甲'.repeat(n);return {执行角色:'当前管理G1的公会长C1本人',目标端:'公会App',入口:page.file,验证子项:`公会名称首尾空格去除后${n}字可保存`,场景:`验证公会长保存名称时先去除首尾空格再判断${n}字长度`,用例类型:'逻辑校验',用例契约:{前置条件:['平台创建的公会长C1账号启用并正常登录，当前管理启用公会G1(ID2001)，原名称公会甲；C2管理G2(ID2002)，名称公会乙','G1 Logo及其他资料有效，保存服务与网络正常，无并发资料变更'],操作步骤:['进入当前G1公会资料页面',`输入公会名称“  ${name}  ”，首尾各两个半角空格`,'点击保存资料按钮','重新进入G1公会资料页面','查看公会名称'],预期结果:[`G1公会名称为“${name}”，不含首尾空格`]}};});
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-name-trim.mjs`)}));
