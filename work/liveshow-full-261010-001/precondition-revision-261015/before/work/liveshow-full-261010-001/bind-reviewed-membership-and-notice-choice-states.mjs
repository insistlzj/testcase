import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');await verifyMainBasis(process.cwd(),'liveshow-proto');
const c=await read(family+'/user/independent-source-contracts.json'),registry=await read(family+'/reviewed-state-transitions.json');
const groups=[
 {old:'ST-0E30BF0EAE08C1',points:['成功加入切换本人已加入视图'],state:{共同业务对象:'普通用户U1与主播H1粉丝团F1的有效团籍',来源状态:'U1尚未加入F1，满足本次加入条件',触发动作:'U1点击H1的F1加入粉丝团入口并成功加入',执行角色:'普通用户U1本人',操作端:'用户App',目标状态:'U1已加入F1，本人当前为已加入视图',观察端:['用户App']},note:'MainBasis粉丝团未加入视图的加入成功切换已加入，以明确未入F1、已关注H1、门槛0及480成员为前态，由U1本人执行加入观察F1已加入视图。不把H2团、群聊权限或贡献等级继承借此视为覆盖；相关义务另行处理。'},
 {old:'ST-CD3544419F5FAF',points:['首次暂不开启关闭通知说明','首次选择暂不开启后再次登录不重现说明'],state:{共同业务对象:'U1首次通知用途说明的操作选择',来源状态:'首次说明正在展示，U1尚未选择开启或暂不开启',触发动作:'U1点击首次说明的暂不开启',执行角色:'普通用户U1本人',操作端:'用户App',目标状态:'本次说明关闭，已完成选择，后续登录不再展示',观察端:['用户App']},note:'MainBasis5144、5149明确选择后不重复说明，归一为用途说明的选择状态；U1本人关闭并实际退出后用原有效Google授权重新登录观察不重现。不是系统通知权限从未授权到拒绝，也不定义持久化实现、清缓存、换设备或新账号的行为。'}
];
for(const g of groups){const core=g.state,id='ST-'+fingerprint(core).slice(0,16).toUpperCase(),scenes=c.场景契约.filter(x=>!x.尚缺内容.length&&g.points.includes(x.验证子项));assert(g.points.every(p=>scenes.some(x=>x.验证子项===p)));for(const p of scenes){p.状态转换=core;p.状态转换标识=id;p.状态投影复核={说明:g.note,依据:p.来源.map(e=>e.位置)};}
 let st=registry.状态转换.find(x=>x.状态转换标识===id);if(!st){st={...core,状态转换标识:id,证据:[],关联场景:[]};registry.状态转换.push(st);}st.关联场景=[...new Set([...st.关联场景,...scenes.map(x=>x.场景标识)])];for(const e of scenes.flatMap(x=>x.来源))if(!st.证据.some(x=>fingerprint(x)===fingerprint(e)))st.证据.push(e);st.复核说明=g.note;
 g.id=id;g.scenes=scenes.map(x=>x.场景标识);
}
await save(family+'/user/independent-source-contracts.json',c);await save(family+'/reviewed-state-transitions.json',registry);
for(const end of ['user','guild','admin']){const path=family+'/'+end+'/state-transition-baseline.json',b=await read(path);let n=0;for(const g of groups){const old=b.待补转换.find(x=>x.状态转换标识===g.old);if(!old)continue;b.已复核发现.push({...old,建模状态:'已归并当前业务对象基线',原始缺失字段:old.缺失字段,处理去向:[g.id],结果观察场景:g.scenes,复核说明:g.note,复核时间:new Date().toISOString()});b.待补转换=b.待补转换.filter(x=>x.状态转换标识!==g.old);n++;}await save(path,b);const mp=family+'/'+end+'/generation-input-manifest.json',m=await read(mp),script=family+'/bind-reviewed-membership-and-notice-choice-states.mjs';if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前成员加入及首次说明选择的逐对象状态复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(mp,m);console.log(JSON.stringify({端:end,归并当前状态:n,待补转换:b.待补转换.length}));}
