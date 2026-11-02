import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/bind-current-core-user-profile-and-language-paths.mjs`,reportPath=`${task}/core-user-profile-language-path-binding.json`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const [r,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),audit=await read(reportPath).catch(()=>({绑定:[]})),touched=new Set();
for(const [rid,field,point]of [['BR-67264D1E3D4B74','个人资料','本人签名80字符保存'],['BR-20521A70A0BC42','语言','普通用户选择English更新当前语言']]){
 const rule=r.规则.find(r=>r.规则标识===rid);assert.equal(rule.字段,field);assert.equal(rule.条款,'|维护个人信息|维护个人资料、隐私、通知、语言及装扮设置。|');
 const donor=c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length);assert(donor);assert(donor.执行角色.includes('普通用户'));
 for(const p of c.场景契约.filter(p=>p.规则标识.length===1&&p.规则标识[0]===rid&&p.尚缺内容.length)){
  const old=structuredClone(p),id=p.场景标识;Object.assign(p,structuredClone(donor),{场景标识:id,规则标识:[rid],源场景类型:'概要核心职责同端实际动作关联',说明:'概要该职责关联先行锁定的当前明细动作路径，不声明个人资料、隐私、通知、语言和装扮全部条件、失败分支或生命周期均已覆盖'});
  for(const e of rule.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);
  const before=[...donor.来源,...(donor.入口证据||[])],after=[...p.来源,...(p.入口证据||[])];for(const x of p.外部配合||[])x.证据=x.证据.map(i=>after.findIndex(e=>fingerprint(e)===fingerprint(before[i])));
  for(const row of v.逐项){let ids=[];for(const b of row.分支基线||[])if(b.源场景标识===id){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});ids.push(b.标识);}if(!ids.length)continue;for(const result of row.结果基线||[])if(result.分支标识.some(id=>ids.includes(id)))result.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
  audit.绑定.push({职责:field,规则:rid,原发现:old,保留场景编号:id,当前明细路径:donor.场景标识,验证子项:point,时间:new Date().toISOString()});
 }
}
for(const row of v.逐项.filter(x=>touched.has(x.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'回读当前概要逐职责关联同端已独立设计的实际动作，原SCID保留；明细条件和失败分支仍各自保留覆盖',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);await save(reportPath,audit);
for(const [p,role]of [[script,'执行工具'],[reportPath,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:role,内容类型:'当前概要个人资料和语言职责逐动作来源关联',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({职责路径关联:audit.绑定.length,不宣称全流程覆盖:true}));
