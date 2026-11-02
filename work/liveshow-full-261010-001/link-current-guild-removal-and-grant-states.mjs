import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const states=await read(`${family}/reviewed-state-transitions.json`),contracts=await read(`${family}/guild/independent-source-contracts.json`);
const removal=states.状态转换.find(t=>t.状态转换标识==='ST-9F9011077E2421D4');assert.ok(removal);
const grantCore={共同业务对象:'运营账号O1虚拟金币余额',来源状态:'O1虚拟金币余额20',触发动作:'公会确认向O1发放50虚拟金币',执行角色:'公会长',操作端:'公会App',目标状态:'O1虚拟金币余额70',观察端:['公会App']},grantId='ST-9F84791E84E4593F';
let grant=states.状态转换.find(t=>t.状态转换标识===grantId);
if(!grant){grant={...grantCore,状态转换标识:grantId,证据:[],关联场景:[],说明:'由当前允许在锁定条件下合法发放、账号月额度与余额计算规则归一化；20、50、70与80、30为本轮具体测试数据，不新增业务阈值'};states.状态转换.push(grant);}
if(grant.来源状态!==grantCore.来源状态||grant.目标状态!==grantCore.目标状态){grant.原余额与额度合并状态={来源状态:grant.来源状态,目标状态:grant.目标状态};Object.assign(grant,grantCore);grant.必要条件=['O1本月已发20，单账号月额度100；G1本月已发20、公会月额度200，本次50在有效可发80之内'];}
const creationCore={共同业务对象:'公会G1的运营账号NavOper123',来源状态:'该运营账号不存在',触发动作:'公会确认创建有效运营账号',执行角色:'公会长',操作端:'公会App',目标状态:'该运营账号已创建',观察端:['公会App']},creationId=`ST-${fingerprint(creationCore).slice(0,16).toUpperCase()}`;
let creation=states.状态转换.find(t=>t.状态转换标识===creationId);
if(!creation){creation={...creationCore,状态转换标识:creationId,证据:[],关联场景:[],说明:'以本轮创建表单的唯一测试账号和所属公会建立从不存在到已创建的状态；样本登录名和名称不是业务阈值'};states.状态转换.push(creation);}
const specs=[[removal,['本次移除使待审L01失效','本次移除在L01记录明确原因','本次移除在L01记录实际时点']],[grant,['运营平台停用仍可向O1发放五十','运营管理权限关闭仍可向O1发放五十']],[creation,['运营列表创建入口形成本会新账号']]];let linked=0;
for(const [transition,points]of specs)for(const point of points){
 const matches=contracts.场景契约.filter(p=>p.验证子项===point&&!p.尚缺内容.length);assert.ok(matches.length,point);
 for(const p of matches){if(p.状态转换标识===transition.状态转换标识&&p.状态转换?.来源状态===transition.来源状态&&p.状态转换?.目标状态===transition.目标状态)continue;
  if(transition===grant){assert.ok(p.用例契约.操作步骤.includes('输入发放数量50'));assert.equal(p.用例契约.预期结果[0],'O1账户余额为20+50=70虚拟金币');assert.ok(p.用例契约.前置条件.some(x=>x.includes('单账号月额度100、公会月额度200')));}
  p.状态转换=Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,transition[k]]));p.状态转换标识=transition.状态转换标识;
  p.状态投影复核={依据:p.来源.map(e=>e.位置),说明:'依据当前锁定来源和已设计的本人操作、同一对象及单一结果关联状态；不由历史用例或导出表推断业务'};
  transition.关联场景=[...new Set([...(transition.关联场景||[]),p.场景标识])];for(const e of [...p.来源,...(transition===grant?p.入口证据.filter(e=>/账户余额|月剩余额度/.test(e.原文)):transition===creation?p.入口证据.filter(e=>/创建账号|全平台唯一|默认启用|默认 0/.test(e.原文)):[])])if(!transition.证据.some(x=>fingerprint(x)===fingerprint(e)))transition.证据.push(e);linked++;
 }
}
await save(`${family}/guild/independent-source-contracts.json`,contracts);await save(`${family}/reviewed-state-transitions.json`,states);
for(const end of ['user','guild','admin']){const task=`${family}/${end}`,m=await read(`${task}/generation-input-manifest.json`),script=`${family}/link-current-guild-removal-and-grant-states.mjs`;if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前公会移除与合法发放状态映射',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);}
console.log(JSON.stringify({当前场景关联:linked,合法发放转换:grantId,当前已建模状态转换:states.状态转换.length}));
