import fs from 'node:fs/promises';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';

const dir=process.argv[2]||'work/liveshow-full-261008-001/basis';
const units=JSON.parse(await fs.readFile(`${dir}/mainbasis-units.json`,'utf8'));
const report=JSON.parse(await fs.readFile(`${dir}/mainbasis-transfer.json`,'utf8'));
if(report.来源指纹!==fingerprint(units.来源)||report.目标指纹!==fingerprint(units.目标))throw new Error('MainBasis来源或目标已变化');
const contextFiles=['context/系统概要 .md','context/01-用户主播App-项目需求清单.md','context/02-公会App-项目需求清单.md','context/03-管理后台-项目需求清单.md','context/原型页面目录结构.md'];
const fullPath=rel=>`liveshow-proto/${rel}`;
const formal=`liveshow-proto/MainBasis/统一需求文档.md`,pending=`liveshow-proto/MainBasis/需求待确认清单.md`;
const targetQueues=new Map();
function addTargets(sourcePath,block){if(!targetQueues.has(sourcePath))targetQueues.set(sourcePath,new Map());const q=targetQueues.get(sourcePath);for(const t of block){if(!q.has(t.原文))q.set(t.原文,[]);q.get(t.原文).push(t);}}
const blocks=new Map();
function blockBetween(file,startText,endText){
 const all=units.目标.filter(x=>x.路径===file);const start=all.findIndex(x=>x.原文===startText);if(start<0)throw new Error(`MainBasis区块起点缺失：${startText}`);
 const end=endText?all.findIndex((x,i)=>i>start&&x.原文===endText):all.length;
 return all.slice(start+1,end<0?all.length:end);
}
blocks.set(fullPath(contextFiles[0]),blockBetween(formal,'## 系统概要（跨端业务规则）','## 用户 App / 主播端需求'));
blocks.set(fullPath(contextFiles[1]),blockBetween(formal,'## 用户 App / 主播端需求','## 公会 App 需求'));
blocks.set(fullPath(contextFiles[2]),blockBetween(formal,'## 公会 App 需求','## 管理后台需求'));
blocks.set(fullPath(contextFiles[3]),blockBetween(formal,'## 管理后台需求','## 原型页面目录'));
blocks.set(fullPath(contextFiles[4]),blockBetween(formal,'## 原型页面目录','## 实现偏差说明'));
for(const [file,block]of blocks)addTargets(file,block);
const q1Block=blockBetween(pending,'## Q-001 后台系统参数与审计页面范围','## Q-002 已确认 SKU 分成规则的当前页面入口');
const q2Block=blockBetween(pending,'## Q-002 已确认 SKU 分成规则的当前页面入口','## Q-003 幸运礼物钱包流水时点与分录');
const q3Block=blockBetween(pending,'## Q-003 幸运礼物钱包流水时点与分录','## Q-004 公会端主播详情粉丝数数据口径');
const q4Block=blockBetween(pending,'## Q-004 公会端主播详情粉丝数数据口径',null);
addTargets(fullPath(contextFiles[3]),q1Block);addTargets(fullPath(contextFiles[3]),q2Block);addTargets(fullPath(contextFiles[1]),q3Block);addTargets(fullPath(contextFiles[2]),q4Block);
const groups=new Map(contextFiles.map(file=>[fullPath(file),units.来源.filter(x=>x.路径===fullPath(file))]));
const admin=groups.get(fullPath(contextFiles[3]));
const adminRange=admin.find(x=>x.原文==='## 入口范围待确认')?.行;
const adminConfirmed=admin.find(x=>x.原文==='## 已确认业务补充（当前页面入口待核对）')?.行;
const adminRisks=admin.find(x=>x.原文==='## 业务待确认风险')?.行;
if(!adminRange||!adminConfirmed||!adminRisks)throw new Error('管理后台风险区间无法定位');
const user=groups.get(fullPath(contextFiles[1]));
const userRiskLine=user.find(x=>x.原文==='## 业务待确认风险')?.行;
if(!userRiskLine)throw new Error('用户端风险区间无法定位');
const q1Summary=admin.find(x=>x.原文.startsWith('- [Q-001]'));
const q2Summary=admin.find(x=>x.原文.startsWith('- [Q-002]'));
const q3Summary=admin.find(x=>x.原文.startsWith('- [Q-003]'));
const guild=groups.get(fullPath(contextFiles[2]));
const q4Evidence=guild.filter(x=>/粉丝数/u.test(x.原文)&&/当前关注|周期新增|数据来源需校正/u.test(x.原文));
const q2Evidence=admin.filter(x=>x.行>=adminConfirmed&&x.行<adminRisks&&/创建分成规则|保存后生效|每个礼物 SKU|财务线下核算|查看器未登记/u.test(x.原文));
const q1Evidence=admin.filter(x=>x.行>=adminRange&&x.行<adminConfirmed&&(/入口范围待确认|admin-system-(?:parameter|audit)/u.test(x.原文))).slice(0,8);
const q3Evidence=user.filter(x=>x.行>userRiskLine&&/已知依据|冲突：|待决策问题：|影响：/u.test(x.原文));
const sourceRows=new Map(report.逐项.map(x=>[x.来源标识,x]));
const link=(source,target,status,explanation)=>{
 const row=sourceRows.get(source.标识);row.去向=status;row.说明=explanation;row.目标标识=[...new Set([...(row.目标标识||[]),target.标识])];
};
const exclusions=new Map((report.目标排除||[]).map(x=>[x.标识,x]));
for(const source of units.来源){
 const row=sourceRows.get(source.标识);const file=source.路径;
 if(file===fullPath(contextFiles[2])&&source.原文==='### 待确认'){row.去向='不适用';row.说明='context中的风险子章节标题；具体Q-004内容集中映射到MainBasis风险清单。';continue;}
 if(file===fullPath(contextFiles[3])&&source.行>=adminRisks){
  if(source.原文==='## 业务待确认风险'){row.去向='不适用';row.说明='风险章节分隔标题；具体风险分别进入Q-001至Q-003。';continue;}
  if(source.原文.startsWith('- [Q-001]')){const t=units.目标.find(x=>x.路径===pending&&x.原文==='## Q-001 后台系统参数与审计页面范围');link(source,t,'待确认','对应Q-001未登记后台页面范围风险。');continue;}
  if(source.原文.startsWith('- [Q-002]')){const t=units.目标.find(x=>x.路径===pending&&x.原文==='## Q-002 已确认 SKU 分成规则的当前页面入口');link(source,t,'待确认','对应Q-002已确认业务规则的页面范围风险。');continue;}
  if(source.原文.startsWith('- [Q-003]')){const t=units.目标.find(x=>x.路径===pending&&x.原文==='## Q-003 幸运礼物钱包流水时点与分录');link(source,t,'待确认','对应Q-003幸运礼物钱包流水风险。');continue;}
 }
 if((file===fullPath(contextFiles[1])&&source.行===userRiskLine)||(file===fullPath(contextFiles[3])&&source.原文==='## 业务待确认风险')){
  row.去向='不适用';row.说明='风险章节标题；具体问题只在MainBasis风险清单集中登记。';continue;
 }
 const isPendingFan=file===fullPath(contextFiles[2])&&(source.原文.startsWith('[业务待确认]')||source.原文.startsWith('来源：')&&source.原文.includes('→ 待确认 →'));
 const isPendingAdmin=file===fullPath(contextFiles[3])&&source.行>=adminRange&&source.行<adminConfirmed;
 const isPendingLucky=file===fullPath(contextFiles[1])&&source.行>userRiskLine;
 const queue=targetQueues.get(file)?.get(source.原文)||[];
 const target=queue.shift();
 if(target){link(source,target,isPendingAdmin||isPendingLucky||isPendingFan?'待确认':'已同步',isPendingAdmin?'未登记后台页面的批注只进入Q-001风险背景。':isPendingLucky?'Q-003风险原文逐字保留，不作为已确认结果。':isPendingFan?'Q-004业务待确认批注原文进入风险清单，不作为正式预期。':'当前context条款原文逐项传递至统一需求文档。');continue;}
 if(file===fullPath(contextFiles[3])&&source.行>=adminRange&&source.行<adminConfirmed){
  const t=q1Block.find(x=>x.原文.startsWith('## Q-001'));if(!t)throw new Error('缺少Q-001目标');link(source,t,'待确认','未登记后台页面范围背景进入Q-001。');continue;
 }
 if(file===fullPath(contextFiles[3])&&source.行>=adminRisks){
  const question=source.原文.includes('Q-001')?'Q-001':source.原文.includes('Q-002')?'Q-002':'Q-003';
  const t=[...q1Block,...q2Block,...q3Block].find(x=>x.原文.startsWith(`## ${question}`));if(t){link(source,t,'待确认',`${question}风险摘要映射至对应待确认项。`);continue;}
 }
 throw new Error(`MainBasis来源没有对应目标：${file}:${source.行} ${source.原文}`);
}
const linked=new Set(report.逐项.flatMap(x=>x.目标标识||[]));
const q1Text=q1Evidence.length?q1Evidence:[q1Summary].filter(Boolean);
const q2Text=q2Evidence.length?q2Evidence:[q2Summary].filter(Boolean);
const q3Text=q3Evidence.length?q3Evidence:[q3Summary].filter(Boolean);
const q4Text=q4Evidence;
const q2Start=Math.min(...q2Block.map(x=>x.行)),q3Start=Math.min(...q3Block.map(x=>x.行)),q4Start=Math.min(...q4Block.map(x=>x.行));
for(const target of units.目标){
 if(linked.has(target.标识)||exclusions.has(target.标识))continue;
 const text=target.原文;
 if(target.路径===pending){
  const q=target.行<q2Start?'Q-001':target.行<q3Start?'Q-002':target.行<q4Start?'Q-003':'Q-004';
  const evidence=q==='Q-001'?q1Text:q==='Q-002'?q2Text:q==='Q-003'?q3Text:q4Text;
  for(const source of evidence){const row=sourceRows.get(source.标识);row.去向='待确认';row.说明=`${q}汇总内容由当前context证据整理，不新增业务结论。`;row.目标标识=[...new Set([...row.目标标识,target.标识])];}
  linked.add(target.标识);continue;
 }
 if(text.startsWith('#')||text.startsWith('>')||text.startsWith('|')||text.startsWith('<!--')||text.startsWith('来源版本')||text.includes('原型实现与业务规则不一致时')){
  exclusions.set(target.标识,{标识:target.标识,说明:'MainBasis标题、来源版本表或生成说明等元数据，不构成独立业务规则/风险条款。'});continue;
 }
 throw new Error(`MainBasis目标没有来源或排除依据：${target.路径}:${target.行} ${text}`);
}
report.目标排除=[...exclusions.values()];
await fs.writeFile(`${dir}/mainbasis-transfer.json`,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({来源单元:units.来源.length,目标单元:units.目标.length,风险映射:report.逐项.filter(x=>x.去向==='待确认').length,目标排除:report.目标排除.length}));
