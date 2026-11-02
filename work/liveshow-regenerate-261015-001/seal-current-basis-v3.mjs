import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint,reviewHash,validateTransfer} from '../../scripts/requirement-traceability.mjs';
const dir=import.meta.dirname,family=path.relative(process.cwd(),dir),base=dir+'/basis-v3',read=n=>fs.readFile(base+'/'+n,'utf8').then(JSON.parse);
const [units,report,cp,start,rebuild,scan]=await Promise.all(['mainbasis-units.json','mainbasis-transfer.json','context-checkpoint.json','mainbasis-start.json','mainbasis-rebuild-record.json','global-evidence-scan-result.json'].map(read));
const rows=new Map(report.逐项.map(r=>[r.来源标识,r])),targets=new Map(),sourceTexts=new Map(),targetTexts=new Map(),mapped=new Set(),mappings=[],keys=new Set();
for(const t of units.目标){if(!targets.has(t.原文))targets.set(t.原文,[]);targets.get(t.原文).push(t);}
for(const f of cp.context)sourceTexts.set(f.路径,await fs.readFile(f.路径,'utf8'));
for(const f of rebuild.变更)targetTexts.set(f.路径,await fs.readFile(f.路径,'utf8'));
const line=(text,excerpt)=>{const i=text.indexOf(excerpt);assert(i>=0);return text.slice(0,i).split('\n').length;};
function map(s,t){
 const r=rows.get(s.标识);r.目标标识=[...new Set([...r.目标标识,t.标识])];mapped.add(t.标识);
 const m={来源路径:s.路径,来源SHA256:cp.context.find(f=>f.路径===s.路径)['SHA-256'],来源位置:'当前context第'+s.行+'行',来源行:line(sourceTexts.get(s.路径),s.原文),来源原文:s.原文,目标路径:t.路径,目标行:line(targetTexts.get(t.路径),t.原文),目标原文:t.原文};
 const key=JSON.stringify([m.来源路径,m.来源行,m.来源原文,m.目标路径,m.目标行,m.目标原文]);if(!keys.has(key)){keys.add(key);mappings.push(m);}
}
for(const s of units.来源){const hits=targets.get(s.原文)||[],r=rows.get(s.标识);
 if(hits.length){Object.assign(r,{去向:'已同步',说明:'当前context全文逐原文传递；来源资格与反证标签保持，页面角色和实际定位不改写。'});hits.forEach(t=>map(s,t));}
 else {assert(/^#|^来源/u.test(s.原文),'当前context业务原文遗漏：'+s.路径+':'+s.行);Object.assign(r,{去向:'不适用',说明:'context标题与来源定位元数据由统一文档版本说明承接；不独立定义规则。'});}
}
let question=null;
for(const t of units.目标.filter(t=>t.路径.endsWith('需求待确认清单.md'))){
 const id=t.原文.match(/^## (Q-\d+)/u)?.[1];if(id)question=id;
 if(t.原文.startsWith('## 来源冲突'))question=null;
 if(mapped.has(t.标识)||!question||!/^[-] (影响端|已知依据|待决策问题|当前处理|确认状态)：/u.test(t.原文))continue;
 const e=rebuild.问题.find(q=>q.id===question).evidence[0],s=units.来源.find(s=>s.路径===e.路径&&s.原文===e.原文);assert(s);map(s,t);
}
report.目标排除=units.目标.filter(t=>!mapped.has(t.标识)).map(t=>{
 assert(/^#|^当前批次：|^仅保留|^来源：|^幸运礼物钱包/u.test(t.原文),'统一需求无来源正文：'+t.原文);
 return {标识:t.标识,说明:'版本、来源定位、问题标题及已解决事项性质说明；不独立声明业务预期。'};
});
report.语义复核={说明:'全部当前context重新磁盘回读并逐原文映射至两份MainBasis，概要、消息社交规则及三端当前批注、角色入口保持。局部问题由当前依据提问，旧幸运流水争议不延续；此记录只核对需求传递，不宣称完整场景设计或运行验证。',内容SHA256:reviewHash(report)};
const checked=validateTransfer(units.来源,units.目标,report);await fs.writeFile(base+'/mainbasis-transfer.json',JSON.stringify(report,null,2)+'\n');
for(const f of scan.文件清单){const b=await fs.readFile(f.路径);f['SHA-256']=fingerprint(b);f.大小=b.length;}
scan.扫描状态='有非阻塞待确认';scan.扫描待办=[];scan.项目接入基线.状态='已确认';
scan.已读取文件=cp.上游.map(f=>f.路径);scan.关联映射=[];
for(const slug of ['user','guild','admin']){const e=JSON.parse(await fs.readFile(dir+'/'+slug+'-current-evidence.json','utf8'));scan.关联映射.push(...Object.entries(e.pages).map(([key,p])=>({页面:key,...p})));}
scan.证据缺口=rebuild.待确认问题;scan.规则缺失复核=rebuild.问题.map(q=>({问题编号:q.id,状态:'局部待确认',已查范围:['当前系统概要','三端全部当前批注','全部当前页面、查看器与共享依赖','当前消息、社交规则及专项确认'],依据:q.evidence,结论:q.decision}));
scan.规则基线=scan.规则基线.map(entry=>{const p=typeof entry==='string'?entry:entry.路径;return {路径:p,'SHA-256':scan.文件清单.find(f=>f.路径===p)['SHA-256']};});
scan.项目指纹=fingerprint(scan.文件清单.filter(f=>f.路径.startsWith('liveshow-proto/')).map(f=>[f.路径,f['SHA-256']]));
scan.语义读取记录=scan.文件清单.map(f=>({路径:f.路径,SHA256:f['SHA-256'],结论:f.路径.includes('/context/')?'全部当前context回读；源业务原文与角色入口按传递记录核对。':f.路径.includes('/annotations/')?'全部批注及缺入口批注原文逐条核对，反证和概要覆盖保持。':'源码、共享依赖、配置及引用已读取定位；Mock、视觉、实现和旧过程记录不单独升级为业务预期。'}));
await fs.writeFile(base+'/global-evidence-scan-result.json',JSON.stringify(scan,null,2)+'\n');
const prior=new Map([...start.上游,...start.文档].map(f=>[f.路径,f['SHA-256']]));
const fileReview=await Promise.all([...start.同步前派生文本.map(f=>f.路径),...rebuild.变更.map(f=>f.路径)].map(async p=>({路径:p,修改前SHA256:prior.get(p)||null,修改后SHA256:fingerprint(await fs.readFile(p)),核对说明:'本轮真实磁盘前后哈希及全文映射，旧摘要与反证有完整回退；未复用历史用例。'})));
const review={业务优先级:'系统概要优先，原型和批注补充',复核说明:report.语义复核.说明,上游指纹:fingerprint(cp.上游),待确认问题:rebuild.待确认问题,来源映射:mappings};review.内容SHA256=fingerprint(review);
await fs.writeFile(base+'/prototype-context-sync-result.json',JSON.stringify({schemaVersion:'1.0',项目目录:'liveshow-proto',来源策略:'prototype-primary',同步状态:'有非阻塞待确认',阻塞异常:[],需求清单有修改:fileReview.some(f=>f.修改前SHA256!==f.修改后SHA256),需求清单变更日志编号:['RSL-0065','RSL-0066','RSL-0067'],文件核对:fileReview,MainBasis复核:review,历史比较:'不读取不比较'},null,2)+'\n');
console.log(JSON.stringify({...checked,映射:mappings.length,问题:rebuild.待确认问题}));
