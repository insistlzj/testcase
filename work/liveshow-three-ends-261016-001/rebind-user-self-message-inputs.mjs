import fs from'node:fs/promises';
import{fingerprint as hash,readUnits,seedMainBasisCoverage,reviewHash}from'../../scripts/requirement-traceability.mjs';
import{extractSourceRules}from'../../scripts/evidence-discovery.mjs';
import{discoverScopeScenarios}from'../../scripts/scope-scenario-design.mjs';
const b='work/liveshow-three-ends-261016-001',d=b+'/user',sync=b+'/basis-self-message-entry-261028-001',formal='liveshow-proto/MainBasis/统一需求文档.md';const read=async p=>JSON.parse(await fs.readFile(p)),write=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const replacements=JSON.parse(await fs.readFile(b+'/q17-line-replacements.json'));const replace=s=>Object.keys(replacements).reduce((v,k)=>v.split(k).join(replacements[k]),s);
const baseline=await read(sync+'/mainbasis-baseline.json'),oldBaseline=await read(b+'/basis-ended-warning-route-261028-001/mainbasis-baseline.json'),newSHA=baseline.文档[0]['SHA-256'],oldSHA=oldBaseline.文档[0]['SHA-256'],text=await fs.readFile(formal,'utf8'),lines=text.split('\n');
await fs.mkdir(sync+'/user-before',{recursive:true});
for(const n of ['requirement-units','requirement-coverage','semantic-scenario-designs','mainbasis-page-index','source-rule-extraction','source-scenario-discovery','state-transition-baseline','generation-input-manifest'])await fs.copyFile(d+'/'+n+'.json',sync+'/user-before/'+n+'.json');
const units=await readUnits(process.cwd(),baseline.文档);for(const u of units)if(u.路径===baseline.文档[1].路径)u.风险=true;
const priorUnits=await read(d+'/requirement-units.json'),coverage=await read(d+'/requirement-coverage.json'),oldByLocation=new Map(priorUnits.map(u=>[u.路径+':'+u.行,u])),oldRows=new Map(coverage.逐项.map(r=>[r.来源标识,r])),seed=seedMainBasisCoverage(units,'用户App');
let changes=[];coverage.逐项=units.map((u,i)=>{const old=oldByLocation.get(u.路径+':'+u.行);if(old?.标识===u.标识)return oldRows.get(old.标识);changes.push({旧来源:old,新来源:u});return seed.逐项[i]});
if(changes.length!==2)throw Error('预期一条自会话接收入口与checkpoint变化：'+changes.length);
for(const row of coverage.逐项){const unit=units.find(u=>u.标识===row.来源标识);if(unit.风险&&unit.行<15){Object.assign(row,{状态:'不适用',说明:'Q-0001已由当前用户确认三类并转入统一需求文档；本风险文件仅保留历史问题和结论追溯，不再提供未决业务规则。',分支:[]});delete row.问题编号;delete row.缺失复核;delete row.分支基线;delete row.结果基线;}}
coverage.来源指纹=hash(units);coverage.语义复核={说明:'按用户Q-0017确认补充本人发送直播卡片的自会话查看入口，局部重建；逐字未变来源保留当前批次分支，受影响正文回到当前独立设计。',内容SHA256:reviewHash(coverage)};await write(d+'/requirement-units.json',units);await write(d+'/requirement-coverage.json',coverage);
const semantic=await read(d+'/semantic-scenario-designs.json');semantic.MainBasisSHA256=newSHA;
for(const ref of semantic.缺失复核来源绑定.来源绑定)ref.SHA256=hash(await fs.readFile(ref.路径));
semantic.缺失复核来源绑定.结论+='；Q-0017已确认消息列表新增我的消息会话，点击查看本人直播卡片，已同步MainBasis；其他未决项保留。';
const decision=semantic.规则缺失复核.find(q=>q.编号==='Q-0017');if(!decision||decision.确认状态!=='待确认')throw Error('Q-0017须由现有待确认项衔接');
Object.assign(decision,{确认状态:'已确认',待决策问题:'已确认：消息列表新增“我的消息”会话，点击查看本人发送的直播卡片。',产品结论:'消息列表新增“我的消息”会话，点击查看',结论补充:'2026-10-28用户原文：消息列表新增“我的消息”会话，点击查看。已按SYNC-0082同步context与MainBasis。',测试建议:'本人发送后查看消息列表我的消息会话，并进入查看对应卡片；按原规则验证点击直播卡片仍走当前场次准入，不新增自会话输入或消息未读规则。',影响:'自会话入口已明确，原候选返回当前源设计生成；当前原型尚未补此入口，测试预期依据用户已确认需求。'});
if(!decision.已知依据.startsWith('确认前的缺口依据：'))decision.已知依据='确认前的缺口依据：'+decision.已知依据;
for(const ref of decision.本轮来源||[])ref.片段=replace(ref.片段);
await write(d+'/semantic-scenario-designs.json',semantic);
for(const n of ['mainbasis-page-index','state-transition-baseline']){const v=await read(d+'/'+n+'.json');if(v.MainBasisSHA256!==oldSHA)throw Error('原版本不符 '+n);v.MainBasisSHA256=newSHA;
 if(n==='state-transition-baseline')for(const t of v.状态转换)for(const e of t.证据||[])if(e.路径===formal){e.原文=replace(e.原文);if(!text.includes(e.原文))throw Error('状态来源正文已变，需逐项修正 '+t.状态转换标识);e.SHA256=newSHA;}
 await write(d+'/'+n+'.json',v)}
