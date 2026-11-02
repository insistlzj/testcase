import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/repair-deletion-countdown-observation.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');const [c,v,u,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),changed=[],touched=new Set();
for(const p of c.场景契约.filter(p=>p.验证子项==='确认注销后倒计时自动递减至零'&&!p.尚缺内容.length)){
 assert(p.规则标识.includes('BR-F9CC50DFEE7EFF'));
 const prior=structuredClone(p.用例契约);
 p.验证子项='确认注销后十秒倒计时自动结束';p.场景='验证本人注销确认后的十秒自动倒计时';
 p.用例契约.前置条件.push('测试人员准备可记录开始及结束时点的秒表，计时仅作观察，不修改App时钟或请求处理；本条不要求界面一定展示数字0');
 p.用例契约.操作步骤=['点击注销账号入口','点击确认注销按钮','查看新弹窗并用秒表记录本次倒计时开始时点','查看本次倒计时直至自动结束','对比秒表记录的本次倒计时开始和结束时点'];
 p.用例契约.预期结果=['本次倒计时在开始10秒后自动结束'];
 changed.push({场景:p.场景标识,原观察设计:prior,修复说明:'当前MainBasis只明确自动倒计时10秒，不要求结束瞬间展示数字0；改为秒表观察自动计时时长，保留原场景标识'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
for(const p of c.场景契约.filter(p=>!p.尚缺内容.length&&p.用例契约?.操作步骤.includes('完成U1原Google账号的有效授权'))){
 const prior=structuredClone(p.用例契约);p.用例契约.操作步骤=p.用例契约.操作步骤.map(x=>x==='完成U1原Google账号的有效授权'?'确认U1原Google账号的本次有效授权':x);
 changed.push({场景:p.场景标识,原观察设计:prior,修复说明:'使用当前语言规则的明确授权确认动作，不补写Google按钮文案或改变本次有效授权前提'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'注销十秒倒计时使用单调计时观察，不编造归零显示，保持当前业务来源及其余分支',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/deletion-countdown-observation-review.json`,prior=await read(report).catch(()=>({修复:[]}));await save(report,{修复:[...prior.修复,...changed]});for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'注销十秒倒计时观察复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({修复倒计时观察:changed.length}));
