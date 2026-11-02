import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='公会App'||r.页面[0]!=='guild-leave-review.html')return [];
 const base={执行角色:'公会长C1本人',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['guild-home.html','guild-leave-review.html'])};
 const pre=['C1(ID4001)正常登录并管理启用公会G1(ID3001)，申请查询服务正常，无并发提交或处理','仅准备G1退会申请L1(H1,ID2101)和L2(H2,ID2102)待公会审核，L3(H3,ID2103)已通过，L4至L6(H4至H6,ID2104至2106)已驳回，L7至L10(H7至H10,ID2107至2110)因公会移除申请人而已失效；各申请来源于不同主播且历史处理完整，当前身份和公会关系与结果一致；另有G2申请L11待审核，C1无G2管理权限','L1申请人H1头像使用本轮test-fixtures/P1.jpg，账号昵称为Alpha2101，与其认证姓名甲不同；申请人ID2101、公会ID3001、公会长ID4001互不相同'];
 const make=(point,tab,tail,result)=>({...base,验证子项:point,场景:'验证退会列表的状态数量和申请人资料',用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:['进入公会首页','点击退会申请入口',`点击${tab}状态页签`,tail],预期结果:[result]}});
 const groups=[['审核中',2,'L1及L2'],['已通过',1,'L3'],['已驳回',3,'L4、L5及L6'],['已失效',4,'L7、L8、L9及L10']];
 if(r.规则标识==='BR-7C63ACA4CBA6CB')return groups.map(([tab,n])=>make(`本会退会${tab}数量为${n}`,tab,`查看${tab}状态申请数量`,`${tab}退会申请数量为${n}`));
 if(r.规则标识==='BR-8C03220E671CE4')return groups.map(([tab,n,ids])=>make(`本会退会${tab}只列相应申请`,tab,'查看当前退会申请列表的申请标识集合',`当前退会申请标识集合仅为${ids}`));
 if(r.规则标识==='BR-281056FE44EE7E')return [['头像','本轮P1.jpg'],['名称','Alpha2101'],['主播ID','2101']].map(([field,value])=>make(`退会申请L1${field}属于申请人H1`,'审核中',`查看申请L1的申请人${field}`,`L1申请人${field}为${value}`));
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-leave-list-counts-and-identities.mjs`)));
