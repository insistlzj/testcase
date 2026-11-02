import fs from 'node:fs/promises';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';

const dir=process.argv[2]||'work/liveshow-full-261008-001/basis';
const data=JSON.parse(await fs.readFile(`${dir}/context-units.json`,'utf8'));
const transfer=JSON.parse(await fs.readFile(`${dir}/context-transfer.json`,'utf8'));
if(transfer.来源指纹!==fingerprint(data.来源)||transfer.目标指纹!==fingerprint(data.目标))throw new Error('来源或目标已变化，重新 prepare-context');
const targets=data.目标;
function target(path, predicate){return targets.filter(x=>x.路径===path&&predicate(x.原文));}
function apply(path, status, explanation, linked){
 const rows=data.来源.filter(x=>x.路径===path).map(source=>({source,row:transfer.逐项.find(x=>x.来源标识===source.标识)}));
 for(const {row} of rows){if(!row||row.去向!=='未处理')continue;row.去向=status;row.说明=explanation;row.目标标识=linked.map(x=>x.标识);}
 return rows.length;
}
const userContext='liveshow-proto/context/01-用户主播App-项目需求清单.md';
const adminContext='liveshow-proto/context/03-管理后台-项目需求清单.md';
const risk=target(adminContext,s=>s.startsWith('- [Q-001]'));
if(!risk.length)throw new Error('缺少后台入口范围风险 Q-001');
let mapped=0;
for(const file of ['liveshow-proto/prototype/pages/admin/system/admin-system-parameter.html','liveshow-proto/prototype/pages/admin/system/admin-system-parameter-detail.html','liveshow-proto/prototype/pages/admin/system/admin-system-audit.html','liveshow-proto/prototype/pages/admin/system/admin-system-audit-detail.html']){
 mapped+=apply(file,'待确认','该页面未登记当前查看器/后台导航入口；仅映射到 Q-001，不将静态页面内容写成可执行后台规则。',risk);
}
const overview=target('liveshow-proto/context/系统概要 .md',s=>s.includes('头像和昵称修改后进入平台风控检测'));
if(overview.length)for(const file of ['liveshow-proto/workspace/2026-08/REQ-001-资料修改风控审核/需求梳理-资料修改风控审核.md'])mapped+=apply(file,'已同步','用户确认的风控结论已由当前系统概要承接；其他字段直接保存，不重复创建独立规则。',overview);
const sku=target(adminContext,s=>s.startsWith('- 创建分成规则，包含主播、公会、平台三方比例'));
if(sku.length)for(const file of ['liveshow-proto/workspace/2026-08/REQ-002-商品SKU分成规则/需求梳理-商品SKU分成规则.md'])mapped+=apply(file,'已同步','用户确认的比例、保存生效、SKU绑定及编辑时间规则已写入当前管理后台需求清单；配置页面入口仍单独由 Q-002 待确认。',sku);
for(const file of ['liveshow-proto/prototype/assets/annotations.js'])mapped+=apply(file,'不适用','该兼容文件当前仅声明空对象；实际结构化批注由 annotations/user.js、guild.js、admin.js 加载并已逐条映射。',[]);
for(const file of ['liveshow-proto/APP一级页面 .html','liveshow-proto/用户APP原型分析报告-2026-08-08.md','liveshow-proto/workspace/2026-09/用户APP原型排查.md','liveshow-proto/prototype/Luma Live-原型说明.md'])mapped+=apply(file,'已替代','该独立页面/分析记录早于当前替换版或不属于当前 prototype/index.html 的登记页面；本轮按当前查看器、系统概要和结构化批注重新核对，不把旧状态与结论作为当前规则。',[]);
for(const file of ['liveshow-proto/AGENTS.md','liveshow-proto/CLAUDE.md','liveshow-proto/prototype/原型规范.md','liveshow-proto/prototype/页面视图规范.md','liveshow-proto/prototype/移动端原型-配色规范.md','liveshow-proto/prototype/批注核对清单.md','liveshow-proto/prototype/公会APP-批注校对清单.md'])mapped+=apply(file,'不适用','项目级制作规范、视觉/结构约定或批注盘点记录，不定义产品业务预期；当前项目来源优先级仍由 testcase/AGENTS.md 与需求来源策略.json 决定。',[]);
for(const file of ['liveshow-proto/移动端原型-配色规范.md','liveshow-proto/prototype/assets/guild-core-data.css','liveshow-proto/prototype/assets/admin.css','liveshow-proto/prototype/assets/guild.css','liveshow-proto/prototype/assets/common.css','liveshow-proto/prototype/assets/account-security.css','liveshow-proto/prototype/assets/admin-tokens.js','liveshow-proto/prototype/assets/tokens.js','liveshow-proto/prototype/assets/tailwind.js','liveshow-proto/prototype/assets/guild-live-night.svg','liveshow-proto/prototype/assets/guild-live-studio.svg','liveshow-proto/prototype/assets/live-room-cover.svg','liveshow-proto/prototype/assets/guild-live-stage.svg','liveshow-proto/prototype/assets/diamond.svg'])mapped+=apply(file,'不适用','视觉样式、设计令牌、第三方样式运行时或图片资源；不单独定义业务规则或验收结果。',[]);
for(const file of ['liveshow-proto/prototype/assets/mock.js','liveshow-proto/prototype/assets/admin-mock.js'])mapped+=apply(file,'不适用','静态 Mock 示例、演示数据或模拟状态；按规则不得单独作为业务预期，相关业务只依据系统概要及当前结构化批注。',[]);
const directoryTargets=targets.filter(x=>x.路径==='liveshow-proto/context/原型页面目录结构.md');
if(!directoryTargets.length)throw new Error('缺少当前原型目录目标');
const indexRows=data.来源.filter(x=>x.路径==='liveshow-proto/prototype/index.html');
for(const source of indexRows){
 const row=transfer.逐项.find(x=>x.来源标识===source.标识);if(!row||row.去向!=='未处理')continue;
 const names=[...source.原文.matchAll(/[A-Za-z0-9_-]+\.html/gu)].map(x=>x[0]);
 const links=names.flatMap(name=>directoryTargets.filter(x=>x.原文.includes(name)));
 if(links.length){row.去向='已同步';row.说明='当前 prototype/index.html 的页面声明已由本轮重建的原型页面目录逐项承接；查看器渲染和导航实现不独立定义业务规则。';row.目标标识=[...new Set(links.map(x=>x.标识))];}
 else {row.去向='不适用';row.说明='查看器脚手架、树渲染、样式或注释展示逻辑；实际页面归属已由 index.html 页面声明映射至当前页面目录，非产品业务规则。';}
}
const outfit=target('liveshow-proto/context/原型页面目录结构.md',s=>s.includes('my-decoration.html'));
if(outfit.length)mapped+=apply('liveshow-proto/prototype/pages/user/profile/my-outfits.html','已替代','该独立HTML不在当前查看器页面树中；当前衣装入口以已登记的 my-decoration.html 为准，旧页面不作为当前测试范围。',outfit);
const role=target('liveshow-proto/context/原型页面目录结构.md',s=>s.includes('admin-system-role-detail.html'));
if(role.length)mapped+=apply('liveshow-proto/prototype/pages/admin/system/admin-system-permission.html','已替代','该HTML仅按 role 参数跳转到当前角色/权限详情页，无独立内容；当前入口与行为由已登记角色页面承接。',role);
for(const file of ['liveshow-proto/.gitignore','liveshow-proto/export-admin-prototype.mjs','liveshow-proto/prototype/assets/admin-date-range-picker.js','liveshow-proto/prototype/assets/guild-date-range.js'])mapped+=apply(file,'不适用','仓库排除配置、导出工具或通用日期控件；不独立定义产品业务结果。',[]);
for(const file of ['liveshow-proto/workspace/2026-08/REQ-001-资料修改风控审核/todo.md','liveshow-proto/workspace/2026-08/REQ-002-商品SKU分成规则/todo.md'])mapped+=apply(file,'不适用','工作区任务状态记录；已确认业务结论以对应需求梳理文档和当前 context 承接。',[]);
const project=target('liveshow-proto/context/系统概要 .md',s=>s.includes('面向印尼市场')||s.includes('主播身份'));
if(project.length)mapped+=apply('liveshow-proto/项目说明.md','已同步','项目端范围与身份描述由当前系统概要、查看器页面树和项目来源策略共同核对；项目说明中的旧资金流程不作为业务规则。',project);
for(const source of data.来源.filter(x=>x.路径==='liveshow-proto/项目说明.md')){
 const row=transfer.逐项.find(x=>x.来源标识===source.标识);
 if(row){row.去向='已替代';row.说明='项目说明属于概览/索引，不作为本轮业务规则；其范围和规则已逐项与当前系统概要、当前端批注及来源策略核对，冲突旧描述不进入本轮基线。';row.目标标识=[];}
}
for(const file of ['liveshow-proto/需求来源策略.json'])mapped+=apply(file,'不适用','流程元数据，只用于确定当前业务来源、同步白名单及全新生成模式；不定义产品业务预期。',[]);
for(const file of ['liveshow-proto/prototype/assets/start-live-config.js'])mapped+=apply(file,'不适用','仅对开播配置入口做展示标签修正；当前开播规则来自系统概要和对应页面批注，不从该实现推导。',[]);
for(const file of ['liveshow-proto/prototype/assets/common.js','liveshow-proto/prototype/assets/admin-settlement-upload-page.js','liveshow-proto/prototype/assets/guild-record-overviews.js','liveshow-proto/prototype/assets/guild-data-model.js','liveshow-proto/prototype/assets/admin-reporting.js','liveshow-proto/prototype/assets/admin-finance-reconciliation-page.js','liveshow-proto/prototype/assets/admin-account-balance-page.js','liveshow-proto/prototype/assets/chat-media.js','liveshow-proto/prototype/assets/admin-statistics-page.js','liveshow-proto/prototype/assets/live-muted-users.js','liveshow-proto/prototype/assets/operation-accounts.js'])mapped+=apply(file,'不适用','原型实现/演示辅助代码，不独立定义业务验收规则；相关业务预期由系统概要和对应页面批注承接。与规则冲突的实现表现单列于 implementation-review-draft.md，不作为正式用例预期。',[]);
await fs.writeFile(`${dir}/context-transfer.json`,JSON.stringify(transfer,null,2)+'\n');
console.log(JSON.stringify({分类来源单元:mapped,仍未处理:transfer.逐项.filter(x=>x.去向==='未处理').length,当前Q001目标:risk.length}));
