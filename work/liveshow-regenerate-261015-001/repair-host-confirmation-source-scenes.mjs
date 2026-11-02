import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/user',script=b+'/repair-host-confirmation-source-scenes.mjs',check=await runGeneratorPreflight(process.cwd());
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [contracts,discovery]=await Promise.all(['independent-source-contracts.json','source-scenario-discovery.json'].map(read));
const pairs=[['SC-1E600A98E5A98D','SC-3C2A0E5137B5D4'],['SC-E42667DE1D9F80','SC-450B346577B9A2'],['SC-97F4B491B26AD8','SC-7517EA081CF36E'],['SC-915838FB203599','SC-1D7E4378E523FF'],['SC-50EA3DB848CADB','SC-6A82B571D0CA01']];
const corrections=new Map([['SC-97F4B491B26AD8','禁言'],['SC-50EA3DB848CADB','踢出']]);
const review='回读当前原文点击答谢后的同一确认交互，明确五项为设置或取消房管、禁言或恢复发言、踢出；自动解析将并列词组误展开为取消禁言和恢复踢出。保留原始SC、原始条件结果及契约快照，按该明确原文纠正两项触发条件，逐一绑定当前真实更多操作入口和对应确认弹窗打开。仅验证功能确认流程入口，不臆造弹窗文案、组件DOM身份或处置成功；需求正文和业务规则未改变。';
const replacements=new Map();
for(const [a,z]of pairs){const old=contracts.场景契约.find(p=>p.场景标识===a),q=contracts.场景契约.find(p=>p.场景标识===z),source=discovery.场景.find(p=>p.场景标识===a);assert(old&&q&&source&&!q.尚缺内容.length);assert.deepEqual(old.规则标识,q.规则标识);const p=structuredClone(q);Object.assign(p,{场景标识:a,规则标识:old.规则标识,来源:old.来源,源场景类型:old.源场景类型,来源解析复核:old.来源解析复核||{原始契约:structuredClone(old),原始场景:structuredClone(source),同义来源设计:z,原因:review}});replacements.set(a,p);}
console.log(await refineContracts('user',p=>{const q=replacements.get(p.场景标识);if(!q)return;Object.assign(p,q);if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return review;},{includeUnplanned:true}));
for(const s of discovery.场景){const p=replacements.get(s.场景标识);if(!p)continue;s.来源解析复核??={原始条件:structuredClone(s.条件),原始结果:s.结果,原始参数:structuredClone(s.参数),原因:review};if(corrections.has(s.场景标识))s.条件={触发:corrections.get(s.场景标识)};s.结果=p.用例契约.预期结果[0];}await save('source-scenario-discovery.json',discovery);
const cov=await read('requirement-coverage.json'),units=await read('requirement-units.json');for(const row of cov.逐项){const byId=new Map((row.分支基线||[]).map(x=>[x.标识,x.源场景标识]));let changed=false;for(const rr of row.结果基线||[]){if(rr.分支标识.length!==1)continue;const p=replacements.get(byId.get(rr.分支标识[0]));if(!p||rr.结果说明===p.用例契约.预期结果[0])continue;row.分支细化记录??=[];row.分支细化记录.push({原因:review,原始结果基线:structuredClone(rr)});rr.结果说明=p.用例契约.预期结果[0];changed=true;}if(changed)row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'主播处置确认原始场景绑定及并列词误解析纠正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({原场景补齐:pairs.length,删除场景:0});
