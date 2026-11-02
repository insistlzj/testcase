import fs from 'node:fs/promises';import assert from 'node:assert/strict';
import {fingerprint,reviewHash,validateTransfer}from'../../scripts/requirement-traceability.mjs';
const base=import.meta.dirname,read=async p=>JSON.parse(await fs.readFile(base+'/'+p,'utf8'));
const old=await read('basis-v3/context-units.json'),prior=await read('basis-v3/context-transfer.json'),now=await read('basis-v4/context-units.json'),report=await read('basis-v4/context-transfer.json');
const nowSources=new Map(now.来源.map(x=>[x.标识,x]));
const oldTargetIDs=new Set(old.目标.map(x=>x.标识));
const priorSources=new Map(old.来源.map(x=>[x.标识,x])),priorRows=new Map(prior.逐项.map(x=>[x.来源标识,x])),targetIDs=new Set(now.目标.map(x=>x.标识));
// Reuse only this task's exact source units and still-identical target units.
for(const row of report.逐项){const s=nowSources.get(row.来源标识),p=priorRows.get(s.标识);
 if(p&&p.目标标识.every(x=>targetIDs.has(x))){assert.deepEqual(priorSources.get(s.标识),s);Object.assign(row,p);continue;}
 assert(s.路径.startsWith('同步前:'),'来源变化须重新分析：'+s.路径+':'+s.行);
 const hits=now.目标.filter(t=>t.路径===s.路径.slice(4)&&t.原文===s.原文);assert(hits.length,'旧派生原文未保留：'+s.原文);
 Object.assign(row,{去向:'已同步',说明:'本轮同步前原文逐字保留；仅同批当前来源核对，不从旧用例定义规则。',目标标识:hits.map(t=>t.标识)});
}
const additions=now.目标.filter(t=>!oldTargetIDs.has(t.标识));
const script='liveshow-proto/prototype/assets/admin-settlement-upload-page.js';
for(const t of additions.filter(t=>/^\[(实现推导|证据边界)/u.test(t.原文))){
 const sourceLines=t.原文.includes('主播分成记录')?[207,209,211,214]:t.原文.includes('公会分成记录')?[207,210,211,214]:[246,247];
 for(const n of sourceLines){const s=now.来源.find(s=>s.路径===script&&s.行===n);assert(s);const row=report.逐项.find(r=>r.来源标识===s.标识);Object.assign(row,{去向:'已同步',说明:'核对实际下载处理的列名、CSV文件名及演示切换。实现推导仅作准备信息；不证明列必填、后台校验或实际导入成功。',目标标识:[...new Set([...row.目标标识,t.标识])]});}
}
const reached=new Set(report.逐项.flatMap(r=>r.目标标识));
const oldEx=new Map(prior.目标排除.map(x=>[x.标识,x]));report.目标排除=now.目标.filter(t=>!reached.has(t.标识)).map(t=>{
 if(oldEx.has(t.标识))return oldEx.get(t.标识);
 assert(/^## 当前下载模板|^来源：/u.test(t.原文),'新增正文没有来源：'+t.原文);return{标识:t.标识,说明:'下载准备信息的章节标题和精确来源定位，不独立定义业务规则。'};
});
report.语义复核={说明:'同批既有来源及目标逐单元原文、行号、标识完全一致才保留上轮传递结论。新增模板下载已核对共享脚本两分支及文件名，演示导入明确降格，不新增业务确认或验收断言。',内容SHA256:reviewHash(report)};
console.log(JSON.stringify({...validateTransfer(now.来源,now.目标,report),新增目标:additions.length}));
await fs.writeFile(base+'/basis-v4/context-transfer.json',JSON.stringify(report,null,2)+'\n');
