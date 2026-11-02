import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(!['search.html','search-results.html'].includes(r.页面[0])||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['search.html','search-results.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const add=(point,target,pre,steps,result)=>items.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:[target],入口:index.页面[target].file,入口证据:proof,验证子项:point,场景:'验证本人的关键词输入与当前搜索历史',用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 const pre=['普通用户U1已登录；当前搜索服务正常，U2(ID1002)昵称AlphaExact，不是主播；U3(ID1003)昵称BetaOnly，不是主播；除U2之外没有昵称、用户ID或房间号匹配AlphaExact的账号','当前设备无U1搜索历史，未发生其他设备或账号查询，无并发改名'];
 if(r.条款==='必填，去除首尾空格后不能为空')add('搜索去除首尾空格后有效昵称可提交','search-results.html',pre,['进入搜索页','输入关键词“  AlphaExact  ”','点击搜索按钮','查看本次搜索匹配账号集合'],'匹配账号集合包含且仅包含U2(ID1002)');
 if(r.条款==='去除首尾空格后不能为空')add('结果页全空格关键词不能刷新为新结果','search-results.html',pre,['进入搜索页','输入关键词AlphaExact','点击搜索按钮','清空结果页关键词输入框','输入两个ASCII空格','点击搜索按钮','查看本次是否执行新的结果查询'],'本次全空格关键词未执行新的结果查询');
 if(r.条款==='提交关键词后写入搜索历史')add('首次提交昵称后记录本人历史','search.html',pre,['进入搜索页','输入关键词AlphaExact','点击搜索按钮','返回搜索页','查看U1当前搜索历史词集合'],'U1当前搜索历史词集合包含且仅包含AlphaExact');
 if(r.条款==='不展示热门搜索词')add('空历史搜索页不提供热门词','search.html',pre,['进入搜索页','查看是否存在可选择的热门搜索词'],'页面没有可选择的热门搜索词');
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-search-current-inputs.mjs`)));
