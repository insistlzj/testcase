import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const project='liveshow-proto';
const sourceFiles=[
 'context/系统概要 .md',
 'context/01-用户主播App-项目需求清单.md',
 'context/02-公会App-项目需求清单.md',
 'context/03-管理后台-项目需求清单.md',
 'context/原型页面目录结构.md',
];
const read=async file=>fs.readFile(path.join(project,file),'utf8');
const digest=value=>crypto.createHash('sha256').update(value).digest('hex');
const docs=Object.fromEntries(await Promise.all(sourceFiles.map(async file=>[file,await read(file)])));
const withoutRisk=text=>text.replace(/\n## 业务待确认风险\n[\s\S]*$/u,'').trim();
const riskHeading='## 业务待确认风险';
const userRisk=docs['context/01-用户主播App-项目需求清单.md'].split(riskHeading).at(-1).trim();
if(!userRisk.includes('净额结算')||!userRisk.includes('待决策问题'))throw new Error('用户端 Q-003 风险材料不完整');
const hashes=sourceFiles.map(file=>`| \`${project}/${file}\` | ${digest(docs[file])} |`).join('\n');
const header=`# Luma Live 统一需求文档\n\n> 本基线仅由当前系统概要、当前三端 context 和当前 prototype 页面目录汇总。不得读取历史用例或旧 MainBasis 补充业务规则。\n\n## 来源版本\n\n| 来源文件 | SHA-256 |\n| --- | --- |\n${hashes}\n\n`;
const requirement=header+[
 '## 系统概要（跨端业务规则）\n\n'+docs['context/系统概要 .md'].trim(),
 '## 用户 App / 主播端需求\n\n'+withoutRisk(docs['context/01-用户主播App-项目需求清单.md']),
 '## 公会 App 需求\n\n'+withoutRisk(docs['context/02-公会App-项目需求清单.md']),
 '## 管理后台需求\n\n'+withoutRisk(docs['context/03-管理后台-项目需求清单.md']),
 '## 原型页面目录\n\n'+docs['context/原型页面目录结构.md'].trim(),
 '\n## 实现偏差说明\n\n原型实现与业务规则不一致时，以系统概要和当前 context 为准。当前已识别的实现偏差见本轮任务 `basis/implementation-review-draft.md`；该记录用于避免把实现误写成预期，不是新增业务规则。',
].join('\n\n');
const questions=`# 需求待确认清单\n\n> 本清单只保留当前证据不能确定的产品决定。确认前不得把候选方案写成正式预期；与问题无关的已确认场景继续生成。\n\n## Q-001 后台系统参数与审计页面范围\n\n- 已知：系统概要确认平台承担参数配置和审计职责；当前批注含系统参数、参数详情、审计记录、审计详情四个页面。四个 HTML 存在，但未登记在当前查看器页面树或后台导航。\n- 未知：上述四页是否属于本次替换原型的可交付范围，以及正式入口。\n- 待决策：本期是否保留四个页面？若保留，请将真实入口登记到当前后台导航/查看器；若不保留，请确认适用版本或废弃范围。\n- 影响：仅管理后台上述页面与导航测试；其他后台模块不受阻断。\n- 来源：\`${project}/context/系统概要 .md\`；\`${project}/context/03-管理后台-项目需求清单.md\` 中 Q-001；\`${project}/prototype/annotations/admin.js\`。\n\n## Q-002 已确认 SKU 分成规则的当前页面入口\n\n- 已确认：创建主播/公会/平台三方比例规则；比例合计 100%，单项非负；保存后生效，编辑日期由系统记录；每个礼物 SKU 绑定一条规则并校验绑定数量。具体分成金额仍由财务线下核算。\n- 当前差异：替换后的查看器未登记规则配置页，原文件 `admin-guild-share-config.html` 不存在。\n- 待决策：已确认的规则配置是否仍在本期范围？若保留，请提供当前后台页面/入口及保存后的可观察结果；若移出本期，请确认适用版本。此问题不重新询问已确认的三方比例和 SKU 绑定规则。\n- 影响：管理后台商品分成配置入口；线下核算、结果上传及其他后台页面可独立测试。\n- 来源：\`${project}/workspace/2026-08/REQ-002-商品SKU分成规则/需求梳理-商品SKU分成规则.md\`；\`${project}/context/03-管理后台-项目需求清单.md\`。\n\n## Q-003 幸运礼物钱包流水时点与分录\n\n${userRisk}\n\n- 来源：\`${project}/context/系统概要 .md\` 第 3.5.3 节；\`${project}/context/01-用户主播App-项目需求清单.md\` 幸运礼物及钱包明细批注。\n`;
const root=path.join(project,'MainBasis');
await fs.mkdir(root,{recursive:true});
for(const [file,content] of [['统一需求文档.md',requirement],['需求待确认清单.md',questions]]){
 await fs.writeFile(path.join(root,file),content.trim()+'\n',{flag:'wx'});
}
console.log(JSON.stringify({创建文件:['统一需求文档.md','需求待确认清单.md'],来源:sourceFiles.map(file=>({路径:`${project}/${file}`,SHA256:digest(docs[file])}))}));
