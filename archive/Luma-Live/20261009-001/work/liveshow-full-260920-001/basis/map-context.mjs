import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir=import.meta.dirname;
const read=async n=>JSON.parse(await fs.readFile(path.join(dir,n),'utf8'));
const units=await read('context-units.json'),atoms=await read('synchronized-atoms.json');
const report=await read('context-transfer.json');
assert(!report.语义复核.内容SHA256,'已复核对照不得被工具覆盖');
const targets=units.目标, byText=new Map();
for(const t of targets){let a=byText.get(t.原文.trim())||[];a.push(t);byText.set(t.原文.trim(),a);}
const overview=targets.filter(t=>t.路径.endsWith('/系统概要 .md'));
const atomTargets=new Map(atoms.map(a=>[a.标识,targets.filter(t=>t.路径===a.目标路径&&t.原文===a.目标原文)]));
const sourceAtoms=new Map();
for(const a of atoms){let list=sourceAtoms.get(a.来源路径)||[];list.push(a);sourceAtoms.set(a.来源路径,list);}
const directoryTargets=targets.filter(t=>t.路径.endsWith('/原型页面目录结构.md'));
const targetAt=new Map(targets.map(t=>[t.路径+':'+t.行,t]));
const pageControlTargets=new Map();
for(const t of targets.filter(t=>t.原文.startsWith('入口证据：'))){
 const heading=targetAt.get(t.路径+':'+(t.行-2));
 const file=heading?.原文.match(/页面：(.*)。$/)?.[1];
 if(file)pageControlTargets.set(file,t);
}
const rows=[];
const overviewFor=raw=>{
 const families=[[/运营|虚拟/,/运营账号|虚拟金币/],[/公会|主播|分成|收益|提现|分账|结算/,/公会|主播|分成|收益|结算/],[/登录|密码|认证|封禁|注册/,/登录|密码|认证|封禁|注册/],[/房|礼物|连麦|禁言|踢出|评论/,/房|礼物|连麦|禁言|踢出|评论/],[/粉丝|好友|黑名单|关注|私信/,/粉丝|好友|拉黑|关注|私信/],[/金币|钱包|充值|退款/,/金币|充值|退款/]];
 const f=families.find(([r])=>r.test(raw));return f?overview.filter(t=>f[1].test(t.原文)&&!t.原文.startsWith('#')).map(t=>t.标识):[];
};
for(const s of units.来源){
 let row={来源标识:s.标识,去向:'未处理',说明:'',目标标识:[]};
 const exact=byText.get(s.原文.trim())||[];
 if(s.排除说明)Object.assign(row,{去向:'不适用',说明:s.排除说明});
 else if(s.路径.endsWith('/系统概要 .md'))Object.assign(row,{去向:'已同步',说明:'系统概要为保留的权威原始文件；对应原文未改写。',目标标识:exact.filter(t=>t.路径===s.路径).map(t=>t.标识)});
 else if(sourceAtoms.has(s.路径)){
  const matches=sourceAtoms.get(s.路径).filter(a=>s.原文.includes(a.原文)||s.原文.includes(JSON.stringify(a.原文).slice(1,-1)));
  if(matches.length)Object.assign(row,{去向:matches.every(a=>a.待确认问题.length)?'待确认':'已同步',说明:matches.map(a=>`${a.标识}：${a.已修正?'采用概要或批注中的明确要求；差异保留原文快照':a.待确认问题.length?'保留待决策问题，不采用建议为确定预期':'保留原条款、同页视图及页面归属'}`).join('；'),目标标识:matches.flatMap(a=>atomTargets.get(a.标识).map(t=>t.标识))});
  else if(!/[\u4e00-\u9fff]/u.test(s.原文)||/["']?(?:t|title)["']?\s*:/.test(s.原文)||/\|\s*字段\s*\||\|\s*[- :]+\s*\|/.test(s.原文))Object.assign(row,{去向:'不适用',说明:'批注对象键、章节标题、表头或JavaScript容器语法；对应条款与页面归属逐条另行保留。'});
 }else if(s.路径.startsWith('同步前:')){
  if(exact.length)Object.assign(row,{去向:'已同步',说明:'同步前条目仍有当前来源，保留相同内容；不从旧派生条目新增规则。',目标标识:exact.map(t=>t.标识)});
  else if(s.路径.includes('原型页面目录结构'))Object.assign(row,{去向:'已替代',说明:'目录由当前index登记重新生成；模块及页面范围以当前目录为准。',目标标识:directoryTargets.filter(t=>t.原文.includes(s.原文.trim())).map(t=>t.标识)});
  else Object.assign(row,{去向:'已替代',说明:'旧派生描述由当前概要及当前页面批注重新表达；原文完整备份于本轮mainbasis-start.json，不能作为当前业务来源。具体差异见RSL-0044及逐页SRC条款。',目标标识:overviewFor(s.原文)});
 }else if(/\/prototype\/pages\/.*\.html$/.test(s.路径)){
  const controls=pageControlTargets.get(s.路径);
  Object.assign(row,{去向:'不适用',说明:'页面结构、样式、演示数据及实现语句不单独确认为业务规则；本页入口与业务行为已在其当前页面/视图批注条款中分别保留。页面代码冲突按概要或明确批注处理，未登记入口保留Q-006。',目标标识:controls?[controls.标识]:[]});
 }else if(s.路径.includes('/prototype/assets/')){
  Object.assign(row,{去向:'不适用',说明:'共享原型渲染、数据演示或展示素材，不单独采用代码结果为确认需求；当前批注/概要已有对应业务规则，虚拟赠礼、结算演示、默认数量及密码约束差异分别登记修正或待确认。'});
 }else if(s.路径.endsWith('/prototype/index.html'))Object.assign(row,{去向:'已同步',说明:'当前查看器页面登记映射为原型目录；原型工具树展开、批注编辑、视图切换代码不属于产品功能。',目标标识:directoryTargets.filter(t=>t.原文.includes('原型页面目录')||t.原文.includes('prototype-modules:')).map(t=>t.标识)});
 else if(/\/AGENTS.md$|\/CLAUDE.md$|\.gitignore$|export-admin-prototype\.mjs$|原型规范|页面视图规范|配色规范|需求来源策略\.json$|\/todo\.md$/.test(s.路径))Object.assign(row,{去向:'不适用',说明:'项目执行规范、来源策略、样式规范、导出工具或任务计划；不定义本轮产品业务预期。'});
 else if(s.路径.includes('REQ-001-'))Object.assign(row,{去向:'已同步',说明:'资料修改自动风控及通过/拒绝结果由当前概要和profile-edit批注承接；不增加人工审核流程。',目标标识:atoms.filter(a=>a.页面==='profile-edit.html').flatMap(a=>atomTargets.get(a.标识).map(t=>t.标识))});
 else if(s.路径.includes('REQ-002-'))Object.assign(row,{去向:'待确认',说明:'SKU三方分成线上配置与当前线下核算范围并非同一事项；保留Q-007，不能补造现行后台入口。',目标标识:targets.filter(t=>t.原文.startsWith('- [Q-007]')).map(t=>t.标识)});
 else if(s.路径.endsWith('/prototype/Luma Live-原型说明.md')){
  const page=s.原文.match(/`pages\/[^`]+\/([^/`]+\.html)`/)?.[1];
  const related=page?atoms.filter(a=>a.页面===page):[];
  if(related.length)Object.assign(row,{去向:'已同步',说明:page==='admin-consumption-order-detail.html'?'页面入口保留；手动消费退款描述被概要不退款规则替代，不生成退款操作。':page==='admin-prop-list.html'?'页面入口保留；旧说明6类与当前批注3类道具不同，以明确的当前道具类型批注承接。':'页面说明的功能由当前对应页面条款承接；示例人数、Mock状态及视觉布局不作为独立业务约束。',目标标识:related.flatMap(a=>atomTargets.get(a.标识).map(t=>t.标识))});
  else if(/日期|时间格式|小数输入|字段名|脱敏|灰度/.test(s.原文))Object.assign(row,{去向:'已同步',说明:'跨页面日期、数值、字段说明或灰度范围写入公共要求；纯布局不生成业务用例。',目标标识:targets.filter(t=>t.原文.startsWith('- [COMMON-')).map(t=>t.标识)});
  else if(/支持英语|普通、定制、幸运/.test(s.原文))Object.assign(row,{去向:'已同步',说明:'语言采用系统概要四语范围，礼物字段由三类礼物对应批注保留。',目标标识:overviewFor(s.原文).concat(targets.filter(t=>t.原文.startsWith('- [COMMON-LANG]')).map(t=>t.标识))});
  else Object.assign(row,{去向:'不适用',说明:'原型说明标题、页面清单表头、纯视觉布局或查看器视图分类；产品页面及其条款已独立建立来源映射。'});
 }else if(s.路径.endsWith('/项目说明.md')){
  const relevant=overviewFor(s.原文);
  Object.assign(row,{去向:relevant.length?'已替代':'不适用',说明:relevant.length?'项目概述中的登录、关系、权限及资金描述由更高优先级系统概要和当前页批注承接；旧线上提现审批、任意ID房管及旧等级口径不采用。':'项目身份、文件导航、原型工具约定及工作要求，不是独立产品业务断言。',目标标识:relevant});
 }
 rows.push(row);
}
// Bind authored gap analyses to the actual current clauses inspected for each question.
const questionSources={
 'Q-001':[/运营账号|虚拟金币/,/系统概要|annotations/],
 'Q-002':[/注销登录|退出登录|注销账号/,/系统概要|annotations/],
 'Q-003':[/邮箱|nadia_ops|账号格式/,/annotations\/(guild|user)/],
 'Q-004':[/邀请.*奖励|邀请.*10|人数 × 10/,/annotations\/user/],
 'Q-005':[/预览公会数|确认上传|不经过数据预览/,/annotations\/admin|admin-settlement-upload-page/],
 'Q-006':[/admin-system-(parameter|audit)/,/index\.html|annotations\/admin/],
 'Q-007':[/SKU|分成规则|不计算/,/系统概要|REQ-002/],
 'Q-008':[/MM\/DD|dd\/mm\/yyyy/,/annotations\/user|原型说明/],
 'Q-009':[/勋章图在客户端的展示位置/,/annotations\/admin/],
 'Q-010':[/是否随等级自动替换/,/annotations\/admin/],
 'Q-011':[/建议保存整组配置/,/annotations\/admin/],
 'Q-012':[/重复提交不新增重复档位/,/annotations\/admin/],
 'Q-013':[/多人同时编辑/,/annotations\/admin/],
 'Q-014':[/普通、定制、幸运礼物的计入范围/,/annotations\/admin/],
 'Q-015':[/粉丝团收礼的归属条件/,/annotations\/admin/],
 'Q-016':[/金币小数精度与数值上限/,/annotations\/admin/],
 'Q-017':[/统计数据延迟时何时更新等级/,/annotations\/admin/],
 'Q-018':[/勋章图修改后的客户端刷新时机/,/annotations\/admin/],
 'Q-019':[/重算后历史记录使用旧等级/,/annotations\/admin/],
 'Q-020':[/勋章图允许的格式/,/annotations\/admin/],
 'Q-021':[/无可用图片时的客户端展示方式/,/annotations\/admin/],
 'Q-022':[/统计周期|周期开始|连续天数|最高连续天数/,/annotations\/(user|admin)/],
 'Q-023':[/初始密码|新密码|32/,/admin-system-account-detail|annotations\/admin/],
 'Q-024':[/不配置默认数量|defaultCount/,/gift-send-count-rule|annotations\/admin/],
 'Q-025':[/age < 18|未满 18 岁/,/host-center-pending/],
 'Q-026':[/waiting.length >= 6|luckyQueue.length >= 10|now - item.time < 2000/,/assets\/common/],
};
for(const [q,[content,file]]of Object.entries(questionSources)){
 const ids=targets.filter(t=>t.原文.startsWith(`- [${q}]`)).map(t=>t.标识);
 const matched=units.来源.filter(s=>file.test(s.路径)&&content.test(s.原文));
 assert(matched.length,`风险没有实际来源：${q}`);
 const sourceIds=new Set(matched.map(s=>s.标识));
 for(const row of rows)if(sourceIds.has(row.来源标识)){
  row.目标标识=[...new Set([...row.目标标识,...ids])];
  row.说明+=`；关联${q}的来源冲突或细节缺口分析，未将缺口作为确定预期。`;
 }
}
report.逐项=rows;
const reached=new Set(rows.flatMap(r=>r.目标标识));
report.目标排除=targets.filter(t=>!reached.has(t.标识)&&(/^(#|\s*来源：|\s*采用依据：|模块：|入口证据：|本清单|共同业务规则|“入口证据|风险只记录)/.test(t.原文))).map(t=>({标识:t.标识,说明:'需求文档标题、来源定位或原型控件索引；不是独立业务断言。业务条款由SRC来源逐项承接。'}));
await fs.writeFile(path.join(dir,'context-transfer.json'),JSON.stringify(report,null,2)+'\n');
const unresolved=rows.filter(r=>r.去向==='未处理').map(r=>units.来源.find(s=>s.标识===r.来源标识));
const unbound=targets.filter(t=>!reached.has(t.标识)&&!report.目标排除.some(e=>e.标识===t.标识));
await fs.writeFile(path.join(dir,'transfer-review-remaining.json'),JSON.stringify({未处理:unresolved,目标未绑定:unbound},null,2)+'\n');
console.log(JSON.stringify({来源:rows.length,未处理:unresolved.length,目标未绑定:unbound.length,复核:'未签署'}));
