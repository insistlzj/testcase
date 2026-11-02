import fs from 'node:fs/promises';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-three-ends-261016-001/basis',project='liveshow-proto';
const checkpoint=JSON.parse(await fs.readFile(base+'/context-checkpoint.json'));
const formal=project+'/MainBasis/统一需求文档.md',risk=project+'/MainBasis/需求待确认清单.md';
await fs.mkdir(base+'/mainbasis-before',{recursive:true});
for(const file of [formal,risk])await fs.copyFile(file,base+'/mainbasis-before/'+file.split('/').at(-1));
const context=checkpoint.context;const order=[...context].sort((a,b)=>a.路径.includes('系统概要')?-1:b.路径.includes('系统概要')?1:a.路径.localeCompare(b.路径,'zh-CN'));
let text='# Luma Live 统一需求文档\n\n本版从当前已回读并完成来源去向核对的全部 context 重建，范围为三端全部模块。系统概要优先，原型与批注补充；实现、Mock及演示反馈不单独证明已确认业务预期。当前文本传递不代表测试执行或完整覆盖。\n\ncontext checkpoint：'+base+'/context-checkpoint.json\n';
for(const record of order){const body=await fs.readFile(record.路径,'utf8');if(fingerprint(body)!==record['SHA-256'])throw Error('context发生变化 '+record.路径);text+='\n## 当前来源：'+record.路径+'\n\n来源：'+record.路径+'\n\n'+body+'\n';}
await fs.writeFile(formal,text);
const q={编号:'Q-0001',标题:'道具类型枚举来源冲突',影响端:['用户App','管理后台'],已知依据:'当前管理后台道具批注明确仅支持勋章、气泡、头像框，用户端批注也给出三个分类；同一当前原型说明的后台页面表仍写6类道具Tab。系统概要只举例道具类型，没有确定类型总数。',待决策问题:'正式道具类型采用三个固定类型，还是六类？若为六类，需要补充另外三类名称及用户端获取、展示、佩戴入口。',已查范围:['当前系统概要3.5.4','当前用户端我的装扮/商城批注','当前后台道具列表/详情批注','当前原型说明后台页面表','当前后台道具列表/详情HTML固定类型数组','当前用户端装扮HTML分类按钮','其他端及公共Mock关联检索'],影响:'仅隔离类型总数、另外三类类型及其入口断言；各已明确类型的购买、有效期及佩戴规则继续逐条设计。'};
const riskText='# Luma Live 需求待确认清单\n\n来源：当前 context 对照和当前来源冲突复核。只记录真实业务决定缺口；尚未完成的解析、分支和执行设计留在覆盖记录，不混入业务问题。\n\n## '+q.编号+' '+q.标题+'\n\n- 影响端：'+q.影响端.join('、')+'\n- 已知依据：'+q.已知依据+'\n- 待决策问题：'+q.待决策问题+'\n- 已查范围：'+q.已查范围.join('；')+'\n- 影响范围：'+q.影响+'\n- 当前去向：局部隔离冲突枚举，不阻断其他确定规则。\n';
await fs.writeFile(risk,riskText);
await fs.writeFile(base+'/current-gap-review.json',JSON.stringify({规则缺失复核:[q],说明:'来源冲突无法仅按文件日期或当前实现选择；并非因自动设计器不支持创建问题。'},null,2)+'\n');
await fs.appendFile('需求清单变更日志.md',`\nSYNC-0071 MainBasis重建：三端全部context正文逐字承接，并保留当前类型枚举冲突Q-0001。旧MainBasis原文保存于 ${base}/mainbasis-before/；回退须重跑受控同步，不能只改latest指针。\n`);
console.log(JSON.stringify({正式需求SHA256:fingerprint(text),风险清单SHA256:fingerprint(riskText),当前业务问题:q.编号,context文件数:context.length}));
