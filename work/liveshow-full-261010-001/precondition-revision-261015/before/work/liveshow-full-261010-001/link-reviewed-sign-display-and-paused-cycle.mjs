import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/link-reviewed-sign-display-and-paused-cycle.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs=[
 ['BR-6205DC4EC60762','页面展示连续天数、已签到日、今天及后续奖励',['签到进度本人连续天数采用一','签到第1天展示已签到日','签到第2天展示今日待签到日','签到第3天展示后续签到日','签到第1天奖励展示20金币','签到第2天奖励展示35金币','签到第3天奖励展示80金币']],
 ['BR-3C35AFE51C0090','关闭期间暂停累计且不视为断签，重新开启后继续累计原签到天数',['关闭期间不触发断签后续累加','重开签到继续最高档','暂停两日重开后签到累计第三天']]
];
const [rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),audit=[];
for(const [rid,text,points]of specs){
 const r=rules.规则.find(r=>r.规则标识===rid);assert.equal(r.条款,text);
 for(const point of points){
  const p=c.场景契约.find(p=>(typeof point==='string'?p.验证子项===point:p.场景标识===point.id)&&!p.尚缺内容.length);assert(p,JSON.stringify(point));
  const before=[...p.来源,...(p.入口证据||[])];if(!p.规则标识.includes(rid))p.规则标识.push(rid);for(const e of r.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);const after=[...p.来源,...(p.入口证据||[])];for(const ext of p.外部配合||[])ext.证据=ext.证据.map(i=>{assert(before[i]);const n=after.findIndex(e=>fingerprint(e)===fingerprint(before[i]));assert(n>=0);return n;});
  for(const e of r.来源){const unit=u.find(u=>!u.风险&&u.行===Number(e.位置.split(':').at(-1))),row=v.逐项.find(x=>x.来源标识===unit.标识),id=`RB-${fingerprint([unit.标识,rid,p.场景标识,'reviewed-sign-display-and-paused-cycle']).slice(0,16).toUpperCase()}`;
   row.分支基线??=[];row.结果基线??=[];if(row.分支基线.some(b=>b.标识===id))continue;const fragment=unit.原文.includes(text)?text:e.原文;
   row.分支基线.push({标识:id,来源片段:fragment,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rid});row.分支.push({标识:id,来源片段:fragment,状态:'未覆盖',说明:'回读当前条款逐项关联对应的已独立设计路径，原发现分支保留'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:p.用例契约.预期结果[0],分支标识:[id]});touched.add(unit.标识);audit.push({源规则:rid,条款:text,场景:p.场景标识,验证子项:point,分支:id});
  }
 }
}
// Replace only the three undifferentiated initial display placeholders after
// all seven concrete obligations above have independent designs and branches.
const displayRid='BR-6205DC4EC60762',displayPoints=specs[0][2];
assert(displayPoints.every(point=>c.场景契约.some(p=>p.验证子项===point&&p.规则标识.includes(displayRid)&&!p.尚缺内容.length)));
for(const [id,point]of [['SC-4061EC75447734','签到进度本人连续天数采用一'],['SC-10F8EC2F2285CD','签到第1天展示已签到日'],['SC-ED9D26DE02DE5E','签到第2天展示今日待签到日']]){
 const old=c.场景契约.find(p=>p.场景标识===id);assert(old);
 if(!old.尚缺内容.length)continue;
 const witness=c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length);
 const original=structuredClone(old);Object.assign(old,structuredClone(witness),{场景标识:id,规则标识:[displayRid],原始展示发现:original,源场景类型:'逐项展示义务独立复核',说明:'七项具体展示设计逐项核对后替换无数据的初始占位；本记录保留原始发现，其他义务均有独立分支，不使用一个字段结果代替整行覆盖'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===id){b.执行角色=old.执行角色;b.目标端=old.目标端;b.入口=old.入口;b.用例契约=old.用例契约;b.尚缺内容=[];for(const result of row.结果基线||[])if(result.分支标识.includes(b.标识)){result.原始结果说明??=result.结果说明;result.结果说明=old.用例契约.预期结果[0];}touched.add(row.来源标识);audit.push({源规则:displayRid,原始占位:id,验证子项:point,全部复核义务:displayPoints});}
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'福利签到原文关联连续天数、三种日期状态和各日配置奖励，以及关闭期间暂停和重开后的累计，未读取候选或工作簿',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);
const report=`${task}/reviewed-sign-display-and-paused-cycle-obligation-links.json`,prior=await read(report).catch(()=>({关联:[]}));await save(report,{说明:'仅按当前来源逐项关联，不把其他未设计原文核销',关联:[...prior.关联,...audit]});
for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'当前福利签到展示和暂停累计的同端来源关联',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({新增关联:audit.length}));
