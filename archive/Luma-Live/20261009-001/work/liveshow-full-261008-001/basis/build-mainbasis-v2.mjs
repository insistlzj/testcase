import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const project='liveshow-proto';
const files=['context/系统概要 .md','context/01-用户主播App-项目需求清单.md','context/02-公会App-项目需求清单.md','context/03-管理后台-项目需求清单.md','context/原型页面目录结构.md'];
const digest=value=>crypto.createHash('sha256').update(value).digest('hex');
const docs=Object.fromEntries(await Promise.all(files.map(async file=>[file,await fs.readFile(path.join(project,file),'utf8')])));
const withoutRisk=text=>text.replace(/\n## 业务待确认风险\n[\s\S]*$/u,'').trim();
const withoutBusinessPending=text=>text.replace(/^\[业务待确认\].*\r?\n来源：.*(?:\r?\n|$)/gmu,'').replace(/^### 待确认\r?\n(?=\r?\n)/gmu,'');
const adminPending=docs[files[3]].match(/## 入口范围待确认\n[\s\S]*?(?=\n## 已确认业务补充)/u)?.[0];
if(!adminPending)throw new Error('管理后台 Q-001 页面范围材料不完整');
const withoutUnregisteredAdmin=text=>text.replace(/\n## 入口范围待确认\n[\s\S]*?(?=\n## 已确认业务补充)/u,'').trim();
const userRisk=docs[files[1]].split('## 业务待确认风险').at(-1).trim();
if(!userRisk.includes('净消耗结算')||!userRisk.includes('待决策问题'))throw new Error('用户端 Q-003 风险材料不完整');
const guildLines=docs[files[2]].split(/\r?\n/u);
const fanPendingIndex=guildLines.findIndex(line=>line.startsWith('[业务待确认] 粉丝数应取当前关注人数'));
const fanConfirmedIndex=guildLines.findIndex(line=>line.includes('| 粉丝数 | 当前关注该主播的人数，不是周期新增粉丝累计。 |'));
if(fanPendingIndex<0||fanConfirmedIndex<0)throw new Error('公会端 Q-004 来源证据不完整');
const fanPending=[guildLines[fanConfirmedIndex],guildLines[fanConfirmedIndex+1],'',guildLines[fanPendingIndex],guildLines[fanPendingIndex+1]].join('\n');
const table=files.map(file=>`| ${project}/${file} | ${digest(docs[file])} |`).join('\n');
const requirements=[
 '# Luma Live 统一需求文档',
 '',
 '> 当前基线仅由系统概要、当前三端 context 和当前 prototype 页面目录汇总。不得读取历史用例或旧 MainBasis 补充业务规则。',
 '',
 '## 来源版本',
 '',
 '| 来源文件 | SHA-256 |',
 '| --- | --- |',
 table,
 '',
 '## 系统概要（跨端业务规则）',
 '',
 docs[files[0]].trim(),
 '',
 '## 用户 App / 主播端需求',
 '',
 withoutBusinessPending(withoutRisk(docs[files[1]])),
 '',
 '## 公会 App 需求',
 '',
 withoutBusinessPending(withoutRisk(docs[files[2]])),
 '',
 '## 管理后台需求',
 '',
 withoutUnregisteredAdmin(withoutRisk(docs[files[3]])),
 '',
 '## 原型页面目录',
 '',
 docs[files[4]].trim(),
 '',
 '## 实现偏差说明',
 '',
 '原型实现与业务规则不一致时，以系统概要和当前 context 为准。实现偏差单独记录，不作为新增业务规则或正式用例预期。',
].join('\n');
const questions=[
 '# 需求待确认清单',
 '',
 '> 本清单只保留当前证据不能确定的产品决定。确认前不得把候选方案写成正式预期；与问题无关的已确认场景继续生成。',
 '',
 '## Q-001 后台系统参数与审计页面范围',
 '',
 '- 已知：系统概要确认平台承担参数配置和审计职责；当前批注含系统参数、参数详情、审计记录、审计详情四个页面。四个 HTML 存在，但未登记在当前查看器页面树或后台导航。',
 '- 未知：上述四页是否属于本次替换原型的可交付范围，以及正式入口。',
 '- 待决策：本期是否保留四个页面？若保留，请将真实入口登记到当前后台导航/查看器；若不保留，请确认适用版本或废弃范围。',
 '- 影响：仅管理后台上述页面与导航测试；其他后台模块不受阻断。',
 '- 来源：系统概要；管理后台 context Q-001；当前 admin.js 结构化批注。',
 '',
 '### 未登记页面的当前批注（仅风险背景，不作为本期正式验收规则）',
 '',
 adminPending,
 '',
 '## Q-002 已确认 SKU 分成规则的当前页面入口',
 '',
 '- 已确认：创建主播/公会/平台三方比例规则；比例合计 100%，单项非负；保存后生效，编辑日期由系统记录；每个礼物 SKU 绑定一条规则并校验绑定数量。具体分成金额仍由财务线下核算。',
 '- 当前差异：替换后的查看器未登记规则配置页，原文件 admin-guild-share-config.html 不存在。',
 '- 待决策：已确认的规则配置是否仍在本期范围？若保留，请提供当前后台页面/入口及保存后的可观察结果；若移出本期，请确认适用版本。此问题不重新询问已确认的三方比例和 SKU 绑定规则。',
 '- 影响：管理后台商品分成配置入口；线下核算、结果上传及其他后台页面可独立测试。',
 '- 来源：已确认 REQ-002；管理后台 context 的已确认业务补充和 Q-002。',
 '',
 '## Q-003 幸运礼物钱包流水时点与分录',
 '',
 userRisk,
 '',
 '- 来源：系统概要第 3.5.3 节；用户端 context 幸运礼物及钱包明细批注。',
 '',
 '## Q-004 公会端主播详情粉丝数数据口径',
 '',
 '- 已知：当前批注将粉丝数定义为当前关注该主播的人数，不是周期新增粉丝累计。',
 '- 差异：同页另有标记为业务待确认的批注指出当前 Mock 使用周期涨粉汇总，数据来源需校正。该 Mock 不作为正式预期。',
 '- 待决策：确认粉丝数是否按当前有效关注关系汇总，并明确数据源及更新时点；未确认前不得以周期新增粉丝累计替代粉丝总数。',
 '- 影响：公会 App 主播详情及数据中心粉丝数展示。',
 '- 当前来源摘录：',
 fanPending,
].join('\n');
const root=path.join(project,'MainBasis');
await fs.mkdir(root,{recursive:true});
for(const [name,content] of [['统一需求文档.md',requirements],['需求待确认清单.md',questions]])await fs.writeFile(path.join(root,name),content.trim()+'\n',{flag:'wx'});
console.log(JSON.stringify({创建文件:['统一需求文档.md','需求待确认清单.md'],来源文件:files.length}));
