import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
for(const [slug,end]of[['user','用户App'],['guild','公会App'],['admin','管理后台']]){
 const task=`${family}/${slug}`,[units,coverage,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));let corrected=0;
 for(const unit of units){if(unit.行<48||unit.行>97||!unit.原文.startsWith('|')||unit.风险)continue;
  const owner=unit.行<=72?'用户App':unit.行<=82?'公会App':'管理后台';if(owner===end)continue;
  const row=coverage.逐项.find(r=>r.来源标识===unit.标识);if(row.状态!=='未覆盖'||row.分支.length)continue;
  row.状态='不适用';row.说明=`本条位于系统概要明确的${owner}核心用例职责表，定义该端自身功能；当前${end}仅保留关联证据，不生成其他端自身模块。具体跨端业务影响仍在业务规则章节逐条核对，本分类不核销那些规则。`;
  row.不适用依据={来源片段:unit.原文,原因:row.说明};corrected++;
 }
 await save(`${task}/requirement-coverage.json`,coverage);
 const script=`${family}/classify-core-scope.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮明确端侧核心职责范围核对',允许定义业务规则:false});
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,纠正其他端职责归属:corrected}));
}
