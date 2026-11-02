import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/link-profile-shared-account-obligation.mjs`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async n=>JSON.parse(await fs.readFile(`${task}/${n}`)),save=async(n,v)=>fs.writeFile(`${task}/${n}`,JSON.stringify(v,null,2)+'\n');
const [units,coverage,catalog,extraction,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(read));
const rule=extraction.规则.find(r=>r.规则标识==='BR-4FB8D7936B49CF');
assert.equal(rule.条款,'用户和主播共用同一账号、个人资料、社交关系和金币资产');
const points=['同一账号ID','原昵称','原金币资产','原好友关系','原签名','原性别','原地区','原生日','原关注关系','原粉丝关系','原头像','原拉黑记录','原有效团籍'].map(s=>'成为主播保留'+s);
const plans=points.map(point=>catalog.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&p.规则标识.includes('BR-5A6D37D0CA5719')));
assert(plans.every(Boolean));
const audit=[];
for(const row of coverage.逐项){let changed=false;for(const b of row.分支基线||[]){const expected=`RB-${fingerprint([row.来源标识,rule.规则标识,b.源场景标识,'profile-shared-account']).slice(0,16).toUpperCase()}`;if(b.标识===expected&&b.源规则标识!==rule.规则标识){audit.push({修复来源关联:b.标识,原关联:b.源规则标识,恢复关联:rule.规则标识});b.源规则标识=rule.规则标识;changed=true;}}if(changed){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'按本工具当前条款稳定编号恢复被修复工具误归到首来源的多条款关联；独立设计不变',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}}
for(const row of coverage.逐项.filter(row=>row.分支基线?.some(b=>b.源规则标识===rule.规则标识))){
 const old=row.分支基线.filter(b=>b.源规则标识===rule.规则标识);
 if(plans.every(p=>old.some(b=>b.源场景标识===p.场景标识&&!b.尚缺内容.length)))continue;
 assert(old.length);const ids=new Set(old.map(b=>b.标识)),fragment=old[0].来源片段;
 audit.push({来源标识:row.来源标识,原分支:old,独立路径:plans.map(p=>p.场景标识),依据:rule.来源});
 row.分支基线=row.分支基线.filter(b=>!ids.has(b.标识));row.分支=row.分支.filter(b=>!ids.has(b.标识));row.结果基线=row.结果基线.filter(r=>!r.分支标识.some(id=>ids.has(id)));
 for(const p of plans){
  if(!p.规则标识.includes(rule.规则标识))p.规则标识.push(rule.规则标识);
  for(const e of rule.来源)if(!p.来源.some(x=>x.位置===e.位置))p.来源.push(e);
  const id=`RB-${fingerprint([row.来源标识,rule.规则标识,p.场景标识,'profile-shared-account']).slice(0,16).toUpperCase()}`;
  row.分支基线.push({标识:id,来源片段:fragment,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rule.规则标识});
  row.分支.push({标识:id,来源片段:fragment,状态:'未覆盖',说明:'当前个人页同账号条款与先行独立身份生效观察路径关联，重新渲染后核对覆盖'});
  row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:p.用例契约.预期结果[0],分支标识:[id]});
 }
 for(const p of catalog.场景契约.filter(p=>!plans.includes(p)&&p.规则标识.includes(rule.规则标识)&&p.尚缺内容.length))Object.assign(p,{处理去向:plans.map(p=>p.场景标识),说明:'同账号原始发现保留；具体账号、资料、关系及金币资产观察已由独立契约拆分，不作为重复执行用例'});
 row.状态='未覆盖';row.分支基线复核={说明:'直接回读当前个人页共用账号原文，并逐项核对账号、个人资料、已有社交关系、金币资产的独立来源设计；不读取历史、候选或工作簿定义业务规则',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};
}
sealCoverageBranches(units,coverage);
await save('requirement-coverage.json',coverage);await save('independent-source-contracts.json',catalog);
const report='profile-shared-account-link-review.json';await save(report,{当前源规则:rule.规则标识,说明:'仅建立同义当前来源关联，不增加业务事实，不核销其他账号、社交或资产细则',复核:audit});
for(const [路径,角色] of [[script,'执行工具'],[`${task}/${report}`,'本次派生产物']])if(!manifest.输入文件.some(e=>e.路径===路径))manifest.输入文件.push({路径,角色,内容类型:'当前个人页共有账号独立路径来源关联',允许定义业务规则:false});
for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',manifest);
console.log(JSON.stringify({关联条款:audit.length,独立路径:plans.length,新增用例:0}));
