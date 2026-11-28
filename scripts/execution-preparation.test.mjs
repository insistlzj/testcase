import test from 'node:test';
import assert from 'node:assert/strict';
import {selectPreparation, preparationHash, preparationIssues, assertPreparation,recordPreparationReview} from './execution-preparation.mjs';
import {selectPreparationProfile} from './preparation-design.mjs';

test('新增复核拒绝复述条件冒充因果证明',()=>{
 const p=reviewed();p.执行准备设计.条件用途[0].必要性='本条以「已登录」作为独立初始对象或数据；需据此核对结果，删去后无法确定该比较基准。';
 assert.throws(()=>recordPreparationReview(p,'逐项检查了数据'),/仅复述条件/);
});
test('状态映射由源作者指定，不能将所有依赖默认关联入口',()=>{
 const profile={标识:'state',选用:['state'],数据池:{state:['记录已确认','状态隔离','未确认记录不进入统计',[1]]},删去条件的影响:'确认状态决定统计集合',优先级判断:'只读统计'};
 const p=plan();selectPreparationProfile(p,profile);assert.deepEqual(p.执行准备设计.条件用途[0].关联步骤,[1]);
 delete profile.数据池.state[3];assert.throws(()=>selectPreparationProfile(plan(),profile),/必须明确关联/);
});
const plan = () => ({场景标识:'SC-1',执行角色:'管理员',目标端:'后台',入口:'详情',来源:[{原文:'显示开始时间'}],优先级:'P2',优先级依据:'开始时间字段错误会导致当前场次时间核对失败',优先级评估:{验证结果:'开始时间为09:00',影响对应说明:'时间值本身是本条核对对象，错误影响当前场次时间核对',风险类型:'主要功能',冒烟:false,失败影响:'开始时间显示错误导致记录查询误判',发生条件:'管理员打开已结束场次记录详情',影响范围:'仅当前场次时间字段读取与核对',恢复方式:'可重新查询服务端记录进行核对'},用例契约:{前置条件:['已登录','整套无关礼物流水'],操作步骤:['查看开始时间'],预期结果:['开始时间为09:00']}});
function reviewed() {return recordPreparationReview(selectPreparation(plan(),[{条件:'已登录',用途:'入口权限',必要性:'无会话不能进入记录页',关联步骤:[1]}],{删去条件的影响:'删除登录条件将不能进入记录页；礼物流水不影响时间字段，未选入',优先级判断:'只读时间字段，不改变资产或场次状态'}),'登录决定记录入口，送礼流水不影响开始时间，逐项排除后只保留会话');}
test('作者显式选择必要条件，不自动复制公共样本',()=>{const p=reviewed();assert.deepEqual(p.用例契约.前置条件,['已登录']);assert.deepEqual(preparationIssues(p),[]);});
test('任何条件、断言、优先级及证据变化使复核失效',()=>{for(const modify of [p=>p.用例契约.前置条件.push('无关数据'),p=>p.用例契约.预期结果[0]='其他结果',p=>p.优先级='P1',p=>p.来源.push({原文:'新规则'})]){const p=reviewed();modify(p);assert.throws(()=>assertPreparation(p),/失效/);}});
test('用途不能悬空或遗漏，自动写通过无效',()=>{const p=reviewed();p.执行准备设计.条件用途[0].关联步骤=[9];assert.throws(()=>assertPreparation(p),/实际步骤/);delete p.执行准备设计;p.设计复核={状态:'通过'};assert.throws(()=>assertPreparation(p),/缺少执行准备/);});
test('受控故障需要完整方法及已具备的环境依据',()=>{const p=reviewed();p.执行准备设计.依赖类型='依赖受控服务';p.执行准备设计.受控准备={对象:'保存请求',触发时点:'点击保存后',模拟方式:'拦截该请求',恢复方式:'移除规则',准备依据:{路径:'work/current/environment-verification.json',SHA256:'a'.repeat(64)},环境状态:'待准备'};assert.throws(()=>assertPreparation(p),/尚未具备/);p.执行准备设计.受控准备.环境状态='已具备';recordPreparationReview(p,'保存请求的拦截方法与恢复方式已核对，环境依据对应本轮验收记录');assert.doesNotThrow(()=>assertPreparation(p));delete p.执行准备设计.受控准备.恢复方式;assert.throws(()=>assertPreparation(p),/恢复方式/);});
test('迁移基线只允许原样旧设计，禁止沿用到修改后设计',()=>{const p=plan(),legacy={'SC-1':preparationHash(p)};assert.equal(assertPreparation(p,legacy,{allowLegacy:true}),'遗留设计未重新语义复核');p.用例契约.前置条件.pop();assert.throws(()=>assertPreparation(p,legacy),/缺少执行准备/);assert.throws(()=>assertPreparation(plan()),/缺少执行准备/);});
