import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/retain-profile-original-branch-identities.mjs`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async n=>JSON.parse(await fs.readFile(`${task}/${n}`)),save=async(n,v)=>fs.writeFile(`${task}/${n}`,JSON.stringify(v,null,2)+'\n');
const [units,coverage,catalog,discovery,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-scenario-discovery.json','generation-input-manifest.json'].map(read));
const ids=['BR-4FB8D7936B49CF','BR-26FB0290E7F536','BR-645B6E62974991','BR-2C9A6F519BA884','BR-FC6994B41DB0F5','BR-FFCE5DF3F56672','BR-5876384C31BDD5'],audit=[],touched=new Set();
for(const row of coverage.逐项)for(const rid of ids){
 const ready=row.分支基线?.filter(b=>b.源规则标识===rid&&!b.尚缺内容.length)||[];if(!ready.length)continue;
 const initial=discovery.场景.filter(s=>s.规则标识.includes(rid)).map(s=>s.场景标识);if(!initial.length)initial.push(`SC-${fingerprint([rid,'source-only']).slice(0,14).toUpperCase()}`);
 // Recreate this batch's original discovery identifiers by the same documented
 // constructor, then retain each identifier with the reviewed replacement path.
 for(const sid of initial){const id=`RB-${fingerprint([row.来源标识,rid,sid]).slice(0,16).toUpperCase()}`;if(row.分支基线.some(b=>b.标识===id))continue;const witness=ready[0];row.分支基线.push({...witness,标识:id});row.分支.push({标识:id,来源片段:witness.来源片段,状态:'未覆盖',说明:'保留本批原始独立发现分支编号；单一观察路径由当前条款语义复核完成'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:witness.来源片段,结果说明:witness.用例契约.预期结果[0],分支标识:[id]});audit.push({来源:row.来源标识,源规则:rid,原场景:sid,保留分支:id,完成路径:witness.源场景标识});touched.add(row.来源标识);}
 // Preserve identifiers of direct source designs added before the narrow link.
 for(const b of ready){const p=catalog.场景契约.find(p=>p.场景标识===b.源场景标识);if(p?.规则标识[0]!==rid)continue;const id=`RB-${fingerprint([row.来源标识,rid,p.场景标识]).slice(0,16).toUpperCase()}`;if(row.分支基线.some(b=>b.标识===id))continue;row.分支基线.push({...b,标识:id});row.分支.push({标识:id,来源片段:b.来源片段,状态:'未覆盖',说明:'保留本批直接源设计的原始分支编号，不增加重复执行用例'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:b.来源片段,结果说明:b.用例契约.预期结果[0],分支标识:[id]});audit.push({来源:row.来源标识,源规则:rid,保留直接设计分支:id,场景:p.场景标识});touched.add(row.来源标识);}
}
for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'在七条已经逐项复核的个人页义务中，保留本批原始发现及直接设计的稳定分支编号；明确绑定同一先行独立观察契约，不新增规则或重复执行用例',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,coverage);await save('requirement-coverage.json',coverage);
const report='profile-original-branch-identity-review.json',prior=await read(report).catch(()=>({复核:[]}));await save(report,{复核:[...prior.复核,...audit],说明:'仅回读本批当前独立发现和当前设计记录，未使用历史任务或旧用例'});
for(const [路径,角色]of[[script,'执行工具'],[`${task}/${report}`,'本次派生产物']])if(!manifest.输入文件.some(e=>e.路径===路径))manifest.输入文件.push({路径,角色,内容类型:'保留当前个人页独立分支稳定编号',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',manifest);
console.log(JSON.stringify({保留分支编号:audit.length,新增用例:0}));
