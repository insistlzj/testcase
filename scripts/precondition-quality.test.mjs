import assert from 'node:assert/strict';
import test from 'node:test';
import {preconditionIssues} from './precondition-quality.mjs';

test('拒绝明确的造数流程，不将已完成状态或时间数据误判为动作',()=>{
 assert(preconditionIssues(['准备方法：先创建账号再发币']).length);
 assert(preconditionIssues(['正常弹窗输入99金币后平台将账号月额度调为30金币，再确认拒绝99']).length);
 assert.deepEqual(preconditionIssues(['账号本月仅成功发放10金币、20金币','举报23:30提交，次日00:30确认']),[]);
});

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
