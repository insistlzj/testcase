import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/user',script=b+'/restore-confirmed-action-branches.mjs',check=await runGeneratorPreflight(process.cwd()),read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [c,ds,cov,units,semantic,extraction,index]=await Promise.all(['independent-source-contracts.json','source-scenario-discovery.json','requirement-coverage.json','requirement-units.json','semantic-scenario-designs.json','source-rule-extraction.json','mainbasis-page-index.json'].map(read));
const ids=new Set(['SC-1345748C894502','SC-807C86C3A5CEE5','SC-6989CF2AC7AF25','SC-B2A22254867145','SC-BD5DE335552795','SC-004CBD6D125083']);
const reason='原始分支结果为二次确认后执行，先前误按弹窗打开归并，无法证明确认后的业务效果。撤销该覆盖归并，恢复原始待设计契约及结果，保留已纠正的真实触发动作和独立弹窗用例。原始SC全部保留，按实际授予、撤销、禁言、恢复发言、踢出和结束直播的可观察结果继续设计；不能以界面弹窗代替执行结果。';
const restored=new Map();
for(let i=0;i<c.场景契约.length;i++){const old=c.场景契约[i];if(!ids.has(old.场景标识))continue;const original=old.来源解析复核?.原始契约,source=old.来源解析复核?.原始场景;assert(original?.尚缺内容.length&&source?.结果==='二次确认后执行');const p=structuredClone(original);p.覆盖边界复核={说明:reason,撤回的契约:structuredClone(old.用例契约),撤回的验证子项:old.验证子项,原始条件:structuredClone(source.条件)};p.说明=reason;c.场景契约[i]=p;restored.set(p.场景标识,p);const q=ds.场景.find(v=>v.场景标识===p.场景标识);assert(q);q.覆盖边界复核={说明:reason,撤回的结果:q.结果};q.结果=source.结果;}
assert.equal(restored.size,6);
for(const row of cov.逐项){let touched=false;const branchMap=new Map();for(const v of row.分支基线||[]){branchMap.set(v.标识,v.源场景标识);const p=restored.get(v.源场景标识);if(!p)continue;row.分支细化记录??=[];row.分支细化记录.push({原因:reason,原始分支基线:structuredClone(v)});const r=extraction.规则.find(q=>q.规则标识===p.规则标识[0]),page=index.页面[p.页面[0]];Object.assign(v,{执行角色:r.角色,目标端:page.endName,入口:page.file,用例契约:{},尚缺内容:p.尚缺内容});touched=true;}
for(const rr of row.结果基线||[])if(rr.分支标识.length===1&&ids.has(branchMap.get(rr.分支标识[0]))){row.分支细化记录??=[];row.分支细化记录.push({原因:reason,原始结果基线:structuredClone(rr)});rr.结果说明='二次确认后执行';}
if(touched){row.状态='未覆盖';for(const br of row.分支){const baseline=row.分支基线.find(v=>v.标识===br.标识);br.状态='未覆盖';br.说明=reason;delete br.用例编号;if(!ids.has(baseline?.源场景标识))continue;br.用例契约={};delete br.场景标识;}row.分支基线复核={说明:reason,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}}
sealCoverageBranches(units,cov);cov.语义复核={说明:reason,内容SHA256:reviewHash(cov)};
semantic.覆盖边界复核??=[];for(const p of semantic.语义设计.filter(p=>ids.has(p.场景标识)))semantic.覆盖边界复核.push({说明:reason,撤回的弹窗归并设计:structuredClone(p)});semantic.语义设计=semantic.语义设计.filter(p=>!ids.has(p.场景标识));
for(const[n,v]of[['independent-source-contracts.json',c],['source-scenario-discovery.json',ds],['requirement-coverage.json',cov],['semantic-scenario-designs.json',semantic]])await save(n,v);
const m=await read('generation-input-manifest.json');m.输入文件.push({路径:script,角色:'执行工具',内容类型:'撤回确认后执行被弹窗观察错误替代的覆盖，保留原始分支',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',m);await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({恢复未完成执行分支:restored.size,原始场景删除:0,独立弹窗用例保留:true});
