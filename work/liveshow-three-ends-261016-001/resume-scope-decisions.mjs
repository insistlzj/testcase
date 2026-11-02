import fs from 'node:fs/promises';
import {fingerprint as hash,reviewHash,validateTransfer} from '../../scripts/requirement-traceability.mjs';
import {startMainBasis,prepareContext,reviewContext,prepareBasis,sealMainBasis} from '../../scripts/mainbasis.mjs';
const b='work/liveshow-three-ends-261016-001',old=b+'/basis-profile-route-261026-001',dir=b+'/basis-scope-decisions-261026-001',root=process.cwd();
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),write=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n'),check=(ok,s)=>{if(!ok)throw Error(s)};
const user='liveshow-proto/context/01-用户主播App-项目需求清单.md',admin='liveshow-proto/context/03-管理后台-项目需求清单.md',formal='liveshow-proto/MainBasis/统一需求文档.md',risk='liveshow-proto/MainBasis/需求待确认清单.md';
const reason='2026-10-26 用户明确决定：Q-0001“仅三类：勋章、气泡、头像框”；Q-0002“本版不提供点赞”；Q-0004“仅指现有功能，不新增独立隐私项”。Q-0003随父问题Q-0002关闭为不适用。这是本版产品范围确认，不是从实现倒推业务规则；原系统概要和原型源码保留原文。';
const intro='来源：当前原型结构化批注。系统概要优先，以下逐字保留批注条件与结果；页面键及章节只提供定位。代码和 Mock 展示不代表后台业务已执行。';
const decision=intro+' 本版用户确认（2026-10-26，优先于旧来源冲突表述）：道具仅三类：勋章、气泡、头像框；本版不提供点赞；“隐私设置”仅指现有功能，不新增独立隐私项。';
const settings='| 设置 | 管理账号、通知和隐私设置。 | 登录用户可用。 |',settingsNew='| 设置 | 管理现有账号、通知、语言及协议等功能；“隐私设置”仅指现有功能，不新增独立隐私项。 | 登录用户可用。（2026-10-26 用户确认） |';
const prop='| 道具配置 | `pages/admin/gifts/admin-prop-list.html` | 6 类道具 Tab；道具类型名称支持中英印马四语。 |',propNew='| 道具配置 | `pages/admin/gifts/admin-prop-list.html` | 仅三类道具：勋章、气泡、头像框（2026-10-26 用户确认）；道具类型名称支持中英印马四语。 |';
const live='|直播互动|发送公屏消息、点赞、关注和分享直播。|',liveNew='|直播互动|发送公屏消息、关注和分享直播；本版不提供点赞（2026-10-26 用户确认，覆盖原系统概要中的点赞范围）。|';
const privacy='|维护个人信息|维护个人资料、隐私、通知、语言及装扮设置。|',privacyNew='|维护个人信息|维护个人资料、通知、语言及装扮设置；“隐私设置”仅指现有功能，不新增独立隐私项（2026-10-26 用户确认）。|';
const changes=new Map([[settings,settingsNew],[prop,propNew],[live,liveNew],[privacy,privacyNew]]);
const allowedText=(a,c)=>a===c||changes.get(a)===c||(a===intro&&c===decision)||a.startsWith('context checkpoint：');
if(process.argv[2]==='context'){
 console.log(await startMainBasis(root,'liveshow-proto',dir));await fs.mkdir(dir+'/before',{recursive:true});
 for(const p of [user,admin,formal,risk])await fs.copyFile(p,dir+'/before/'+p.split('/').at(-1));
 let u=await fs.readFile(user,'utf8');check(u.split(intro).length===2&&u.split(settings).length===2,'用户原文不唯一');await fs.writeFile(user,u.replace(intro,decision).replace(settings,settingsNew));
 let a=await fs.readFile(admin,'utf8');check(a.split(prop).length===2,'道具原文不唯一');await fs.writeFile(admin,a.replace(prop,propNew));
 await fs.writeFile(dir+'/user-decisions.md','# 本批次用户确认\n\n'+reason+'\n');
 const scan=await read(old+'/global-evidence-scan-result.json'),start=await read(dir+'/mainbasis-start.json');
 for(const f of start.上游.filter(f=>f.路径.startsWith('liveshow-proto/'))){const bytes=await fs.readFile(f.路径),sha=hash(bytes);check(sha===f['SHA-256']||[user,admin].includes(f.路径),'非预期上游变化 '+f.路径);const entry=scan.文件清单.find(x=>x.路径===f.路径);check(entry,'扫描缺文件');Object.assign(entry,{'SHA-256':sha,大小:bytes.length,修改时间:(await fs.stat(f.路径)).mtime.toISOString()});}
 Object.assign(scan,{扫描模式:'incremental',模式依据:reason,本次增量依据:{说明:reason,变化文件:[user,admin],未变部分:'逐文件当前字节哈希相同，仅保留本批次既有来源处理记录，不冒充新的全文语义审查'}});await write(dir+'/global-evidence-scan-result.json',scan);
 await prepareContext(root,'liveshow-proto',dir);
 const previous=await read(old+'/context-transfer.json'),priorUnits=await read(old+'/context-units.json'),units=await read(dir+'/context-units.json'),report=await read(dir+'/context-transfer.json');
 const priorTargets=new Map(priorUnits.目标.map(u=>[u.标识,u])),targets=new Map(units.目标.map(u=>[u.路径+':'+u.行,u])),sources=new Map(units.来源.map(u=>[u.标识,u])),rows=new Map(previous.逐项.map(r=>[r.来源标识,r]));
 const targetById=new Map(units.目标.map(u=>[u.标识,u]));
 const remap=id=>{const p=priorTargets.get(id),n=p&&targets.get(p.路径+':'+p.行);check(n&&allowedText(p.原文,n.原文),'context非预期目标变更');return n.标识};
 for(const row of report.逐项){const s=sources.get(row.来源标识);if(s.路径.startsWith('同步前:')){const t=targets.get(s.路径.slice(4)+':'+s.行);check(t&&allowedText(s.原文,t.原文),'同步前原文无法对照 '+s.路径+':'+s.行);Object.assign(row,{去向:s.原文===t.原文?'已同步':'已替代',说明:s.原文===t.原文?'同批次同步前与当前逐字相同，保留来源处理。':reason,目标标识:[t.标识]});}else{const p=rows.get(s.标识);check(p,'非预期新增来源');Object.assign(row,structuredClone(p),{目标标识:p.目标标识.map(remap)});if(row.目标标识.some(id=>[settingsNew,propNew].includes(targetById.get(id)?.原文)))Object.assign(row,{去向:'已替代',说明:reason});}}
 report.目标排除=previous.目标排除.map(x=>({...x,标识:remap(x.标识)}));report.语义复核={说明:reason+'；其余来源逐字相同，保留本批次已完成去向。',内容SHA256:reviewHash(report)};validateTransfer(units.来源,units.目标,report);await write(dir+'/context-transfer.json',report);await reviewContext(root,'liveshow-proto',dir);
 let f=await fs.readFile(formal,'utf8');for(const [a,c]of changes){check(f.split(a).length===2,'正式原文不唯一 '+a);f=f.replace(a,c);}const marker='## 当前来源：'+user+'\n\n';const at=f.indexOf(marker);check(at>=0,'用户来源章节缺失');const prefix=f.slice(0,at),rest=f.slice(at);f=prefix+rest.replace(intro,decision);f=f.replace('context checkpoint：'+old+'/context-checkpoint.json','context checkpoint：'+dir+'/context-checkpoint.json');await fs.writeFile(formal,f);
 let r=await fs.readFile(risk,'utf8');r=r.replace('## Q-0001 道具类型枚举来源冲突','## Q-0001 道具类型枚举来源冲突（已确认）').replace('- 待决策问题：正式道具类型采用三个固定类型，还是六类？若为六类，需要补充另外三类名称及用户端获取、展示、佩戴入口。','- 待决策问题：无；2026-10-26 用户已确认“仅三类：勋章、气泡、头像框”，正式规则见统一需求文档。').replace('- 影响范围：仅隔离类型总数、另外三类类型及其入口断言；各已明确类型的购买、有效期及佩戴规则继续逐条设计。','- 影响范围：类型全集冲突已关闭；不生成额外三类道具或入口，各已明确类型业务继续设计。').replace('- 当前去向：局部隔离冲突枚举，不阻断其他确定规则。','- 当前去向：已确认，产品结论A；保留原问题及冲突依据供追溯，不再作为待决策阻塞。');await fs.writeFile(risk,r);
 await fs.appendFile('需求清单变更日志.md','\n## SYNC-0073 本版道具、点赞与隐私范围确认\n\n- '+reason+'\n- 仅修改白名单context用户清单两行、后台清单一行、MainBasis对应有效正文和已确认问题状态；没有修改系统概要、原型源码、其他两端设计或交付。\n- 完整原文与回退：'+dir+'/before/；恢复后须重走来源同步封存及受影响用户输入重建。\n');
 const gap=await read(b+'/basis/current-gap-review.json');Object.assign(gap.规则缺失复核[0],{确认状态:'已确认',产品结论:'A',结论补充:'2026-10-26 用户原文：仅三类：勋章、气泡、头像框。正式范围已写入MainBasis；不再生成额外三类。'});await write(dir+'/current-gap-review.json',gap);
 console.log(await prepareBasis(root,'liveshow-proto',dir));
}
if(process.argv[2]==='seal'){
 const previous=await read(old+'/mainbasis-transfer.json'),prior=await read(old+'/mainbasis-units.json'),units=await read(dir+'/mainbasis-units.json'),report=await read(dir+'/mainbasis-transfer.json');
 const oldSources=new Map(prior.来源.map(u=>[u.路径+':'+u.行,u])),oldRows=new Map(previous.逐项.map(r=>[r.来源标识,r])),oldTargets=new Map(prior.目标.map(u=>[u.标识,u])),targets=new Map(units.目标.map(u=>[u.路径+':'+u.行,u])),sources=new Map(units.来源.map(u=>[u.标识,u]));
 const riskLines=(await fs.readFile(dir+'/before/需求待确认清单.md','utf8')).split('\n'),riskNow=(await fs.readFile(risk,'utf8')).split('\n');
 const remap=id=>{const p=oldTargets.get(id),n=p&&targets.get(p.路径+':'+p.行);check(n&&(allowedText(p.原文,n.原文)||(p.路径===risk&&riskLines[p.行-1]===p.原文&&riskNow[p.行-1]===n.原文)),'MainBasis非预期目标变更 '+p?.行);return n.标识};
 for(const row of report.逐项){const s=sources.get(row.来源标识),p=oldSources.get(s.路径+':'+s.行);check(p&&allowedText(p.原文,s.原文),'非预期来源变更');const oldRow=oldRows.get(p.标识);check(oldRow,'缺少来源映射');Object.assign(row,structuredClone(oldRow),{来源标识:s.标识,目标标识:oldRow.目标标识.map(remap)});if(p.原文!==s.原文||[live,privacy].includes(s.原文))Object.assign(row,{去向:[live,privacy].includes(s.原文)?'已替代':'已同步',说明:reason+'；更新后的有效范围已在对应正文明确标注，保留原上游来源。'});}
 report.目标排除=previous.目标排除.map(x=>({...x,标识:remap(x.标识)}));report.语义复核={说明:reason+'；对照仅局部有效范围和已确认问题变化，其余来源与目标逐字相同。',内容SHA256:reviewHash(report)};validateTransfer(units.来源,units.目标,report);await write(dir+'/mainbasis-transfer.json',report);
 const sync=await read(old+'/prototype-context-sync-result.json'),checkpoint=await read(dir+'/context-checkpoint.json'),start=await read(dir+'/mainbasis-start.json'),docs=await Promise.all([formal,risk].map(async p=>({路径:p,'SHA-256':hash(await fs.readFile(p))})));
 sync.需求清单变更日志编号.push('SYNC-0073');sync.需求清单有修改=true;const before=new Map([...start.上游,...start.文档].map(f=>[f.路径,f['SHA-256']]));for(const r of sync.文件核对){const now=[...checkpoint.上游,...docs].find(f=>f.路径===r.路径);check(now,'缺少文件');r.修改前SHA256=before.get(r.路径);r.修改后SHA256=now['SHA-256'];r.核对说明+='；'+(r.修改前SHA256===r.修改后SHA256?'本次字节未变。':reason);}
 sync.MainBasis复核.上游指纹=hash(checkpoint.上游);sync.MainBasis复核.复核说明+='；'+reason;
 for(const m of sync.MainBasis复核.来源映射){const s=await fs.readFile(m.来源路径,'utf8'),t=await fs.readFile(m.目标路径,'utf8');m.来源SHA256=hash(s);let original=m.来源原文,target=m.目标原文;if(m.来源路径===user){original=original.replace(intro,decision).replace(settings,settingsNew);target=target.replace(intro,decision).replace(settings,settingsNew);}if(m.来源路径===admin){original=original.replace(prop,propNew);target=target.replace(prop,propNew);}for(const [a,c]of [[live,liveNew],[privacy,privacyNew]])target=target.replace(a,c);if(m.目标路径===risk){const oldRisk=await fs.readFile(dir+'/before/需求待确认清单.md','utf8');const current=await fs.readFile(risk,'utf8');const oldLines=oldRisk.split('\n'),newLines=current.split('\n');for(let i=0;i<oldLines.length;i++)if(oldLines[i]!==newLines[i])target=target.replace(oldLines[i],newLines[i]);}m.来源原文=original;m.目标原文=target;check(s.includes(original)&&t.includes(target),'语义映射缺少实际原文 '+m.来源路径);m.来源行=s.slice(0,s.indexOf(original)).split('\n').length;m.目标行=t.slice(0,t.indexOf(target)).split('\n').length;}
 const {内容SHA256,...content}=sync.MainBasis复核;sync.MainBasis复核.内容SHA256=hash(content);await write(dir+'/prototype-context-sync-result.json',sync);console.log(await sealMainBasis(root,'liveshow-proto',dir));
}
