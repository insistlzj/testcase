import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const check=await runGeneratorPreflight(process.cwd()),base='work/liveshow-regenerate-261015-001',d=base+'/admin',script=base+'/refine-host-statistics-calculations.mjs',fixture=d+'/test-data/host-daily-statistics/dataset-template.json';
const data=JSON.parse(await fs.readFile(fixture)),contracts=JSON.parse(await fs.readFile(d+'/independent-source-contracts.json')),results=new Map();
for(const p of contracts.场景契约.filter(p=>p.准备引用?.some(e=>e.路径===fixture))){
 const old=p.用例契约.预期结果[0],metric=old.split(/[=为]/u)[0],value=old.match(/(?:=|为)(\d+)(人|场|%|分钟)$/u);assert(value,old);
 let result;
 if(p.计算){
  const vars=Object.fromEntries(p.计算.变量.map(v=>[v.名称,v.数值]));
  if(metric==='开播率')result=`开播率=四舍五入(${vars.active}/${vars.eligible}×100%)=${p.计算.最终值}%`;
  else if(Object.hasOwn(vars,'middle')){assert.equal([30,10,20].sort((a,b)=>a-b)[1],vars.middle);result=`开播时长中位数=升序[10分钟 / 20分钟 / 30分钟]的中间项=${vars.middle}分钟`;}
  else{const a=vars.lower??vars.a,b=vars.upper??vars.b;assert.equal((a+b)/vars.items,p.计算.最终值);result=`开播时长中位数=(${a}分钟+${b}分钟)/${vars.items}=${p.计算.最终值}分钟`;}
 }else{
  const formula={新增主播:'当日平台认证通过的主播ID去重数',开播人数:'当日有实际直播时长的主播ID去重数',开播场次:'当日有实际直播时长的场次ID去重数',有效天达标人数:'当日累计直播满3小时的主播ID去重数',开播率:'无主播且分母为0时按约定记0'}[metric];assert(formula,metric);result=`${metric}=${formula}=${value[1]}${value[2]}`;
 }
 results.set(p.场景标识,result);const row=data.场景.find(r=>r.场景===p.场景);assert(row);row.独立预期=result;
}
assert.equal(results.size,20);await fs.writeFile(fixture,JSON.stringify(data,null,2)+'\n');const digest=fingerprint(await fs.readFile(fixture));
const review='把本轮主播日统计的计算或去重口径写入唯一预期，保留原场景编号及原始设计。中位数的奇数排序、偶数中间两项平均和跨日片段分别核对；具体变量和公式仍在结构化计算中保留，数据文件仅更新同一设计的明确预期，不变更真实业务记录。集合去重不是将账号编号当数值相加。两个非零开播率分母缺口继续隔离，准备引用在内容变化后重取哈希并重新绑定，不沿用旧准备校验。';
console.log(await refineContracts('admin',p=>{
 const result=results.get(p.场景标识);if(!result)return;
 p.统计公式复核??={原始预期:structuredClone(p.用例契约.预期结果),原因:review};p.用例契约.预期结果=[result];
 for(const e of p.准备引用)if(e.路径===fixture)e.SHA256=digest;
 if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return review;
}));
const cp=d+'/requirement-coverage.json',cov=JSON.parse(await fs.readFile(cp)),units=JSON.parse(await fs.readFile(d+'/requirement-units.json'));
for(const r of cov.逐项){const ids=new Map((r.分支基线||[]).map(b=>[b.标识,b.源场景标识]));let changed=false;for(const rr of r.结果基线||[]){if(rr.分支标识.length!==1)continue;const result=results.get(ids.get(rr.分支标识[0]));if(!result||rr.结果说明===result)continue;r.分支细化记录??=[];r.分支细化记录.push({原因:review,原始结果基线:structuredClone(rr)});rr.结果说明=result;changed=true;}if(changed)r.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===r.来源标识),r)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await fs.writeFile(cp,JSON.stringify(cov,null,2)+'\n');
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮逐日统计公式和准备引用局部复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);
