import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const c=await read(`${family}/user/independent-source-contracts.json`),states=await read(`${family}/reviewed-state-transitions.json`);let linked=0;
const cancelPoints=['冷静期取消注销直接进入首页','取消注销保留本人原昵称','取消注销保留原金币余额','取消注销保留原双向好友','取消注销保留原私聊文字','取消注销后再登录不再命中原申请'];
for(const p of c.场景契约.filter(p=>!p.尚缺内容.length&&(cancelPoints.includes(p.验证子项)||p.验证子项?.startsWith('原申请暂不取消')))){
 const cancel=cancelPoints.includes(p.验证子项);assert.ok(p.执行角色.includes('U1'));assert.ok(p.用例契约.操作步骤.includes(cancel?'点击冷静期弹窗取消注销按钮':'点击冷静期弹窗暂不取消按钮'));
 const core={共同业务对象:'普通用户U1(ID1001)注销申请',来源状态:'七日注销冷静期内，申请尚未取消',触发动作:cancel?'U1在冷静期弹窗确认取消注销':'U1在冷静期弹窗选择暂不取消',执行角色:'普通用户U1本人',操作端:'用户App',目标状态:cancel?'待注销状态已清除，账号恢复登录':'注销申请仍处于原七日冷静期',观察端:['用户App']};
 const id=`ST-${fingerprint(core).slice(0,16).toUpperCase()}`;let st=states.状态转换.find(t=>t.状态转换标识===id);
 if(!st){st={...core,状态转换标识:id,证据:[],关联场景:[],说明:'当前账号在冷静期内主动取消或暂不取消；不将部分资料和社交观察声称为全部数据、创建的粉丝团或最终删除流程已验证'};states.状态转换.push(st);}
 if(p.状态转换标识!==id){p.状态转换=core;p.状态转换标识=id;p.状态投影复核={依据:p.来源.map(e=>e.位置),说明:st.说明};linked++;}
 st.关联场景=[...new Set([...st.关联场景,p.场景标识])];for(const e of p.来源)if(!st.证据.some(x=>fingerprint(x)===fingerprint(e)))st.证据.push(e);
}
await save(`${family}/user/independent-source-contracts.json`,c);await save(`${family}/reviewed-state-transitions.json`,states);
for(const end of ['user','guild','admin']){const path=`${family}/${end}/generation-input-manifest.json`,m=await read(path),script=`${family}/link-current-cooling-cancellation-states.mjs`;if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前注销冷静期本人取消状态投影',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({关联场景:linked,当前已建模状态转换:states.状态转换.length}));
