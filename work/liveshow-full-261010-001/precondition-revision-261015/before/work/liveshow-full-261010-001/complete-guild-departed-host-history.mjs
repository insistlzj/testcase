import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(!['guild-host-list.html','guild-host-summary.html','guild-host-detail.html'].includes(r.页面[0])||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['guild-host-list.html','guild-host-summary.html','guild-host-detail.html','guild-hosts.html'].includes(x.页面[0])&&!x.来源.some(e=>e.证据类型==='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const pre=['业务时间为2026-10-13 18:00；A1为正常登录公会长，管理启用公会G1；H1(ID1001，AlphaHost)于10月11日00:00加入G1，12日00:00退会后已加入另一公会G2，当前仍是主播；H2(ID1002，BetaHost)仍在G1','H1在G1关系期间10月11日完成S1、S2，两场正常有效推流分别60、120分钟；普通礼物成功实际消费分别30、70金币；没有暂停、运营号虚拟金币、失败消费、幸运礼物或门票；本期分成记录为20金币，与100收益金币区分','H1于10月10日加入G1前在其他公会产生500金币及240分钟直播记录；10月13日在G2产生400金币及180分钟直播记录；H2于10月11日在G1产生20金币及60分钟直播记录；除此没有上述周期相关记录；服务正常，无关系、直播记录或金币并发变更'];
 const add=(point,steps,result)=>items.push({执行角色:'公会长A1本人',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:proof,验证子项:point,场景:'验证历史退会主播在原公会的数据保留与范围隔离',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 const list=['进入G1主播数据列表','选择自定义日期2026-10-10至2026-10-13并点击确定','查看H1(ID1001，AlphaHost)的列表记录'];
 const summary=['进入G1主播数据列表','选择自定义日期2026-10-10至2026-10-13并点击确定','点击H1(ID1001，AlphaHost)记录','选择日数据','选择自定义日期2026-10-10至2026-10-13并点击确定'];
 if(r.页面[0]==='guild-host-list.html'){
  if(['已退会主播保留历史业绩并显示【退会】','历史退会主播显示【退会】，保留归属当前公会期间的业绩'].includes(r.条款)){
   add('退会H1原公会列表保留退会标记',list,'H1记录显示【退会】');
   add('退会H1原公会列表历史收益为100金币',list,'H1所选周期收益为100金币');
  }
  if(r.条款==='统计以直播发生时的公会关系为准')add('退会H1原公会列表历史收益为100金币',list,'H1所选周期收益为100金币');
 }
 if(r.页面[0]==='guild-host-summary.html'){
  if(r.条款==='已退会显示【退会】')add('退会H1原公会数据页显示退会标记',summary,'H1主播数据页显示【退会】');
  if(['仅统计主播在当前公会关系有效期间产生的数据','主播转会前或转入其他公会后的数据不展示'].includes(r.条款)){
   add('退会H1原公会仅保留10月11日收益100', [...summary,'查看H1日收益记录集合'],'H1日收益记录集合仅包含10月11日100金币');
   add('退会H1原公会仅保留10月11日时长3小时',[...summary,'查看H1日直播时长记录集合'],'H1日直播时长记录集合仅包含10月11日3小时0分钟');
  }
  if(r.条款==='有效天不跨公会合并')add('退会H1原公会月有效天不并入G2',[...summary,'点击月数据','查看H1的2026年10月有效天数'],'H1在G1的2026年10月有效天数为1');
 }
 if(r.页面[0]==='guild-host-detail.html'&&r.条款==='已退会显示【退会】，不显示管理入口'){
  const steps=[...summary,'点击H1主页入口','查看H1原公会主播详情'];
  add('退会H1原公会详情显示退会标记',steps,'H1详情显示【退会】');
  add('退会H1原公会详情不显示管理入口',steps,'H1详情不显示管理入口');
 }
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-departed-host-history.mjs`)));
