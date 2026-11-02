import fs from'node:fs/promises';
import{fingerprint as hash,readUnits,seedMainBasisCoverage,reviewHash}from'../../scripts/requirement-traceability.mjs';
import{extractSourceRules}from'../../scripts/evidence-discovery.mjs';
import{discoverScopeScenarios}from'../../scripts/scope-scenario-design.mjs';
const b='work/liveshow-three-ends-261016-001',d=b+'/user',sync=b+'/basis-order-detail-snapshot-261028-001',formal='liveshow-proto/MainBasis/统一需求文档.md';const read=async p=>JSON.parse(await fs.readFile(p)),write=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const replacements=JSON.parse(await fs.readFile(b+'/q20-line-replacements.json'));const replace=s=>Object.keys(replacements).reduce((v,k)=>v.split(k).join(replacements[k]),s);
const baseline=await read(sync+'/mainbasis-baseline.json'),oldBaseline=await read(b+'/basis-live-data-no-entry-261028-002/mainbasis-baseline.json'),newSHA=baseline.文档[0]['SHA-256'],oldSHA=oldBaseline.文档[0]['SHA-256'],text=await fs.readFile(formal,'utf8'),lines=text.split('\n');
await fs.mkdir(sync+'/user-before',{recursive:true});
for(const n of ['requirement-units','requirement-coverage','semantic-scenario-designs','mainbasis-page-index','source-rule-extraction','source-scenario-discovery','state-transition-baseline','generation-input-manifest'])await fs.copyFile(d+'/'+n+'.json',sync+'/user-before/'+n+'.json');
const units=await readUnits(process.cwd(),baseline.文档);for(const u of units)if(u.路径===baseline.文档[1].路径)u.风险=true;
const priorUnits=await read(d+'/requirement-units.json'),coverage=await read(d+'/requirement-coverage.json'),oldByLocation=new Map(priorUnits.map(u=>[u.路径+':'+u.行,u])),oldRows=new Map(coverage.逐项.map(r=>[r.来源标识,r])),seed=seedMainBasisCoverage(units,'用户App');
let changes=[];coverage.逐项=units.map((u,i)=>{const old=oldByLocation.get(u.路径+':'+u.行);if(old?.标识===u.标识)return oldRows.get(old.标识);changes.push({旧来源:old,新来源:u});return seed.逐项[i]});
if(changes.length!==2)throw Error('预期充值明细快照一行与checkpoint变化：'+changes.length);
for(const row of coverage.逐项){const unit=units.find(u=>u.标识===row.来源标识);if(unit.风险&&unit.行<15){Object.assign(row,{状态:'不适用',说明:'Q-0001已由当前用户确认三类并转入统一需求文档；本风险文件仅保留历史问题和结论追溯，不再提供未决业务规则。',分支:[]});delete row.问题编号;delete row.缺失复核;delete row.分支基线;delete row.结果基线;}}
coverage.来源指纹=hash(units);coverage.语义复核={说明:'按用户Q-0020、Q-0024确认充值明细快照与余额流水，局部重建；逐字未变来源保留当前批次分支，受影响正文回到当前独立设计。',内容SHA256:reviewHash(coverage)};await write(d+'/requirement-units.json',units);await write(d+'/requirement-coverage.json',coverage);
const semantic=await read(d+'/semantic-scenario-designs.json');semantic.MainBasisSHA256=newSHA;
for(const ref of semantic.缺失复核来源绑定.来源绑定)ref.SHA256=hash(await fs.readFile(ref.路径));
semantic.缺失复核来源绑定.结论+='；Q-0020、Q-0024已确认充值明细保持快照仅更新相关余额流水，已同步MainBasis；其他未决项保留。';
const decision=semantic.规则缺失复核.find(q=>q.编号==='Q-0020');if(!decision||decision.确认状态!=='待确认')throw Error('Q-0020须由现有待确认项衔接');
Object.assign(decision,{确认状态:'已确认',待决策问题:'已确认：不新增订单状态字段，原充值明细保持快照，仅更新相关余额流水。',产品结论:'不新增订单状态字段',结论补充:'2026-10-28 用户Q-0020原文：不需要。Q-0024原文：原充值明细保持快照，仅更新相关余额流水。SYNC-0085同步当前需求。',测试建议:'原充值明细快照保留与独立退款余额流水分别验证；不新增状态字段，不将原充值明细覆盖为退款。',确认后待补用例:[]});
if(!decision.已知依据.startsWith('确认前的缺口依据：'))decision.已知依据='确认前的缺口依据：'+decision.已知依据;
for(const ref of decision.本轮来源||[])ref.片段=replace(ref.片段);
if(semantic.规则缺失复核.some(q=>q.编号==='Q-0024'))throw Error('Q-0024已经登记');
semantic.规则缺失复核.push({...structuredClone(decision),编号:'Q-0024',标题:'原充值明细快照与关联余额流水更新范围',父问题编号:'Q-0020',追问触发条件:'Q-0020确认不新增状态字段后，需明确原充值明细和相关余额流水如何刷新',产品结论:'原充值明细保持快照，仅更新相关余额流水',需求组编号:'REQ-ORDER-DETAIL-STATE-UPDATE'});
await write(d+'/semantic-scenario-designs.json',semantic);
for(const n of ['mainbasis-page-index','state-transition-baseline']){const v=await read(d+'/'+n+'.json');if(v.MainBasisSHA256!==oldSHA)throw Error('原版本不符 '+n);v.MainBasisSHA256=newSHA;
 if(n==='state-transition-baseline'){
 let refs=0;const refresh=x=>{if(!x||typeof x!=='object')return;if(x.路径===formal&&typeof x.原文==='string'){x.原文=replace(x.原文);if(lines[(x.行||Number(x.位置?.match(/第(\d+)行/)?.[1]))-1]!==x.原文)throw Error('状态引用行文不一致 '+x.行);x.SHA256=newSHA;refs++;}for(const y of Object.values(x))if(y&&typeof y==='object')refresh(y)};refresh(v);v.本次充值快照来源衔接={说明:'逐条核对当前正文与行号，仅更新充值明细快照的范围证据和版本，不更改待补状态',重验引用数:refs};
 }
 await write(d+'/'+n+'.json',v)}
