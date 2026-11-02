import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-home.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款')||r.条款!=='普通礼物、定制礼物按成功实际消费金币计入')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='guild-home.html'&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 return [{执行角色:'公会长A1本人',目标端:'公会App',页面:['guild-home.html'],入口:index.页面['guild-home.html'].file,入口证据:proof,验证子项:'公会当日普通定制收益累计170金币',场景:'验证今日收益按本会真实成功礼物消费汇总',用例类型:'逻辑校验',用例契约:{前置条件:['A1已登录并当前管理启用公会G1；业务日期2026年10月13日，数据已同步且无并发收支；H1、H2在全部下述事件发生时均属G1，H3属G2','当日普通用户成功送给H1普通礼物10金币每份共3份、定制礼物20金币每份共2份；成功送给H2普通礼物10金币每份共5份、定制礼物10金币每份共5份；这些成功交易均为真实金币，已完成且未撤销','G1运营号O1另赠送1000虚拟金币普通礼物；普通用户另有失败普通礼物请求5000金币；H3在G2收到成功真实礼物9000金币；H1昨日收礼7000金币；没有其他真实礼物、幸运礼物或门票收益；公会分成金额另为34金币，不作为主播收益'],操作步骤:['进入当前G1公会首页','查看今日概况中的当日收益'],'预期结果':['当日收益为170金币']}}];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-home-real-gift-income.mjs`)));
