import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const states=await read(`${family}/reviewed-state-transitions.json`),contracts={guild:await read(`${family}/guild/independent-source-contracts.json`),admin:await read(`${family}/admin/independent-source-contracts.json`)};
let count=0;
for(const limit of [10,40,60,150]){
 const core={共同业务对象:'G1运营账号月度额度配置',来源状态:'单账号月度额度100，公会月度额度200',触发动作:`平台管理员A1保存G1单账号月度额度${limit}且公会月度额度保持200`,执行角色:'平台管理员A1本人',操作端:'管理后台',目标状态:`单账号月度额度${limit}，公会月度额度200，后续发放受新额度限制`,观察端:['管理后台','公会App']};
 const id=`ST-${fingerprint(core).slice(0,16).toUpperCase()}`;let st=states.状态转换.find(t=>t.状态转换标识===id);
 if(!st){st={...core,状态转换标识:id,证据:[],关联场景:[],说明:'同一G1额度配置保存转换；后台观察已保存配置，公会按新额度及当前月累计发放观察上限、确认校验和历史金币。未将额度修改与账号状态变更合并'};states.状态转换.push(st);}
 for(const end of ['admin','guild']){
  const matches=contracts[end].场景契约.filter(p=>!p.尚缺内容.length&&(end==='admin'?p.验证子项===`G1单账号额度100改${limit}后保存配置`:p.外部配合?.some(x=>x.动作.includes(limit===40?'从100保存为40':`保存为${limit}，`))));
  assert.ok(matches.length,`${limit} ${end}`);
  for(const p of matches){
   assert.ok(p.用例契约.前置条件.some(s=>s.includes(end==='admin'?'原单账号月度额度100':'原单账号月度额度100')));
   if(p.状态转换标识!==id){p.状态转换={...core};p.状态转换标识=id;count++;}
   st.关联场景=[...new Set([...st.关联场景,p.场景标识])];
   for(const e of [...p.来源,...(p.入口证据||[])])if(!st.证据.some(x=>fingerprint(x)===fingerprint(e)))st.证据.push(e);
  }
 }
}
await save(`${family}/reviewed-state-transitions.json`,states);for(const end of ['guild','admin'])await save(`${family}/${end}/independent-source-contracts.json`,contracts[end]);
for(const end of ['user','guild','admin']){const p=`${family}/${end}/generation-input-manifest.json`,m=await read(p),script=`${family}/link-current-platform-quota-states.mjs`;if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮G1平台额度保存及公会发放限制的共同状态投影',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({关联场景:count,当前状态转换:states.状态转换.length}));
