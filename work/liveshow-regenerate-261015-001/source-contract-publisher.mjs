import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {splitAtomicResults} from '../../scripts/validate-testcase-json.mjs';
import {assertPreparation} from '../../scripts/execution-preparation.mjs';
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
export async function publishSourceContracts(task,author,script){
 const statePath='work/liveshow-regenerate-261015-001/reviewed-state-transitions.json';
 const [extraction,index,contracts,coverage,units,states]=await Promise.all(['source-rule-extraction.json','mainbasis-page-index.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(n=>read(`${task}/${n}`)).concat([read(statePath)])),touched=new Set();let added=0,statesChanged=false;
 for(const rule of extraction.规则){const page=index.页面[rule.页面[0]];
  // Overview obligations without a physical entry stay in the pending library.
  // Page-specific authors must not manufacture an entry for these obligations.
  if(!page)continue;
  for(const item of author(rule,page,extraction,index)){

   item.来源=rule.来源;
   const preparationProblems=[];
   try{assertPreparation({...item,来源:rule.来源});}catch(error){preparationProblems.push(error.message);}
   if(preparationProblems.length)item.尚缺内容=[...new Set([...(item.尚缺内容||[]),...preparationProblems])];
   assert.equal(splitAtomicResults(item.用例契约.预期结果[0]).length,1,item.用例契约.预期结果[0]);
   const id=item.场景标识 || `SC-${fingerprint([rule.规则标识,script,item]).slice(0,14).toUpperCase()}`;if(contracts.场景契约.some(p=>p.场景标识===id))continue;
   contracts.场景契约.push({场景标识:id,规则标识:[rule.规则标识],源场景类型:'逐条业务语义设计',来源:rule.来源,页面:rule.页面,说明:'直接按当前源规则设计具体前提、执行动作与单一观察结果；尚未设计的原分支继续保留',尚缺内容:[],...item});added++;
   if(item.状态转换){
    const st={...item.状态转换,状态转换标识:`ST-${fingerprint(item.状态转换).slice(0,16).toUpperCase()}`,证据:structuredClone(rule.来源),关联场景:[id]},old=states.状态转换.find(s=>s.状态转换标识===st.状态转换标识);
    if(old){old.关联场景=[...new Set([...old.关联场景,id])];for(const e of rule.来源)if(!old.证据.some(v=>fingerprint(v)===fingerprint(e)))old.证据.push(e);}else states.状态转换.push(st);
    statesChanged=true;
   }
   for(const e of rule.来源){const unit=units.find(u=>!u.风险&&u.行===Number(e.位置.split(':').at(-1))),row=coverage.逐项.find(r=>r.来源标识===unit.标识),fragment=unit.原文.includes(rule.条款)?rule.条款:e.原文,bid=`RB-${fingerprint([unit.标识,rule.规则标识,id]).slice(0,16).toUpperCase()}`;
    row.分支基线??=[];row.结果基线??=[];row.分支基线.push({标识:bid,来源片段:fragment,执行角色:item.执行角色,目标端:item.目标端,入口:item.入口,用例契约:item.用例契约,尚缺内容:item.尚缺内容||[],源场景标识:id,源规则标识:rule.规则标识});row.结果基线.push({标识:`RR-${fingerprint([unit.标识,id]).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:item.用例契约.预期结果[0],分支标识:[bid]});row.分支.push({标识:bid,来源片段:fragment,状态:'未覆盖',说明:'新增具体业务契约，先锁定再渲染校验'});touched.add(unit.标识);
   }
  }
 }
 for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;b.说明='本来源独立契约扩展后重新绑定设计，原契约保留';}row.分支基线复核={说明:'当前原文独立补充数据和操作；新契约先于候选渲染，不读取历史或已导出用例作为依据',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 sealCoverageBranches(units,coverage);coverage.语义复核={说明:'当前新增契约已独立复核；其余未设计分支保持未覆盖，不声明完整覆盖',内容SHA256:reviewHash(coverage)};await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
 if(statesChanged)await save(statePath,states);
 const manifest=await read(`${task}/generation-input-manifest.json`);
 for(const p of [script,'work/liveshow-regenerate-261015-001/source-contract-publisher.mjs'])if(!manifest.输入文件.some(e=>e.路径===p))manifest.输入文件.push({路径:p,角色:'执行工具',内容类型:'本轮逐条业务契约设计工具',允许定义业务规则:false});
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
 return {新增契约:added,受影响来源:touched.size};
}
