import fs from 'node:fs/promises';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/admin`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const [contracts,coverage,units,manifest]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));
const touched=new Set(),records=[];
for(const p of contracts.场景契约){
 if(p.页面[0]!=='admin-violation-type-detail.html'||p.尚缺内容.length)continue;
 const steps=[];for(const s of p.用例契约.操作步骤){const m=s.match(/^输入(排序|中文名称|英语名称|印尼语名称|马来语名称)/);if(m&&!steps.at(-1)?.startsWith(`清空${m[1]}`))steps.push(`清空${m[1]}`);steps.push(s);}
 if(fingerprint(steps)===fingerprint(p.用例契约.操作步骤))continue;
 p.原资料替换输入步骤??=structuredClone(p.用例契约.操作步骤);p.用例契约.操作步骤=steps;
 records.push({场景标识:p.场景标识,验证子项:p.验证子项,说明:'资料编辑字段预填原值；替换测试输入前清空，防止长度和空格用例变成追加输入，预期不变'});
 for(const row of coverage.逐项){let changed=false;for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.用例契约=p.用例契约;changed=true;}if(changed)touched.add(row.来源标识);}
}
for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'回读当前后台违规类型编辑条款及独立设计，明确替换输入动作；保持原业务输入和单一预期，未读取候选反填',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
const report=`${task}/violation-replacement-input-review.json`,old=await read(report).catch(()=>({修正:[]}));await save(report,{说明:'后台违规类型输入动作复核',修正:[...old.修正,...records]});
for(const [p,role] of [[`${family}/repair-admin-violation-replacement-inputs.mjs`,'执行工具'],[report,'本次派生产物']])if(!manifest.输入文件.some(e=>e.路径===p))manifest.输入文件.push({路径:p,角色:role,内容类型:'当前后台违规类型替换输入复核',允许定义业务规则:false});
for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
console.log(JSON.stringify({修正规类型输入:records.length}));
