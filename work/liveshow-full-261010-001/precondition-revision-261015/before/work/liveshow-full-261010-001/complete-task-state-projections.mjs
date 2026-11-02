import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const registry=await read(`${family}/reviewed-state-transitions.json`),contracts=await read(`${family}/user/independent-source-contracts.json`);
let added=0,corrected=0;
for(const scene of contracts.场景契约)if(scene.状态转换?.共同业务对象==='密码房当前在线观众准入'&&scene.状态转换.执行角色==='观众')scene.状态转换.执行角色='主播';
for(const row of registry.状态转换)if(row.状态转换标识==='ST-53925BF3CD81E72B'&&row.执行角色==='观众'){
 row.执行角色='主播';row.复核说明='主播执行密码修改，观众仅在本端观察仍在线；执行角色与观察角色分别记录，不把观众视作密码修改执行者';row.观察角色=['观众'];corrected++;
 for(const id of row.关联场景){const scene=contracts.场景契约.find(x=>x.场景标识===id);if(scene?.状态转换)scene.状态转换.执行角色='主播';}
}
for(const row of registry.状态转换)if(row.状态转换标识==='ST-53925BF3CD81E72B'&&row.执行角色==='主播'){
 const scene=contracts.场景契约.find(x=>x.场景标识==='SC-F4F9751414FB94');if(scene?.状态转换?.执行角色!=='主播')throw Error('触发角色未同步当前独立契约');
 row.原状态转换标识=row.状态转换标识;row.状态转换标识=`ST-${fingerprint(scene.状态转换).slice(0,16).toUpperCase()}`;row.标识变更原因='执行角色从观察观众修正为实际修改密码的主播，重新绑定按状态内容计算的标识；原标识保留追溯';
}
for(const kind of ['观看直播','送出礼物','分享直播间'])for(const [point,action,to] of [[`${kind}领取后显示下一档`,'成功领取当前已达成条件的奖励','当前档已领取，展示下一档未完成条件'],[`${kind}领取失败给出失败提示`,'当前条件奖励领取请求失败','当前条件仍达成未领取，可重试']]){
 const scene=contracts.场景契约.find(x=>x.验证子项===point&&!x.尚缺内容.length);if(!scene)throw Error('状态的当前独立场景缺失：'+point);
 const fields={共同业务对象:`当日${kind}任务当前条件`,来源状态:'当前条件已达成而未领取',触发动作:action,执行角色:'普通用户',操作端:'用户App',目标状态:to,观察端:['用户App']},id=`ST-${fingerprint(fields).slice(0,16).toUpperCase()}`;
 scene.状态转换=fields;
 if(!registry.状态转换.some(x=>x.状态转换标识===id)){registry.状态转换.push({...fields,状态转换标识:id,证据:scene.来源,关联场景:[scene.场景标识],复核说明:'基于当前MainBasis逐条件领取和失败重试规则建立状态；各任务分别投影，不把查看前已准备状态当作执行领取动作'});added++;}
}
await save(`${family}/reviewed-state-transitions.json`,registry);await save(`${family}/user/independent-source-contracts.json`,contracts);
for(const end of ['user','guild','admin']){const p=`${family}/${end}/generation-input-manifest.json`,manifest=await read(p),script=`${family}/complete-task-state-projections.mjs`;if(!manifest.输入文件.some(x=>x.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前任务逐条件状态及密码修改触发角色复核',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,manifest);}
console.log(JSON.stringify({新增任务状态:added,修正触发角色:corrected,原状态标识保留追溯:'ST-53925BF3CD81E72B'}));
