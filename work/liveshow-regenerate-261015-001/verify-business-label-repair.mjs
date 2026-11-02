import fs from 'node:fs/promises';import assert from 'node:assert/strict';import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {rewrite} from './preview-business-label-draft.mjs';
const b='work/liveshow-regenerate-261015-001',r=b+'/business-label-repair-261016',read=async p=>JSON.parse(await fs.readFile(p,'utf8')),report={状态:'通过',新增业务场景:0,端:[]};
for(let e of ['user','guild','admin']){
 let [old,cur,source,previous,drafts]=await Promise.all([read(r+'/'+e+'/final-testcases.json'),read(b+'/'+e+'/final-testcases.json'),read(b+'/'+e+'/independent-source-contracts.json'),read(r+'/'+e+'/independent-source-contracts.json'),read(b+'/'+e+'/business-label-repair/draft.json')]);
 assert.equal(cur.测试用例.length,old.测试用例.length);assert.deepEqual(cur.测试用例.map(c=>c.用例编号),old.测试用例.map(c=>c.用例编号));assert.deepEqual(cur.需求待确认,old.需求待确认);
 const by=new Map(source.场景契约.map(p=>[p.场景标识,p])),draftBy=new Map(drafts.map(d=>[d.场景标识,d]));let changed=0;
 for(let [i,c]of cur.测试用例.entries()){
  let before=old.测试用例[i];for(let k of Object.keys(before).filter(k=>!['前置条件','操作步骤','预期结果','备注'].includes(k)))assert.deepEqual(c[k],before[k],`${e}/${c.用例编号}/${k}`);
  if(fingerprint([c.前置条件,c.操作步骤,c.预期结果,c.备注])!==fingerprint([before.前置条件,before.操作步骤,before.预期结果,before.备注]))changed++;
  const sc=c.备注.find(x=>/^场景：SC-/.test(x))?.slice(3),p=by.get(sc);assert(p,sc);
  for(let k of ['前置条件','操作步骤','预期结果'])assert.deepEqual(c[k],p.用例契约[k]);
 }
 for(let p of previous.场景契约){const after=by.get(p.场景标识),d=draftBy.get(p.场景标识);assert(after);if(!d){const {固定流程编号,...rest}=after;assert.deepEqual(rest,p);continue;}
  for(let[k,v]of Object.entries(p.用例契约))assert.deepEqual(after.用例契约[k],v.map(s=>rewrite(s,d)),p.场景标识+'/'+k);
  for(let k of ['来源','入口证据','规则标识','执行角色','目标端','优先级','优先级依据','状态转换'])assert.deepEqual(after[k],p[k],p.场景标识+'/'+k);
  const math=c=>c?{...c,数据范围:null,变量:(c.变量||[]).map(v=>({...v,业务含义:null}))}:c;assert.deepEqual(math(after.计算),math(p.计算));
 }
 report.端.push({端:e,用例数:cur.测试用例.length,修改用例数:changed,来源场景数:source.场景契约.filter(p=>p.用例契约&&!p.尚缺内容?.length).length,编号与业务字段保持:true,公式及数值保持:true,源设计SHA256:fingerprint(await fs.readFile(b+'/'+e+'/independent-source-contracts.json'))});
}
report.总用例数=report.端.reduce((n,x)=>n+x.用例数,0);report.修改用例数=report.端.reduce((n,x)=>n+x.修改用例数,0);await fs.writeFile(r+'/case-preservation-check.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
