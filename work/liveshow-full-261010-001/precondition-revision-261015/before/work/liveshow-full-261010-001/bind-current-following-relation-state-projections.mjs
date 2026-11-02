import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/bind-current-following-relation-state-projections.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');await verifyMainBasis(process.cwd(),'liveshow-proto');
const c=await read(`${task}/independent-source-contracts.json`),states=await read(`${family}/reviewed-state-transitions.json`),m=await read(`${task}/generation-input-manifest.json`),rows=[];
for(const p of c.场景契约.filter(p=>p.规则标识.includes('BR-050FE720B2E148')&&p.状态转换&&!p.尚缺内容.length)){
 const t=states.状态转换.find(t=>t.状态转换标识===`ST-${fingerprint(p.状态转换).slice(0,16).toUpperCase()}`);assert(t&&t.关联场景.includes(p.场景标识));
 const steps=p.用例契约.操作步骤.filter(s=>s.includes('执行取消关注')||s==='点击确认拉黑按钮');assert.equal(steps.length,1);
 Object.assign(p,{状态转换标识:t.状态转换标识,投影类型:'触发动作',投影依据:{触发操作步骤:steps,结果观察端:['用户App'],说明:'本条执行者本人取消关注或确认拉黑；返回本人关注列表观察该关系立即移除，其他账号或端的影响不由本条代替'}});rows.push({场景:p.场景标识,状态转换:t.状态转换标识,触发步骤:steps});
}
assert.equal(rows.length,4);await save(`${task}/independent-source-contracts.json`,c);const report=`${task}/following-relation-state-projection-review.json`;await save(report,{说明:'当前关注关系来源设计的本端实际触发和观察绑定，不读取候选或工作簿',投影:rows});
for(const [p,role]of [[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:role,内容类型:'当前关注关系状态转换投影复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({本端状态投影:rows.length}));
