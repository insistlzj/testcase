import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/bind-current-social-list-states.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async f=>JSON.parse(await fs.readFile(f)),save=async(f,v)=>fs.writeFile(f,JSON.stringify(v,null,2)+'\n');
const [contracts,states]=await Promise.all([read(task+'/independent-source-contracts.json'),read(family+'/reviewed-state-transitions.json')]);
const definitions=[
 {共同业务对象:'用户单向拉黑记录',来源状态:'不存在',触发动作:'本人确认拉黑',执行角色:'用户',操作端:'用户App',目标状态:'有效',观察端:['用户App']},
 {共同业务对象:'用户单向拉黑记录',来源状态:'有效',触发动作:'本人确认取消拉黑',执行角色:'用户',操作端:'用户App',目标状态:'不存在',观察端:['用户App']},
];
const create=contracts.场景契约.find(p=>p.验证子项==='确认拉黑后主动方黑名单新增对方'&&!p.尚缺内容.length);
const cancel=contracts.场景契约.find(p=>p.验证子项==='确认取消拉黑移除记录'&&!p.尚缺内容.length);assert.ok(create&&cancel);
let added=0;
for(const [i,p] of [create,cancel].entries()){
 const def=definitions[i],id='ST-'+fingerprint(def).slice(0,16).toUpperCase();
 let t=states.状态转换.find(t=>t.状态转换标识===id);
 if(!t){t={...def,状态转换标识:id,证据:p.来源,关联场景:[]};states.状态转换.push(t);added++;}
 assert.deepEqual(t.观察端,['用户App']);t.关联场景=[...new Set([...t.关联场景,p.场景标识])];
 p.状态转换=structuredClone(def);p.状态转换标识=id;p.投影类型='触发动作';p.投影依据={触发操作步骤:[p.用例契约.操作步骤.find(s=>/点击确认拉黑|二次确认.*确认|点击确认/u.test(s))].filter(Boolean),结果观察端:['用户App'],说明:'共同对象为执行者主动发起的单向记录；另一方独立反向记录不受本次解除影响。状态来自当前黑名单条款和当前已锁定单条设计。'};
 assert.ok(p.投影依据.触发操作步骤.length);
}
const specs=[
 ['同意申请后接收方好友列表新增发起方','ST-B1B2AF3D1310A5A7','触发动作',['点击J1的同意按钮']],
 ['同意申请后发起方好友列表新增接收方','ST-B1B2AF3D1310A5A7','结果观察',[]],
 ['本人删除好友后本人的好友列表移除对方','ST-14710305661E9C38','触发动作',['点击删除好友','点击确认删除']],
 ['对方删除好友后本人的好友列表移除对方','ST-14710305661E9C38','结果观察',[]],
 ['粉丝取消关注后从对应主播列表移除','ST-D86E7E9F47A934A9','结果观察',[]],
 ['粉丝确认拉黑后从对应主播列表移除','ST-9EE893A0C15C8C0C','结果观察',[]],
];
for(const [point,id,type,steps] of specs){const p=contracts.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length),t=states.状态转换.find(t=>t.状态转换标识===id);assert.ok(p&&t,point);for(const step of steps)assert.ok(p.用例契约.操作步骤.includes(step));
 p.状态转换=Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,structuredClone(t[k])]));p.状态转换标识=id;p.投影类型=type;p.投影依据={触发操作步骤:steps,结果观察端:['用户App'],说明:'按既有当前共享转换绑定本端执行者或观察者；另一账号操作写入明确外部配合前提，不将观察者当作触发者。'};t.关联场景=[...new Set([...(t.关联场景||[]),p.场景标识])];
}
// The preserved original discovery witnesses must carry the same projection as
// the independently authored contract they now reference.
for(const p of contracts.场景契约.filter(p=>p.原未完成列表基线)){
 const w=contracts.场景契约.find(w=>!w.原未完成列表基线&&w.验证子项===p.验证子项&&w.状态转换标识);
 if(w)for(const k of ['状态转换','状态转换标识','投影类型','投影依据'])p[k]=structuredClone(w[k]);
}
await save(task+'/independent-source-contracts.json',contracts);await save(family+'/reviewed-state-transitions.json',states);
for(const slug of ['user','guild','admin']){const file=family+'/'+slug+'/generation-input-manifest.json',m=await read(file);
 const local=family+'/'+slug+'/state-transition-baseline.json',baseline=await read(local);
 baseline.状态转换=structuredClone(states.状态转换);
 baseline.说明='本端任务目录保存本批相同的共同状态语义，待补转换和原发现继续保留；渲染只读取本端已登记状态基线。';
 await save(local,baseline);
 // Shared batch state is materialized into the already registered end-local
 // baseline; the input schema requires derived inputs inside that end's task.
 m.输入文件=m.输入文件.filter(e=>e.路径!==family+'/reviewed-state-transitions.json');
 if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前社交列表与共享状态投影',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(file,m);
}
console.log(JSON.stringify({新增共享转换:added,同步本端受控基线:3,绑定既有转换投影:specs.length,范围:'用户App观察；没有虚构后台或公会端入口'}));
