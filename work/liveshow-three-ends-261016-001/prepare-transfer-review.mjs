import fs from 'node:fs/promises';
const base='work/liveshow-three-ends-261016-001/basis';
const units=JSON.parse(await fs.readFile(base+'/context-units.json'));
const r=JSON.parse(await fs.readFile(base+'/context-transfer.json'));
const rows=new Map(r.逐项.map(x=>[x.来源标识,x]));
const sourceByLine=new Map(units.来源.map(x=>[`${x.路径}:${x.行}`,x]));
const targets=units.目标;
for(const slug of ['user','guild','admin']){
 const elements=JSON.parse(await fs.readFile(`${base}/current-${slug}/page-elements.json`));
 for(const el of elements){
 const matchedTargets=targets.filter(t=>t.原文.includes(`；${el.文件}:${el.行号}；定位=${el.定位}`));
 const source=sourceByLine.get(`${el.文件}:${el.行号}`);
 if(!matchedTargets.length||!source)continue;
 const row=rows.get(source.标识);row.去向='已同步';row.说明='当前实际 HTML 控件的名称、类型、定位与行号已登记为入口证据；不将演示执行结果或 Mock 值提升为业务规则。';row.目标标识=[...new Set([...row.目标标识,...matchedTargets.map(t=>t.标识)])];
 }
}
for(const t of targets.filter(t=>t.原文.startsWith('{"端名":'))){const meta=JSON.parse(t.原文),s=units.来源.find(s=>s.路径.endsWith('/prototype/index.html')&&s.原文.includes(meta.页面路径.split('/').at(-1)));if(!s)continue;const row=rows.get(s.标识);row.去向='已同步';row.说明='页面路径和本端模块来自当前查看器目录；视图和角色为当前页面映射草稿，后续仍须按实际入口复核，不自动证明可执行权限。';row.目标标识=[...new Set([...row.目标标识,t.标识])];}
const reached=new Set(r.逐项.flatMap(x=>x.目标标识));
r.目标排除=targets.filter(t=>!reached.has(t.标识)&&(/^#{1,6} |^来源：|^<!--|^来源路径：|^来源 SHA-256：|^本节只定义|^\| 页面名称 \||^\| ---/u.test(t.原文)||t.路径.endsWith('/原型页面目录结构.md'))).map(t=>({标识:t.标识,说明:t.路径.endsWith('/原型页面目录结构.md')?'当前 index.html 机械生成的模块/页面目录，已由专用目录工具核对；属于结构元数据，不独立定义业务结果。':'当前派生文档标题、章节、来源定位或入口说明；不独立定义业务结果。'}));
// Preserve undecided source disposition. A successful decoder is not semantic approval.
r.语义复核={说明:'',内容SHA256:''};
await fs.writeFile(base+'/context-transfer.json',JSON.stringify(r,null,2)+'\n');
const unresolvedTargets=targets.filter(t=>!reached.has(t.标识)&&!r.目标排除.some(x=>x.标识===t.标识));
await fs.writeFile(base+'/unresolved-context-targets.json',JSON.stringify(unresolvedTargets,null,2)+'\n');
const pending=units.来源.filter(x=>rows.get(x.标识).去向==='未处理');
const counts=Object.entries(pending.reduce((a,s)=>(a[s.路径]=(a[s.路径]||0)+1,a),{})).map(([路径,数量])=>({路径,数量}));
await fs.writeFile(base+'/context-transfer-pending.json',JSON.stringify({来源未处理数:pending.length,目标未触达数:unresolvedTargets.length,按文件:counts},null,2)+'\n');
console.log(JSON.stringify({入口与控件绑定后待解释目标:unresolvedTargets.length,已绑定来源:r.逐项.filter(x=>x.去向==='已同步').length,剩余来源:pending.length}));
