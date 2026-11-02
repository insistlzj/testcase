import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/guild',script=family+'/close-reviewed-guild-atomic-field-obligations.mjs',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');await verifyMainBasis(process.cwd(),'liveshow-proto');
const [units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const specs=[
 [7997,'BR-8B5A2E51D88C91','当前公会侧直播权限开关',['公会开启本端直播权限','公会关闭未开播主播权限']],
 [8450,'BR-682A36F7795133','按当前筛选起止日期统计，包含开始日和结束日',['10-12至10-12','10-11至10-11','10-01至10-01','10-10至10-11','10-01至10-12','09-01至09-30','09-30至10-01'].map(s=>'运营消费'+s+'含首尾')],
 [9091,'BR-E31C6F142EBBEF','切换统计粒度并更新汇总、趋势和列表',['经营切换月粒度更新月汇总','经营切换月粒度更新月列表','经营切换月粒度更新月趋势',...['日汇总','日列表','日趋势'].map(s=>'经营从月范围返回日粒度更新'+s)]]
];let closed=0;
for(const [line,rid,clause,points]of specs){
 const r=ex.规则.find(r=>r.规则标识===rid),u=units.find(u=>!u.风险&&u.行===line),row=cov.逐项.find(r=>r.来源标识===u.标识);assert.equal(r.条款,clause);assert(u.原文.includes(clause));assert(r.来源.some(e=>e.位置==='MainBasis统一需求文档.md:'+line));
 const plans=points.map(point=>{const p=c.场景契约.find(p=>p.规则标识.includes(rid)&&p.验证子项===point&&!p.尚缺内容.length);assert(p,point);assert.equal(p.目标端,'公会App');return p;});
 const missing=row.分支基线.filter(b=>b.源规则标识===rid&&b.尚缺内容.length);assert(missing.length<=1,'复合条款不得按就绪数量核销');
 for(const b of missing){const original=structuredClone(b),w=plans[0],old=c.场景契约.find(p=>p.场景标识===b.源场景标识);assert(!old||old.尚缺内容.length);const replacement={...structuredClone(w),场景标识:b.源场景标识,原未完成字段基线:original,源场景类型:'当前原子字段义务逐项复核',独立设计复核:{当前条款:clause,来源行:line,逐项场景:plans.map(p=>({场景:p.场景标识,子项:p.验证子项})),说明:'仅处理本字段明确义务，其他条件、跨端结果、周起点缺口及复合规则保留。按先行独立设计核对实际输入、入口和单结果，没有读取候选或Excel推断覆盖',时间:new Date().toISOString()}};if(old)Object.assign(old,replacement);else c.场景契约.push(replacement);
  b.原未完成字段基线??=original;b.执行角色=w.执行角色;b.目标端=w.目标端;b.入口=w.入口;b.用例契约=structuredClone(w.用例契约);b.尚缺内容=[];for(const z of row.结果基线)if(z.分支标识.includes(b.标识)){z.原字段结果说明??=z.结果说明;z.结果说明=w.用例契约.预期结果[0];}closed++;
 }
 row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'当前公会字段分别核对开关双向操作、日期区间首尾及月/日粒度的汇总列表趋势；同来源其他独立义务保持原状',内容SHA256:requirementBranchHash(u,row)};
}
sealCoverageBranches(units,cov);await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);
for(const end of ['user','guild','admin']){const path=family+'/'+end+'/generation-input-manifest.json',m=await read(path);for(const p of [script,family+'/complete-current-guild-daily-grain-return.mjs'])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'执行工具',内容类型:'当前公会字段独立设计与复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({补齐原子字段发现:closed,新增业务规则:0}));
