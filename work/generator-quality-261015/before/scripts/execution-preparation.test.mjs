import test from 'node:test';
import assert from 'node:assert/strict';
import {selectPreparation, preparationHash, preparationIssues, assertPreparation} from './execution-preparation.mjs';
const plan = () => ({场景标识:'SC-1',执行角色:'管理员',目标端:'后台',入口:'详情',来源:[{原文:'显示开始时间'}],优先级:'P2',优先级依据:'普通时间字段读取',用例契约:{前置条件:['已登录','整套无关礼物流水'],操作步骤:['查看开始时间'],预期结果:['开始时间为09:00']}});
function reviewed() {return selectPreparation(plan(),[{条件:'已登录',用途:'入口权限',必要性:'无会话不能进入记录页',关联步骤:[1]}],{删去条件的影响:'删除登录条件将不能进入记录页；礼物流水不影响时间字段，未选入',优先级判断:'只读时间字段，不改变资产或场次状态'});}
test('作者显式选择必要条件，不自动复制公共样本',()=>{const p=reviewed();assert.deepEqual(p.用例契约.前置条件,['已登录']);assert.deepEqual(preparationIssues(p),[]);});
test('任何条件、断言、优先级及证据变化使复核失效',()=>{for(const modify of [p=>p.用例契约.前置条件.push('无关数据'),p=>p.用例契约.预期结果[0]='其他结果',p=>p.优先级='P1',p=>p.来源.push({原文:'新规则'})]){const p=reviewed();modify(p);assert.throws(()=>assertPreparation(p),/失效/);}});
test('用途不能悬空或遗漏，自动写通过无效',()=>{const p=reviewed();p.执行准备设计.条件用途[0].关联步骤=[9];assert.throws(()=>assertPreparation(p),/实际步骤/);delete p.执行准备设计;p.设计复核={状态:'通过'};assert.throws(()=>assertPreparation(p),/缺少执行准备/);});
test('受控故障需要完整方法及已具备的环境依据',()=>{const p=reviewed();p.执行准备设计.依赖类型='依赖受控服务';p.执行准备设计.受控准备={对象:'保存请求',触发时点:'点击保存后',模拟方式:'拦截该请求',恢复方式:'移除规则',准备依据:{路径:'work/current/environment-verification.json',SHA256:'a'.repeat(64)},环境状态:'待准备'};assert.throws(()=>assertPreparation(p),/尚未具备/);p.执行准备设计.受控准备.环境状态='已具备';assert.doesNotThrow(()=>assertPreparation(p));delete p.执行准备设计.受控准备.恢复方式;assert.throws(()=>assertPreparation(p),/恢复方式/);});
test('迁移基线只允许原样旧设计，禁止沿用到修改后设计',()=>{const p=plan(),legacy={'SC-1':preparationHash(p)};assert.equal(assertPreparation(p,legacy),'遗留设计未重新语义复核');p.用例契约.前置条件.pop();assert.throws(()=>assertPreparation(p,legacy),/缺少执行准备/);assert.throws(()=>assertPreparation(plan()),/缺少执行准备/);});