const pages=(await read(d+'/mainbasis-page-index.json')).页面,entries=[];let page='',section='',annotation=false;
for(const[i,line]of lines.entries()){if(line.startsWith('## 当前来源：')){annotation=line.endsWith('/01-用户主播App-项目需求清单.md');page='';section='';continue}if(!annotation)continue;if(line==='## 当前页面与入口定位'||line==='## 当前原型说明补充'){annotation=false;continue}if(/^## (?:views\/)?[^\s]+\.html$/.test(line)){page=line.slice(3);continue}if(line.startsWith('### ')){section=line.slice(4);continue}if(page&&pages[page]&&line.trim()&&!line.startsWith('来源：'))entries.push({page,section,text:line,position:`第${i+1}行 / ${page} / ${section}`})}
const extraction=extractSourceRules([{path:formal,sha256:newSHA,priority:2,kind:'annotation',entries}],pages);for(const r of extraction.规则)for(const e of r.来源)e.证据类型='MainBasis当前批注';for(const u of extraction.证据单元)u.来源.证据类型='MainBasis当前批注';await write(d+'/source-rule-extraction.json',extraction);await write(d+'/source-scenario-discovery.json',discoverScopeScenarios(extraction,pages));
const manifest=await read(d+'/generation-input-manifest.json');manifest.MainBasis需求更新任务目录=sync;manifest.MainBasis基线['SHA-256']=hash(await fs.readFile(manifest.MainBasis基线.路径));for(const e of manifest.输入文件)e['SHA-256']=hash(await fs.readFile(e.路径));await write(d+'/generation-input-manifest.json',manifest);
await write(sync+'/user-dependency-rebind.json',{原因:'仅用户Q-0017明确的本人直播卡片自会话查看入口；不重置批次、计时或全量分支，不读取历史用例；源设计仍从当前两份MainBasis输入生成。',旧MainBasisSHA256:oldSHA,新MainBasisSHA256:newSHA,受影响来源:changes,未变化分支数:coverage.逐项.length-changes.length,源场景提取:'从新MainBasis重新读取当前用户批注段，不由候选反填',其他两端:'未修改，原版本保留；将来续办须按新基线核对'});console.log(JSON.stringify({状态:'用户端输入已局部衔接，待从当前源契约重新渲染',变化行数:changes.length,MainBasisSHA256:newSHA}));
