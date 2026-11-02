import fs from 'node:fs/promises';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';

const dir=process.argv[2]||'work/liveshow-full-261008-001/basis';
const data=JSON.parse(await fs.readFile(`${dir}/context-units.json`,'utf8'));
const transfer=JSON.parse(await fs.readFile(`${dir}/context-transfer.json`,'utf8'));
if(transfer.来源指纹!==fingerprint(data.来源)||transfer.目标指纹!==fingerprint(data.目标))throw new Error('来源或目标已变化，重新 prepare-context');
const sourceRows=new Map(transfer.逐项.map(x=>[x.来源标识,x]));
const targets=new Map(data.目标.map(x=>[x.标识,x]));
const exclusions=new Map((transfer.目标排除||[]).map(x=>[x.标识,x]));
let linked=0,excluded=0;
function link(target, sources, explanation){
 const valid=sources.filter(s=>{const row=sourceRows.get(s.标识);return row&&['已同步','待确认'].includes(row.去向)&&!s.排除说明;});
 if(!valid.length)throw new Error(`没有可用来源：${target.路径}:${target.行} ${target.原文}`);
 for(const source of valid){const row=sourceRows.get(source.标识);row.目标标识=[...new Set([...(row.目标标识||[]),target.标识])];}
 linked++;
}
function exclude(target, reason){exclusions.set(target.标识,{标识:target.标识,说明:reason});excluded++;}
const byPath=(re, predicate=()=>true)=>data.来源.filter(x=>re.test(x.路径)&&predicate(x));
const overview=byPath(/context\/系统概要 \.md$/u);
const sku=byPath(/REQ-002-商品SKU分成规则\/需求梳理/u);
const adminAnnotations=byPath(/prototype\/annotations\/admin\.js$/u);
const userAnnotations=byPath(/prototype\/annotations\/user\.js$/u);
const lucky= userAnnotations.filter(x=>/幸运礼物.*(?:净额|返奖|流水)|(?:返奖流水|购买流水).*幸运礼物/u.test(x.原文));
const directory=data.目标.filter(x=>x.路径.endsWith('/原型页面目录结构.md'));
for(const target of data.目标){
 const reached=transfer.逐项.some(row=>row.目标标识?.includes(target.标识));
 if(reached||exclusions.has(target.标识))continue;
 const text=target.原文;
 if(target.路径.endsWith('/原型页面目录结构.md')){
  if(text.startsWith('|')||text.startsWith('<!--')||text.startsWith('#')||text.startsWith('来源 ')||text.startsWith('来源路径：')||text.startsWith('来源 SHA-256：')||text.startsWith('本节只定义')){exclude(target,'原型目录文档的标题、表格结构、来源哈希或范围说明；逐页面名称和路径由当前 index.html 来源行映射。');continue;}
 }
 if(text.startsWith('#')){exclude(target,'派生需求稿的标题/章节导航，不构成独立业务条款；具体内容由同页需求原文及其来源引用承接。');continue;}
 if(text.startsWith('来源：')){exclude(target,'派生需求稿中的来源定位元数据；对应批注原文、字段/交互或系统概要条款已单独建立来源映射。');continue;}
 if(text.startsWith('- 同一物理页面的控件清单见')){
  const match=text.match(/prototype\/pages\/[^`]+\.html/u);
  const page=match?.[0];const matches=directory.filter(x=>x.原文.includes(page||'__missing__'));
  if(matches.length){link(target,byPath(/prototype\/index\.html$/u,u=>u.原文.includes(page.split('/').pop())),'控件定位说明回指当前原型目录中的同一物理页面。');continue;}
  exclude(target,'重复的静态控件定位引用；具体页面及控件定位清单已在同一需求段落前记录，不单独定义业务规则。');continue;
 }
 if(text.startsWith('- 未解析到静态交互控件')){exclude(target,'静态控件解析诊断，不表示业务入口缺失；按文案自身说明仅作为证据状态提示。');continue;}
 if(text.startsWith('[入口范围待确认 Q-001]')){
  const raw=text.replace(/^\[入口范围待确认 Q-001\]\s*/u,'');
  const matches=adminAnnotations.filter(x=>x.原文.includes(raw));
  link(target,matches,'未登记后台页批注已保留，但页面入口范围尚待确认；此条仅记录未确认范围。');continue;
 }
 if(text.includes('Q-001')&&target.路径.endsWith('03-管理后台-项目需求清单.md')){link(target,adminAnnotations.filter(x=>/admin-system-(?:parameter|audit)/u.test(x.原文)),'Q-001 入口缺口由当前后台结构化批注对应的未登记页面节点触发。');continue;}
 if(text.includes('REQ-002')||text.includes('SKU分成规则')||text.includes('admin-guild-share-config.html')
   ||(target.路径.endsWith('03-管理后台-项目需求清单.md')&&target.行>=5324&&target.行<=5329)){
  const matches=[...sku,...overview.filter(x=>/分成规则|管理礼物|线下核算|不计算具体分成/u.test(x.原文))];
  link(target,matches,'SKU 规则细节来自已确认 REQ-002；当前页入口是否属于替换版本单独待确认，不重新询问已确认业务口径。');continue;
 }
 if((/幸运礼物|返奖流水|购买流水|净额|流水|返奖|跨端资金一致性/u.test(text)&&/Q-003|净额|分录|流水|冲突|待决策|已知依据|影响：|跨端资金一致性/u.test(text))
   ||(target.路径.endsWith('01-用户主播App-项目需求清单.md')&&target.行>=6640&&target.行<=6645)){
  link(target,[...overview.filter(x=>/幸运礼物|实际消耗/u.test(x.原文)),...lucky],'Q-003 仅待确认可见钱包记账时点、流水笔数和金额；主流程净消耗与主播收益依据仍按概要和批注保留。');continue;
 }
 if(text.startsWith('规则优先级：')||text.startsWith('系统概要文件：')){exclude(target,'派生清单的来源策略/文件索引说明；策略由项目配置与本轮同步规则直接固定，不作为产品业务预期。');continue;}
 throw new Error(`未建立来源或排除依据的目标条款：${target.路径}:${target.行} ${text}`);
}
transfer.目标排除=[...exclusions.values()];
await fs.writeFile(`${dir}/context-transfer.json`,JSON.stringify(transfer,null,2)+'\n');
console.log(JSON.stringify({新增目标来源映射:linked,结构元数据排除:excluded,剩余未闭合目标:0}));
