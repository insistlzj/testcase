import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fingerprint, reviewHash, validateTransfer } from '../../../scripts/requirement-traceability.mjs';

const dir=import.meta.dirname,root=path.resolve(dir,'../../..');
const read=name=>fs.readFile(path.join(dir,name),'utf8').then(JSON.parse);
const units=await read('mainbasis-units.json'),report=await read('mainbasis-transfer.json');
const checkpoint=await read('context-checkpoint.json'),start=await read('mainbasis-start.json');
const rebuilt=await read('mainbasis-rebuild-record.json');
const rows=new Map(report.逐项.map(x=>[x.来源标识,x]));
const targets=new Map();for(const u of units.目标){if(!targets.has(u.原文))targets.set(u.原文,[]);targets.get(u.原文).push(u);}
const reached=new Set(),mappings=[],mappingKeys=new Set();
const sourceTexts=new Map(await Promise.all(checkpoint.context.map(async f=>[f.路径,await fs.readFile(path.join(root,f.路径),'utf8')])));
const targetTexts=new Map(await Promise.all(rebuilt.变更.map(async f=>[f.路径,await fs.readFile(path.join(root,f.路径),'utf8')])));
const firstLine=(text,excerpt)=>text.slice(0,text.indexOf(excerpt)).split(/\r?\n/).length;
const locationCache=new Map();
const locate=(file,text,excerpt)=>{
  const key=JSON.stringify([file,excerpt]);
  if(!locationCache.has(key))locationCache.set(key,firstLine(text,excerpt));
  return locationCache.get(key);
};
function map(source,target){
  const row=rows.get(source.标识);
  row.目标标识=[...new Set([...row.目标标识,target.标识])];reached.add(target.标识);
  const entry={来源路径:source.路径,来源SHA256:checkpoint.context.find(f=>f.路径===source.路径)['SHA-256'],
    来源位置:`当前context第${source.行}行`,来源行:locate(source.路径,sourceTexts.get(source.路径),source.原文),来源原文:source.原文,
    目标路径:target.路径,目标行:locate(target.路径,targetTexts.get(target.路径),target.原文),目标原文:target.原文};
  const key=JSON.stringify([entry.来源路径,entry.来源行,entry.来源原文,entry.目标路径,entry.目标行,entry.目标原文]);
  if(!mappingKeys.has(key)){mappingKeys.add(key);mappings.push(entry);}
}
for(const u of units.来源){
  const row=rows.get(u.标识),hits=targets.get(u.原文)||[];
  if(hits.length){
    const pending=hits.every(t=>t.路径.endsWith('需求待确认清单.md'))&&/^\[入口范围待确认|^- \[Q-|^- 已知依据|^- 冲突|^- 待决策问题|^- 影响|^- 状态/u.test(u.原文);
    Object.assign(row,{去向:pending?'待确认':'已同步',说明:pending?'当前context中的入口/规则待决策内容完整进入风险清单；不作确定预期。':'当前context原文逐字传递；已确认规则、概要覆盖、模块定位及实现差异保持原标签，后续按角色和单结果设计。'});
    hits.forEach(target=>map(u,target));
  }else{
    assert.ok(/^#|^来源|^规则优先级|^系统概要|^本节/u.test(u.原文),'未传递正文不能按元数据排除：'+u.路径+':'+u.行);
    Object.assign(row,{去向:'不适用',说明:'当前context文档标题、旧同步稿状态提示或来源导语；不是业务条款，MainBasis以本轮checkpoint和当前来源版本元数据替代。',目标标识:[]});
  }
}
// Map authored risk metadata to the actual current context evidence beneath
// each question. No risk metadata is permitted to define a formal case.
let question=null;
for(const t of units.目标.filter(x=>x.路径.endsWith('需求待确认清单.md'))){
  const id=t.原文.match(/^## (Q-\d+)/u)?.[1];if(id)question=id;
  if(t.原文.startsWith('## 原型实现差异'))question=null;
  if(reached.has(t.标识)||!/^[-] (?:影响端|已知依据|待决策问题|当前处理|确认状态)：/u.test(t.原文))continue;
  let source=units.来源.find(s=>s.原文.startsWith(`- [${question}]`));
  if(question==='Q-001')source=units.来源.find(s=>s.原文.startsWith('[入口范围待确认 Q-001]'));
  if(question==='Q-003'&&t.原文.startsWith('- 已知依据：'))source=units.来源.find(s=>s.原文.startsWith('- 已知依据：'));
  assert.ok(source,'风险元数据缺少当前context依据：'+t.原文);
  map(source,t);
}
report.目标排除=units.目标.filter(x=>!reached.has(x.标识)).map(u=>{
  assert.ok(/^#|^本版|^context checkpoint|^本清单|^Q-004已关闭/u.test(u.原文),'未关联正文不是元数据：'+u.路径+':'+u.行+' '+u.原文);
  return {标识:u.标识,说明:'MainBasis标题、版本衔接说明或已核销问题性质说明，不独立定义业务规则。业务原文保留在其对应当前context映射中。'};
});
report.语义复核={说明:'全部当前context逐项反查至两份MainBasis：概要全文保留，三端正文按当前角色和页面结构保留；业务待决定进入风险，概要覆盖反证与实现差异不作确定预期。Q-004依据明确关注人数规则核销。风险元数据绑定其下当前context原文，目录仅定义模块归属。本轮未读取历史用例、规则或场景；此检查不宣称场景设计或完整业务覆盖已完成。',内容SHA256:reviewHash(report)};
const checked=validateTransfer(units.来源,units.目标,report);
await fs.writeFile(path.join(dir,'mainbasis-transfer.json'),JSON.stringify(report,null,2)+'\n');
const inventory=new Map();
const priorScan=await read('global-evidence-scan-result.json');
for(const f of priorScan.文件清单){
  const data=await fs.readFile(path.join(root,f.路径)),stat=await fs.stat(path.join(root,f.路径));
  inventory.set(f.路径,{...f,大小:data.length,修改时间:stat.mtime.toISOString(),'SHA-256':fingerprint(data)});
}
priorScan.文件清单=[...inventory.values()].sort((a,b)=>a.路径.localeCompare(b.路径,'zh-CN'));
priorScan.项目指纹=fingerprint(priorScan.文件清单.filter(f=>f.路径.startsWith('liveshow-proto/')).map(f=>`${f.路径.slice('liveshow-proto/'.length)}|${f['SHA-256']}`).join('\n'));
priorScan.项目接入基线.状态='已确认';
priorScan.规则基线=priorScan.规则基线.map(file=>({路径:typeof file==='string'?file:file.路径,'SHA-256':inventory.get(typeof file==='string'?file:file.路径)['SHA-256']}));
priorScan.扫描状态='有非阻塞待确认';
priorScan.扫描待办=[];
priorScan.已读取文件=[...new Set([...checkpoint.上游.map(x=>x.路径),...rebuilt.变更.map(x=>x.路径)])];
const roleReview=await read('current-source-role-review.json');
priorScan.语义读取记录=priorScan.文件清单.map(f=>({路径:f.路径,SHA256:f['SHA-256'],结论:roleReview.逐文件.find(x=>x.路径===f.路径)?.结论||
  (f.路径.includes('/MainBasis/')?'本轮从当前context生成并完成全文双向原文传递；具体规则分支仍需下游设计。':'当前治理、需求或模块目录完整回读；保留来源角色，不从结构或示例推定业务结果。'),关联规则:[]}));
priorScan.关联映射=(await read('current-source-audit.json')).页面映射;
priorScan.规则缺失复核=[
  {问题编号:'Q-004',状态:'撤销业务缺口',已查范围:['当前guild批注的粉丝数字段','当前guild-host-detail页面','当前guild-data-model共享Mock'],结论:'粉丝数取当前关注人数已有确定依据；周期涨粉Mock是实现问题，继续生成该确定规则。'},
  ...rebuilt.待确认问题.map(id=>({问题编号:id,状态:'局部待确认',已查范围:['当前系统概要','当前三端全部批注','当前查看器与页面清单','当前共享实现','当前REQ-001/REQ-002专项确认'],结论:'当前问题依据和单一待决策事项保留在本轮风险清单；仅隔离其直接依赖。'}))];
priorScan.证据缺口=rebuilt.待确认问题;
priorScan.复核边界='静态需求来源资格、传递和已定位冲突；不证明线上行为，不把原型演示循环或Mock值当作验收规则；下游仍须独立分支、状态、角色和用例语义复核。';
await fs.writeFile(path.join(dir,'global-evidence-scan-result.json'),JSON.stringify(priorScan,null,2)+'\n');
const before=new Map([...start.上游,...start.文档].map(f=>[f.路径,f['SHA-256']]));
const files=[...start.同步前派生文本.map(x=>x.路径),...rebuilt.变更.map(x=>x.路径)];
const fileReview=await Promise.all(files.map(async file=>({路径:file,修改前SHA256:before.get(file),修改后SHA256:fingerprint(await fs.readFile(path.join(root,file))),核对说明:'实际磁盘前后哈希；本轮当前来源复核修订或完整保留，完整回退在start和本轮文本备份。'})));
const basisReview={业务优先级:'系统概要优先，原型和批注补充',复核说明:report.语义复核.说明,上游指纹:fingerprint(checkpoint.上游),待确认问题:rebuilt.待确认问题,来源映射:mappings};
basisReview.内容SHA256=fingerprint(basisReview);
const sync={schemaVersion:'1.0',项目名称:'Luma Live',项目目录:'liveshow-proto',来源策略:'prototype-primary',同步状态:'有非阻塞待确认',阻塞异常:[],
  需求清单有修改:fileReview.some(f=>f.修改前SHA256!==f.修改后SHA256),需求清单变更日志编号:['RSL-0057','RSL-0058','RSL-0059'],文件核对:fileReview,MainBasis复核:basisReview,
  历史比较:'不评估历史用例：用户禁用历史输入',说明:'每一阶段从当前输入重建；候选、语义设计、覆盖和最终Excel尚未生成，不能用此同步状态代替任务完成'};
await fs.writeFile(path.join(dir,'prototype-context-sync-result.json'),JSON.stringify(sync,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({...checked,业务与结构原文映射:mappings.length,已封存准备:true,问题:rebuilt.待确认问题},null,2));
