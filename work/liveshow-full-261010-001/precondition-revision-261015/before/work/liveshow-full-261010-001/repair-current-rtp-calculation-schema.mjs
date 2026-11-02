import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',task=family+'/admin',script=family+'/repair-current-rtp-calculation-schema.mjs';
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
function calculation(r,proof,paid,result){
 const at=proof.findIndex(e=>e.原文.includes('Σ（奖励金币'));if(at<0)throw Error('当前公式证据缺失');
 return {公式:'Σ（奖励金币×中奖概率）÷单次消耗×100%，超过一位小数向上取整至一位小数',数据范围:'当前L1两个奖励档位，单次消耗3金币；概率合计100%，不使用实际开奖样本估算理论RTP',结果单位:'%',证据:[r.来源.length+at],变量:[['award',1,'非零奖励档金币','金币'],['probability',paid/100,'非零档当前概率','比例'],['cost',3,'每次开奖礼物价值','金币'],['scale',100,'转成百分数','百分数换算'],['precision',1,'规则规定的一位小数','小数位']].map(([名称,数值,业务含义,单位])=>({名称,数值,业务含义,单位})),表达式:{运算:'ceil',参数:[{运算:'*',参数:[{运算:'/',参数:[{运算:'*',参数:[{变量:'award'},{变量:'probability'}]},{变量:'cost'}]},{变量:'scale'}]},{变量:'precision'}]},最终值:result};
}
const [units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const r=ex.规则.find(r=>r.规则标识==='BR-438E35ACCE46AA'),proof=currentPageEvidence(['admin-lucky-gift-detail.html']),touched=new Set(),audit=[];
for(const p of c.场景契约.filter(p=>p.规则标识.includes(r.规则标识)&&p.计算?.输入)){
 const paid=p.计算.输入.奖励档位[0].概率*100,result=Number.parseFloat(p.计算.结果);audit.push({场景:p.场景标识,原计算:structuredClone(p.计算),数值:result});p.计算=calculation(r,proof,paid,result);p.用例契约.预期结果=['当前RTP计算结果='+result+'%'];
 for(const row of cov.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.用例契约=structuredClone(p.用例契约);for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
assert.equal(audit.length,3);
for(const row of cov.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'RTP数值与业务公式不变，修正为规定计算Schema，绑定实际公式来源并用单一计算结果显示；旧缺口保留。',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:'修正三个RTP设计计算Schema，未改变业务规则或其他缺口。',内容SHA256:reviewHash(cov)};await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);await fs.writeFile(task+'/rtp-calculation-schema-repair.json',JSON.stringify(audit,null,2)+'\n',{flag:'wx'});
for(const slug of ['user','guild','admin']){const f=family+'/'+slug+'/generation-input-manifest.json',m=await read(f);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'RTP计算Schema局部修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(f,m);}
console.log(JSON.stringify({已修正计算Schema:3}));
