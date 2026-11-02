import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');await verifyMainBasis(process.cwd(),'liveshow-proto');
const c=await read(family+'/guild/independent-source-contracts.json'),registry=await read(family+'/reviewed-state-transitions.json');
const groups=[{old:'ST-7F908DD2D9CFEF',points:['停用公会长显示停用提示','停用公会长拒绝登录'],state:{共同业务对象:'公会App登录会话',来源状态:'公会长A1账号停用，当前未登录',触发动作:'A1本人输入正确账号密码点击登录',执行角色:'公会长A1本人',操作端:'公会App',目标状态:'仍未建立公会App登录会话，停留登录页并提示账号已停用',观察端:['公会App']},note:'回读MainBasis7173、7181，以账号已停用且正确凭据为前态，点击登录才是本次动作，提示和停留当前登录页分别观察；不是本次点击导致账号从启用变停用，不影响同公会主播账号。'}];
for(const g of groups){const core=g.state,id='ST-'+fingerprint(core).slice(0,16).toUpperCase(),scenes=c.场景契约.filter(x=>!x.尚缺内容.length&&g.points.includes(x.验证子项));assert(g.points.every(p=>scenes.some(x=>x.验证子项===p)));for(const p of scenes){p.状态转换=core;p.状态转换标识=id;p.状态投影复核={说明:g.note,依据:p.来源.map(e=>e.位置)};}
 let st=registry.状态转换.find(x=>x.状态转换标识===id);if(!st){st={...core,状态转换标识:id,证据:[],关联场景:[]};registry.状态转换.push(st);}st.关联场景=[...new Set([...st.关联场景,...scenes.map(x=>x.场景标识)])];for(const e of scenes.flatMap(x=>x.来源))if(!st.证据.some(x=>fingerprint(x)===fingerprint(e)))st.证据.push(e);st.复核说明=g.note;
 g.id=id;g.scenes=scenes.map(x=>x.场景标识);
}
await save(family+'/guild/independent-source-contracts.json',c);await save(family+'/reviewed-state-transitions.json',registry);
for(const end of ['user','guild','admin']){const path=family+'/'+end+'/state-transition-baseline.json',b=await read(path);let n=0;for(const g of groups){const old=b.待补转换.find(x=>x.状态转换标识===g.old);if(!old)continue;b.已复核发现.push({...old,建模状态:'已归并当前业务对象基线',原始缺失字段:old.缺失字段,处理去向:[g.id],结果观察场景:g.scenes,复核说明:g.note,复核时间:new Date().toISOString()});b.待补转换=b.待补转换.filter(x=>x.状态转换标识!==g.old);n++;}await save(path,b);const mp=family+'/'+end+'/generation-input-manifest.json',m=await read(mp),script=family+'/bind-reviewed-disabled-guild-login-state.mjs';if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前停用公会长登录会话保持的逐对象复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(mp,m);console.log(JSON.stringify({端:end,归并当前状态:n,待补转换:b.待补转换.length}));}
