import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='guild-host-summary.html'||!['BR-BCD41C4A1AB167','BR-DFCE86963DF01D'].includes(r.规则标识)||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['guild-host-summary.html','guild-host-list.html']);
 const pre=['公会长C1本人正常登录，管理启用公会G1；有本会历史主播业绩查看权限；业务日期2026年10月14日，数据已同步，无并发直播、关注或关系变更',
 'H1(ID1001，主播甲)仅在2026年10月5日12:00至10月6日12:00属于G1；此前属于G0，此后属于G2；公会关系均已真实生效且不存在重叠，H1现仍为G2主播',
 'H1在G0于10月5日09:00至10:00完成直播，新增4名普通账号关注、成功普通礼物收益400金币；同日G1于12:00至14:00完成直播，新增2名普通账号关注、成功普通礼物收益100金币；10月6日G1于09:00至10:00完成直播，新增1名普通账号关注、成功普通礼物收益50金币；同日G2于15:00至19:00完成直播，新增3名普通账号关注、成功普通礼物收益600金币',
 '上述四场均为正常有效直播，没有暂停、重复粉丝、运营号、门票、幸运礼物、失败或撤销消费；关注各为不同账号且没有取关；10月其他日期没有H1直播、收益或新增关注；H2属于G1，同月另有5小时、7名新增关注和900金币，不能计入H1'];
 const base=['进入G1主播数据列表','点击快捷日期入口','选择本月','点击历史主播H1(ID1001，主播甲)记录'];
 const add=(point,steps,result)=>items.push({执行角色:'公会长C1本人',目标端:'公会App',页面:['guild-host-summary.html'],入口:page.file,入口证据:proof,验证子项:point,场景:'验证主播转入前及转出后数据不混入G1关系内的日月业绩',用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 for(const [day,hours,fans,coins]of [['10月5日',2,2,100],['10月6日',1,1,50]])for(const [field,result]of [['直播时长',`${hours}小时0分钟`],['新增粉丝',`${fans}人`],['收益',`${coins}金币`]])add(`转会${day}${field}只计G1`,[...base,'点击日数据页签','点击日快捷日期入口','选择本月',`查看H1的2026年${day}行${field}`],`H1的2026年${day}${field}为${result}`);
 for(const [field,result]of [['直播时长','3小时0分钟'],['新增粉丝','3人'],['收益','150金币']])add(`转会十月${field}仅累计G1`,[...base,'点击月数据页签',`查看H1的2026年10月行${field}`],`H1的2026年10月${field}为${result}`);
 return items;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-host-transfer-day-and-month-metrics.mjs`)}));
