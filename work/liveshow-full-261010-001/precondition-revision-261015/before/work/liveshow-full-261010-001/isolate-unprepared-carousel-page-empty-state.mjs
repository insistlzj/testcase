import fs from 'node:fs/promises';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/admin`,script=`${family}/isolate-unprepared-carousel-page-empty-state.mjs`,read=async n=>JSON.parse(await fs.readFile(`${task}/${n}`)),save=async(n,v)=>fs.writeFile(`${task}/${n}`,JSON.stringify(v,null,2)+'\n');
const [c,v,u,h,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','source-only-branch-completion.json','generation-input-manifest.json'].map(read)),audit=[],touched=new Set();
const originals=new Map(h.复核.filter(x=>x.源规则==='BR-A82DCB03715FE5'&&x.原始发现).map(x=>[x.原分支场景,x.原始发现]));
for(const p of c.场景契约){
 if(!['轮播第2项缺APP目标页面定位到该行','第2项APP目标页面缺失不形成已保存内容'].includes(p.验证子项)&&!originals.has(p.场景标识))continue;
 if(p.尚缺内容.includes('APP目标页面未选择状态的可准备路径'))continue;
 audit.push({场景标识:p.场景标识,原设计:structuredClone(p),原因:'当前MainBasis说明APP目标必选，但控件定位仅列出六个有效目标；尚未证明从实际入口可准备未选择状态。不能把页面字段缺失与有可执行空值操作等同。保留原缺口及已通过其他行校验设计。'});
 if(originals.has(p.场景标识)){const old=originals.get(p.场景标识);p.源场景类型=old.源场景类型;p.来源=old.来源;delete p.验证子项;}
 p.尚缺内容=['APP目标页面未选择状态的可准备路径','前置条件','操作步骤','预期结果'];delete p.用例契约;delete p.场景;p.说明=audit.at(-1).原因;
 for(const row of v.逐项){for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.用例契约={};b.尚缺内容=p.尚缺内容;touched.add(row.来源标识);}}
}
for(const row of v.逐项.filter(x=>touched.has(x.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'回读实际APP页面选择控件后保留未选择状态准备缺口，撤回整条校验需求全覆盖声明',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save('independent-source-contracts.json',c);await save('requirement-coverage.json',v);const report='carousel-page-empty-state-review.json',prior=await read(report).catch(()=>({隔离:[]}));await save(report,{隔离:[...prior.隔离,...audit]});for(const [path,role]of[[script,'执行工具'],[`${task}/${report}`,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'轮播目标空值准备路径复核',允许定义业务规则:false});for(const e of m.输入文件.filter(e=>[script,`${task}/${report}`].includes(e.路径)))e.内容类型='轮播目标空值准备路径复核';for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',m);console.log(JSON.stringify({局部隔离:audit.length}));
