import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/guild',script=family+'/close-reviewed-guild-password-field-obligations.mjs';
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const [units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const specs=[
 [8763,'BR-003C17FF1ECC4E','SC-7B818266A9EA70',['公会当前密码空值不更新有效凭据','公会修改密码错误旧密码','公会有效修改后新凭据实际登录成功']],
 [8766,'BR-DC2EF4E5A059EF','SC-5E8E7F7DDCAC8B',['公会新密码空值不更新有效凭据','公会新密码七位提示格式规则','公会新密码二十一位提示格式规则','公会新密码仅数字提示格式规则','公会新密码仅字母提示格式规则','公会新密码仅符号提示格式规则','公会八位字母数字新密码可修改','公会二十位字母数字新密码可修改','公会字母符号新密码可修改','公会数字符号新密码可修改','公会修改密码禁止新旧相同']]
];let links=0,closed=0;
for(const [line,rid,sc,points]of specs){
 const u=units.find(u=>!u.风险&&u.行===line),row=cov.逐项.find(r=>r.来源标识===u.标识),r=ex.规则.find(r=>r.规则标识===rid);assert(r.来源.some(e=>e.位置==='MainBasis统一需求文档.md:'+line));assert(u.原文.includes(r.条款));
 const plans=points.map(point=>{const p=c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length);assert(p,point);assert.equal(p.目标端,'公会App');assert(p.页面.includes('guild-password.html'));return p;});
 for(const p of plans){
  const before=[...p.来源,...(p.入口证据||[])];if(!p.规则标识.includes(rid))p.规则标识.push(rid);for(const e of r.来源)if(!p.来源.some(v=>fingerprint(v)===fingerprint(e)))p.来源.push(e);const after=[...p.来源,...(p.入口证据||[])];for(const e of p.外部配合||[])e.证据=e.证据.map(i=>after.findIndex(v=>fingerprint(v)===fingerprint(before[i])));
  const id='RB-'+fingerprint([u.标识,rid,p.场景标识,'reviewed-guild-password-field']).slice(0,16).toUpperCase();if(row.分支基线.some(b=>b.源规则标识===rid&&b.源场景标识===p.场景标识))continue;
  row.分支基线.push({标识:id,来源片段:r.条款,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:structuredClone(p.用例契约),尚缺内容:[],源场景标识:p.场景标识,源规则标识:rid});row.分支.push({标识:id,来源片段:r.条款,状态:'未覆盖',说明:'当前字段规则与其先行独立输入约束设计显式关联'});row.结果基线.push({标识:'RR-'+fingerprint(id).slice(0,16).toUpperCase(),来源片段:r.条款,结果说明:p.用例契约.预期结果[0],分支标识:[id]});links++;
 }
 const originals=row.分支基线.filter(b=>b.源场景标识===sc);assert.equal(originals.length,1);const b=originals[0];
 if(b.尚缺内容.length){
  const w=plans[0],original=structuredClone(b);b.原未完成基线??=original;Object.assign(b,{执行角色:w.执行角色,目标端:w.目标端,入口:w.入口,用例契约:structuredClone(w.用例契约),尚缺内容:[]});
  const existing=c.场景契约.find(p=>p.场景标识===sc);assert(!existing||existing.尚缺内容.length);const replacement={...structuredClone(w),场景标识:sc,规则标识:[rid],源场景类型:'当前密码字段义务独立复核',原发现基线:original,字段语义复核:{原文:u.原文,逐项设计:plans.map(p=>({子项:p.验证子项,场景:p.场景标识})),说明:'按当前字段规则复核必填、当前密码匹配、长度两端、字符种类和新旧不同；原编号及未完成发现保留，不从候选数量推断覆盖',时间:new Date().toISOString()}};if(existing)Object.assign(existing,replacement);else c.场景契约.push(replacement);
  for(const z of row.结果基线)if(z.分支标识.includes(b.标识)){z.原复核结果说明??=z.结果说明;z.结果说明=w.用例契约.预期结果[0];}closed++;
 }
 r.建模状态='已结构化';r.建模说明='直接按当前密码字段与当前交互规则核对具体测试输入、登录观察和已独立设计的格式约束';row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'回读当前字段及交互规则，与预先独立设计逐项对应；不使用导出的用例作为业务证据',内容SHA256:requirementBranchHash(u,row)};
}
sealCoverageBranches(units,cov);await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);await save(task+'/source-rule-extraction.json',ex);
for(const end of ['user','guild','admin']){const path=family+'/'+end+'/generation-input-manifest.json',m=await read(path);for(const p of [script,family+'/complete-current-guild-password-credential-results.mjs'])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'执行工具',内容类型:'当前公会密码字段与凭据结果逐项设计复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({新增字段义务关联:links,补齐原发现:closed}));