const pages=(await read(d+'/mainbasis-page-index.json')).页面,entries=[];let page='',section='',annotation=false;
for(const[i,line]of lines.entries()){if(line.startsWith('## 当前来源：')){annotation=line.endsWith('/01-用户主播App-项目需求清单.md');page='';section='';continue}if(!annotation)continue;if(line==='## 当前页面与入口定位'||line==='## 当前原型说明补充'){annotation=false;continue}if(/^## (?:views\/)?[^\s]+\.html$/.test(line)){page=line.slice(3);continue}if(line.startsWith('### ')){section=line.slice(4);continue}if(page&&pages[page]&&line.trim()&&!line.startsWith('来源：'))entries.push({page,section,text:line,position:`第${i+1}行 / ${page} / ${section}`})}
const extraction=extractSourceRules([{path:formal,sha256:newSHA,priority:2,kind:'annotation',entries}],pages);for(const r of extraction.规则)for(const e of r.来源)e.证据类型='MainBasis当前批注';for(const u of extraction.证据单元)u.来源.证据类型='MainBasis当前批注';await write(d+'/source-rule-extraction.json',extraction);await write(d+'/source-scenario-discovery.json',discoverScopeScenarios(extraction,pages));
const manifest=await read(d+'/generation-input-manifest.json');manifest.MainBasis需求更新任务目录=sync;manifest.MainBasis基线['SHA-256']=hash(await fs.readFile(manifest.MainBasis基线.路径));for(const e of manifest.输入文件)e['SHA-256']=hash(await fs.readFile(e.路径));await write(d+'/generation-input-manifest.json',manifest);
await write(sync+'/user-dependency-rebind.json',{原因:'仅用户Q-0020、Q-0024确认原充值明细快照与余额流水范围；不重置批次、计时或全量分支，不读取历史用例；源设计仍从当前两份MainBasis输入生成。',旧MainBasisSHA256:oldSHA,新MainBasisSHA256:newSHA,受影响来源:changes,未变化分支数:coverage.逐项.length-changes.length,源场景提取:'从新MainBasis重新读取当前用户批注段，不由候选反填',其他两端:'未修改，原版本保留；将来续办须按新基线核对'});console.log(JSON.stringify({状态:'用户端输入已局部衔接，待从当前源契约重新渲染',变化行数:changes.length,MainBasisSHA256:newSHA}));
