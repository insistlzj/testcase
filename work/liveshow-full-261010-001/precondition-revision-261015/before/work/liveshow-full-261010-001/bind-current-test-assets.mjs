import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[contracts,coverage,units,manifest,fixtures]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json','test-fixtures/fixture-index.json'].map(n=>read(`${task}/${n}`)));
 const touched=new Set();let count=0;
 for(const p of contracts.场景契约){
  if(p.尚缺内容.length)continue;
  const before=fingerprint(p.用例契约),serialized=JSON.stringify(p.用例契约);
  if(serialized.includes('V1.mp4')){
   for(const field of ['前置条件','操作步骤','预期结果'])p.用例契约[field]=p.用例契约[field].map(s=>s.replaceAll('V1.mp4','视频甲'));
   p.用例契约.前置条件.push('已准备可预览的MP4测试视频，时长1秒，画面有唯一标记“视频甲”，本条将其称为视频甲；本轮未提供本地视频文件，执行前按这些特征准备');
   p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s==='查看已选凭证名称'?'查看已选凭证内容':s);
  }
  const matched=fixtures.素材.filter(f=>serialized.includes(f.文件名));
  if(matched.length){
   p.用例契约.前置条件=p.用例契约.前置条件.filter(s=>!s.startsWith('本轮图片素材实际位置：'));
   p.用例契约.前置条件.push('本轮图片素材实际位置：'+matched.map(f=>process.cwd()+'/'+f.路径).join('、'));
   if(matched.some(f=>/^(ktp|sim)|^(front\.png|back\.webp)$/.test(f.文件名))&&!p.用例契约.前置条件.some(s=>s.startsWith('证件位置素材')))
    p.用例契约.前置条件.push('证件位置素材仅用于上传与资源区分，明显标记为非真实证件；涉及身份审核通过的执行数据须另行使用授权测试证件或受控测试身份，不能以本图片认定审核通过');
  }
  p.用例契约.前置条件=[...new Set(p.用例契约.前置条件)];
  if(before===fingerprint(p.用例契约))continue;
  count++;
  for(const row of coverage.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.用例契约=structuredClone(p.用例契约);for(const result of row.结果基线||[])if(result.分支标识.length===1&&result.分支标识[0]===b.标识&&result.结果说明.includes('V1.mp4'))result.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
 }
 for(const row of coverage.逐项)for(const result of row.结果基线||[]){if(result.分支标识.length!==1||!result.结果说明.includes('V1.mp4'))continue;const b=row.分支基线?.find(b=>b.标识===result.分支标识[0]),p=b&&contracts.场景契约.find(p=>p.场景标识===b.源场景标识&&!p.尚缺内容.length);if(p&&!JSON.stringify(p.用例契约).includes('V1.mp4')){result.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}}
 for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'为当前独立契约绑定本轮实际图片和可准备的视频类型，不新增业务规则；证件占位图不证明真实身份审核结果',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 sealCoverageBranches(units,coverage);
 await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
 const files=[...fixtures.素材.map(f=>f.路径),`${task}/test-fixtures/fixture-index.json`];
 for(const path of files)if(!manifest.输入文件.some(e=>e.路径===path))manifest.输入文件.push({路径:path,角色:'本次派生产物',内容类型:'本轮测试素材',允许定义业务规则:false});
 for(const path of [`${family}/bind-current-test-assets.mjs`,`${family}/create-upload-image-fixtures.py`])if(!manifest.输入文件.some(e=>e.路径===path))manifest.输入文件.push({路径:path,角色:'执行工具',内容类型:'本轮素材生成与独立契约绑定',允许定义业务规则:false});
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:end,绑定契约:count,实际图片:fixtures.素材.length}));
}
