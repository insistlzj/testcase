import fs from 'node:fs/promises';
import vm from 'node:vm';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-three-ends-261016-001/basis';
const units=JSON.parse(await fs.readFile(base+'/context-units.json'));
const transfer=JSON.parse(await fs.readFile(base+'/context-transfer.json'));
const sources=units.来源, targets=units.目标;
const sourceByText=new Map();
for(const s of sources){const key=s.原文.trim();if(!key)continue;if(!sourceByText.has(key))sourceByText.set(key,[]);sourceByText.get(key).push(s);}
const rows=new Map(transfer.逐项.map(x=>[x.来源标识,x]));
const annotation=sources.filter(s=>s.路径.includes('/prototype/annotations/'));
const decoded=new Map(),box=vm.createContext({});
for(const file of [...new Set(annotation.map(s=>s.路径))]){
 const raw=await fs.readFile(file,'utf8'), byLine=new Map(sources.filter(s=>s.路径===file).map(s=>[s.行,s]));
 for(const match of raw.matchAll(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/gu)){
  let value;try{value=vm.runInContext('('+match[0]+')',box,{timeout:100});}catch{continue;}
  const line=raw.slice(0,match.index).split('\n').length,source=byLine.get(line);if(!source)continue;
  const key=String(value).trim();if(!decoded.has(key))decoded.set(key,[]);decoded.get(key).push(source);
 }
}
const reached=new Set();
for(const t of targets){
 const text=t.原文.trim();
 const exact=(sourceByText.get(text)||[]).filter(s=>!s.路径.startsWith('同步前:'));
 const encoded=decoded.get(text)||annotation.filter(s=>s.原文.includes(JSON.stringify(text)));
 const matches=exact.length?exact:encoded;
 for(const s of matches){const row=rows.get(s.标识);row.去向='已同步';row.说明=`当前原文${exact.length?'逐字保留':'经 JavaScript 字符串解码后逐字保留'}至 ${t.路径}:${t.行}；此记录只证明文本传递，优先级、复合分支及端侧入口继续复核。`;row.目标标识.push(t.标识);reached.add(t.标识);}
}
for(const s of sources){const row=rows.get(s.标识);row.目标标识=[...new Set(row.目标标识)];if(s.排除说明){row.去向='不适用';row.说明=s.排除说明;}}
transfer.目标排除=targets.filter(t=>!reached.has(t.标识)&&(/^#{1,6} |^来源：|^<!--|^来源路径：|^来源 SHA-256：|^本节只定义|^\| 页面名称 \||^\| ---/u.test(t.原文)||t.原文.startsWith('来源：当前原型结构化批注'))).map(t=>({标识:t.标识,说明:'派生文档标题、页面键、来源定位或目录结构；不独立定义操作结果。'}));
transfer.语义复核={说明:'',内容SHA256:''};
await fs.writeFile(base+'/context-transfer.json',JSON.stringify(transfer,null,2)+'\n');
const pending=sources.filter(s=>rows.get(s.标识).去向==='未处理');
await fs.writeFile(base+'/context-transfer-pending.json',JSON.stringify({说明:'同步生成待复核，不是业务需求待确认；不签署语义通过',来源未处理数:pending.length,目标未触达数:targets.filter(t=>!reached.has(t.标识)&&!transfer.目标排除.some(x=>x.标识===t.标识)).length,按文件:Object.entries(pending.reduce((a,s)=>(a[s.路径]=(a[s.路径]||0)+1,a),{})).map(([路径,数量])=>({路径,数量}))},null,2)+'\n');
console.log(JSON.stringify({文本已绑定来源:transfer.逐项.filter(x=>x.去向==='已同步').length,来源待语义判定:pending.length,目标尚未解释:targets.filter(t=>!reached.has(t.标识)&&!transfer.目标排除.some(x=>x.标识===t.标识)).length}));
