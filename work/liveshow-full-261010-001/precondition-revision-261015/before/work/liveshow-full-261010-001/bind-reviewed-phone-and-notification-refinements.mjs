import fs from 'node:fs/promises';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/bind-reviewed-phone-and-notification-refinements.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
for(const end of ['user','guild']){
 const task=`${family}/${end}`,[c,v,u,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),audit=[];
 const selected=c.场景契约.filter(p=>!p.尚缺内容.length&&(end==='user'?p.验证子项?.startsWith('手机号密码'):p.验证子项?.startsWith('公会通知列表包含'))),lookup=new Map(selected.map(p=>[p.场景标识,p]));
 for(const row of v.逐项){let touched=false;for(const b of row.分支基线||[]){const p=lookup.get(b.源场景标识);if(!p||fingerprint(b.用例契约)===fingerprint(p.用例契约))continue;audit.push({分支:b.标识,场景:p.场景标识,原契约:b.用例契约,修订契约:p.用例契约,依据:'密码方式已经在前置准备；通知类型用单一事件观察替代模糊的上述对象'});b.用例契约=p.用例契约;touched=true;for(const res of row.结果基线||[])if(res.分支标识.includes(b.标识)){res.原细化结果??=res.结果说明;res.结果说明=p.用例契约.预期结果[0];}}
  if(touched){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;b.说明='本轮直接来源设计细化后重新绑定';}row.分支基线复核={说明:'仅同步本轮已复核的密码当前表单和通知类型观察契约，保留原编号与来源规则',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}}
 sealCoverageBranches(u,v);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/phone-and-notification-refinement-binding.json`;await save(report,{细化:audit});for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'本轮明确步骤与观察细化绑定',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({端:end,同步分支:audit.length}));
}
