import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/isolate-current-deletion-date-format-conflict.mjs',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');await verifyMainBasis(process.cwd(),'liveshow-proto');
const [units,cov,c]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json'].map(n=>read(task+'/'+n)));
const local=units.find(u=>!u.风险&&u.行===5092),shared=units.find(u=>!u.风险&&u.行===7140);assert(local.原文.includes('MM/DD HH:mm'));assert(shared.原文.includes('dd/mm/yyyy HH.mm'));
const ids=new Set(['SC-95DFBE78EA00B7','SC-1F8F3695C84C28','SC-703E01D4935BDA']),reason='当前需求格式冲突：冷静期截止时间字段MainBasis:5092规定MM/DD HH:mm，用户端通用日期时间MainBasis:7140规定dd/mm/yyyy HH.mm。当前两文档没有明确冷静期例外或替代关系；返回需求更新阶段完成GAP复核及版本衔接，不能在用例阶段自行选择排列格式';let count=0;
for(const p of c.场景契约.filter(p=>ids.has(p.场景标识))){
 p.原确定日期格式设计??={用例契约:structuredClone(p.用例契约),尚缺内容:structuredClone(p.尚缺内容),计算:structuredClone(p.计算||null)};
 p.日期冲突依据={字段原文:local.原文,字段行:5092,通用原文:shared.原文,通用行:7140,当前输入SHA256:local.SHA256,说明:reason};p.尚缺内容=['预期结果',reason];p.处理去向='需求更新阶段：日期格式适用性复核';p.用例契约={前置条件:p.原确定日期格式设计.用例契约.前置条件,操作步骤:p.原确定日期格式设计.用例契约.操作步骤};count++;
}
assert.equal(count,3);
for(const row of cov.逐项.filter(r=>r.分支基线?.some(b=>ids.has(b.源场景标识)))){
 for(const b of row.分支基线.filter(b=>ids.has(b.源场景标识))){const p=c.场景契约.find(p=>p.场景标识===b.源场景标识);b.原确定日期格式基线??=structuredClone(b);b.用例契约=structuredClone(p.用例契约);b.尚缺内容=structuredClone(p.尚缺内容);for(const z of row.结果基线)if(z.分支标识.includes(b.标识)){z.原确定日期格式结果??=z.结果说明;z.结果说明='七日可取消截止时点有依据，确定性展示格式因当前来源冲突隔离；'+reason;}}
 row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:reason+'；原测试数据和设计保留审计，未删除原分支，其他注销义务继续处理',内容SHA256:requirementBranchHash(local,row)};
}
sealCoverageBranches(units,cov);await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);
for(const end of ['user','guild','admin']){const path=family+'/'+end+'/generation-input-manifest.json',m=await read(path);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前需求日期格式冲突局部隔离，不新增业务预期',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({隔离确定性格式用例:count,后续:'需求更新阶段GAP复核',保留七日时点规则:true}));
