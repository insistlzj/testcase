import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
const base='work/liveshow-regenerate-261015-001';
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
for(const end of ['user','guild','admin']){
 const dir=base+'/'+end,[source,semantic,cov,units,manifest]=await Promise.all(['independent-source-contracts.json','semantic-scenario-designs.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(dir+'/'+n)));
 const changed=new Map();
 for(const p of source.场景契约.filter(p=>p.前置分层复核)){
  const before=fingerprint(p),steps=p.用例契约.操作步骤,last=steps.length;
  p.用例契约.前置条件=p.用例契约.前置条件.map(c=>{
   if(c.startsWith('关闭前U1'))return 'U1'+c.slice('关闭前U1'.length)+'（在任务关闭前完成）';
   if(c==='普通礼物G单价10金币，单次赠送1件')return '普通礼物G单价10金币，单次赠送1个';
   if(c==='U1本场仅有5笔G成功赠送，每笔1件，原赠送记录已保留')return 'U1本场仅成功赠送G五次，每次1个；成功赠送次数为5次，原记录已保留';
   if(c==='G1运营账号今日仅成功送礼S1（10×2金币）、S2（5×4金币），另有失败记录F1（999金币）')return 'G1运营账号今日仅有成功记录S1（单价10虚拟金币、数量2件）、S2（单价5虚拟金币、数量4件），另有失败记录F1（999虚拟金币）';
   return c.replace('正在直播，实际场次ID及开播日期已记录','正在直播，实际主播ID、场次ID及开播日期已记录');
  });
  for(const d of p.外部配合||[])if(![...p.用例契约.前置条件,...p.用例契约.备注].some(n=>n.includes(d.动作))){
   p.用例契约.备注.push(`准备方法：${d.动作}；${d.时点}。`);
  }
  const uses=p.执行准备设计.条件用途.map((prior,i)=>{
   const u={...prior,条件:p.用例契约.前置条件[i]};
   if(!u.必要性.includes('依赖本条对象状态：'))return u;
   throw new Error(`${p.场景标识}：旧条件缺少具体必要性，须回到源设计逐项判断；不能由绑定工具补写语义通过`);
  });
  if(fingerprint(p)!==before||fingerprint(uses)!==fingerprint(p.执行准备设计.条件用途)){
   const old=p.执行准备设计;
   selectPreparation(p,uses,{删去条件的影响:uses.map(u=>u.必要性).join('；'),优先级判断:old.优先级判断,...old.受控准备?{受控准备:old.受控准备}:{}});
   recordPreparationReview(p,p.说明+' 外部动作及配合时点保留为准备方法；前置只表达所需初始状态。');
   if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
   const s=semantic.语义设计.find(s=>s.场景标识===p.场景标识);assert(s);Object.assign(s,{前置条件:p.用例契约.前置条件,测试数据:p.用例契约.备注,执行准备设计:p.执行准备设计,...p.字段设计复核?{字段设计复核:p.字段设计复核}:{}});changed.set(p.场景标识,p);
  }
 }
 for(const row of cov.逐项){let touched=false;for(const b of row.分支基线||[])if(changed.has(b.源场景标识)){b.用例契约=changed.get(b.源场景标识).用例契约;touched=true;}if(touched){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;b.说明='准备分层修正已回到源契约锁定，待重新渲染';}row.分支基线复核={说明:'保留外部配合原动作和准确时点，完成修复后的准备绑定',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}}
 sealCoverageBranches(units,cov);cov.语义复核={说明:'准备分层及外部配合绑定修复，未扩大覆盖',内容SHA256:reviewHash(cov)};
 await save(dir+'/independent-source-contracts.json',source);await save(dir+'/semantic-scenario-designs.json',semantic);await save(dir+'/requirement-coverage.json',cov);
 const file=base+'/complete-precondition-repair-bindings.mjs';if(!manifest.输入文件.some(e=>e.路径===file))manifest.输入文件.push({路径:file,角色:'执行工具',内容类型:'本轮准备配合及源契约绑定修复，不定义业务规则',允许定义业务规则:false});
 for(const entry of manifest.输入文件)entry['SHA-256']=fingerprint(await fs.readFile(entry.路径));await save(dir+'/generation-input-manifest.json',manifest);
 console.log({端:end,修正绑定:changed.size});
}
