import fs from 'node:fs/promises';
import {fingerprint,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[cov,rules,manifest]=await Promise.all(['requirement-coverage.json','source-rule-extraction.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));let n=0;
 const ids=new Set(rules.规则.filter(r=>r.章节==='系统概要核心用例拆分').map(r=>r.规则标识));
 for(const row of cov.逐项)for(const base of row.分支基线||[]){if(!ids.has(base.源规则标识)||!base.尚缺内容.includes('预期结果'))continue;const branch=row.分支.find(b=>b.标识===base.标识);if(branch.状态!=='未覆盖')continue;const sid=`GEN-${base.源场景标识}`;if(branch.场景标识===sid)continue;branch.场景标识=sid;branch.说明='概要仅识别功能职责，尚未完成实际入口和可观察结果拆分；列入待拆分条款，不作为已识别验证结果候选';n++;}
 cov.语义复核={说明:'保留概要职责缺口，仅修正候选分类；没有补写预期、移除分支或核销覆盖',内容SHA256:reviewHash(cov)};await save(`${task}/requirement-coverage.json`,cov);
 const script=`${family}/qualify-overview-pending-branches.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'概要未设计分支分类复核',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,概要缺口改列待拆分:n}));
}
