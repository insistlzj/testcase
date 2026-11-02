import fs from 'node:fs/promises';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {reviewHash} from '../../scripts/requirement-traceability.mjs';

const task=process.env.ADMIN_TASK_DIR||'work/liveshow-three-ends-261016-001/admin-fresh-261029-001';
const read=async name=>JSON.parse(await fs.readFile(`${task}/${name}.json`));
const write=async(name,value)=>fs.writeFile(`${task}/${name}.json`,JSON.stringify(value,null,2)+'\n');
const units=await read('requirement-units'),coverage=await read('requirement-coverage'),index=await read('mainbasis-page-index');
const formal='liveshow-proto/MainBasis/统一需求文档.md';
const lines=(await fs.readFile(formal,'utf8')).split('\n');
const pages=new Map(Object.entries(index.页面));
const byLine=new Map(units.filter(u=>u.路径===formal).map(u=>[u.行,u]));
let currentPage='',count={总览:0,页面用途:0,目录:0,跨端范围:0};
const resolvedQuestion='Q-0001';
const riskText=await fs.readFile('liveshow-proto/MainBasis/需求待确认清单.md','utf8');
if(!riskText.includes('## Q-0001 道具类型枚举来源冲突（已确认）')||!riskText.includes('- 当前去向：已确认，产品结论A'))throw Error('道具类型已确认结论变化，须重新核对');
let resolved=0;
for(const unit of units.filter(u=>u.路径.endsWith('/需求待确认清单.md'))){
 const row=coverage.逐项.find(r=>r.来源标识===unit.标识);
 if(row.问题编号!==resolvedQuestion||row.状态!=='待确认')continue;
 const reason='Q-0001已由用户确认仅三类道具；本行为已关闭问题的追溯说明，不是未决业务规则，当前正式类型规则在统一需求文档中独立覆盖。';
 Object.assign(row,{状态:'不适用',说明:reason,不适用依据:{来源片段:unit.原文,原因:reason}});
 delete row.问题编号;delete row.缺失复核;
 resolved++;
}
const otherEndOnly=new Set([
  113,115,117,119,123,124,128,134,136,144,146,169,170,171,172,
  188,190,198,199,221,222,223,227,229,258,260,262,
  272,273,274,275,277,279,281,289,290,291,292,295,
  303,304,306,312,314,318,319,320,321,322,323,325,
  392,394,416,435,443,453,507,509,511,513,515,548,549,553,554,555,
 ]);
for(let i=0;i<lines.length;i++){
 const line=lines[i];
 if(/^## (?:views\/)?[^\s]+\.html$/u.test(line))currentPage=line.slice(3);
 if(/^## 当前页面与入口定位$/u.test(line))currentPage='';
 const unit=byLine.get(i+1);if(!unit)continue;
 const row=coverage.逐项.find(r=>r.来源标识===unit.标识);
 if(row.状态!=='未覆盖'||row.分支.length)continue;
 let reason='',kind='';
 if(i+1>=21&&i+1<=97){
  if((i+1>=21&&i+1<=24)||(i+1>=48&&i+1<=97&&line.startsWith('|'))){
   reason='系统概要的角色或功能范围索引，不单独规定一次后台操作的条件与结果；后台详细页面条款及跨端结果仍逐项核对。';kind='总览';
  }else if([28,30,36].includes(i+1)){
   reason='本行描述其他端的语言或应用商店上架范围，后台没有对应执行或观察入口。';kind='总览';
  }
 }
 if(!reason&&currentPage&&pages.has(currentPage)&&/^平台管理员/u.test(line)){
  const next=lines.slice(i+1,i+45),detail=next.some(x=>/^\|[^|]+\|/u.test(x))&&next.some(x=>/^\d+\. /u.test(x));
  if(detail){reason=`本行说明${pages.get(currentPage).name}页面用途；该页字段、校验和操作结果在随后独立批注中逐条保留，不以页面用途行重复计用例。`;kind='页面用途';}
 }
 if(!reason&&i+1>=10481&&i+1<=10558){
  const match=line.match(/^\|\s*([^|]+?)\s*\|\s*`(pages\/admin\/[^`]+\.html)`\s*\|/u);
  if(match&&[...pages.values()].some(p=>p.file.endsWith('/'+match[2]))){
   reason='当前页面与入口定位表仅核对页面名称、模块和路径；具体业务字段及操作在该页面批注和系统概要中独立覆盖。';kind='目录';
  }
 }
 if(!reason&&otherEndOnly.has(i+1)){
  reason='本行定义用户端或公会端执行的动作与直接结果，当前管理后台没有对应操作入口；可能关联的后台记录、配置或报表仍按后台自身详细条款独立核对。';kind='跨端范围';
 }
 if(!reason)continue;
 Object.assign(row,{状态:'不适用',说明:reason,不适用依据:{来源片段:unit.原文,原因:reason}});
 count[kind]++;
}
coverage.语义复核={说明:'逐条核对概要范围索引、页面用途和目录入口；业务结果条款未随结构行核销。',内容SHA256:reviewHash(coverage)};
await write('requirement-coverage',coverage);
const manifest=await read('generation-input-manifest');
for(const p of [task+'/requirement-coverage.json','work/liveshow-three-ends-261016-001/review-admin-structural-sources.mjs']){
 const tool=p.endsWith('.mjs'),entry={路径:p,内容类型:tool?'执行工具':'需求覆盖清单',角色:tool?'执行工具':'本次派生产物',允许定义业务规则:false,'SHA-256':hash(await fs.readFile(p))};
 const at=manifest.输入文件.findIndex(e=>e.路径===p);if(at<0)manifest.输入文件.push(entry);else manifest.输入文件[at]=entry;
}
await write('generation-input-manifest',manifest);
console.log(JSON.stringify({...count,已确认问题追溯:resolved}));
