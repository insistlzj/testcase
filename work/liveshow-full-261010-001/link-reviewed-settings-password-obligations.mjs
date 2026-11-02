import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/link-reviewed-settings-password-obligations.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs=[["BR-CC9AFB0CE30C18", "设置后，已绑定手机号和邮箱均可使用同一密码登录", ["设置后手机号使用新密码成功", "设置后邮箱使用新密码成功"]], ["BR-CABEA6107FAE99", "绑定手机号或邮箱后，才可设置密码", ["仅绑定手机号验证后可设置密码", "仅绑定邮箱验证后可设置密码", "未绑定第三方账号禁设密码"]]];
const [rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),audit=[];
const refinements=[];
for(const p of c.场景契约){
 if(p.场景标识!=='SC-AD140C1956BAAE'||p.尚缺内容.length)continue;
 const old=structuredClone(p);p.执行角色='普通用户U1本人';p.用例契约={前置条件:['普通用户U1本人正常登录，已绑定本人印度尼西亚手机号+6281234567890，当前在本人设置页；无并发联系方式变更'],操作步骤:['查看本人设置页的手机号字段'],预期结果:['手机号字段展示U1已绑定号码+6281234567890对应的脱敏号码']};
 if(fingerprint(old)===fingerprint(p))continue;
 refinements.push({场景:p.场景标识,原始契约:old,当前契约:structuredClone(p),依据:'当前MainBasis手机号条款要求已绑定号码展示；区号保留、中间段脱敏及完整号码保护已有其他独立观察，当前分支只核对展示归属'});
 for(const row of v.逐项){const ids=[];for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});ids.push(b.标识);touched.add(row.来源标识);}for(const rr of row.结果基线||[])if(rr.分支标识.some(b=>ids.includes(b)))rr.结果说明=p.用例契约.预期结果[0];}
}

for(const [rid,text,points]of specs){
 const r=rules.规则.find(r=>r.规则标识===rid);assert.equal(r.条款,text);
 for(const point of points){
  const p=c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length);assert(p,point);
  const before=[...p.来源,...(p.入口证据||[])];if(!p.规则标识.includes(rid))p.规则标识.push(rid);for(const e of r.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);const after=[...p.来源,...(p.入口证据||[])];for(const ext of p.外部配合||[])ext.证据=ext.证据.map(i=>{assert(before[i]);const n=after.findIndex(e=>fingerprint(e)===fingerprint(before[i]));assert(n>=0);return n;});
  for(const e of r.来源){const unit=u.find(u=>!u.风险&&u.行===Number(e.位置.split(':').at(-1))),row=v.逐项.find(x=>x.来源标识===unit.标识),id=`RB-${fingerprint([unit.标识,rid,p.场景标识,'reviewed-settings-password']).slice(0,16).toUpperCase()}`;
   row.分支基线??=[];row.结果基线??=[];if(row.分支基线.some(b=>b.标识===id))continue;const fragment=unit.原文.includes(text)?text:e.原文;
   row.分支基线.push({标识:id,来源片段:fragment,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rid});row.分支.push({标识:id,来源片段:fragment,状态:'未覆盖',说明:'回读当前条款逐项关联对应的已独立设计路径，原发现分支保留'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:p.用例契约.预期结果[0],分支标识:[id]});touched.add(unit.标识);audit.push({源规则:rid,条款:text,场景:p.场景标识,验证子项:point,分支:id});
  }
 }
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'绑定联系方式的必要条件、同一密码两种登录路径及已绑定号码展示分别关联当前来源设计，未读取候选或工作簿',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);
const report=`${task}/reviewed-settings-password-obligation-links.json`,prior=await read(report).catch(()=>({关联:[]}));await save(report,{说明:'仅按当前来源逐项关联，不把其他未设计原文核销',关联:[...prior.关联,...audit],角色细化:[...(prior.角色细化||[]),...refinements]});
for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'设置页联系方式与密码的当前原文义务逐项关联',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({新增关联:audit.length}));
