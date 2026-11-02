import fs from 'node:fs/promises';import assert from 'node:assert/strict';import {verifyMainBasis} from '../../scripts/mainbasis.mjs';import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/review-current-guild-exit-relationship-results.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const [units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const get=id=>{const p=c.场景契约.find(p=>p.场景标识===id);assert.ok(p&&!p.尚缺内容.length);return p;},relations=[get('SC-8BD88124175E7E'),get('SC-06B55C3A02D63B')],identities=[get('SC-00A880C7A0E466'),get('SC-D7A221A9818C82')],touched=new Set(),audit=[];
const specs=[['BR-EA86672FB9F7F5',[relations[0],identities[0],relations[1],identities[1]],'公会长二次确认通过退会或在主播详情成功移除后，分别观察原主播本人公会详情已退出及开始直播转入申请主播流程；现有账号ID、金币和在播观众结果仍独立保留。'],['BR-A2C4F175D5E6CC',relations,'两种成功处置的本人公会详情观察路径明确；将新发现中的纯静态已退出记录关联到已有本批当前成功处置后的独立契约，避免重复生成同一结果。']];
for(const [rid,plans,note] of specs){
 const rule=ex.规则.find(r=>r.规则标识===rid);assert.ok(rule);
 for(const p of plans){if(!p.规则标识.includes(rid))p.规则标识.push(rid);for(const e of rule.来源)if(!p.来源.some(v=>fingerprint(v)===fingerprint(e)))p.来源.push(structuredClone(e));}
 const staticPlans=rid==='BR-A2C4F175D5E6CC'?c.场景契约.filter(p=>p.规则标识.includes(rid)&&p.场景==='验证本人公会历史申请范围、关系及退出入口'&&!p.尚缺内容.length):[];
 const replacements=new Map(staticPlans.map((p,i)=>[p.场景标识,plans[i]]));
 for(const p of staticPlans){const old=structuredClone(p),w=replacements.get(p.场景标识);assert.ok(w);Object.assign(p,{...structuredClone(w),场景标识:p.场景标识,原静态关系发现:old,独立设计复核:{说明:note,当前事件结果场景:w.场景标识}});audit.push({合并静态发现:p.场景标识,原设计:old,当前事件设计:w.场景标识});}
 let closed=0;
 for(const e of rule.来源){const u=units.find(u=>u.路径===e.路径&&u.行===Number(e.位置.split(':').at(-1))),row=cov.逐项.find(r=>r.来源标识===u.标识);assert.ok(u.原文.includes(rule.条款));
  for(const p of plans)if(!row.分支基线?.some(b=>b.源规则标识===rid&&b.源场景标识===p.场景标识)){
   const bid='RB-'+fingerprint([u.标识,rid,p.场景标识]).slice(0,16).toUpperCase();row.分支基线??=[];row.结果基线??=[];row.分支基线.push({标识:bid,来源片段:rule.条款,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:structuredClone(p.用例契约),尚缺内容:[],源场景标识:p.场景标识,源规则标识:rid});row.结果基线.push({标识:'RR-'+fingerprint([u.标识,rid,p.场景标识]).slice(0,16).toUpperCase(),来源片段:rule.条款,结果说明:p.用例契约.预期结果[0],分支标识:[bid]});row.分支.push({标识:bid,来源片段:rule.条款,状态:'未覆盖',说明:'当前成功处置后的先行结果设计关联'});
  }
  for(const b of row.分支基线.filter(b=>replacements.has(b.源场景标识))){const original=structuredClone(b),w=replacements.get(b.源场景标识);b.原静态关系发现=original;Object.assign(b,{执行角色:w.执行角色,目标端:w.目标端,入口:w.入口,用例契约:structuredClone(w.用例契约),尚缺内容:[]});for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识))rr.结果说明=w.用例契约.预期结果[0];}
  for(const [i,b] of row.分支基线.filter(b=>b.源规则标识===rid&&b.尚缺内容.length).entries()){
   const original=structuredClone(b),w=plans[i%plans.length],old=c.场景契约.find(p=>p.场景标识===b.源场景标识);assert.ok(old?.尚缺内容.length);Object.assign(old,{...structuredClone(w),场景标识:b.源场景标识,原未完成退会关系发现:original,独立设计复核:{条款:rule.条款,逐结果场景:plans.map(p=>({标识:p.场景标识,子项:p.验证子项,契约:p.用例契约})),说明:note}});b.原未完成退会关系发现=original;Object.assign(b,{执行角色:w.执行角色,目标端:w.目标端,入口:w.入口,用例契约:structuredClone(w.用例契约),尚缺内容:[]});for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识)){rr.原未完成结果说明??=rr.结果说明;rr.结果说明=w.用例契约.预期结果[0];}closed++;
  }
  touched.add(u.标识);
 }
 audit.push({规则:rid,条款:rule.条款,核销原发现:closed,独立结果:plans.map(p=>p.场景标识),语义依据:note});
}
for(const row of cov.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'从本批当前独立场景核对通过退会与移除后的具体关系和身份结果，合并新静态重复；保留原发现，不读取候选或Excel作为依据。',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:'两种成功退会处置的具体结果义务局部复核，其他全文分支和状态转换未完成项继续保留。',内容SHA256:reviewHash(cov)};await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);await fs.writeFile(task+'/reviewed-guild-exit-relationship-results.json',JSON.stringify(audit,null,2)+'\n',{flag:'wx'});
for(const end of ['user','guild','admin']){const p=family+'/'+end+'/generation-input-manifest.json',m=await read(p);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前退会处置结果与静态重复设计复核工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}console.log(JSON.stringify({核销原发现:audit.reduce((n,a)=>n+(a.核销原发现||0),0),合并静态重复:2}));
