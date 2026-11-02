import fs from 'node:fs/promises';import {recordPreparationReview,preparationHash}from'../../scripts/execution-preparation.mjs';import{requirementBranchHash,sealCoverageBranches,fingerprint}from'../../scripts/requirement-traceability.mjs';
const task='work/liveshow-regenerate-261015-001/admin';const read=async n=>JSON.parse(await fs.readFile(task+'/'+n));const save=async(n,v)=>fs.writeFile(task+'/'+n,JSON.stringify(v,null,2)+'\n');
const c=await read('independent-source-contracts.json'),coverage=await read('requirement-coverage.json'),units=await read('requirement-units.json');
for(const p of c.场景契约.filter(p=>p.验证子项==='未入会用户公会占位')){
 p.用例契约.操作步骤=p.用例契约.操作步骤.map(x=>x==='定位目标用户行'?'查看目标用户行':x);p.执行准备设计.契约SHA256=preparationHash(p);recordPreparationReview(p,'目标用户无有效公会关系，列表的所属公会字段应显示横线；查看目标行不新增不存在的定位按钮，前提只保留管理员身份和无公会状态');
 for(const row of coverage.逐项)if(row.分支基线?.some(b=>b.源场景标识===p.场景标识)){for(const b of row.分支基线.filter(b=>b.源场景标识===p.场景标识))b.用例契约=p.用例契约;row.分支基线复核.内容SHA256=requirementBranchHash(units.find(u=>u.标识===row.来源标识),row);}
}
sealCoverageBranches(units,coverage);await save('independent-source-contracts.json',c);await save('requirement-coverage.json',coverage);
const m=await read('generation-input-manifest.json');for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',m);
