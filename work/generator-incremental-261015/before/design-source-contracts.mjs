import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash} from './evidence-discovery.mjs';
import {validateMainBasisInput} from './mainbasis.mjs';
import {validateGenerationInput} from './validate-generation-input.mjs';
import {loadTestcaseLanguageRules} from './validate-testcase-json.mjs';
import {designSourceContracts} from './source-contract-design.mjs';
import {runGeneratorPreflight, assertGeneratorPreflightCurrent} from './generator-preflight.mjs';

export async function designCurrentSourceContracts(root, task, output) {
  const resolve = relative => {
    if (typeof relative !== 'string' || path.isAbsolute(relative) || !relative.startsWith('work/')
      || path.relative(path.join(root, 'work'), path.resolve(root, relative)).startsWith('..')) throw new Error('任务及草稿输出须位于本项目work目录');
    return path.resolve(root, relative);
  };
  const taskDir = resolve(task);
  const outputPath = resolve(output);
  if (!outputPath.endsWith('/auto-source-contracts.json')) throw new Error('草稿输出文件名必须为auto-source-contracts.json');
  const manifest = JSON.parse(await fs.readFile(path.join(taskDir, 'generation-input-manifest.json'), 'utf8'));
  if (manifest.任务工作目录 !== task) throw new Error('任务目录与输入清单不一致');
  if (!await validateMainBasisInput(root, manifest)) throw new Error('此入口只处理已核对当前MainBasis的项目');
  await validateGenerationInput(path.join(taskDir, 'generation-input-manifest.json'), root, 'pre-generate');
  const sources = new Map();
  for (const entry of manifest.输入文件.filter(e => ['当前业务证据', '风险与缺口'].includes(e.角色))) {
    const bytes = await fs.readFile(path.resolve(root, entry.路径));
    if (hash(bytes) !== entry['SHA-256']) throw new Error(`业务输入版本已变化：${entry.路径}`);
    if (entry.角色 === '当前业务证据') sources.set(entry.路径, {text: bytes.toString(), hash: entry['SHA-256']});
  }
  const read = async name => {
    const relative = `${task}/${name}`, entry = manifest.输入文件.find(e => e.路径 === relative);
    if (entry?.角色 !== '本次派生产物' || entry.允许定义业务规则 !== false) throw new Error(`设计输入未正确登记：${relative}`);
    const bytes = await fs.readFile(resolve(relative));
    if (hash(bytes) !== entry['SHA-256']) throw new Error(`设计输入哈希变化：${relative}`);
    return JSON.parse(bytes);
  };
  const [index, extraction, library, language] = await Promise.all([
    read('mainbasis-page-index.json'), read('source-rule-extraction.json'), read('source-scenario-discovery.json'), loadTestcaseLanguageRules(path.join(root, 'AGENTS.md'))]);
  const checkEvidence = evidence => {
    const current = sources.get(evidence.路径);
    if (!current || current.hash !== evidence.SHA256 || !evidence.原文 || !current.text.includes(evidence.原文))
      throw new Error('场景或规则引用不属于当前MainBasis原文');
  };
  for (const rule of extraction.规则) for (const evidence of rule.来源) checkEvidence(evidence);
  for (const scene of library.场景) for (const evidence of scene.证据) checkEvidence(evidence);
  const regression = await runGeneratorPreflight(root);
  const result = designSourceContracts(library, index.页面, new Map(extraction.规则.map(r => [r.规则标识, r])), language);
  result.生成前检查.公共反例检查 = regression;
  result.输入绑定 = {任务目录: task, MainBasis基线: manifest.MainBasis基线,
    输入文件: ['mainbasis-page-index.json', 'source-rule-extraction.json', 'source-scenario-discovery.json'].map(name => {
      const entry = manifest.输入文件.find(e => e.路径 === `${task}/${name}`);
      return {路径: entry.路径, SHA256: entry['SHA-256']};
    }), 工具版本: await Promise.all(['design-source-contracts.mjs', 'source-contract-design.mjs', 'scenario-design.mjs', 'scope-scenario-design.mjs', 'generator-preflight.mjs'].map(async name =>
      ({路径: `scripts/${name}`, SHA256: hash(await fs.readFile(new URL(name, import.meta.url)))}))),
    语言规则SHA256: hash(await fs.readFile(path.join(root, 'AGENTS.md')))};
  // A draft must never replace a locked contract, final JSON or workbook.
  for (const entry of result.输入绑定.输入文件) {
    if (hash(await fs.readFile(resolve(entry.路径))) !== entry.SHA256) throw new Error('试设计期间输入已变化，草稿不得保存');
  }
  for (const [file, source] of sources) {
    if (hash(await fs.readFile(path.resolve(root, file))) !== source.hash) throw new Error('试设计期间MainBasis已变化，草稿不得保存');
  }
  await assertGeneratorPreflightCurrent(root, regression);
  await fs.mkdir(path.dirname(outputPath), {recursive: true});
  await fs.writeFile(outputPath, JSON.stringify(result, null, 2) + '\n', {flag: 'wx'});
  return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const [task, output] = process.argv.slice(2);
  try {
    const result = await designCurrentSourceContracts(process.cwd(), task, output || `${task}/auto-source-contracts.json`);
    console.log(JSON.stringify(result.汇总));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
