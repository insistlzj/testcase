import fs from 'node:fs/promises';
import {readAnnotations,hash} from '../../scripts/evidence-discovery.mjs';
const base='work/liveshow-three-ends-261016-001', project='liveshow-proto';
const policy=JSON.parse(await fs.readFile(project+'/需求来源策略.json'));
const changes=[];
for(const [i,slug,label] of [[0,'user','用户/主播App'],[1,'guild','公会App'],[2,'admin','管理后台']]){
const source=`${project}/prototype/annotations/${slug}.js`,raw=await fs.readFile(source,'utf8'),ann=readAnnotations(raw),target=project+'/'+policy.派生需求清单[i],before=await fs.readFile(target,'utf8');
await fs.writeFile(`${base}/basis/${slug}-context-before.md`,before,{flag:'wx'});
let after=`# ${label}当前原型需求清单\n\n来源：当前原型结构化批注。系统概要优先，以下逐字保留批注条件与结果；页面键及章节只提供定位。代码和 Mock 展示不代表后台业务已执行。\n`;
for(const [page,data] of Object.entries(ann)){
after+=`\n## ${page}\n\n来源：${source} / ${page}\n`;
for(const section of data.sections||[]){after+=`\n### ${section.t}\n\n`;for(const line of section.d||[])after+=line+'\n';}}
await fs.writeFile(target,after);
changes.push({路径:target,修改前SHA256:hash(before),修改后SHA256:hash(after),来源:source,来源SHA256:hash(raw),修改前原文:before,修改后原文:after,状态:'当前批注已逐字转存，旧派生条目替代关系及公共规则冲突待逐项核对；尚未通过同步门禁'});
}
await fs.writeFile(base+'/basis/context-rebuild.json',JSON.stringify(changes,null,2)+'\n');
const log='需求清单变更日志.md',previous=await fs.readFile(log,'utf8'),numbers=[...previous.matchAll(/(?:DCL|RSL|REQSYNC|SYNC)-(\d+)/g)].map(x=>Number(x[1]));
const id='SYNC-'+String(Math.max(0,...numbers)+1).padStart(4,'0');
await fs.appendFile(log,`\n\n## ${id} 三端全新生成：当前批注派生清单重建（待逐项同步复核）\n\n- 用户依据：清除旧数据，重新生成三端测试用例；从断点处继续。\n- 范围：${changes.map(x=>x.路径).join('、')}。\n- 直接依据：当前三端 annotations；正文逐字保留章节和规则，不从历史用例取材。\n- 状态：仅完成转存，未宣告语义同步通过；系统概要优先及原有条目去向继续在本轮 context-transfer 核对。\n- 完整修改前后原文及哈希：${base}/basis/context-rebuild.json。\n- 回退：从该 JSON 的修改前原文恢复对应路径，重新执行当前批次需求检查；不得沿用失效需求基线。\n`);
await fs.writeFile(base+'/basis/context-change-log.json',JSON.stringify({编号:id,路径:log},null,2)+'\n');
console.log(JSON.stringify({日志编号:id,更新:changes.map(x=>({路径:x.路径,前:x.修改前SHA256,后:x.修改后SHA256}))}));
