import fs from'node:fs/promises';
import assert from'node:assert/strict';
import{refineContracts}from'./refine-source-contracts.mjs';
import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/guild',script=b+'/refine-join-detail-preparation.mjs',fixture=d+'/test-data/join-application-detail/dataset-template.json',data=JSON.parse(await fs.readFile(fixture));
const review='再次逐项核对准备必要性：平台审核完成时间检查不额外要求记录主播ID；仅检查页面去向不额外要求TP时间或主播ID；检查目标身份才保留实际主播ID。正常审批通过是这些场景共同必要状态，保留独立审核成功记录及有效关系。原申请、结果和来源不变，非本条观察字段不作为强制准备。';
const byDescription=new Map();for(const q of data.场景){if(q.分组!=='approved')continue;const isTime=q.场景==='验证平台通过节点使用本次完成时间',isID=q.场景==='验证申请主页入口指向本次获批主播';assert(isTime||isID||q.场景==='验证已认证申请可由主页入口进入主播详情');q.准备必要性复核={原前置:structuredClone(q.前置条件),说明:review};q.前置条件[1]='同一A1已正常完成公会初审及平台终审通过，独立保存两段审核成功记录'+(isTime?'及平台审核完成时间TP':'')+'；U1与G1关系持续有效'+(isID?'，已独立记录当前主播详情使用的实际主播ID':'')+'，期间不退会、停用或变更关系';byDescription.set(q.场景,q.前置条件);}
assert.equal(byDescription.size,3);const db=JSON.stringify(data,null,2)+'\n';await fs.writeFile(fixture,db);
console.log(await refineContracts('guild',p=>{if(!p.准备引用?.some(r=>r.路径===fixture))return;const pre=byDescription.get(p.场景);if(pre){p.准备必要性复核={原前置:structuredClone(p.用例契约.前置条件),说明:review};p.用例契约.前置条件=structuredClone(pre);}for(const r of p.准备引用)if(r.路径===fixture)r.SHA256=fingerprint(Buffer.from(db));return review;}));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮入会详情准备必要性复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
