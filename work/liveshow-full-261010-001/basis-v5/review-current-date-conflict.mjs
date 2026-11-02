import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';

const dir=import.meta.dirname,root=path.resolve(dir,'../../..');
const read=async p=>fs.readFile(path.join(root,p),'utf8');
const start=JSON.parse(await fs.readFile(path.join(dir,'mainbasis-start.json'),'utf8'));
const previous=JSON.parse(await read('work/liveshow-full-261010-001/basis-v4/mainbasis-baseline.json'));
const compatible=new Map(previous.上游.map(f=>[f.路径,f['SHA-256']]));
const inventory=[],hits=[];
const queries=['可取消截止时间','MM/DD','dd/mm/yyyy','截止时间','冷静期','cancelDeletion','deletionDeadline'];
for(const f of start.上游){
  const data=await fs.readFile(path.join(root,f.路径)),stat=await fs.stat(path.join(root,f.路径));
  assert.equal(fingerprint(data),f['SHA-256'],f.路径+' changed after start');
  assert.equal(compatible.get(f.路径),f['SHA-256'],f.路径+' requires expanded source review');
  inventory.push({...f,大小:data.length,修改时间:stat.mtime.toISOString()});
  if(/\.(md|txt|json|js|html)$/iu.test(f.路径)&&!f.路径.includes('/workspace/')&&!f.路径.includes('/reports/')){
    const lines=data.toString('utf8').split(/\r?\n/);
    for(let i=0;i<lines.length;i++)if(queries.some(q=>lines[i].includes(q)))hits.push({路径:f.路径,SHA256:f['SHA-256'],行:i+1,原文:lines[i],上下文:lines.slice(Math.max(0,i-3),i+4).join('\n')});
  }
}
const annotation='liveshow-proto/prototype/annotations/user.js',description='liveshow-proto/prototype/Luma Live-原型说明.md';
assert.ok(hits.some(h=>h.路径===annotation&&h.原文.includes('格式为 MM/DD HH:mm')));
assert.ok(hits.some(h=>h.路径===description&&h.行===7&&h.原文.includes('统一为 `dd/mm/yyyy HH.mm`')));
const gap={问题编号:'Q-009',检索对象:{业务对象:'注销申请及冷静期截止时间',执行角色:'申请注销的账号',来源状态:'七日冷静期内',动作:'再次进入或登录App',观察位置:'登录与注册页的注销冷静期弹窗',已有确定规则:'截止时间为提交时间加七日',缺少决定:'该字段是否属于统一日期时间格式的例外'},检索词:queries,已查文件:inventory.map(f=>({路径:f.路径,SHA256:f['SHA-256']})),命中位置:hits,采用结论:'当前原型说明第7行与当前user批注第2590行同时明确不同格式，未提供例外或替代关系；系统概要未指定该字段格式。原型页面及公共格式化实现只能证明当前展示行为，不能单独裁决业务格式。保留七日时点、取消和数据保留规则，只隔离截止时间的确定显示格式。',未采用原因:'没有明确适用版本或例外授权；不以文件新旧、具体规则优先推断、Mock日期或当前格式化实现代替产品决定。',状态:'局部待确认',影响范围:['用户App注销冷静期截止时间显示','统一日期时间格式对该字段的适用性'],复核边界:'本批同源材料重新读取并核对哈希；同批其他已核对来源资格和传递记录仅在哈希完全一致时复用。没有读取历史用例或其他批次语义。'};
const file='liveshow-proto/context/01-用户主播App-项目需求清单.md',before=await read(file);
const raw='[当前批注原文] | 可取消截止时间 | 注销申请提交时间加七日，格式为 MM/DD HH:mm。 |';
assert.equal(before.split(raw).length,2);
assert.ok(!before.includes('[Q-009]'));
const question='- [Q-009] 注销冷静期可取消截止时间：当前 user.js 批注要求 MM/DD HH:mm，原型说明第7行要求用户App带日期时间字段统一为 dd/mm/yyyy HH.mm；均未说明例外、废止或替代关系。待决定该字段采用哪种显示格式；提交时间加七日、冷静期保留与取消恢复规则不受影响。';
const after=before.replace(raw,raw.replace('[当前批注原文]','[需求待确认 Q-009]')).replace('\n## 跨页面日期显示口径\n','\n'+question+'\n\n## 跨页面日期显示口径\n');
await fs.writeFile(path.join(dir,'date-format-source-review.json'),JSON.stringify(gap,null,2)+'\n',{flag:'wx'});
await fs.writeFile(path.join(dir,'01-用户主播App-项目需求清单.md.before-date-review.md'),before,{flag:'wx'});
await fs.writeFile(path.join(root,file),after);
const change={路径:file,修改前SHA256:fingerprint(before),修改后SHA256:fingerprint(after),完整回退:'work/liveshow-full-261010-001/basis-v5/01-用户主播App-项目需求清单.md.before-date-review.md'};
await fs.writeFile(path.join(dir,'date-format-context-change.json'),JSON.stringify(change,null,2)+'\n',{flag:'wx'});
await fs.appendFile(path.join(root,'需求清单变更日志.md'),'\n## RSL-0061｜2026-10-14｜本批返回需求阶段复核注销日期格式\n\n- 当前上游逐文件回读哈希与本批已核对来源一致；新发现 user.js 第2590行与原型说明第7行格式冲突，未找到例外/替代授权。七日时点及其他注销行为保留，不用实现展示值决定业务预期。\n- 标记原字段格式为需求待确认 Q-009，保留完整原文和来源，新增一个格式适用性决定；不删除注销功能、不冒充用户已确认。\n- '+JSON.stringify(change)+'\n- 复核证据：work/liveshow-full-261010-001/basis-v5/date-format-source-review.json；尚须context实际回读、两文档联合发布、受影响设计重建。\n');
console.log(JSON.stringify({已复核文件:inventory.length,命中:hits.length,局部待确认:'Q-009',变更:change}));
