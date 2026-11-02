import fs from 'node:fs/promises';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/admin`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const [contracts,coverage,units,manifest]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));
const path='liveshow-proto/MainBasis/统一需求文档.md',bytes=await fs.readFile(path),lines=bytes.toString().split('\n'),line=lines.findIndex(x=>x.startsWith('- 管理后台日期按日/月/年显示且不补零'));
if(line<0)throw new Error('缺少当前后台日期显示依据');
const proof={路径:path,SHA256:fingerprint(bytes),位置:`MainBasis统一需求文档.md:${line+1}`,原文:lines[line],证据类型:'MainBasis当前显示规则'};
const touched=new Set();let changed=0;
for(const p of contracts.场景契约){
 if(!['首次申请平台提交时间取公会初审完成时点','新申请平台提交时间不采用旧单时点'].includes(p.验证子项))continue;
 const before=fingerprint([p.用例契约,p.入口证据]);
 if(!p.入口证据.some(e=>e.位置===proof.位置))p.入口证据.push(proof);
 p.用例契约.预期结果=[`J1提交时间显示13/10/2026 ${p.验证子项.startsWith('首次')?'10.00':'10.30'}`];
 if(before===fingerprint([p.用例契约,p.入口证据]))continue;changed++;
 for(const row of coverage.逐项){let update=false;for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.用例契约=p.用例契约;update=true;}if(update)touched.add(row.来源标识);}
}
for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'申请提交时间依据当前本单条款及后台全局日期显示规则设计，绑定直接原文并明确显示值；未从候选回填',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
const script=`${family}/bind-admin-application-display-evidence.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前申请提交时点及显示依据复核',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
console.log(JSON.stringify({修正显示依据:changed}));
