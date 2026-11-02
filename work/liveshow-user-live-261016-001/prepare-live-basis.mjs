import fs from 'node:fs/promises';
import {fingerprint,reviewHash} from '../../scripts/requirement-traceability.mjs';
const b='work/liveshow-user-live-261016-001',d=b+'/basis',p='liveshow-proto';
const read=async file=>JSON.parse(await fs.readFile(file,'utf8'));
const save=async(file,value)=>fs.writeFile(file,JSON.stringify(value,null,2)+'\n');
const units=await read(d+'/context-units.json'),report=await read(d+'/context-transfer.json');
const targets=new Map();
for(const u of units.目标){const key=u.原文.trim();if(!targets.has(key))targets.set(key,[]);targets.get(key).push(u.标识);}
const byId=new Map(units.来源.map(u=>[u.标识,u]));
for(const row of report.逐项){
 const u=byId.get(row.来源标识);let text=u.原文.trim();
 if(/annotations\/(?:user|guild|admin)\.js$/u.test(u.路径)&&/^"/u.test(text)){
  try{text=JSON.parse(text.replace(/,$/u,''));}catch{}
 }
 const matches=targets.get(text);
 if(matches){row.去向='已同步';row.目标标识=matches;row.说明='原文逐字回读定位到当前context；此映射只证明内容传递，不等同于测试设计或覆盖通过。';}
 else if(u.路径.startsWith('同步前:')){
  row.去向='已替代';row.说明='同步前派生版本仅用于差异核对；本轮直播条款以当前批注补充与系统概要为准。未同步变化的其他模块在当前context保留，不从旧版本新增规则。';
 }else{
  row.去向='不适用';row.说明=u.二进制?'素材或二进制资源不作为本轮业务规则来源；当前任务不做视觉用例。':u.路径.includes('/context/')?'标题、空表结构或不在本轮用户直播流程的补充条款，不单独创建本轮规则。':u.路径.includes('/annotations/')?'批注对象包装、其他模块或其他端条款；当前直播批注已按完整页面段传递，本轮不生成其他端。':'原型页面代码、样式、演示数据或项目元数据；不直接将代码行当成已确认业务预期，当前直播入口和业务规则由原型批注及概要另行绑定。';
 }
}
const reached=new Set(report.逐项.flatMap(r=>r.目标标识));
report.目标排除=units.目标.filter(u=>!reached.has(u.标识)).map(u=>({标识:u.标识,说明:u.路径.endsWith('/01-用户主播App-项目需求清单.md')&&u.行>224?'本轮从当前批注同步的直播来源、定位信息和优先级判断；属于来源承接元数据，不据此单独生成业务断言。':'context文档结构或旧派生内容暂留；正式MainBasis只采用当前概要及本轮直播核对后的条款，其他模块不作本轮生成依据。'}));
// Do not approve this ledger automatically: keep the exact mapping and exclusion decisions reviewable.
report.语义复核={说明:'本轮范围仅用户端直播流程。逐字映射与实现代码排除已记录；页面批注覆盖、旧派生替代和本轮适用性还需逐类人工核对后才能签署。',内容SHA256:''};
await save(d+'/context-transfer.json',report);
const summary=await fs.readFile(p+'/context/系统概要 .md','utf8');
const app=await fs.readFile(p+'/context/01-用户主播App-项目需求清单.md','utf8');
const related=await Promise.all(['社交关系规则补充.md','消息通知规则.md'].map(async n=>[n,await fs.readFile(p+'/context/'+n,'utf8')]));
await fs.mkdir(p+'/MainBasis',{recursive:true});
let formal='# 统一需求文档\n\n本轮范围：用户App直播流程。其他端仅作为关联来源，不生成其他端用例。系统概要优先于当前原型批注；页面入口和查看角色由当前原型定位。本文件为本轮需求整理草稿，须完成逐项核对与seal后才能用于生成。\n\n## 系统概要规则\n\n'+summary+'\n\n## 用户App直播当前批注与入口\n\n'+app.slice(app.indexOf('## 本轮直播模块原型核对补充'));
for(const [name,text]of related)formal+='\n\n## 关联补充：'+name+'\n\n'+text;
await fs.writeFile(p+'/MainBasis/统一需求文档.md',formal);
await fs.writeFile(p+'/MainBasis/需求待确认清单.md','# 需求待确认清单\n\n本轮仍在扫描和需求传递复核阶段，尚未完成GAP-01，不能据此声明没有业务待确认。生成设计未完成项保留在本次覆盖记录，不写成产品待决策问题。\n');
console.log(JSON.stringify({来源单元:units.来源.length,目标单元:units.目标.length,原文映射:report.逐项.filter(r=>r.去向==='已同步').length,目标待复核:report.目标排除.length,语义签署:'未签署，继续复核'}));
