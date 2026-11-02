import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/repair-user-session-revenue-currency.mjs`;
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const [c,v,u,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));
const changed=[],touched=new Set();
for(const p of c.场景契约.filter(p=>!p.尚缺内容.length&&p.用例契约.前置条件.some(x=>x.includes('S1平台已入账的主播礼物收益为2美元')))){
 const prior=structuredClone(p);
 p.用例契约.前置条件=p.用例契约.前置条件.map(x=>x.includes('S1平台已入账的主播礼物收益为2美元')?'S1已完成统计，非运营账号成功普通礼物收益100金币、成功门票支付收益50金币；S2成功普通礼物收益70金币；没有其他成功礼物、门票或幸运礼物收入，失败记录和运营虚拟赠送不计入收益':x);
 p.用例契约.前置条件.push('本次H1与G1最近一段有效关系自2026年10月1日起持续有效；当前业务日期2026年10月13日，S1与S2均属于该关系内10月12日已实际开始并结束的场次，默认近7天范围内可见');
 p.用例契约.预期结果=p.用例契约.预期结果.map(x=>x.replace('本场礼物收益为2美元','本场礼物收益为100金币').replace('S1的本场收益为5美元','S1的本场收益为150金币'));
 changed.push({场景:p.场景标识,修复前:prior,修复说明:'依据当前MainBasis主播收益金币口径，将测试数据中的美元收益改为成功礼物100金币加门票50金币；送礼明细用户消费100金币保持原值，未引入财务分成或币种换算'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'场次收益币种及测试数据按当前需求局部修正，保留原场景和其余分支',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);
const report=`${task}/session-revenue-currency-review.json`,prior=await read(report).catch(()=>({修复:[]}));await save(report,{修复:[...prior.修复,...changed]});
for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'当前场次收益币种与样本复核',允许定义业务规则:false});
for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);
console.log(JSON.stringify({修复场次收益数据:changed.length}));
