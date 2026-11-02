import fs from 'node:fs/promises';
import path from 'node:path';
import {extractSourceRules,discoverScenarios,hash} from '../../scripts/evidence-discovery.mjs';
import {designScenario,sourceContract} from '../../scripts/scenario-design.mjs';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';
import {discoverScopeScenarios,designScopeScenario} from '../../scripts/scope-scenario-design.mjs';

const task=process.argv[2]||'work/liveshow-full-261008-001';
const requirementPath='liveshow-proto/MainBasis/统一需求文档.md';
const requirement=await fs.readFile(requirementPath,'utf8');
const modules=readModuleDirectory(requirement);
const pageByPath=new Map(modules.页面.map(page=>[page.页面路径,page]));
const entries=[];
const pages={};
const lines=requirement.split(/\r?\n/u);
let module='',physical='',role='',pageName='';
for(let i=0;i<lines.length;i++){
 const line=lines[i];
 let heading=line.match(/^## ([^/]+\.html) \/ (.+)$/u);
 if(heading){pageName=heading[1];module=heading[2].trim();physical='';role='';continue;}
 const meta=line.match(/^模块：(.+?)；物理页面：(.+?)；执行视角：(.+?)。$/u);
 if(meta){module=meta[1];physical=meta[2];role=meta[3];const directory=pageByPath.get(physical);if(!directory)continue;
  const key=`${physical}::${role}`;
  pages[key]={name:directory.页面名称,module:directory.功能模块,role,object:directory.页面名称,endName:directory.端名,file:physical,preconditions:[],steps:[]};
  continue;
 }
 const annotation=line.match(/^\[当前批注原文\] (.*)$/u);
 if(!annotation||!physical||!role)continue;
 const sourceLine=lines.slice(i+1,Math.min(lines.length,i+4)).find(x=>x.startsWith('来源：'))||'';
 const section=sourceLine.match(/→\s*([^→]+?)\s*→\s*第\s*\d+\s*项/u)?.[1]?.trim()||'条款待识别';
 const text=annotation[1].trim();
 if(/^\|\s*(?:字段\s*\|\s*规则|---)/u.test(text))continue;
 const key=`${physical}::${role}`;
 entries.push({page:key,section,text,position:`MainBasis 统一需求文档.md:${i+1}`,semanticText:text});
}
const document={path:requirementPath,sha256:hash(requirement),priority:1,kind:'requirement',entries};
const raw=extractSourceRules([document],pages);
for(const rule of raw.规则)for(const evidence of rule.来源)evidence.证据类型='MainBasis当前批注';
const library=discoverScopeScenarios(raw,pages);
const ruleById=new Map(raw.规则.map(rule=>[rule.规则标识,rule]));
for(const scene of library.场景){designScenario(scene,pages,ruleById);if(!scene.设计)designScopeScenario(scene,pages);sourceContract(scene,pages);if(scene.设计)scene.设计.功能模块=pages[scene.页面[0]]?.module||scene.设计.功能模块;}
const designed=library.场景.filter(scene=>scene.设计);
const unresolved=raw.规则.filter(rule=>rule.建模状态==='生成待复核');
const byEnd={};
for(const end of ['用户App','公会App','管理后台'])byEnd[end]={pages:Object.values(pages).filter(page=>page.endName===end).length,rules:raw.规则.filter(rule=>rule.页面.some(key=>pages[key]?.endName===end)).length,scenarios:library.场景.filter(scene=>scene.页面.some(key=>pages[key]?.endName===end)).length,designed:designed.filter(scene=>scene.页面.some(key=>pages[key]?.endName===end)).length};
await fs.writeFile(path.join(task,'mainbasis-discovery-preview.json'),JSON.stringify({schemaVersion:'1.0',来源:{路径:requirementPath,SHA256:hash(requirement)},页面:Object.values(pages),规则:raw.规则,证据单元:raw.证据单元,场景库:library,统计:{annotations:entries.length,ruleCount:raw.规则.length,scenarioCount:library.场景.length,designed:designed.length,unresolved:unresolved.length,byEnd}},null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({annotations:entries.length,rules:raw.规则.length,scenarios:library.场景.length,designed:designed.length,unresolved:unresolved.length,byEnd}));
