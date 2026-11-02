import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash} from './evidence-discovery.mjs';
import {validateGenerationInput} from './validate-generation-input.mjs';
import {loadTestcaseLanguageRules} from './validate-testcase-json.mjs';
import {designSourceContracts} from './source-contract-design.mjs';
import {runGeneratorPreflight, assertGeneratorPreflightCurrent} from './generator-preflight.mjs';

export async function designCurrentSourceContracts(root, task, output, {reuse} = {}) {
  const resolve = relative => {
    if (typeof relative !== 'string' || path.isAbsolute(relative) || !relative.startsWith('work/')
      || path.relative(path.join(root, 'work'), path.resolve(root, relative)).startsWith('..')) throw new Error('任务及草稿输出须位于本项目work目录');
    return path.resolve(root, relative);
  };
  const taskDir = resolve(task);
  const outputPath = resolve(output);
  if (!outputPath.endsWith('/auto-source-contracts.json')) throw new Error('草稿输出文件名必须为auto-source-contracts.json');
  const reuseRelative = reuse ? path.relative(root, resolve(reuse)).split(path.sep).join('/') : null;
  if (reuseRelative && (!reuseRelative.startsWith(`${task}/`) || path.basename(reuseRelative) !== 'auto-source-contracts.json'))
    throw new Error('只允许复用同一任务内已登记的自动草稿');
  const manifestPath = path.join(taskDir, 'generation-input-manifest.json');
  const manifestBytes = await fs.readFile(manifestPath);
  const manifest = JSON.parse(manifestBytes);
  if (manifest.任务工作目录 !== task) throw new Error('任务目录与输入清单不一致');
  const validation = await validateGenerationInput(manifestPath, root, 'pre-generate');
  if (!validation.MainBasis已核对) throw new Error('此入口只处理已核对当前MainBasis的项目');
  const entries = new Map(manifest.输入文件.map(e => [e.路径, e]));
  const sources = new Map();
  const snapshots = new Map([[manifestPath, hash(manifestBytes)]]);
  for (const entry of manifest.输入文件.filter(e => ['当前业务证据', '风险与缺口'].includes(e.角色))) {
    const bytes = await fs.readFile(path.resolve(root, entry.路径));
    if (hash(bytes) !== entry['SHA-256']) throw new Error(`业务输入版本已变化：${entry.路径}`);
    snapshots.set(path.resolve(root, entry.路径), entry['SHA-256']);
    if (entry.角色 === '当前业务证据') sources.set(entry.路径, {text: bytes.toString(), hash: entry['SHA-256']});
  }
  const read = async relative => {
    const entry = entries.get(relative);
    if (entry?.角色 !== '本次派生产物' || entry.允许定义业务规则 !== false) throw new Error(`设计输入未正确登记：${relative}`);
    const bytes = await fs.readFile(resolve(relative));
    if (hash(bytes) !== entry['SHA-256']) throw new Error(`设计输入哈希变化：${relative}`);
    snapshots.set(resolve(relative), entry['SHA-256']);
    return JSON.parse(bytes);
  };
  snapshots.set(path.join(root, 'AGENTS.md'), hash(await fs.readFile(path.join(root, 'AGENTS.md'))));
  const [index, extraction, library, language] = await Promise.all([
    read(`${task}/mainbasis-page-index.json`), read(`${task}/source-rule-extraction.json`), read(`${task}/source-scenario-discovery.json`), loadTestcaseLanguageRules(path.join(root, 'AGENTS.md'))]);
  const semanticPath = `${task}/semantic-scenario-designs.json`;
  const semantic = entries.has(semanticPath) ? await read(semanticPath) : null;
  let previous;
  if (reuseRelative) {
    previous = await read(reuseRelative);
    if (previous.输入绑定?.任务目录 !== task) throw new Error('复用草稿不属于本任务');
  }
  const verifiedEvidence = new Set();
  const checkEvidence = evidence => {
    const key = JSON.stringify([evidence.路径, evidence.SHA256, evidence.原文]);
    if (verifiedEvidence.has(key)) return;
    const current = sources.get(evidence.路径);
    if (!current || current.hash !== evidence.SHA256 || !evidence.原文 || !current.text.includes(evidence.原文))
      throw new Error('场景或规则引用不属于当前MainBasis原文');
    verifiedEvidence.add(key);
  };
  for (const rule of extraction.规则) for (const evidence of rule.来源) checkEvidence(evidence);
  for (const scene of library.场景) for (const evidence of scene.证据) checkEvidence(evidence);
  const regression = await runGeneratorPreflight(root);
  const result = designSourceContracts(library, index.页面, new Map(extraction.规则.map(r => [r.规则标识, r])), language,
    {previous, version: hash([regression.输入版本, language]), granularityReviews: semantic?.粒度复核, task});
  result.增量设计.复用来源 = reuse || null;
  result.生成前检查.公共反例检查 = regression;
  result.输入绑定 = {任务目录: task, MainBasis基线: manifest.MainBasis基线,
    输入文件: ['mainbasis-page-index.json', 'source-rule-extraction.json', 'source-scenario-discovery.json',
      ...(semantic ? ['semantic-scenario-designs.json'] : [])].map(name => {
      const entry = entries.get(`${task}/${name}`);
      return {路径: entry.路径, SHA256: entry['SHA-256']};
    }), 工具版本: await Promise.all(['design-source-contracts.mjs', 'source-contract-design.mjs', 'source-granularity.mjs', 'execution-scenarios.mjs', 'scenario-design.mjs', 'scope-scenario-design.mjs', 'generator-preflight.mjs'].map(async name =>
      ({路径: `scripts/${name}`, SHA256: hash(await fs.readFile(new URL(name, import.meta.url)))}))),
    语言规则SHA256: hash(await fs.readFile(path.join(root, 'AGENTS.md')))};
  // A draft must never replace a locked contract, final JSON or workbook.
  for (const [file, sha] of snapshots) {
    if (hash(await fs.readFile(file)) !== sha) throw new Error(`试设计期间输入已变化，草稿不得保存：${path.relative(root, file)}`);
  }
  await assertGeneratorPreflightCurrent(root, regression);
  await fs.mkdir(path.dirname(outputPath), {recursive: true});
  await fs.writeFile(outputPath, JSON.stringify(result, null, 2) + '\n', {flag: 'wx'});
  return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const [task, output, flag, reuse, ...extra] = process.argv.slice(2);
  try {
    if (extra.length || flag && (flag !== '--reuse' || !reuse)) throw new Error('用法：node scripts/design-source-contracts.mjs <任务目录> [输出路径] [--reuse 本任务旧草稿路径]');
    const result = await designCurrentSourceContracts(process.cwd(), task, output || `${task}/auto-source-contracts.json`, {reuse});
    console.log(JSON.stringify({...result.汇总, 增量设计: result.增量设计}));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
