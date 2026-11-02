import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const states=await read(`${family}/reviewed-state-transitions.json`),contracts=await read(`${family}/user/independent-source-contracts.json`);let count=0;
for(const kind of ['social','club']){
 const core=kind==='social'?{共同业务对象:'U1与U2的好友及双向关注关系',来源状态:'U1处于七日注销冷静期，原好友及关注关系保留',触发动作:'七日期满且U1未取消注销，系统执行期满关系解除',执行角色:'系统',操作端:'系统',目标状态:'U1与U2原好友及双向关注关系解除',观察端:['用户App']}:{共同业务对象:'主播H1创建的粉丝团F1及成员U2访问关系',来源状态:'H1处于七日注销冷静期，F1及U2团籍和群聊访问保留',触发动作:'七日期满且H1未取消注销，系统执行创建粉丝团解散',执行角色:'系统',操作端:'系统',目标状态:'F1解散，U2原F1团籍及群聊访问解除',观察端:['用户App']};
 const id=`ST-${fingerprint(core).slice(0,16).toUpperCase()}`;
 let st=states.状态转换.find(t=>t.状态转换标识===id);
 if(!st){st={...core,状态转换标识:id,证据:[],关联场景:[],说明:'仅归一化当前注销期满条款中已有直接观察的社交或粉丝团子转换；不据此声称账号及全部相关数据删除已闭环，不定义后台执行机制或超出来源的完成时限'};states.状态转换.push(st);}
 const matches=contracts.场景契约.filter(p=>!p.尚缺内容.length&&(kind==='social'?p.验证子项.startsWith('注销期满U2本人'):p.验证子项.startsWith('注销期满成员侧F1')));
 assert.equal(matches.length,3);
 for(const p of matches){assert.ok(p.用例契约.前置条件.some(s=>s.includes('期满')&&s.includes('执行完毕')));if(p.状态转换标识!==id){p.状态转换={...core};p.状态转换标识=id;count++;}st.关联场景=[...new Set([...st.关联场景,p.场景标识])];for(const e of [...p.来源,...p.入口证据])if(!st.证据.some(x=>fingerprint(x)===fingerprint(e)))st.证据.push(e);}
}
await save(`${family}/reviewed-state-transitions.json`,states);await save(`${family}/user/independent-source-contracts.json`,contracts);
for(const end of ['user','guild','admin']){const p=`${family}/${end}/generation-input-manifest.json`,m=await read(p),script=`${family}/link-current-deletion-expiry-states.mjs`;if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前注销期满关系及粉丝团子转换投影',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({关联场景:count,当前状态转换:states.状态转换.length}));
