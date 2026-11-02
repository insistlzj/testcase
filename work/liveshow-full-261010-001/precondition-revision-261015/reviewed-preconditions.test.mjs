import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import test from 'node:test';
import {refinePreconditions,normalizeSessionOwner} from '../reviewed-preconditions.mjs';

test('所有当前场景精简重复执行稳定，保持步骤及业务断言', async () => {
  let checked = 0;
  for (const end of ['user','guild','admin']) {
    const source = JSON.parse(await fs.readFile(`work/liveshow-full-261010-001/${end}/independent-source-contracts.json`));
    for (const plan of source.场景契约.filter(p=>!p.尚缺内容.length&&p.用例契约)) {
      const old = structuredClone(plan), first = refinePreconditions(structuredClone(plan));
      assert.deepEqual(first.用例契约.操作步骤, old.用例契约.操作步骤);
      assert.deepEqual(first.用例契约.预期结果, old.用例契约.预期结果);
      assert(first.用例契约.前置条件.every(s=>typeof s==='string'&&s.trim()));
      assert.deepEqual(refinePreconditions(structuredClone(first)), first, plan.验证子项);
      checked++;
    }
  }
  assert(checked>0);
});

test('重复S2修饰语修复不再追加，字段场景不携带整套证件', () => {
  const p={页面:['guild-application-form.html'],验证子项:'入会表申请公会采用选择结果',用例契约:{前置条件:['U1已登录并选中公会甲','本人照片及KTP、SIM图片','本轮图片素材实际位置：/tmp/photo.png'],操作步骤:['查看申请公会名称'],预期结果:['申请公会名称为公会甲']}};
  assert.deepEqual(refinePreconditions(p).用例契约.前置条件,['U1已登录并选中公会甲']);
  assert(!p.环境准备);
  const repair=normalizeSessionOwner;
  for(const s of ['S2另有100金币消费','H2的S2另有100金币消费','H2的'.repeat(169)+'S2另有100金币消费']) {
    assert.equal(repair(s),'H2的S2另有100金币消费');assert.equal(repair(repair(s)),repair(s));
  }
});
