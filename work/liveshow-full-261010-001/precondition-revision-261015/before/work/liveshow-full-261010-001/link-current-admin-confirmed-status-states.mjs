import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const c=await read(`${family}/admin/independent-source-contracts.json`),states=await read(`${family}/reviewed-state-transitions.json`);let linked=0;
for(const p of c.场景契约.filter(p=>!p.尚缺内容.length&&/^(后台A2从|后台角色R1从)/.test(p.验证子项))){
 const match=p.验证子项.match(/从(启用|停用)切换(启用|停用)后(确认|取消|关闭)的状态$/);assert.ok(match,p.验证子项);
 const [,before,after,action]=match,account=p.验证子项.startsWith('后台A2'),target=action==='确认'?after:before;
 const core={共同业务对象:account?'普通后台账号A2(ID3001)启用状态':'自定义后台角色R1(ID4001)启用状态',来源状态:before,触发动作:`超级管理员选择${after}后${action}状态变更弹窗`,执行角色:'内置超级管理员S1本人',操作端:'管理后台',目标状态:target,观察端:['管理后台']};
 assert.equal(p.用例契约.预期结果[0],`${account?'A2账号':'R1角色'}状态为${target}`);
 const id=`ST-${fingerprint(core).slice(0,16).toUpperCase()}`;let st=states.状态转换.find(t=>t.状态转换标识===id);
 if(!st){st={...core,状态转换标识:id,证据:[],关联场景:[],说明:'仅建模本轮普通账号或自定义角色的启用状态；取消或关闭为原状态自循环，不声称登录权限、关联账号菜单权限或审计留痕已验证'};states.状态转换.push(st);}
 if(p.状态转换标识!==id){p.状态转换=core;p.状态转换标识=id;p.状态投影复核={依据:p.来源.map(e=>e.位置),说明:st.说明};linked++;}
 st.关联场景=[...new Set([...st.关联场景,p.场景标识])];for(const e of p.来源)if(!st.证据.some(x=>fingerprint(x)===fingerprint(e)))st.证据.push(e);
}
await save(`${family}/admin/independent-source-contracts.json`,c);await save(`${family}/reviewed-state-transitions.json`,states);
for(const end of ['user','guild','admin']){const path=`${family}/${end}/generation-input-manifest.json`,m=await read(path),script=`${family}/link-current-admin-confirmed-status-states.mjs`;if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前后台账号及角色启用状态投影',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({关联场景:linked,当前已建模状态转换:states.状态转换.length}));
