import test from 'node:test';
import assert from 'node:assert/strict';
import {priorityIssues,priorityDistribution,recordPriorityDistribution,assertPriorityDistribution} from './priority-review.mjs';
import {preparationHash} from './execution-preparation.mjs';

const payment = () => ({场景标识:'SC-PAY',优先级:'P1',优先级依据:'重复提交若产生第二笔扣款会造成真实资金损失',
  优先级评估:{验证结果:'同一笔赠礼仅扣款一次',影响对应说明:'核对该操作编号的实际扣款次数，重复扣款直接造成余额损失',风险类型:'重大业务风险',冒烟:false,失败影响:'同一笔赠礼重试导致真实余额被重复扣减',发生条件:'原赠礼结果未知后再次提交同一操作编号',影响范围:'当前观众真实金币余额与该笔交易流水',恢复方式:'需要核对交易流水并纠正错误扣款'}});

test('高风险重复操作或只读余额不能因异常和查询标签降级',()=>{
  assert.deepEqual(priorityIssues(payment()),[]);
  for(const level of ['P2','P3','P4'])assert.ok(priorityIssues({...payment(),优先级:level}).some(x=>x.includes('风险类型不一致')));
  const balance=payment();balance.优先级依据='只读可用余额错误会诱导用户作出错误消费判断';
  assert.deepEqual(priorityIssues(balance),[]);
});
test('低风险金额展示不能仅因金额词升级，P0必须显式为冒烟',()=>{
  const field=payment();field.优先级='P2';field.优先级评估.风险类型='主要功能';
  field.优先级依据='历史赠礼数量显示错误仅影响当前记录核对';
  assert.deepEqual(priorityIssues(field),[]);
  field.优先级='P1';assert.ok(priorityIssues(field).length);
  field.优先级='P0';field.优先级评估.风险类型='核心可用性';assert.ok(priorityIssues(field).some(x=>x.includes('冒烟')));
});
test('缺等级、套话及缺少具体评估不得批准，修改评估使准备哈希变化',()=>{
  for(const change of [p=>delete p.优先级,p=>delete p.优先级评估,p=>p.优先级依据='影响业务结果',p=>p.优先级评估.恢复方式='正常测试']){
    const p=payment();change(p);assert.ok(priorityIssues(p).length);
  }
  const p=payment(),before=preparationHash(p);p.优先级评估.影响范围='当前订单及其关联观众真实钱包';assert.notEqual(preparationHash(p),before);
});
test('提示断言不能沿用实际扣款断言的分级映射，映射解释不能缺省',()=>{
  const p=payment();p.用例契约={预期结果:['显示提交成功提示']};
  assert.ok(priorityIssues(p).some(s=>s.includes('唯一预期不一致')));
  p.优先级评估.验证结果='显示提交成功提示';delete p.优先级评估.影响对应说明;
  assert.ok(priorityIssues(p).some(s=>s.includes('影响对应说明')));
});
test('P3/P4为零和依据重复触发复核而非配额，结论及来源契约变化使分布记录失效',()=>{
  const plans=[payment()],signals=priorityDistribution(plans).复核信号;
  assert.ok(signals.includes('P3为零'));assert.ok(signals.includes('P4为零'));
  assert.throws(()=>recordPriorityDistribution(plans,[]),/逐项/);
  const report=recordPriorityDistribution(plans,signals.map(信号=>({信号,结论:'当前仅覆盖重复扣款风险，其他低风险场景不在本测试范围'})));
  assert.doesNotThrow(()=>assertPriorityDistribution(plans,report));
  assert.throws(()=>assertPriorityDistribution(plans,undefined));
  plans[0].用例契约={操作步骤:['重复提交同一交易编号']};assert.throws(()=>assertPriorityDistribution(plans,report),/失效/);
  assert.ok(priorityDistribution([payment(),{...payment(),场景标识:'SC-PAY2'}]).复核信号.some(x=>x.includes('依据重复')));
});
