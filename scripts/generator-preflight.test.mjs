import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {runGeneratorPreflight, assertGeneratorPreflightCurrent} from './generator-preflight.mjs';

const names = ['generator-quality.test.mjs', 'precondition-quality.test.mjs', 'validate-testcase-json.test.mjs',
  'testcase-design.test.mjs', 'source-contract-design.test.mjs', 'source-granularity.test.mjs', 'scope-scenario-design.test.mjs', 'execution-preparation.test.mjs'];
async function fixture() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'generator-preflight-'));
  await fs.mkdir(path.join(root, 'scripts'));
  await fs.writeFile(path.join(root, 'AGENTS.md'), 'fixture workflow v1');
  await fs.writeFile(path.join(root, 'scripts/generator-preflight.mjs'), '// fixture version only\n');
  await fs.writeFile(path.join(root, 'scripts/fixture-guard.mjs'), 'export const valid=true;\n');
  for (const name of names) await fs.writeFile(path.join(root, 'scripts', name),
    "import test from 'node:test';import assert from 'node:assert/strict';import {valid} from './fixture-guard.mjs';test('isolated harness fixture',()=>assert.equal(valid,true));\n");
  return root;
}

test('公共反例先通过才放行，绑定传递依赖，版本变化不复用旧结果', async () => {
  const root = await fixture();
  try {
    const first = await runGeneratorPreflight(root);
    assert.equal(first.状态, '通过'); assert.equal(first.测试数, 8);
    assert(first.输入版本.some(v => v.路径 === 'scripts/fixture-guard.mjs'));
    const originalHash = first.内容SHA256;
    await assertGeneratorPreflightCurrent(root, first);
    first.状态 = '被调用者篡改';
    assert.equal((await runGeneratorPreflight(root)).状态, '通过');
    first.状态 = '通过';
    await fs.writeFile(path.join(root, 'scripts/fixture-guard.mjs'), 'export const valid=false;\n');
    await assert.rejects(assertGeneratorPreflightCurrent(root, first), /版本已失效/);
    await assert.rejects(runGeneratorPreflight(root), /生成前反例检查失败/);
    await fs.writeFile(path.join(root, 'scripts/fixture-guard.mjs'), 'export const valid=true;\n');
    await fs.writeFile(path.join(root, 'AGENTS.md'), 'fixture workflow v2');
    assert.notEqual((await runGeneratorPreflight(root)).内容SHA256, originalHash);
  } finally { await fs.rm(root, {recursive: true, force: true}); }
});

test('跳过测试或测试期间改规则都不能获得前置放行', async () => {
  const root = await fixture();
  try {
    await fs.writeFile(path.join(root, 'scripts', names[0]), "import test from 'node:test';test.skip('fixture skipped',()=>{});\n");
    await assert.rejects(runGeneratorPreflight(root), /完整通过结果/);
    await fs.writeFile(path.join(root, 'scripts', names[0]),
      "import test from 'node:test';import fs from 'node:fs/promises';test('fixture changes workflow',async()=>{await fs.writeFile('AGENTS.md','changed during checks');});\n");
    await assert.rejects(runGeneratorPreflight(root), /检查期间规则或工具变化/);
  } finally { await fs.rm(root, {recursive: true, force: true}); }
});
