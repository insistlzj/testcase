import fs from 'node:fs/promises';
import {task,sections,units,formalPath} from './design-current.mjs';
// Read only the current draft bindings; a binding is not a complete semantic coverage claim.
const bindings=JSON.parse(await fs.readFile(`${task}/design-source-bindings.json`,'utf8'));
const bound=new Map();
for(const row of bindings)for(const id of row.来源标识){if(!bound.has(id))bound.set(id,[]);bound.get(id).push(row.规则标识);}
const pages=sections.filter(s=>s.端名).map(s=>({端名:s.端名,功能模块:s.功能模块,页面:s.定位,逐条:s.条款.map(u=>({来源标识:u.标识,行:u.行,原文:u.原文,设计绑定:bound.get(u.标识)||[],状态:bound.has(u.标识)?'已有设计绑定，尚须核对独立结果及剩余分支':'生成待复核'}))}));
await fs.writeFile(`${task}/coverage-progress.json`,JSON.stringify({来源:formalPath,说明:'此进度清单不替代全文覆盖门禁，不把已绑定条款自动声明完整覆盖。全部结果分支须独立复核。',页面:pages,共同规则:units.filter(u=>u.路径===formalPath&&u.行<499).map(u=>({...u,设计绑定:bound.get(u.标识)||[]}))},null,2)+'\n');
console.log(pages.reduce((a,p)=>{a[p.端名]??={视图:0,全部来源条款:0,已有设计绑定:0};a[p.端名].视图++;a[p.端名].全部来源条款+=p.逐条.length;a[p.端名].已有设计绑定+=p.逐条.filter(r=>r.设计绑定.length).length;return a;},{}));
