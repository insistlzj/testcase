import fs from 'node:fs/promises';
import {fingerprint as hash,reviewHash,validateTransfer} from '../../scripts/requirement-traceability.mjs';
import {prepareContext,reviewContext,prepareBasis,sealMainBasis} from '../../scripts/mainbasis.mjs';
const base='work/liveshow-three-ends-261016-001',old=base+'/basis-operator-welfare-priority-261027-001',dir=base+'/basis-history-rank-entry-261028-001',root=process.cwd();
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),write=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n'),assert=(x,s)=>{if(!x)throw Error(s)};
const context='liveshow-proto/context/01-用户主播App-项目需求清单.md',formal='liveshow-proto/MainBasis/统一需求文档.md';
const replacements=JSON.parse(await fs.readFile(base+'/q13-line-replacements.json','utf8')), befores=Object.keys(replacements),afters=Object.values(replacements);
const reason="2026-10-28 用户确认Q-0013：“用户端需要，入口和路径后续补充”。已结束场次贡献榜必须供观众查看，但当前无可执行入口，保留历史快照、注销贡献、注销名称及不可进入主页的候选，入口明确前不计正式覆盖。";
const replace=text=>befores.reduce((s,k)=>s.split(k).join(replacements[k]),text);
if(process.argv[2]==='context'){
 await fs.mkdir(dir+'/before',{recursive:true});
 for(const p of [context,formal]){const text=await fs.readFile(p,'utf8');assert(befores.some(k=>text.includes(k)),'缺少受影响来源');await fs.writeFile(dir+'/before/'+p.split('/').at(-1),text);if(p===context)await fs.writeFile(p,replace(text));}
 await fs.writeFile(dir+'/user-decisions.md','# 本批次用户确认\n\n'+reason+'\n');
 const start=await read(dir+'/mainbasis-start.json'),scan=await read(old+'/global-evidence-scan-result.json');
 scan.扫描模式='incremental';scan.模式依据='同批次用户历史贡献榜决定，仅两条派生需求受影响正文增量更新；按当前字节核对其余上游与原封存来源版本一致。';
 for(const f of start.上游.filter(f=>f.路径.startsWith('liveshow-proto/'))){const bytes=await fs.readFile(f.路径),sha=hash(bytes);assert(sha===f['SHA-256']||f.路径===context,'非预期上游变化 '+f.路径);const entry=scan.文件清单.find(x=>x.路径===f.路径);assert(entry,'扫描缺文件');entry['SHA-256']=sha;entry.大小=bytes.length;entry.修改时间=(await fs.stat(f.路径)).mtime.toISOString();}
 scan.扫描状态='有非阻塞待确认';scan.阻塞项=[];scan.本次增量依据={说明:reason,变化文件:[context],未变部分:'逐文件重读字节哈希相同，复用原批次逐条处理记录；没有重新声称全量语义审查'};
 await write(dir+'/global-evidence-scan-result.json',scan);
 await prepareContext(root,'liveshow-proto',dir);
}
if(['context','context-review'].includes(process.argv[2])){
 const previous=await read(old+'/context-transfer.json'),priorUnits=await read(old+'/context-units.json'),units=await read(dir+'/context-units.json'),draft=await read(dir+'/context-transfer.json');
 const priorTargets=new Map(priorUnits.目标.map(u=>[u.标识,u])),targetsByLocation=new Map(units.目标.map(u=>[u.路径+':'+u.行,u]));
 function targetId(id){const u=priorTargets.get(id);assert(u,'旧目标不存在');const v=targetsByLocation.get(u.路径+':'+u.行);assert(v&&(v.原文===u.原文||(u.路径===context&&befores.includes(u.原文))),'非局部目标变更');return v.标识;}
 const rows=new Map(previous.逐项.map(x=>[x.来源标识,x])),sourceById=new Map(units.来源.map(u=>[u.标识,u])),targetById=new Map(units.目标.map(u=>[u.标识,u]));
 for(const row of draft.逐项){const src=sourceById.get(row.来源标识),prior=rows.get(src.标识);if(src.路径.startsWith('同步前:')){const location=src.路径.slice('同步前:'.length)+':'+src.行,tgt=targetsByLocation.get(location);assert(tgt&&(tgt.原文===src.原文||befores.includes(src.原文)),'同步前内容无法定位');Object.assign(row,{去向:tgt.原文===src.原文?'已同步':'已替代',说明:tgt.原文===src.原文?'同批次同步前正文与当前目标逐行逐字一致，保留既有来源处理。':reason,目标标识:[tgt.标识]});}else{assert(prior,'新增非预期来源 '+src.路径+':'+src.行);Object.assign(row,structuredClone(prior),{目标标识:prior.目标标识.map(targetId)});if(row.目标标识.some(id=>{const t=targetById.get(id);return t?.路径===context&&afters.includes(t.原文)}))row.说明+='；'+reason;}}
 draft.目标排除=previous.目标排除.map(x=>({...x,标识:targetId(x.标识)}));draft.语义复核={说明:'仅新增用户Q-0013决定；其他来源和目标经当前逐字一致核对后保留本批次原审查去向，不重新认定旧结论。'+reason,内容SHA256:''};draft.语义复核.内容SHA256=reviewHash(draft);validateTransfer(units.来源,units.目标,draft);await write(dir+'/context-transfer.json',draft);
 await reviewContext(root,'liveshow-proto',dir);
 const text=await fs.readFile(formal,'utf8');await fs.writeFile(formal,replace(text).replace('context checkpoint：'+old+'/context-checkpoint.json','context checkpoint：'+dir+'/context-checkpoint.json'));
 await fs.appendFile('需求清单变更日志.md','\n## SYNC-0077 用户端历史贡献榜需求及入口待补确认\n\n- '+reason+'\n- 修改：'+context+' 受影响行及 '+formal+' 对应正文和checkpoint元数据。\n- 完整原文及回退依据：'+dir+'/before/；恢复后须重新同步封存，不仅更改latest指针。\n- 影响：仅用户端历史贡献榜查看范围及入口待补；其他两端交付和设计保持。\n');
 await fs.copyFile('liveshow-proto/MainBasis/需求待确认清单.md',dir+'/before/需求待确认清单.md');
 await fs.appendFile('liveshow-proto/MainBasis/需求待确认清单.md',"\n## Q-0013 用户端历史贡献榜入口待补（确认中）\n\n- 影响端：用户App\n- 已确认：2026-10-28 用户原文“用户端需要，入口和路径后续补充”。观众需要查看已结束场次的贡献榜。\n- 已知依据：历史榜保留结束时快照；注销账号保留历史贡献、显示“账号已注销”且不可进入主页。\n- 待决策问题：观众查看已结束场次贡献榜的入口及操作路径，尚未补充。\n- 已查范围：当前全部context及系统概要关联检索；观众直播间与结束页、贡献榜、主播数据中心与直播记录、主播资料卡及相应批注；观众结束页仅有返回首页，主播数据中心入口不属于普通观众。\n- 当前去向：保留四项具体候选，不生成无入口的正式用例；其他用户端覆盖继续。\n");
 await prepareBasis(root,'liveshow-proto',dir);
 console.log(JSON.stringify({状态:'当前context增量回读完成，MainBasis同步正文已更新，等待来源传递封存',任务:dir}));
}
if(process.argv[2]==='seal'){
 const previous=await read(old+'/mainbasis-transfer.json'),prior=await read(old+'/mainbasis-units.json'),current=await read(dir+'/mainbasis-units.json'),report=await read(dir+'/mainbasis-transfer.json');
 const oldSources=new Map(prior.来源.map(u=>[u.路径+':'+u.行,u])),oldRows=new Map(previous.逐项.map(r=>[r.来源标识,r])),oldTargets=new Map(prior.目标.map(u=>[u.标识,u])),newTargets=new Map(current.目标.map(u=>[u.路径+':'+u.行,u]));
 const remap=id=>{const u=oldTargets.get(id),v=u&&newTargets.get(u.路径+':'+u.行);assert(v&&(u.原文===v.原文||befores.includes(u.原文)||u.原文.startsWith('context checkpoint：')),'MainBasis非预期目标变更');return v.标识};
 const currentSourceById=new Map(current.来源.map(u=>[u.标识,u]));
 for(const row of report.逐项){const s=currentSourceById.get(row.来源标识),p=oldSources.get(s.路径+':'+s.行);assert(p&&(p.原文===s.原文||befores.includes(p.原文)),'MainBasis非预期来源变更');const prev=oldRows.get(p.标识);assert(prev,'缺少原来源记录');Object.assign(row,structuredClone(prev),{来源标识:s.标识,目标标识:prev.目标标识.map(remap)});if(s.原文!==p.原文)row.说明=reason+'；更新后的context正文逐字传递。';}
 const viewer=current.来源.find(u=>u.路径===context&&u.原文===afters[0]);assert(viewer,'历史榜决定来源缺失');
 const newRisk=current.目标.filter(u=>u.路径.endsWith('/需求待确认清单.md')&&!prior.目标.some(p=>p.标识===u.标识));
 const viewerRow=report.逐项.find(r=>r.来源标识===viewer.标识);assert(newRisk.length>0&&viewerRow,'新增风险必须有来源');
 viewerRow.目标标识.push(...newRisk.map(u=>u.标识));viewerRow.说明+='；Q-0013保留已确认观众查看范围及实际入口待补，检索依据与业务已知规则逐项记录。';
 report.目标排除=previous.目标排除.map(x=>({...x,标识:remap(x.标识)}));report.语义复核={说明:'当前context到MainBasis仅Q-0013确认及checkpoint元数据变化；其余文本和逐项映射一致，保留原处理记录。'+reason,内容SHA256:''};report.语义复核.内容SHA256=reviewHash(report);validateTransfer(current.来源,current.目标,report);await write(dir+'/mainbasis-transfer.json',report);
 const sync=await read(old+'/prototype-context-sync-result.json'),checkpoint=await read(dir+'/context-checkpoint.json'),start=await read(dir+'/mainbasis-start.json'),upstream=checkpoint.上游,docs=await Promise.all(['统一需求文档.md','需求待确认清单.md'].map(async n=>({路径:'liveshow-proto/MainBasis/'+n,'SHA-256':hash(await fs.readFile('liveshow-proto/MainBasis/'+n))})));
 sync.需求清单变更日志编号=[...(sync.需求清单变更日志编号||[]),'SYNC-0077'];sync.需求清单有修改=true;
 const beforeMap=new Map([...start.上游,...start.文档].map(f=>[f.路径,f['SHA-256']]));for(const r of sync.文件核对){const f=[...upstream,...docs].find(f=>f.路径===r.路径);assert(f,'同步记录路径不存在');r.修改前SHA256=beforeMap.get(r.路径);r.修改后SHA256=f['SHA-256'];r.核对说明+=(r.修改前SHA256===r.修改后SHA256?'；本次逐字无变化。':'；'+reason);}
 sync.MainBasis复核.上游指纹=hash(upstream);sync.MainBasis复核.复核说明+='；'+reason;
 for(const m of sync.MainBasis复核.来源映射){const source=await fs.readFile(m.来源路径,'utf8'),target=await fs.readFile(m.目标路径,'utf8');m.来源SHA256=hash(source);const newSource=replace(m.来源原文);if(source.includes(newSource))m.来源原文=newSource;m.目标原文=replace(m.目标原文);if(m.来源原文!==m.目标原文)m.说明=(m.说明||'')+'；'+reason;assert(source.slice(0,source.indexOf(m.来源原文)).split('\n').length===m.来源行&&target.slice(0,target.indexOf(m.目标原文)).split('\n').length===m.目标行,'语义来源映射失效');}
 const sourceRaw=afters[0],riskText=await fs.readFile('liveshow-proto/MainBasis/需求待确认清单.md','utf8');
 const targetRaw=riskText.split('\n').find(l=>l.startsWith('- 已确认：2026-10-28'));
 sync.MainBasis复核.来源映射.push({来源路径:context,来源位置:"历史贡献榜业务及2026-10-28用户确认",来源SHA256:hash(await fs.readFile(context)),来源行:(await fs.readFile(context,'utf8')).slice(0,(await fs.readFile(context,'utf8')).indexOf(sourceRaw)).split('\n').length,来源原文:sourceRaw,目标路径:'liveshow-proto/MainBasis/需求待确认清单.md',目标行:riskText.slice(0,riskText.indexOf(targetRaw)).split('\n').length,目标原文:targetRaw,说明:reason});
 const{内容SHA256,...content}=sync.MainBasis复核;sync.MainBasis复核.内容SHA256=hash(content);await write(dir+'/prototype-context-sync-result.json',sync);
 console.log(await sealMainBasis(root,'liveshow-proto',dir));
}
