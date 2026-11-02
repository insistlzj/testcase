import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/refine-leave-rejection-evidence.mjs',d=base+'/guild';
const proof=JSON.parse(await fs.readFile(d+'/source-rule-extraction.json')).规则.filter(r=>['BR-26EB892B4F33A2','BR-0FB5490040DD2E'].includes(r.规则标识)).flatMap(r=>r.来源);
console.log(await refineContracts('guild',p=>{if(p.场景!=='验证退会驳回后重新打开仍保留本次理由')return;const missing=proof.filter(e=>!p.入口证据.some(q=>fingerprint(q)===fingerprint(e)));if(!missing.length)return;p.入口证据.push(...missing);return p.说明+' 同时引用本页驳回理由字段明确规则，证明已驳回记录显示提交理由；不能仅用关系保留规则证明理由回显。';}));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮退会驳回理由来源补充',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
