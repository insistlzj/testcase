import assert from 'node:assert/strict';
import test from 'node:test';
import {preconditionIssues} from './precondition-quality.mjs';

test('拒绝重复追加、重复条件及混入前置的通用素材说明', () => {
  assert(preconditionIssues(['H2的H2的H2的S2另有100金币消费']).length);
  assert(preconditionIssues(['U1已登录', 'U1已登录。']).length);
  assert(preconditionIssues(['账号正常；后台已经完成当前申请的状态同步', '后台已经完成当前申请的状态同步；没有其他申请']).length);
  assert(preconditionIssues(['本轮图片素材实际位置：/tmp/photo.png']).length);
  assert(preconditionIssues(['证件位置素材仅用于上传与资源区分']).length);
});

test('不因长度、跨端依赖、同一对象或边界输入而删除必要条件', () => {
  assert.deepEqual(preconditionIssues({}), []);
  assert.deepEqual(preconditionIssues([
    'U1已登录且有查询权限；H2的S2另有100金币消费',
    '输入样本为AAAAAAAAAAAAAAAA，长度16；本条验证长度上限',
    '外部配合：公会长C1在公会端通过J1，11:00完成，状态同步后查询',
    '统计范围内S1收益100、S2收益200；范围外S3收益900，不纳入统计',
  ]), []);
});
