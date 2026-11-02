import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';
import {reviewHash} from '../../scripts/requirement-traceability.mjs';

const task='work/liveshow-full-261008-001';
const formalPath='liveshow-proto/MainBasis/统一需求文档.md';
const riskPath='liveshow-proto/MainBasis/需求待确认清单.md';
const formal=await fs.readFile(formalPath,'utf8');
const directory=readModuleDirectory(formal);
const pageByPath=new Map(directory.页面.map(page=>[page.页面路径,page]));
const formalLines=formal.split(/\r?\n/u);
const lineContext=new Map();let section='meta',currentPage=null;
function endFromPath(file){return file.includes('/pages/user/')?'用户App':file.includes('/pages/guild/')?'公会App':file.includes('/pages/admin/')?'管理后台':'';}
for(let i=0;i<formalLines.length;i++){
 const line=formalLines[i];
 if(line.startsWith('## 系统概要')){section='shared';currentPage=null;}
 else if(line.startsWith('## 用户 App /')){section='用户App';currentPage=null;}
 else if(line.startsWith('## 公会 App')){section='公会App';currentPage=null;}
 else if(line.startsWith('## 管理后台')){section='管理后台';currentPage=null;}
 else if(line.startsWith('## 原型页面目录')||line.startsWith('## 实现偏差')){section='meta';currentPage=null;}
 const heading=line.match(/^## ([^/]+\.html) \/ (.+)$/u);if(heading)currentPage={name:heading[1],module:heading[2].trim(),end:section};
 const meta=line.match(/^模块：(.+?)；物理页面：(.+?)；执行视角：(.+?)。$/u);if(meta){const page=pageByPath.get(meta[2]);currentPage={name:page?.页面名称||meta[2],module:meta[1],role:meta[3],file:meta[2],end:endFromPath(meta[2])};}
 lineContext.set(i+1,{section,currentPage});
}
const questions={Q001:'后台系统参数与审计页面范围',Q002:'已确认 SKU 分成规则的当前页面入口',Q003:'幸运礼物钱包流水时点与分录',Q004:'公会端主播详情粉丝数数据口径'};
const questionModules={用户App:{Q003:'直播、钱包与账单'},公会App:{Q004:'数据与收益'},管理后台:{Q001:'系统配置',Q002:'礼物道具、财务分成',Q003:'数据分析、财务分成'}};
const riskLines=(await fs.readFile(riskPath,'utf8')).split(/\r?\n/u);let active='';const riskQuestions=new Map();
for(let i=0;i<riskLines.length;i++){const match=riskLines[i].match(/^## (Q-00[1-4])/u);if(match)active=match[1].replace('-','');if(active)riskQuestions.set(i+1,active);}
const sha=value=>crypto.createHash('sha256').update(value).digest('hex');
for(const end of ['user','guild','admin']){
 const name={user:'用户App',guild:'公会App',admin:'管理后台'}[end],dir=`${task}/${end}`,file=`${dir}/requirement-coverage.json`;
 const coverage=JSON.parse(await fs.readFile(file,'utf8'));
 const units=JSON.parse(await fs.readFile(`${dir}/requirement-units.json`,'utf8'));
 const unitById=new Map(units.map(unit=>[unit.标识,unit]));
 for(const row of coverage.逐项){
  const unit=unitById.get(row.来源标识),unitPath=unit?.路径;
  if(unitPath===formalPath){
   const ctx=lineContext.get(unit.行);
   if(ctx?.currentPage?.file&&ctx.currentPage.end===name){row.功能模块=ctx.currentPage.module;row.功能结构=`${ctx.currentPage.name}（${ctx.currentPage.role||'当前'}视角）`;}
   else if(ctx?.section==='shared'&&row.状态!=='不适用'){row.功能模块='待映射';row.功能结构='待映射';}
  }else if(unitPath===riskPath){
   const q=riskQuestions.get(unit.行),id=q?.replace('Q-','Q');
   if(id&&questionModules[name]?.[id]){row.功能模块=questionModules[name][id];row.功能结构=questions[id];}
   else if(row.状态==='不适用'){row.功能模块='不适用';row.功能结构='其他端风险';}
  }
 }
 coverage.语义复核.内容SHA256=reviewHash(coverage);
 const text=JSON.stringify(coverage,null,2)+'\n';await fs.writeFile(file,text);
 const manifestPath=`${dir}/generation-input-manifest.json`,manifest=JSON.parse(await fs.readFile(manifestPath,'utf8'));
 manifest.输入文件.find(item=>item.路径===file)['SHA-256']=sha(text);
 await fs.writeFile(manifestPath,JSON.stringify(manifest,null,2)+'\n');
}
