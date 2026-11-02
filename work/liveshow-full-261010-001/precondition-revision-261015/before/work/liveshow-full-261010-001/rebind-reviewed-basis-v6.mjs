import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {readUnits,fingerprint,seedMainBasisCoverage,reviewHash,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const root=path.resolve(import.meta.dirname,'../..'),family=path.relative(root,import.meta.dirname),task=family+'/basis-v6';
const read=async f=>JSON.parse(await fs.readFile(path.join(root,f),'utf8'));
const save=async(f,v)=>fs.writeFile(path.join(root,f),JSON.stringify(v,null,2)+'\n');
const version=await verifyMainBasis(root,'liveshow-proto');assert.equal(version.baseline.需求更新任务目录,task);
const [formal,risk]=version.baseline.文档;
const before=await fs.readFile(path.join(root,task,'统一需求文档.md.before-rebuild.md'),'utf8'),current=await fs.readFile(path.join(root,formal.路径),'utf8');
const oldLines=before.split(/\r?\n/),lines=current.split(/\r?\n/);assert.equal(lines.length,oldLines.length);
const changed=lines.flatMap((t,i)=>t===oldLines[i]?[]:[i+1]);assert.deepEqual(changed,[7,5092]);
assert.equal(lines[5091], '[用户确认 Q-009] | 可取消截止时间 | 注销申请提交时间加七日，格式为 dd/mm/yyyy HH.mm。 |');
const units=await readUnits(root,version.baseline.文档);for(const u of units)if(u.路径===risk.路径)u.风险=true;
const archive=path.join(import.meta.dirname,'basis-v6/pre-rebind');await fs.mkdir(archive,{recursive:true});
const backup=async(f,j)=>{try{await fs.writeFile(f,JSON.stringify(j,null,2)+'\n',{flag:'wx'});}catch(e){if(e.code!=='EEXIST')throw e;}};
const audit={schemaVersion:'1.0',MainBasis版本:version.baseline.文档,前后语义对照:{变化行:changed,正式规则变化:'注销截止时间经用户决定恢复正式dd/mm/yyyy HH.mm格式；七日计算不变',其余正文:'逐行原文完全一致，保留本批独立设计及所有覆盖缺口'},端侧:[],证据重新绑定:0,说明:'只读取本批独立需求分支、来源规则、状态与先行契约；不读取候选或工作簿反填业务。当前全量两文档分母重新建立。'};
const skipKey=k=>/^原|历史|修正前|入口修正前|before/iu.test(k);
const expected=new Map([['SC-95DFBE78EA00B7','19/10/2026 10.00'],['SC-1F8F3695C84C28','03/11/2026 23.59'],['SC-703E01D4935BDA','05/01/2027 23.59']]);
function rebind(x){
 if(!x||typeof x!=='object')return;
 if(x.路径===formal.路径){
   if(x.原文){const line=Number(String(x.位置||'').match(/:(\d+)$/u)?.[1]||0);if(line&&line!==5092)assert.ok(lines[line-1]?.includes(x.原文)||current.includes(x.原文),'正式依据当前原文不匹配：'+x.位置);else assert.ok(current.includes(x.原文)||current.includes(x.原文.replace(/\[[^\]]+\] /u,'').replace('MM/DD HH:mm','dd/mm/yyyy HH.mm')),'依据已改变须重设计：'+x.位置);}
   if(x.原文?.includes('| 可取消截止时间 |')){x.原文=x.原文.replace('MM/DD HH:mm','dd/mm/yyyy HH.mm').replace('[需求待确认 Q-009]','[用户确认 Q-009]');x.证据类型='MainBasis当前用户确认';}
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
   r.原用户决定前覆盖=structuredClone(r);delete r.问题编号;delete r.缺失复核;
   r.状态='未覆盖';r.说明='当前用户明确选择统一格式，三条完整日期设计恢复，其余先行未完成发现保留为生成待复核。';
   const fix=b=>{b.来源片段=b.来源片段?.replace('MM/DD HH:mm','dd/mm/yyyy HH.mm');delete b.问题编号;delete b.缺失复核;const id=b.场景标识||b.源场景标识;if(expected.has(id)){b.用例契约.预期结果=['可取消截止时间显示'+expected.get(id)];if('尚缺内容' in b)b.尚缺内容=[];if('状态' in b)b.状态='未覆盖';b.说明='按当前用户确认格式和提交时间加七日独立计算，普通日期/跨月/跨年数据分别验证。';}else{if(b.尚缺内容)b.尚缺内容=b.尚缺内容.filter(v=>!v.includes('Q-009')&&!v.includes('当前需求格式冲突'));if('状态' in b)b.状态='未覆盖';b.说明='格式决定已核销，原先尚未完成的独立设计仍须继续复核。';}};
   r.分支.forEach(fix);(r.分支基线||[]).forEach(fix);
   for(const rr of r.结果基线||[]){rr.来源片段=rr.来源片段.replace('MM/DD HH:mm','dd/mm/yyyy HH.mm');const b=r.分支.find(b=>rr.分支标识.includes(b.标识));rr.结果说明=b?.用例契约?.预期结果?.[0]||'截止时间为申请提交时间加七日，显示dd/mm/yyyy HH.mm；独立场景仍待设计。';}
   r.分支基线复核={说明:'当前用户明确决定Q-009已核销；三条先行设计的结果从当前条款计算，保留原始发现和缺口，不读取候选反填。',内容SHA256:requirementBranchHash(u,r)};delete r.分支基线锁定SHA256;
   return r;
 })};
 sealCoverageBranches(units,coverage);for(const r of coverage.逐项)if(r.原用户决定前覆盖)for(const b of r.分支)if(expected.has(b.场景标识)){b.状态='已设计';}
 coverage.语义复核={说明:'当前两文档全文分母重新回读；统一正文除版本元数据和Q-009格式资格外逐行一致。未变化的本批独立分支及缺口保留，日期格式按当前用户决定恢复，未设计发现继续保留，风险按当前问题范围重新核对。',内容SHA256:reviewHash(coverage)};
 await save(dir+'/requirement-units.json',units);await save(dir+'/requirement-coverage.json',coverage);
 for(const name of ['mainbasis-page-index.json','source-rule-extraction.json','source-scenario-discovery.json','independent-source-contracts.json','state-transition-baseline.json','semantic-scenario-designs.json']){
   const j=await read(dir+'/'+name);await backup(path.join(archive,slug,name),j);rebind(j);
   if(name==='mainbasis-page-index.json')for(const e of j.条目.filter(e=>e.sourceLine===5092)){e.sourceRaw=lines[5091];e.sourceKind='用户确认 Q-009';}
   if(name==='source-rule-extraction.json')for(const r of j.规则.filter(r=>r.来源.some(e=>e.位置?.endsWith(':5092')))){r.规则类型='用户确认';delete r.问题编号;r.可生成正式用例=true;r.条款=r.条款?.replace('MM/DD HH:mm','dd/mm/yyyy HH.mm');r.冲突处理='当前用户明确决定格式dd/mm/yyyy HH.mm，七日计算不变';}
   if(name==='independent-source-contracts.json'){
     j.来源指纹=fingerprint(units);
     for(const p of j.场景契约.filter(p=>p.来源.some(e=>e.位置?.endsWith(':5092')))){
       assert.ok(expected.has(p.场景标识),'unexpected isolated date design');p.原用户决定前设计=structuredClone(p);delete p.问题编号;p.尚缺内容=[];p.用例契约.预期结果=['可取消截止时间显示'+expected.get(p.场景标识)];p.处理去向='正式设计，继续本轮渲染门禁';p.说明='当前用户明确决定格式dd/mm/yyyy HH.mm，按提交加七日计算普通/跨月/跨年显示结果';p.日期冲突依据={当前输入SHA256:formal['SHA-256'],当前字段原文:lines[5091],用户决定:'dd/mm/yyyy HH.mm（与用户端统一格式一致）',决定记录:task+'/date-format-user-decision.json'};

     }
   }
   if(name==='semantic-scenario-designs.json')j.MainBasis版本=version.baseline.文档;
   await save(dir+'/'+name,j);
 }
 const m=await read(dir+'/generation-input-manifest.json');m.MainBasis需求更新任务目录=task;m.MainBasis基线={路径:'work/liveshow-proto-mainbasis/latest.json','SHA-256':version.基线SHA256};
 const tool=family+'/rebind-reviewed-basis-v6.mjs';if(!m.输入文件.some(f=>f.路径===tool))m.输入文件.push({路径:tool,角色:'执行工具',内容类型:'同批需求返工及独立分支语义复核工具',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(path.join(root,e.路径)));
 m.阶段='当前v5来源已核对；恢复用户决定Q-009格式分支，继续处理其他真实生成缺口';await save(dir+'/generation-input-manifest.json',m);
 audit.端侧.push({端:end,当前全文单元:units.length,保留正式需求原分支:coverage.逐项.filter(r=>!units.find(u=>u.标识===r.来源标识)?.风险&&r.分支.length).length,局部变化:slug==='user'?'Q-009已核销，三条日期设计恢复':'另一端格式字段仍为范围外，不扩大范围'});
}
await save(task+'/generation-rebind-review.json',audit);console.log(JSON.stringify(audit));
