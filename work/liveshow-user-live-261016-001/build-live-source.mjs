import fs from 'node:fs/promises';
import {extractSourceRules,hash} from '../../scripts/evidence-discovery.mjs';
import {discoverScopeScenarios} from '../../scripts/scope-scenario-design.mjs';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';
const b='work/liveshow-user-live-261016-001',d=b+'/user',formal='liveshow-proto/MainBasis/统一需求文档.md';
const text=await fs.readFile(formal,'utf8'),lines=text.split('\n'),pages={},entries=[];
for(const line of lines)if(line.startsWith('{"页面标识":')){const {页面标识,...page}=JSON.parse(line);pages[页面标识]={...page,endName:'用户App'};}
let section='',page=null;
for(let i=0;i<lines.length;i++){
 const line=lines[i];
 if(/^### .+\.html$/u.test(line)){page=line.slice(4);continue;}
 if(/^### /u.test(line)){page=null;continue;}
 if(!page||!pages[page]||!line.trim())continue;
 section=line.startsWith('|')?'字段':line.includes('->')?'交互':'业务规则';
 entries.push({page,section,text:line,position:`第${i+1}行 / ${page}`});
}
const document={path:formal,sha256:hash(text),priority:2,kind:'annotation',entries};
const extraction=extractSourceRules([document],pages);
for(const r of extraction.规则)for(const e of r.来源)e.证据类型='MainBasis当前批注';
const library=discoverScopeScenarios(extraction,pages);
const directory=readModuleDirectory(text);
for(const page of Object.values(pages)){page.module=directory.页面.find(p=>p.端名==='用户App'&&p.页面路径===page.file)?.功能模块;if(!page.module)throw Error('页面模块未映射：'+page.file);}
const write=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
await write('mainbasis-page-index.json',{页面:pages});await write('source-rule-extraction.json',extraction);await write('source-scenario-discovery.json',library);
console.log(JSON.stringify({当前页面:Object.keys(pages).length,当前条款:entries.length,来源规则:extraction.规则.length,来源场景:library.场景.length,模块:[...new Set(Object.values(pages).map(p=>p.module))]}));
