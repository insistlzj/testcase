import test from 'node:test';
import assert from 'node:assert/strict';
import {similarCaseGroups, similarCaseReviewIssues} from './similar-case-review.mjs';

const row = (id, result = '数量为1') => ({用例编号:id,功能模块:'统计',功能结构:'当日统计（管理员视角）',
  优先级:'P2',前置条件:['管理员已登录'],操作步骤:['进入当日统计','查看数量'],
  预期结果:[result],备注:['测试数据：只有一笔有效记录'],流程编号:''});
const review = cases => ({...similarCaseGroups(cases)[0],判定:'共享执行',判定理由:'同一统计页操作一次后核对两个独立结果'});

test('相同操作只是复核候选，关键备注数据不同不能当作相同准备', () => {
  const cases = [row('A'),row('B')];
  assert.equal(similarCaseGroups(cases).length,1);
  assert.ok(similarCaseReviewIssues(cases,[review(cases)]).some(s=>s.includes('相同观察结果')));
  cases[1].备注=['测试数据：有两笔有效记录'];
  assert.equal(similarCaseGroups(cases).length,0);
  assert.deepEqual(similarCaseReviewIssues(cases,undefined),[]);
});
test('缺复核、重复复核、陈旧内容及仅声明已合并均不能导出', () => {
  const cases=[row('A'),row('B','总额为10')], r=review(cases);
  assert.ok(similarCaseReviewIssues(cases,undefined).length);
  assert.deepEqual(similarCaseReviewIssues(cases,[r]),[]);
  assert.ok(similarCaseReviewIssues(cases,[r,r]).length);
  assert.ok(similarCaseReviewIssues(cases,[{...r,判定:'业务等价'}]).some(s=>s.includes('先合并')));
  cases[1].预期结果=['总额为20'];
  assert.ok(similarCaseReviewIssues(cases,[r]).some(s=>s.includes('失效')));
});
test('跨入口相同正文不自动合并，独立保留必须逐条说明差异', () => {
  const cases=[row('A'),{...row('B'),功能结构:'另一统计入口（管理员视角）'}], r=review(cases);
  assert.ok(similarCaseReviewIssues(cases,[r]).some(s=>s.includes('同一执行场景')));
  r.判定='独立覆盖';
  assert.ok(similarCaseReviewIssues(cases,[r]).some(s=>s.includes('逐条')));
  r.逐条差异=[{用例编号:'A',独立价值:'当前入口读取当日统计服务结果'},
    {用例编号:'B',独立价值:'另一入口的独立处理路径，需结合当前入口证据复核'}];
  assert.deepEqual(similarCaseReviewIssues(cases,[r]),[]);
  r.逐条差异[1].独立价值='按规则保留';
  assert.ok(similarCaseReviewIssues(cases,[r]).length);
});
