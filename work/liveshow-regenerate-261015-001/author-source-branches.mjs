import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {splitAtomicResults,hasBalancedDelimiters} from '../../scripts/validate-testcase-json.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';

// Independent source contracts are saved and locked before any testcase renderer
// runs. Unsupported clauses remain in the same requirement coverage ledger.
const root=path.resolve(import.meta.dirname,'../..'),family='work/liveshow-regenerate-261015-001';
await verifyMainBasis(root,'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8'));
const save=async(p,v)=>fs.writeFile(path.join(root,p),JSON.stringify(v,null,2)+'\n');
const verbs=/^(点击|选择|切换|输入|清空|取消|关闭|开启|确认|保存|退出|打开|进入|提交|发送|赠送|查看|恢复|返回|接受|拒绝|搜索|授权|删除|修改|上传|下载|刷新)(.+)$/u;
const unresolved=/待确认|相应|上述|根据实际|相关内容|等信息|等内容|对应页面|^其|^该|^刻|^当前$|无来源时/u;
const observable=/显示|展示|隐藏|更新|保存|关闭|返回|进入|打开|失效|有效|不允许|不可|不能|不得|提示|保留|不改变|不计入|保持|拒绝|累计|排序|只包含|仅包含|切换|清空|扣减|增加|解除|获得|失去|跳转|调用|标记/u;
function contractFromSource(){ return null; }
for(const slug of ['user','guild','admin']){
 const task=`${family}/${slug}`,[units,coverage,extraction,index,prospects]=await Promise.all(['requirement-units.json','requirement-coverage.json','source-rule-extraction.json','mainbasis-page-index.json','source-scenario-discovery.json'].map(n=>read(`${task}/${n}`)));
 const rules=new Map(extraction.规则.map(r=>[r.规则标识,r])),unitByLine=new Map(units.filter(u=>!u.风险).map(u=>[u.行,u]));
 assert.ok(!coverage.逐项.some(r=>r.分支.some(b=>b.状态==='已设计')),'已生成的分支禁止反推基线');
 const scenePlans=[],byRule=new Map();
 for(const scene of prospects.场景){
   const related=scene.规则标识.map(id=>rules.get(id)).filter(Boolean),page=index.页面[scene.页面[0]],contract=contractFromSource(scene,page,related);
   const plan={场景标识:scene.场景标识,规则标识:scene.规则标识,源场景类型:scene.场景类型,来源:scene.证据,页面:scene.页面,...(contract||{}),尚缺内容:contract?[]:['前置条件','操作步骤','预期结果'],说明:contract?'直接来源支持的角色、入口及原子结果；独立契约先于用例渲染':'尚未完成可执行数据、动作与单一结果设计，继续生成复核；不是业务决定缺失'};
   scenePlans.push(plan);for(const id of scene.规则标识){if(!byRule.has(id))byRule.set(id,[]);byRule.get(id).push(plan);}
 }
 for(const row of coverage.逐项){
   if(row.状态!=='未覆盖')continue;
   const unit=units.find(u=>u.标识===row.来源标识),related=extraction.规则.filter(r=>r.来源.some(e=>Number(e.位置.split(':').at(-1))===unit.行));
   const branches=[],results=[];
   for(const r of related){
     const plans=byRule.get(r.规则标识)||[{场景标识:`SC-${fingerprint([r.规则标识,'source-only']).slice(0,14).toUpperCase()}`,尚缺内容:['前置条件','操作步骤','预期结果'],页面:r.页面}];
     const ids=[];
     for(const plan of plans){
       const id=`RB-${fingerprint([unit.标识,r.规则标识,plan.场景标识]).slice(0,16).toUpperCase()}`;ids.push(id);
       const fragment=unit.原文.includes(r.条款)?r.条款:r.来源.find(e=>unit.原文.includes(e.原文))?.原文;
       assert.ok(fragment,'来源片段未落在本条全文单元');
       branches.push({标识:id,来源片段:fragment,执行角色:plan.执行角色||r.角色,目标端:index.页面[r.页面[0]].endName,入口:index.页面[r.页面[0]].file,用例契约:plan.用例契约||{},尚缺内容:plan.尚缺内容,源场景标识:plan.场景标识,源规则标识:r.规则标识});
     }
     results.push({标识:`RR-${fingerprint([unit.标识,r.规则标识]).slice(0,16).toUpperCase()}`,来源片段:unit.原文.includes(r.条款)?r.条款:r.来源.find(e=>unit.原文.includes(e.原文)).原文,结果说明:r.条款,分支标识:ids});
   }
   if(!branches.length)continue;
   row.结果基线=results;row.分支基线=branches;row.分支=branches.map(b=>({标识:b.标识,来源片段:b.来源片段,状态:'未覆盖',说明:b.尚缺内容.length?'需继续完成数据、操作和结果语义设计':'独立契约已形成，尚未渲染及校验用例'}));
   row.分支基线复核={说明:'按本条当前MainBasis原文逐条款保存结果和测试分支；已列出不完整契约，不从候选用例回填；此复核不代表全部语义设计完成',内容SHA256:requirementBranchHash(unit,row)};
 }
 coverage.分支核销版本='1.0';sealCoverageBranches(units,coverage);
 await save(`${task}/requirement-coverage.json`,coverage);
 await save(`${task}/independent-source-contracts.json`,{schemaVersion:'1.0',来源指纹:coverage.来源指纹,设计顺序:'从当前需求独立拆分，未读取任何候选或历史用例',场景契约:scenePlans});
 const manifest=await read(`${task}/generation-input-manifest.json`);
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(path.join(root,e.路径)));
 for(const [p,role,type] of [[`${task}/independent-source-contracts.json`,'本次派生产物','独立来源契约'],[`${family}/author-source-branches.mjs`,'执行工具','本轮独立分支拆分工具']])manifest.输入文件.push({路径:p,'SHA-256':fingerprint(await fs.readFile(path.join(root,p))),角色:role,内容类型:type,允许定义业务规则:false});
 await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:slug,锁定来源:coverage.逐项.filter(r=>r.分支基线锁定SHA256).length,可执行契约:scenePlans.filter(s=>!s.尚缺内容.length).length,待继续设计:scenePlans.filter(s=>s.尚缺内容.length).length}));
}
