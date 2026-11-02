import fs from 'node:fs/promises';
import path from 'node:path';
import { extractSourceRules, hash } from '../../scripts/evidence-discovery.mjs';
import { designScenario, sourceContract, recordDesignAttempt } from '../../scripts/scenario-design.mjs';
import { readModuleDirectory } from '../../scripts/prototype-directory.mjs';
import { discoverScopeScenarios, designScopeScenario, buildStateTransitionBaseline, projectStateTransitions, validateStateTransitionBaseline } from '../../scripts/scope-scenario-design.mjs';

const task = path.resolve(process.argv[2] || 'work/liveshow-full-261009-013');
const ends = [['user','用户App'],['guild','公会App'],['admin','管理后台']];
// Discovery is the step that turns raw source lines into semantic rules and
// scenarios. Requiring every physical line to have a branch before discovery
// made this stage unreachable; unresolved lines remain in the coverage backlog.
const requirementPath = 'liveshow-proto/MainBasis/统一需求文档.md';
const requirement = await fs.readFile(requirementPath, 'utf8');
const riskPath = 'liveshow-proto/MainBasis/需求待确认清单.md';
const riskText = await fs.readFile(riskPath, 'utf8');
const semanticDesignPath = path.join(task, 'semantic-scenario-designs.json');
let semanticDesigns = new Map();
try {
  const input = JSON.parse(await fs.readFile(semanticDesignPath, 'utf8'));
  if (input.schemaVersion !== '1.0' || input.MainBasisSHA256 !== hash(requirement) || !Array.isArray(input.场景设计)) {
    throw new Error('语义设计文件版本、MainBasis哈希或场景设计结构无效');
  }
  semanticDesigns = new Map(input.场景设计.map(item => [item.场景标识, item]));
  if (semanticDesigns.size !== input.场景设计.length || input.场景设计.some(item => !item.场景标识)) {
    throw new Error('语义设计场景编号为空或重复');
  }
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
const directory = readModuleDirectory(requirement);
const moduleByPath = new Map(directory.页面.map(page => [page.页面路径, page]));
const pages = {}, entries = [];
let physical = '', role = '', section = '';
const lines = requirement.split(/\r?\n/u);
for (let index = 0; index < lines.length; index++) {
  const line = lines[index];
  const page = line.match(/^## ([^/]+\.html) \/ (.+)$/u);
  if (page) { physical = ''; role = ''; section = ''; continue; }
  const meta = line.match(/^模块：(.+?)；物理页面：(.+?)；执行视角：(.+?)。$/u);
  if (meta) {
    [, , physical, role] = meta;
    const mapped = moduleByPath.get(physical);
    if (!mapped) throw new Error(`MainBasis 页面未登记模块：${physical}`);
    const key = `${physical}::${role}`;
    const entryState = /(?:login|register|auth)/iu.test(physical)
      ? `当前未登录，位于${mapped.页面名称}页面`
      : `执行角色为${role}，当前位于${mapped.页面名称}页面`;
    if (pages[key]) {
      if (pages[key].module !== mapped.功能模块 || pages[key].role !== role || pages[key].endName !== mapped.端名) {
        throw new Error(`同一物理页面的视角或模块冲突：${key}`);
      }
    } else pages[key] = { name: mapped.页面名称, module: mapped.功能模块, role, object: mapped.页面名称,
      endName: mapped.端名, file: physical, preconditions: [entryState], steps: [], filterFields: [], actionLabels: [] };
    continue;
  }
  const control = line.match(/^- ([^；]+)；(?:button|a)；/u);
  if (control && physical && role) pages[`${physical}::${role}`].actionLabels.push(control[1].replace(/[›\s]+$/u, ''));
  const filter = line.match(/^- ([^；]+)；(input|select)；/u);
  if (filter && physical && role && /[\u3400-\u9fff]/u.test(filter[1])) {
    pages[`${physical}::${role}`].filterFields.push({ name: filter[1], control: filter[2] });
  }
  const annotation = line.match(/^\[(?:当前批注原文|系统概要优先)\] (.*)$/u);
  if (!annotation || !physical || !role) continue;
  const sourceLine = lines.slice(index + 1, Math.min(lines.length, index + 4)).find(value => value.startsWith('来源：')) || '';
  section = sourceLine.match(/→\s*([^→]+?)\s*→\s*第\s*\d+\s*项/u)?.[1]?.trim() || section || '条款待识别';
  const key = `${physical}::${role}`;
  entries.push({ page: key, section, text: annotation[1].trim(),
    position: `MainBasis 统一需求文档.md:${index + 1}`, semanticText: annotation[1].trim() });
}
if (!entries.length || !Object.keys(pages).length) throw new Error('当前 MainBasis 未提取到页面规则，停止发现');

const catalog = extractSourceRules([{ path: requirementPath, sha256: hash(requirement), priority: 1, kind: 'requirement', entries }], pages);
for (const rule of catalog.规则) for (const source of rule.来源) source.证据类型 = 'MainBasis当前批注';
const library = discoverScopeScenarios(catalog, pages);
const byId = new Map(catalog.规则.map(rule => [rule.规则标识, rule]));
const consumedSemanticDesigns = new Set();
for (const scene of library.场景) {
  try {
    const semanticDesign = semanticDesigns.get(scene.场景标识);
    if (semanticDesign) {
      if (JSON.stringify([...semanticDesign.规则标识].sort()) !== JSON.stringify([...scene.规则标识].sort())) {
        throw new Error(`语义设计规则映射与当前场景不一致：${scene.场景标识}`);
      }
      scene.语义设计 = semanticDesign;
      consumedSemanticDesigns.add(scene.场景标识);
      designScopeScenario(scene, pages);
    } else {
      designScenario(scene, pages, byId);
      if (!scene.设计) designScopeScenario(scene, pages);
    }
    sourceContract(scene, pages);
    if (scene.设计) scene.设计.功能模块 = pages[scene.页面[0]]?.module || scene.设计.功能模块;
  } catch (error) {
    recordDesignAttempt(scene, '发现重放', null, `设计器异常：${error.message}`, ['复核原始规则结构与设计器分支']);
  }
}
const unknownSemanticDesigns = [...semanticDesigns.keys()].filter(id => !consumedSemanticDesigns.has(id));
if (unknownSemanticDesigns.length) throw new Error(`语义设计引用当前场景不存在或未应用：${unknownSemanticDesigns.slice(0, 10).join(', ')}`);

const models = ['用户App', '公会App', '管理后台'].map(endName => ({ endName,
  pages: Object.fromEntries(Object.entries(pages).filter(([, page]) => page.endName === endName)),
  catalog: { ...catalog, 规则: catalog.规则.filter(rule => rule.页面.some(key => pages[key]?.endName === endName)) },
}));
const stateBaseline = buildStateTransitionBaseline(models);
const libraries = [];
for (const model of models) {
  const endLibrary = { ...library, 场景: library.场景.filter(scene => scene.页面.some(key => pages[key]?.endName === model.endName)) };
  projectStateTransitions(endLibrary, stateBaseline, model.endName, true);
  libraries.push({ endName: model.endName, library: endLibrary });
}
const stateIssues = validateStateTransitionBaseline(stateBaseline, libraries);
const stats = Object.fromEntries(models.map(model => {
  const scenes = library.场景.filter(scene => scene.页面.some(key => pages[key]?.endName === model.endName));
  return [model.endName, { pages: Object.keys(model.pages).length, rules: model.catalog.规则.length,
    scenes: scenes.length, designed: scenes.filter(scene => scene.设计).length,
    unhandled: scenes.filter(scene => !scene.设计).length }];
}));
const output = { schemaVersion: '1.0', 来源: { 路径: requirementPath, SHA256: hash(requirement) },
  风险清单版本: { 路径: riskPath, SHA256: hash(riskText), 问题标题数: (riskText.match(/^## Q-\d+/gmu) || []).length },
  说明: '来源发现和设计失败诊断草稿；未完成独立需求分支锁定，不是正式候选或交付用例。',
  页面: Object.values(pages), 规则库: catalog, 场景库: library, 状态转换基线草稿: stateBaseline,
  状态转换校验问题: stateIssues, 统计: { annotations: entries.length, rules: catalog.规则.length,
    scenarios: library.场景.length, designed: library.场景.filter(scene => scene.设计).length,
    unhandled: library.场景.filter(scene => !scene.设计).length, byEnd: stats } };
await fs.writeFile(path.join(task, 'source-discovery-current-v3.json'), JSON.stringify(output, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify(output.统计, null, 2));
