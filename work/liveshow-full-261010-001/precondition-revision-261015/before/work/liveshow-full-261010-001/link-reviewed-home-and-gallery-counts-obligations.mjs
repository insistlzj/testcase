import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/link-reviewed-home-and-gallery-counts-obligations.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
// Explicit page obligations reviewed against the current MainBasis text.
// These links add evidence to independently designed paths; they do not close
// their original discovery branches or claim a composite obligation complete.
const specs={user:[
 ['BR-302126DAE4073E','卡片展示当前公会关系状态',['当前账号与该公会的关系状态：申请中呈现','已加入呈现','已驳回呈现','已失效或已退出呈现','公会申请失效卡片状态']],
 ['BR-CB036D373693C5','粉丝数为关注该用户的账号数',['普通用户U2主页粉丝数不混好友与已取消账号']],
 ['BR-BDA3F54992425A','关注数为该用户关注的账号数',['普通用户U2主页关注数不采用粉丝数量']],
 ['BR-785F19A956B9CF','展示已收到礼物种类数 / 礼物总种类数',['H1主页展馆入口与展馆三类进度一致']]
],guild:[],admin:[]};
for(const end of ['user','guild','admin']){
 if(end!=='user')continue;
 const task=`${family}/${end}`,[rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),audit=[];
 for(const [rid,text,points]of specs[end]){
  const r=rules.规则.find(r=>r.规则标识===rid);assert.equal(r.条款,text);
  const plans=points.map(point=>c.场景契约.find(p=>!p.尚缺内容.length&&p.验证子项===point&&p.来源[0]?.位置===r.来源[0]?.位置)||c.场景契约.find(p=>!p.尚缺内容.length&&p.验证子项===point));assert(plans.every(Boolean),rid);
  for(const p of plans){
   const before=[...p.来源,...(p.入口证据||[])];if(!p.规则标识.includes(rid))p.规则标识.push(rid);for(const e of r.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);const after=[...p.来源,...(p.入口证据||[])];for(const ext of p.外部配合||[])ext.证据=ext.证据.map(i=>{assert(before[i]);const n=after.findIndex(e=>fingerprint(e)===fingerprint(before[i]));assert(n>=0);return n;});
   for(const e of r.来源){const unit=u.find(u=>!u.风险&&u.行===Number(e.位置.split(':').at(-1))),row=v.逐项.find(x=>x.来源标识===unit.标识),id=`RB-${fingerprint([unit.标识,rid,p.场景标识,'reviewed-page-obligation']).slice(0,16).toUpperCase()}`;
    if(row.分支基线.some(b=>b.标识===id))continue;const fragment=unit.原文.includes(text)?text:e.原文;
    row.分支基线.push({标识:id,来源片段:fragment,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rid});row.分支.push({标识:id,来源片段:fragment,状态:'未覆盖',说明:'当前逐页义务显式关联先行独立设计，原分支仍保留'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:p.用例契约.预期结果[0],分支标识:[id]});touched.add(unit.标识);audit.push({源规则:rid,条款:text,场景:p.场景标识,分支:id});
   }
  }
 }
 for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'逐项回读当前页面条款后显式关联既有独立设计，保留原始分支，不据此声称复合条款全覆盖',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
 sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/reviewed-home-and-gallery-counts-obligation-links.json`;const prior=await read(report).catch(()=>({关联:[]}));await save(report,{关联:[...(prior.关联||[]),...audit]});for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'本轮逐页原子义务关联',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({端:end,新增关联:audit.length}));
}
