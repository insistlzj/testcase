import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/repair-decoration-market-field-scope.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const [units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n))),rule=ex.规则.find(r=>r.规则标识==='BR-EB5A29341E3876');
const source=units.find(u=>u.路径===rule.来源[0].路径&&u.行===Number(rule.来源[0].位置.split(':').at(-1)));
assert.ok(source.原文.includes('| 商城商品 |'));assert.ok(source.原文.includes('DD/MM/YYYY-DD/MM/YYYY'));
const audit=[],touched=new Set();
for(const p of c.场景契约.filter(p=>p.规则标识.includes(rule.规则标识)&&(/已拥有限时装扮日期范围|限时期限定值不显示字段名/u.test(p.验证子项)))){
 audit.push({场景:p.场景标识,原错误观察设计:structuredClone(p)});
 const type=['头像框','聊天气泡','勋章'].find(t=>p.验证子项.startsWith(t)),id={头像框:'D1',聊天气泡:'D2',勋章:'D3'}[type];assert.ok(id);
 const dates=p.验证子项.includes('日期范围');p.验证子项=type+(dates?'商城限时日期范围':'商城期限值不显示字段名');
 p.场景='验证装扮商城商品的期限字段';
 p.用例契约={前置条件:['普通非运营用户U1(ID1001)本人正常登录，当前中文，业务日期2026年10月14日；商城商品查询与资源服务正常，无并发上下架、期限或账号变化','U1已获得D1头像框甲、D2聊天气泡乙、D3勋章丙；三项均是后台允许购买且当前上架的商品，各自类型下只有这一商品，已获得状态不移除其商城商品卡片','D1、D2、D3四语名称和资源合法且可读取；当前可佩戴期限均保存为2026年10月12日至11月11日。观察当前商城商品卡片，不使用已拥有卡片验证商城专属显示条款'],操作步骤:['进入本人我的装扮页','点击装扮商城分类','点击'+type+'商品分类','查看'+id+'商城商品卡片的期限'+(dates?'值':'字段名称')],预期结果:[dates?id+'可佩戴期限值为12/10/2026-11/11/2026':id+'期限值旁不显示期限字段名']};
 p.说明='当前MainBasis字段明确限定商城商品；观察商城分类下的商品卡片，原已拥有卡片的错误观察位置废弃，仅修复受影响设计，不改业务规则。';
 if(p.独立设计复核)p.独立设计复核={条款:source.原文,说明:'纠正商城字段的观察视角；三类型的期限值及字段名隐藏独立观察，旧作用域复核记录仅作回退审计。'};
 for(const row of cov.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.原错误商城观察契约=structuredClone(b.用例契约);b.用例契约=structuredClone(p.用例契约);for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
assert.equal(audit.length,7);
for(const row of cov.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'实际回读字段上下文，商城商品期限条款只在商城卡片观察；修复六条设计及一个关联原发现，佩戴和其他字段不改变。',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:'纠正商城商品期限字段观察位置，保留其他未完成的全部需求分支。',内容SHA256:reviewHash(cov)};
await fs.writeFile(task+'/decoration-market-field-scope-repair.json',JSON.stringify({问题:'把商城字段投射到了已拥有卡片',当前字段:source,修复:audit,影响范围:'六条新设计和一个依赖的原发现；尚未导出Excel'},null,2)+'\n',{flag:'wx'});
await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);
for(const slug of ['user','guild','admin']){const f=family+'/'+slug+'/generation-input-manifest.json',m=await read(f);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'商城期限字段观察位置局部修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(f,m);}
console.log(JSON.stringify({修复设计:6,同步依赖原发现:1,来源:'商城商品字段，保持当前MainBasis版本'}));
