import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
const admin=JSON.parse(await fs.readFile(`${family}/admin/source-rule-extraction.json`));
const rateProof=admin.规则.filter(r=>r.页面[0]==='admin-lucky-gift-config.html'&&r.字段==='幸运礼物收益比例'&&r.条款.includes('0% 至 100%')).flatMap(r=>r.来源);assert.ok(rateProof.length);
function author(r,page,extraction,index){
 if(!['guild-home.html','guild-live-gift-detail.html'].includes(r.页面[0])||r.条款!=='幸运礼物按礼物总价值 × 后台配置比例计入，默认 1%，返奖不影响主播收益'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const home=r.页面[0]==='guild-home.html',prefix=home?'公会今日幸运收益':'公会场次幸运收益',field=home?'当日收益':'礼物收益';
 const proof=[...extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),...rateProof];
 return [[0,900],[1,0],[1,900],[2,900],[100,900]].map(([rate,award])=>({执行角色:'公会长A1本人',目标端:'公会App',页面:r.页面,入口:page.file,验证子项:`${prefix}比例${rate}返奖${award}`,场景:'验证幸运礼物计入主播收益的金币采用礼物总价值及配置比例',用例类型:'逻辑校验',入口证据:proof,
  用例契约:{前置条件:['公会长A1本人已使用有效会话管理G1；H1(ID1001)自2026年10月1日起持续属于G1，H2属于G2；业务日期为2026年10月13日，数据归集已完成且无并发收支或关系变化',
   `H1当日只有已结束场次S1(ID9101)；S1只有非运营账号U1一次成功赠送幸运礼物L1，礼物总价值1000金币，赠送采用的全局幸运礼物收益比例为${rate}%，当前比例未变化；受控开奖结果返奖${award}金币，无其他真实礼物、门票或主播收益`,
   'G1运营账号O1另成功赠送普通礼物，消费999虚拟金币；H2在G2有普通礼物消费5000金币；H1昨日有5000金币收益；这些记录不属于本条观察的真实本会当日或S1收益；本端已选择H1与10月13日'],
   操作步骤:home?['进入当前G1公会首页','查看今日概况的当日收益']:['进入H1直播场次列表','点击当日S1记录进入场次详情','查看S1礼物收益金币'],预期结果:[`${field}计算结果为1000×${rate}%=${1000*rate/100}金币`]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-lucky-gift-earnings.mjs`)));
