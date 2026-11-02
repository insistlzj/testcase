import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis}from'../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches}from'../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/classify-explicit-prototype-demonstration-notes.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs={user:[
 ['BR-02107AB3B54CF9','当前原型演示已连续签到 3 天，今天领取 30 金币，第 7 天展示 +60','该句登记当前演示账号和展示样本，不定义所有用户固定处于第三天；真实签到周期与配置规则继续单独覆盖'],
 ['BR-EE953E129277FE','原型以 Toast 代替前往观看或分享的业务动作，仅模拟当前页领取状态','该句说明演示替代真实观看或分享动作，不把Toast当作已完成业务动作的验收结果'],
 ['BR-E0817FAFEB3F70','原型演示时，点击未获得商品交替展示金币满足和不足状态','该句说明演示余额交替，不定义真实钱包点击后交替充足或不足；真实余额、价格及资产结果仍分别覆盖'],
 ['BR-238BD70289FF4A','原型演示中，用户向上滑动查看历史消息时直接显示“99+条新消息”','该句说明固定示例提示，不定义任何真实消息数量都必须为99+；未读数量规则保留独立业务覆盖']
],guild:[
 ['BR-A86EE9B718C28D','原型每次重新进入页面时，权限已锁定和正常视角交替展示','该句说明原型切换演示视角，不定义后台真实权限随进入页面自动改变；锁定及解除锁定按真实前置分别覆盖'],
 ['BR-4A4278604B5AC8','原型每次重新进入页面时，锁定和未锁定视角交替展示','该句说明原型切换演示视角，不定义运营账号真实权限随进入页面自动改变；锁定及原设置恢复仍按业务规则覆盖']
]};
for(const end of ['user','guild']){
 const task=`${family}/${end}`,[r,c,v,u,m,log]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json','source-only-branch-completion.json'].map(n=>read(`${task}/${n}`))),audit=[];
 for(const [rid,text,reason]of specs[end]){
  const rule=r.规则.find(r=>r.规则标识===rid);assert.equal(rule.条款,text);const plans=c.场景契约.filter(p=>p.规则标识.includes(rid));assert(plans.every(p=>p.尚缺内容.length),'不得用演示分类移除已有正式业务设计');
  for(const e of rule.来源){const unit=u.find(x=>!x.风险&&x.行===Number(e.位置.split(':').at(-1))),row=v.逐项.find(x=>x.来源标识===unit.标识);assert(unit.原文.includes(text));if(row.状态==='不适用')continue;
   const scenes=new Set(plans.map(p=>p.场景标识)),excluded=new Set((row.分支基线||[]).filter(b=>b.源规则标识===rid||scenes.has(b.源场景标识)).map(b=>b.标识));assert(!row.分支.some(b=>excluded.has(b.标识)&&b.状态==='已设计'),'演示分支已有正式设计，须逐条重新核对');
   const disposition=`DISP-${fingerprint([unit.标识,'explicit-prototype-demonstration']).slice(0,14).toUpperCase()}`;audit.push({处理标识:disposition,源规则:rid,来源:rule.来源,原覆盖记录:structuredClone(row),原始发现:structuredClone(plans),分类:'原型演示说明',业务测试不适用依据:reason});
   row.原发现适用性复核??={处理标识:disposition,原分支:structuredClone(row.分支),原分支基线:structuredClone(row.分支基线),原结果基线:structuredClone(row.结果基线)};
   row.分支=row.分支.filter(b=>!excluded.has(b.标识));if(row.分支基线)row.分支基线=row.分支基线.filter(b=>!excluded.has(b.标识));if(row.结果基线)row.结果基线=row.结果基线.map(s=>({...s,分支标识:s.分支标识.filter(id=>!excluded.has(id))})).filter(s=>s.分支标识.length);
   if(row.分支.length){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.说明='仅将明示原型演示分支分类为说明，其余真实业务分支原样保留并继续处理';row.分支基线复核={说明:reason+'；本条其余业务分支与原编号保留，排除前记录完整发现',内容SHA256:requirementBranchHash(unit,row)};}
   else{assert(['BR-EE953E129277FE','BR-A86EE9B718C28D','BR-4A4278604B5AC8'].includes(rid),'混合真实业务的条款不能整条不适用');row.状态='不适用';row.说明=reason;row.不适用依据={来源片段:text,原因:reason+'；本轮范围为业务功能用例，不含原型固定演示数据测试'};delete row.分支基线;delete row.结果基线;delete row.分支基线锁定SHA256;delete row.分支基线复核;}
   for(const p of plans){p.处理去向=[disposition];p.说明=reason+'；原场景编号和原缺口记录保留于本轮适用性复核，不转产品待确认';}
  }
  rule.本轮适用性={性质:'原型演示说明',业务测试:'不适用',依据:reason};
 }
 log.适用性复核=[...(log.适用性复核||[]),...audit];sealCoverageBranches(u,v);await save(`${task}/source-only-branch-completion.json`,log);await save(`${task}/source-rule-extraction.json`,r);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);
 if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮明示原型演示说明适用性复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({端:end,演示说明分类:audit.length,业务规则未降低:true}));
}
