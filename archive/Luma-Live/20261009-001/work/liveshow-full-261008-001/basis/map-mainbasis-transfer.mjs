import fs from 'node:fs/promises';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';

const dir='work/liveshow-full-261008-001/basis';
const units=JSON.parse(await fs.readFile(`${dir}/mainbasis-units.json`,'utf8'));
const report=JSON.parse(await fs.readFile(`${dir}/mainbasis-transfer.json`,'utf8'));
if(report.来源指纹!==fingerprint(units.来源)||report.目标指纹!==fingerprint(units.目标))throw new Error('MainBasis来源或目标已变化');
const rowBySource=new Map(report.逐项.map(x=>[x.来源标识,x]));
const targetById=new Map(units.目标.map(x=>[x.标识,x]));
const excluded=new Map((report.目标排除||[]).map(x=>[x.标识,x]));
const linkedTargets=new Set();
const sourceFor=(predicate)=>units.来源.filter(predicate);
const q1=sourceFor(x=>x.路径.endsWith('03-管理后台-项目需求清单.md')&&(/Q-001/u.test(x.原文)||x.原文.includes('[入口范围待确认 Q-001]')));
const q2=sourceFor(x=>x.路径.endsWith('03-管理后台-项目需求清单.md')&&(x.原文.includes('REQ-002')||x.原文.includes('SKU分成规则')||x.原文.includes('三方比例')));
const q3=sourceFor(x=>x.路径.endsWith('01-用户主播App-项目需求清单.md')&&(/幸运礼物|流水|返奖|净消耗/u.test(x.原文)));
function link(source, targets, status='已同步', note='当前 context 原文汇总并保留。'){
 if(!targets.length)throw new Error(`MainBasis目标缺失：${source.路径}:${source.行}`);
 const row=rowBySource.get(source.标识);row.去向=status;row.说明=note;row.目标标识=[...new Set(targets.map(x=>x.标识))];
 for(const target of targets)linkedTargets.add(target.标识);
}
function linkToQuestion(source, question, note){
 const targets=units.目标.filter(t=>t.路径.endsWith('需求待确认清单.md')&&t.原文.includes(question));
 link(source,targets,'待确认',note);
}
for(const source of units.来源){
 const row=rowBySource.get(source.标识);
 const exact=units.目标.filter(t=>t.原文===source.原文);
 if(exact.length){
  const inUnregisteredAdmin=source.路径.endsWith('03-管理后台-项目需求清单.md')&&/入口范围待确认 Q-001|admin-system-(?:parameter(?:-detail)?|audit(?:-detail)?)\.html/u.test(source.原文);
  const inLuckyRisk=source.路径.endsWith('01-用户主播App-项目需求清单.md')&&source.行>=6638&&source.行<=6645;
  const inPending=inUnregisteredAdmin||inLuckyRisk;
  link(source,exact,inPending?'待确认':'已同步',inPending?'Q-003待决策原文逐字保留；不进入已确认业务预期。':'context条款原文逐字传递到MainBasis。');
  continue;
 }
 if(source.原文.trim()==='## 业务待确认风险'){
  row.去向='不适用';row.说明='context中的风险章节分隔标题；具体风险逐项映射到MainBasis需求待确认清单。';continue;
 }
 if(source.路径.endsWith('03-管理后台-项目需求清单.md')&&source.原文.includes('[Q-001]')){linkToQuestion(source,'Q-001','后台页面范围风险进入MainBasis Q-001。');continue;}
 if(source.路径.endsWith('03-管理后台-项目需求清单.md')&&source.原文.includes('[Q-002]')){linkToQuestion(source,'Q-002','已确认SKU业务规则及当前页面入口范围风险进入MainBasis Q-002。');continue;}
 if(source.路径.endsWith('03-管理后台-项目需求清单.md')&&source.原文.includes('[Q-003]')){linkToQuestion(source,'Q-003','幸运礼物钱包流水风险进入MainBasis Q-003。');continue;}
 const pendingHeading=source.原文.startsWith('## Q-001')?'Q-001':source.原文.startsWith('## Q-002')?'Q-002':source.原文.startsWith('## Q-003')?'Q-003':'';
 if(pendingHeading){
  const group=pendingHeading==='Q-001'?q1:pendingHeading==='Q-002'?q2:q3;
  const targets=units.目标.filter(t=>t.路径.endsWith('需求待确认清单.md')&&t.原文.includes(pendingHeading));
  link(source,targets,'待确认',`${pendingHeading}标题为章节元数据，其下具体信息已从相应context条款汇总。`);continue;
 }
 throw new Error(`MainBasis来源没有去向：${source.路径}:${source.行} ${source.原文}`);
}
let pendingSection='';
for(const target of units.目标){
 if(target.路径.endsWith('需求待确认清单.md')){
  const heading=target.原文.match(/^## (Q-00[123])/u);
  if(heading)pendingSection=heading[1];
 }
 if(linkedTargets.has(target.标识)||excluded.has(target.标识))continue;
 const text=target.原文;
 if(target.路径.endsWith('需求待确认清单.md')&&pendingSection){
  const group=pendingSection==='Q-001'?q1:pendingSection==='Q-002'?q2:q3;
  for(const source of group){const row=rowBySource.get(source.标识);row.目标标识=[...new Set([...row.目标标识,target.标识])];}
  linkedTargets.add(target.标识);continue;
 }
 if(text.startsWith('#')||text.startsWith('>')||text.startsWith('|')||text.startsWith('来源：')||text.startsWith('<!--')||text==='| --- | --- '||text.includes('原型实现与业务规则不一致时')){
  excluded.set(target.标识,{标识:target.标识,说明:'生成性标题、来源版本表、引用说明或目录结构元数据；不属于独立业务规则/风险条款。'});continue;
 }
 if(target.路径.endsWith('需求待确认清单.md')){
  if(text.includes('Q-001')||targetById.get(target.标识).路径.endsWith('需求待确认清单.md')&&/系统参数|审计|查看器页面树|后台导航/u.test(text)){
   for(const s of q1)rowBySource.get(s.标识).目标标识=[...new Set([...rowBySource.get(s.标识).目标标识,target.标识])];linkedTargets.add(target.标识);continue;
  }
  if(text.includes('Q-002')||/SKU|分成规则|admin-guild-share-config|三方比例/u.test(text)){
   for(const s of q2)rowBySource.get(s.标识).目标标识=[...new Set([...rowBySource.get(s.标识).目标标识,target.标识])];linkedTargets.add(target.标识);continue;
  }
  if(text.includes('Q-003')||/幸运礼物|返奖|流水|净消耗/u.test(text)){
   for(const s of q3)rowBySource.get(s.标识).目标标识=[...new Set([...rowBySource.get(s.标识).目标标识,target.标识])];linkedTargets.add(target.标识);continue;
  }
 }
 throw new Error(`MainBasis目标没有来源或排除依据：${target.路径}:${target.行} ${text}`);
}
report.目标排除=[...excluded.values()];
await fs.writeFile(`${dir}/mainbasis-transfer.json`,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({来源单元:units.来源.length,目标单元:units.目标.length,未处理来源:report.逐项.filter(x=>x.去向==='未处理').length,目标排除:report.目标排除.length}));
