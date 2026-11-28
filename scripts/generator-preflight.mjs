import fs from 'node:fs/promises';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {pathToFileURL} from 'node:url';
import {hash} from './evidence-discovery.mjs';

const execute = promisify(execFile);
export const generatorPreflightTests = Object.freeze(['validate-generation-input.test.mjs', 'priority-review.test.mjs', 'similar-case-review.test.mjs', 'generator-quality.test.mjs', 'precondition-quality.test.mjs', 'validate-testcase-json.test.mjs',
  'testcase-design.test.mjs', 'source-contract-design.test.mjs', 'source-granularity.test.mjs', 'scope-scenario-design.test.mjs', 'execution-preparation.test.mjs']);
const tests = generatorPreflightTests;
const runs = new Map();

async function versions(root) {
  const files = new Set(['AGENTS.md', 'scripts/generator-preflight.mjs', ...tests.map(name => `scripts/${name}`)]);
  const bytes = new Map();
  const pending = [...files].filter(p => p.endsWith('.mjs'));
  while (pending.length) {
    const file = pending.pop(), data = await fs.readFile(path.join(root, file));
    bytes.set(file, data);
    const source = data.toString('utf8');
    for (const match of source.matchAll(/(?:from\s*|import\s*\()\s*['"](\.\.?\/[^'"]+\.mjs)['"]/gu)) {
      const dependency = path.posix.normalize(path.posix.join(path.posix.dirname(file), match[1]));
      if (!dependency.startsWith('scripts/')) throw new Error('生成前测试依赖越出scripts目录');
      if (!files.has(dependency)) { files.add(dependency); pending.push(dependency); }
    }
  }
  return Promise.all([...files].sort().map(async file => ({路径: file, SHA256: hash(bytes.get(file) || await fs.readFile(path.join(root, file)))})));
}

// Reuse only within this process and only with identical test, tool and rule
// bytes. No persisted report or previous task can approve the current run.
export async function runGeneratorPreflight(root) {
  const inputs = await versions(root), key = hash([path.resolve(root), inputs]);
  if (!runs.has(key)) runs.set(key, (async () => {
    let output;
    try {
      // A nested Node test runner must not inherit its parent's binary test IPC.
      const {NODE_TEST_CONTEXT, ...environment} = process.env;
      output = await execute(process.execPath, ['--test', '--test-reporter=tap', ...tests.map(name => `scripts/${name}`)],
        {cwd: root, env: environment, encoding: 'utf8', maxBuffer: 2 * 1024 * 1024, timeout: 60000});
    } catch (error) {
      const failures = String(error.stdout || '').split('\n').filter(line => /^not ok /u.test(line));
      throw new Error(`生成前反例检查失败，停止当前自动设计入口；先修正共用质量接口：${failures.join('；') || error.message}`);
    }
    const count = label => Number(output.stdout.match(new RegExp(`^# ${label} (\\d+)$`, 'mu'))?.[1]);
    const total = count('tests'), passed = count('pass');
    if (!(total > 0 && total === passed && count('fail') === 0 && count('cancelled') === 0 && count('skipped') === 0))
      throw new Error('生成前反例检查没有形成完整通过结果，不得开始批量设计');
    if (hash(await versions(root)) !== hash(inputs)) throw new Error('反例检查期间规则或工具变化，检查结果失效');
    return {状态: '通过', 检查范围: '生成器正反例与共用质量接口；不代替业务语义复核',
      测试数: total, 通过数: passed, 失败数: 0, 输入版本: inputs, 内容SHA256: key};
  })());
  try { return structuredClone(await runs.get(key)); }
  catch (error) { runs.delete(key); throw error; }
}

export async function assertGeneratorPreflightCurrent(root, report) {
  const inputs = await versions(root);
  if (report?.状态 !== '通过' || report.内容SHA256 !== hash([path.resolve(root), inputs]))
    throw new Error('生成前反例检查版本已失效，修正受影响工具后重新检查');
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try { console.log(JSON.stringify(await runGeneratorPreflight(process.cwd()), null, 2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
