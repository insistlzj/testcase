import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {seedTransfer,fingerprint,reviewHash,validateTransfer} from '../../../scripts/requirement-traceability.mjs';
const dir=import.meta.dirname,root=path.resolve(dir,'../../..'),task=path.relative(root,dir);
const read=async n=>JSON.parse(await fs.readFile(path.join(dir,n),'utf8'));
const [units,cp,start,rebuild,scan]=await Promise.all(['mainbasis-units.json','context-checkpoint.json','mainbasis-start.json','mainbasis-rebuild-record.json','global-evidence-scan-result.json'].map(read));
const report=seedTransfer(units.来源,units.目标),rows=new Map(report.逐项.map(r=>[r.来源标识,r]));
const byText=new Map();for(const t of units.目标){if(!byText.has(t.原文))byText.set(t.原文,[]);byText.get(t.原文).push(t);}
const sourceTexts=new Map(await Promise.all(cp.context.map(async f=>{const t=await fs.readFile(path.join(root,f.路径),'utf8');assert.equal(fingerprint(t),f['SHA-256']);return [f.路径,t];})));
const targetTexts=new Map(await Promise.all(rebuild.变更.map(async f=>{const t=await fs.readFile(path.join(root,f.路径),'utf8');assert.equal(fingerprint(t),f.修改后SHA256);return [f.路径,t];})));
const reached=new Set(),mappings=[],keys=new Set(),positions=new Map();
const locate=(file,text,excerpt)=>{const key=JSON.stringify([file,excerpt]);if(!positions.has(key)){const i=text.indexOf(excerpt);assert.ok(i>=0);positions.set(key,text.slice(0,i).split(/\r?\n/).length);}return positions.get(key);};
function map(s,t){const r=rows.get(s.标识);r.目标标识=[...new Set([...r.目标标识,t.标识])];reached.add(t.标识);
const m={来源路径:s.路径,来源SHA256:cp.context.find(f=>f.路径===s.路径)['SHA-256'],来源位置:`当前context第${s.行}行`,来源行:locate(s.路径,sourceTexts.get(s.路径),s.原文),来源原文:s.原文,目标路径:t.路径,目标行:locate(t.路径,targetTexts.get(t.路径),t.原文),目标原文:t.原文};const k=JSON.stringify([m.来源路径,m.来源行,m.来源原文,m.目标路径,m.目标行,m.目标原文]);if(!keys.has(k)){keys.add(k);mappings.push(m);}}
for(const s of units.来源){const r=rows.get(s.标识),hits=byText.get(s.原文)||[];
 if(hits.length){const pending=s.原文.startsWith('[需求待确认 Q-009]')||(hits.every(t=>t.路径.endsWith('需求待确认清单.md'))&&!/^#/u.test(s.原文));Object.assign(r,{去向:pending?'待确认':'已同步',说明:pending?'当前context原文完整传递；局部待决定或冲突不得作确定预期。Q-009只隔离显示格式，七日时点保留。':'当前context实际磁盘回读原文逐字传递；保持业务资格、角色、入口及概要优先标签。'});hits.forEach(t=>map(s,t));
 }else if(/^[-] \[Q-00[13]\]/u.test(s.原文)){
   const id=s.原文.match(/Q-\d+/u)[0],heading=units.目标.findIndex(t=>t.路径.endsWith('需求待确认清单.md')&&t.原文.startsWith('## '+id+' '));assert.ok(heading>=0);
   const target=units.目标.slice(heading+1).find(t=>t.原文.startsWith('- 待决策问题：'));assert.ok(target);
   Object.assign(r,{去向:'待确认',说明:`当前context ${id}问题摘要进入同问题的具体待决策事项；当前context详细依据和逐页批注在风险正文完整保留，不从摘要构造确定预期。`});map(s,target);
 }else{assert.ok(/^#|^来源|^规则优先级|^系统概要|^本节/u.test(s.原文),'遗漏当前context正文：'+s.路径+':'+s.行+' '+s.原文);Object.assign(r,{去向:'不适用',说明:'当前context标题、来源导语及旧同步状态提示为结构元数据；以当前checkpoint版本说明替代，非独立业务条款。'});}
}
let question=null;for(const t of units.目标.filter(t=>t.路径.endsWith('需求待确认清单.md'))){const id=t.原文.match(/^## (Q-\d+)/u)?.[1];if(id)question=id;if(t.原文.startsWith('## 原型实现差异'))question=null;
 if(reached.has(t.标识)||!/^[-] (?:影响端|已知依据|待决策问题|当前处理|确认状态)：/u.test(t.原文))continue;
 let s=units.来源.find(s=>s.原文.startsWith(`- [${question}]`));if(question==='Q-001')s=units.来源.find(s=>s.原文.startsWith('[入口范围待确认 Q-001]'));if(question==='Q-003'&&t.原文.startsWith('- 已知依据：'))s=units.来源.find(s=>s.原文.startsWith('- 已知依据：'));
 assert.ok(s,'风险元数据缺少当前context支撑：'+question+' '+t.原文);map(s,t);
}
report.目标排除=units.目标.filter(t=>!reached.has(t.标识)).map(t=>{assert.ok(/^#|^本版|^context checkpoint|^本清单|^Q-004已关闭/u.test(t.原文),'遗漏MainBasis业务正文：'+t.路径+':'+t.行);return {标识:t.标识,说明:'目标标题、当前版本元数据或已核销问题性质说明；不独立定义业务规则。'};});
report.语义复核={说明:'全部当前context实际回读并双向逐原文核对至两份MainBasis。统一需求正文仅有checkpoint元数据和注销截止格式资格两处变化，其他全文及七日计算规则保留。Q-009依据当前上游冲突加入风险，既有产品决定未改变；缺少设计不转待确认。此记录不声称全部用例覆盖或运行正确。',内容SHA256:reviewHash(report)};
const checked=validateTransfer(units.来源,units.目标,report);await fs.writeFile(path.join(dir,'mainbasis-transfer.json'),JSON.stringify(report,null,2)+'\n');
for(const f of scan.文件清单){const data=await fs.readFile(path.join(root,f.路径));f['SHA-256']=fingerprint(data);f.大小=data.length;}
scan.项目指纹=fingerprint(scan.文件清单.filter(f=>f.路径.startsWith('liveshow-proto/')).map(f=>`${f.路径.slice('liveshow-proto/'.length)}|${f['SHA-256']}`).join('\n'));
scan.扫描状态='有非阻塞待确认';scan.扫描待办=[];scan.证据缺口=rebuild.待确认问题;
scan.已读取文件=[...new Set([...cp.上游.map(f=>f.路径),...rebuild.变更.map(f=>f.路径)])];
await fs.writeFile(path.join(dir,'global-evidence-scan-result.json'),JSON.stringify(scan,null,2)+'\n');
const before=new Map([...start.上游,...start.文档].map(f=>[f.路径,f['SHA-256']]));
const fileReview=[];for(const file of [...start.同步前派生文本.map(f=>f.路径),...rebuild.变更.map(f=>f.路径)])fileReview.push({路径:file,修改前SHA256:before.get(file),修改后SHA256:fingerprint(await fs.readFile(path.join(root,file))),核对说明:'实际磁盘前后哈希及全文原文映射；变化资格来自Q-009真实上游复核，完整原文保存在start及局部回退备份。'});
const review={业务优先级:'系统概要优先，原型和批注补充',复核说明:report.语义复核.说明,上游指纹:fingerprint(cp.上游),待确认问题:rebuild.待确认问题,来源映射:mappings};review.内容SHA256=fingerprint(review);
const sync={schemaVersion:'1.0',项目名称:'Luma Live',项目目录:'liveshow-proto',来源策略:'prototype-primary',同步状态:'有非阻塞待确认',阻塞异常:[],需求清单有修改:true,需求清单变更日志编号:['RSL-0061','RSL-0062'],文件核对:fileReview,MainBasis复核:review,历史比较:'不读取不比较：全新模式',说明:'本批返工联合发布准备，不证明测试覆盖或任务完成'};
const syncFile=path.join(dir,'prototype-context-sync-result.json');
try{const before=await fs.readFile(syncFile);await fs.writeFile(path.join(dir,'prototype-context-sync-result.before-mapping-dedup.json'),before,{flag:'wx'});}catch(e){if(e.code!=='ENOENT')throw e;}
await fs.writeFile(syncFile,JSON.stringify(sync,null,2)+'\n');
console.log(JSON.stringify({...checked,来源映射:mappings.length,待确认:rebuild.待确认问题}));
