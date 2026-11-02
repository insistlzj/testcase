import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/link-reviewed-profile-field-obligations.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
// Explicit page obligations reviewed against the current MainBasis text.
// These links add evidence to independently designed paths; they do not close
// their original discovery branches or claim a composite obligation complete.
const compliance=['头像','昵称'].flatMap(f=>[`本人${f}合规通过保存当前新值`,...['不合规','网络异常'].flatMap(k=>[`本人${f}${k}保留编辑值`,`本人${f}${k}未覆盖已保存资料`])]);
const specs={user:[
 ['BR-EED7D73F05B252','必填，最多 20 个字符',['本人昵称1字符保存','本人昵称20字符保存','空昵称禁保存','昵称20字符输入','昵称21字符输入']],
 ['BR-27B90AD4AECEC5','选填，最多 80 个字符',['本人签名0字符保存','本人签名1字符保存','本人签名80字符保存','签名80字符输入','签名81字符输入']],
 ['BR-0596E3BB9CAF5C','选填，最多 30 个字符',['本人地区0字符保存','本人地区1字符保存','本人地区30字符保存','地区30字符输入','地区31字符输入']],
 ['BR-651D6D18270D50','修改后须通过内容风控',compliance.filter(x=>x.startsWith('本人头像'))],
 ['BR-264E0340268CC5','修改后须通过内容风控',compliance.filter(x=>x.startsWith('本人昵称'))],
 ['BR-8B4CF4EF1C0ACB','头像或昵称修改后保存须进行合规校验',compliance],
 ['BR-34F014D8980BF6','校验成功后直接保存，校验失败或网络异常时不保存并保留编辑内容',compliance],
 ['BR-9139B4759FCE07','其他资料直接生效',[...['签名0字符','签名1字符','签名80字符','地区0字符','地区1字符','地区30字符','性别男','性别女','性别不公开'].map(x=>`本人${x}保存`),'本人生日选填清空保存','本人生日过去日期保存','本人生日当前日期保存','本人背景合法图片保存']]
],guild:[],admin:[]};
for(const end of ['user','guild','admin']){
 if(end!=='user')continue;
 const task=`${family}/${end}`,[rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),audit=[];
 // Neutral service availability does not promise successful submission for invalid birthday data.
 for(const p of c.场景契约){if(!p.用例契约)continue;const before=fingerprint(p.用例契约);p.用例契约.前置条件=p.用例契约.前置条件.map(x=>x.replace('其他字段不变，本次保存服务成功','其他字段不变，保存服务正常响应'));if(before===fingerprint(p.用例契约))continue;
  for(const row of v.逐项){const ids=[];for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.用例契约=p.用例契约;ids.push(b.标识);touched.add(row.来源标识);}for(const rr of row.结果基线||[])if(rr.分支标识.some(x=>ids.includes(x)))rr.结果说明=p.用例契约.预期结果[0];}
  audit.push({场景:p.场景标识,修正:'非法生日数据不预先声明保存成功'});
 }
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
 sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/reviewed-profile-field-obligation-links.json`;const prior=await read(report).catch(()=>({关联:[]}));await save(report,{关联:[...(prior.关联||[]),...audit]});for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'本轮逐页原子义务关联',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({端:end,新增关联:audit.length}));
}
