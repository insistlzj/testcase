import fs from 'node:fs/promises';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/guild`,script=`${family}/bind-current-text-assets.mjs`;
const manifest=JSON.parse(await fs.readFile(`${task}/generation-input-manifest.json`));
for(const n of [499,500]){
 const path=`${task}/test-fixtures/message-${n}.txt`,content=await fs.readFile(path,'utf8');
 if(content.length!==n||content!=='A'.repeat(n))throw Error('文本边界素材必须为精确ASCII字符数，不能含换行');
 if(!manifest.输入文件.some(e=>e.路径===path))manifest.输入文件.push({路径:path,角色:'本次派生产物',内容类型:'本轮消息边界测试文本素材',允许定义业务规则:false});
}
if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前文本测试素材长度核对与输入登记',允许定义业务规则:false});
for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));
await fs.writeFile(`${task}/generation-input-manifest.json`,JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({端:'guild',已登记实际文本素材:[499,500]}));
