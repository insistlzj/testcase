import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(!['search.html','search-results.html'].includes(r.页面[0]))return [];
 const out=[],base=['普通用户U1已登录且可搜索；主播H1用户ID1001、房间号3001、昵称“主播甲”，当前开播；主播H2用户ID1002、昵称“主播乙”，当前未开播；普通用户U2用户ID2001、昵称“观众甲”，没有主播身份','所准备查询的房间号、用户ID或完整昵称没有其他匹配账号；搜索服务正常，当前账号资料与直播状态已同步'];
 const add=(point,pre,steps,result)=>out.push({执行角色:'普通用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证当前登录用户查询时${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},入口证据:extraction.规则.filter(x=>['search.html','search-results.html'].includes(x.页面[0])&&/提交关键词|刷新搜索|匹配账号|房间号/.test(x.条款)).flatMap(x=>x.来源)});
 if(r.条款==='支持房间号、用户 ID 或用户昵称')for(const [kind,key,actor] of [['房间号','3001','主播甲'],['用户ID','1001','主播甲'],['用户昵称','观众甲','观众甲']])add(`按${kind}查找匹配账号`,[],['进入搜索页',`输入搜索关键词${key}`,'点击搜索按钮','查看搜索结果昵称'],`搜索结果包含昵称“${actor}”`);
 if(r.条款==='回填来源页关键词')add('搜索结果输入框回填提交词',[],['进入搜索页','输入搜索关键词主播甲','点击搜索按钮','查看搜索结果页的搜索输入框'],'搜索输入框为“主播甲”');
 if(r.条款==='按账号搜索，每个匹配账号展示一条结果')add('同一主播昵称和ID匹配仅一条结果',['H1昵称设置为“1001主播甲”；关键词1001同时匹配H1用户ID与其昵称，其他账号均不匹配'],['进入搜索结果页','输入搜索关键词1001','点击搜索按钮','查看H1的匹配结果数量'],'H1账号结果仅有1条');
 if(r.条款==='有主播身份且正在直播时显示「直播中」标记，未开播主播及非主播账号均不显示')for(const [key,point,result] of [['主播甲','开播主播结果显示直播中','主播甲结果显示“直播中”标记'],['主播乙','未开播主播结果没有直播中','主播乙结果不显示“直播中”标记'],['观众甲','非主播结果没有直播中','观众甲结果不显示“直播中”标记']])add(point,[],['进入搜索结果页',`输入搜索关键词${key}`,'点击搜索按钮','查看所选账号的直播状态标记'],result);
 if(r.条款==='修改关键词并提交 -> 刷新搜索结果'){
  add('修改搜索关键词更新匹配账号',['当前搜索结果词为主播甲，已显示H1；普通用户U2唯一昵称观众甲'],['进入当前搜索结果页','输入搜索关键词观众甲','点击搜索按钮','查看搜索结果昵称'],'搜索结果包含昵称“观众甲”');
  add('修改搜索关键词移除旧词结果',['当前搜索结果词为主播甲，已显示H1；普通用户U2唯一昵称观众甲'],['进入当前搜索结果页','输入搜索关键词观众甲','点击搜索按钮','查看搜索结果昵称'],'搜索结果不包含昵称“主播甲”');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-search-query-and-live-state.mjs`)}));
