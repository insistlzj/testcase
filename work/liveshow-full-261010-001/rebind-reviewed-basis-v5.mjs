import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {readUnits,fingerprint,seedMainBasisCoverage,reviewHash,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const root=path.resolve(import.meta.dirname,'../..'),family=path.relative(root,import.meta.dirname),task=family+'/basis-v5';
const read=async f=>JSON.parse(await fs.readFile(path.join(root,f),'utf8'));
const save=async(f,v)=>fs.writeFile(path.join(root,f),JSON.stringify(v,null,2)+'\n');
const version=await verifyMainBasis(root,'liveshow-proto');assert.equal(version.baseline.需求更新任务目录,task);
const [formal,risk]=version.baseline.文档;
const before=await fs.readFile(path.join(root,task,'统一需求文档.md.before-rebuild.md'),'utf8'),current=await fs.readFile(path.join(root,formal.路径),'utf8');
const oldLines=before.split(/\r?\n/),lines=current.split(/\r?\n/);assert.equal(lines.length,oldLines.length);
const changed=lines.flatMap((t,i)=>t===oldLines[i]?[]:[i+1]);assert.deepEqual(changed,[7,5092]);
assert.equal(lines[5091].replace('[需求待确认 Q-009]','[当前批注原文]'),oldLines[5091]);
const units=await readUnits(root,version.baseline.文档);for(const u of units)if(u.路径===risk.路径)u.风险=true;
const archive=path.join(import.meta.dirname,'basis-v5/pre-rebind');await fs.mkdir(archive,{recursive:true});
const backup=async(f,j)=>{try{await fs.writeFile(f,JSON.stringify(j,null,2)+'\n',{flag:'wx'});}catch(e){if(e.code!=='EEXIST')throw e;}};
const audit={schemaVersion:'1.0',MainBasis版本:version.baseline.文档,前后语义对照:{变化行:changed,正式规则变化:'注销截止时间显示格式由已确认降为Q-009；七日计算不变',其余正文:'逐行原文完全一致，保留本批独立设计及所有覆盖缺口'},端侧:[],证据重新绑定:0,说明:'只读取本批独立需求分支、来源规则、状态与先行契约；不读取候选或工作簿反填业务。当前全量两文档分母重新建立。'};
const skipKey=k=>/^原|历史|修正前|入口修正前|before/iu.test(k);
function rebind(x){
 if(!x||typeof x!=='object')return;
 if(x.路径===formal.路径){
   if(x.原文){const line=Number(String(x.位置||'').match(/:(\d+)$/u)?.[1]||0);if(line&&line!==5092)assert.ok(lines[line-1]?.includes(x.原文)||current.includes(x.原文),'正式依据当前原文不匹配：'+x.位置);else assert.ok(current.includes(x.原文)||current.includes(x.原文.replace('[当前批注原文]','[需求待确认 Q-009]')),'依据已改变须重设计：'+x.位置);}
   if(x.SHA256)x.SHA256=formal['SHA-256'];if(x['SHA-256'])x['SHA-256']=formal['SHA-256'];audit.证据重新绑定++;
 }
 if(x.路径===risk.路径){if(x.SHA256)x.SHA256=risk['SHA-256'];if(x['SHA-256'])x['SHA-256']=risk['SHA-256'];}
 for(const [k,v] of Object.entries(x))if(!skipKey(k))rebind(v);
}
for(const f of ['reviewed-state-transitions.json','shared-state-discovery.json']){const j=await read(family+'/'+f);await backup(path.join(archive,f),j);rebind(j);await save(family+'/'+f,j);}
for(const [slug,end] of [['user','用户App'],['guild','公会App'],['admin','管理后台']]){
 const dir=family+'/'+slug,oldUnits=await read(dir+'/requirement-units.json'),oldCoverage=await read(dir+'/requirement-coverage.json'),byId=new Map(oldCoverage.逐项.map(r=>[r.来源标识,r]));
 await fs.mkdir(path.join(archive,slug),{recursive:true});await backup(path.join(archive,slug,'requirement-units.json'),oldUnits);await backup(path.join(archive,slug,'requirement-coverage.json'),oldCoverage);
 const seeded=seedMainBasisCoverage(units,end),seededMap=new Map(seeded.逐项.map(r=>[r.来源标识,r]));
 const coverage={...oldCoverage,来源指纹:fingerprint(units),逐项:units.map(u=>{
   if(u.风险)return seededMap.get(u.标识);
   const existing=byId.get(u.标识);if(existing)return structuredClone(existing);
   if(u.行===7)return seededMap.get(u.标识);
   assert.equal(u.行,5092);const old=oldUnits.find(o=>o.路径===u.路径&&o.行===5092),r=structuredClone(byId.get(old.标识));r.来源标识=u.标识;
   if(end!=='用户App'){assert.equal(r.状态,'不适用');r.不适用依据.来源片段=u.原文;return r;}
   const proof={已查范围:[formal.路径,risk.路径],已知依据:'当前统一需求5092和7140保留相反格式；本批需求阶段GAP-01已复核原型批注、原型说明、系统概要、页面和共享实现，风险Q-009记录未找到例外或替代关系。',缺少业务决定:'注销冷静期截止时间采用哪种格式，是否属于统一日期时间格式的例外？'};
   Object.assign(r,{状态:'待确认',问题编号:'Q-009',说明:'格式分支经当前来源复核转Q-009；原分支编号和独立设计证据保留，七日时点规则不变。',缺失复核:proof});
   for(const b of r.分支){if(b.用例契约){b.原格式决定前用例契约=structuredClone(b.用例契约);delete b.用例契约.预期结果;}Object.assign(b,{状态:'待确认',问题编号:'Q-009',说明:'只有显示格式缺少产品裁决；原场景保留隔离，不能进入正式用例',缺失复核:proof});delete b.用例编号;}
   for(const b of r.分支基线||[]){b.原格式决定前基线=structuredClone(b.用例契约||{});if(b.用例契约)delete b.用例契约.预期结果;b.尚缺内容=[...new Set([...(b.尚缺内容||[]),'预期结果','Q-009注销截止时间显示格式待决定'])];}
   for(const rr of r.结果基线||[])rr.结果说明='提交时间加七日保留；显示格式在Q-009缺少裁决，相关确定格式分支隔离。';
   r.分支基线复核={说明:'本批需求阶段仅改变显示格式的确认资格；从当前条款与原独立基线复核隔离，不读取候选反填，保留原分支。',内容SHA256:requirementBranchHash(u,r)};delete r.分支基线锁定SHA256;
   return r;
 })};
 sealCoverageBranches(units,coverage);coverage.语义复核={说明:'当前两文档全文分母重新回读；统一正文除版本元数据和Q-009格式资格外逐行一致。未变化的本批独立分支及缺口保留，日期格式场景局部隔离，风险按当前问题范围重新核对。',内容SHA256:reviewHash(coverage)};
 await save(dir+'/requirement-units.json',units);await save(dir+'/requirement-coverage.json',coverage);
 for(const name of ['mainbasis-page-index.json','source-rule-extraction.json','source-scenario-discovery.json','independent-source-contracts.json','state-transition-baseline.json','semantic-scenario-designs.json']){
   const j=await read(dir+'/'+name);await backup(path.join(archive,slug,name),j);rebind(j);
   if(name==='mainbasis-page-index.json')for(const e of j.条目.filter(e=>e.sourceLine===5092)){e.sourceRaw=lines[5091];e.sourceKind='需求待确认 Q-009';}
   if(name==='source-rule-extraction.json')for(const r of j.规则.filter(r=>r.来源.some(e=>e.位置?.endsWith(':5092')))){r.规则类型='来源冲突';r.问题编号='Q-009';r.可生成正式用例=false;r.冲突处理='七日计算不变；显示格式资格降为局部待决定';}
   if(name==='independent-source-contracts.json'){
     j.来源指纹=fingerprint(units);
     for(const p of j.场景契约.filter(p=>p.来源.some(e=>e.位置?.endsWith(':5092')))){
       assert.ok(p.尚缺内容.length,'格式场景必须已隔离');p.问题编号='Q-009';p.尚缺内容=['预期结果','Q-009注销截止时间显示格式待决定'];p.处理去向='需求待确认 Q-009，决定后仅补受影响场景';p.说明='本批v5需求阶段实际复核格式冲突，只隔离显示格式，不把七日时点改成业务缺失';if(p.日期冲突依据)p.日期冲突依据.当前输入SHA256=formal['SHA-256'];
     }
   }
   if(name==='semantic-scenario-designs.json')j.MainBasis版本=version.baseline.文档;
   await save(dir+'/'+name,j);
 }
 const m=await read(dir+'/generation-input-manifest.json');m.MainBasis需求更新任务目录=task;m.MainBasis基线={路径:'work/liveshow-proto-mainbasis/latest.json','SHA-256':version.基线SHA256};
 const tool=family+'/rebind-reviewed-basis-v5.mjs';if(!m.输入文件.some(f=>f.路径===tool))m.输入文件.push({路径:tool,角色:'执行工具',内容类型:'同批需求返工及独立分支语义复核工具',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(path.join(root,e.路径)));
 m.阶段='当前v5来源已核对；仅降级Q-009格式分支，继续处理其他真实生成缺口';await save(dir+'/generation-input-manifest.json',m);
 audit.端侧.push({端:end,当前全文单元:units.length,保留正式需求原分支:coverage.逐项.filter(r=>!units.find(u=>u.标识===r.来源标识)?.风险&&r.分支.length).length,局部变化:slug==='user'?'Q-009格式分支待确认':'另一端格式字段仍为范围外，不扩大范围'});
}
await save(task+'/generation-rebind-review.json',audit);console.log(JSON.stringify(audit));
