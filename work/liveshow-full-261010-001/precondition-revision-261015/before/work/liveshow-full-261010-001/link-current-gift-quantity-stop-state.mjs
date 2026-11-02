import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const states=await read(`${family}/reviewed-state-transitions.json`),contracts={user:await read(`${family}/user/independent-source-contracts.json`),admin:await read(`${family}/admin/independent-source-contracts.json`)};
const core={共同业务对象:'R1及所关联礼物的赠送数量配置',来源状态:'R1启用，可选数量配置10→100',触发动作:'平台管理员A1本人在管理后台购买份数配置查询R1(ID7001)，点击编辑，取消勾选规则启用开关并点击保存',执行角色:'平台管理员A1本人',操作端:'管理后台',目标状态:'R1停用，关联礼物客户端仅可赠送1份',观察端:['管理后台','用户App']};
const id=`ST-${fingerprint(core).slice(0,16).toUpperCase()}`;let st=states.状态转换.find(t=>t.状态转换标识===id);if(!st){st={...core,状态转换标识:id,证据:[],关联场景:[],说明:'后台保存状态与观众刷新后赠送数量投影；不以本转换声明已完成历史赠送不受影响的覆盖，各礼物类型场景是独立数据实例'};states.状态转换.push(st);}
let count=0;for(const end of ['admin','user']){
 const matches=contracts[end].场景契约.filter(p=>!p.尚缺内容.length&&(end==='admin'?p.验证子项==='数量规则R1停用后保存状态':p.验证子项.endsWith('规则停用后只允许1份')||p.验证子项.includes('规则停用保留历史')));assert.equal(matches.length,end==='admin'?1:12);
 for(const p of matches){if(end==='user')assert.ok(p.外部配合.some(e=>e.动作===core.触发动作));if(p.状态转换标识!==id){p.状态转换={...core};p.状态转换标识=id;count++;}st.关联场景=[...new Set([...st.关联场景,p.场景标识])];for(const e of [...p.来源,...p.入口证据])if(!st.证据.some(x=>fingerprint(x)===fingerprint(e)))st.证据.push(e);}
}
await save(`${family}/reviewed-state-transitions.json`,states);for(const end of ['user','admin'])await save(`${family}/${end}/independent-source-contracts.json`,contracts[end]);
for(const end of ['user','guild','admin']){const p=`${family}/${end}/generation-input-manifest.json`,m=await read(p),script=`${family}/link-current-gift-quantity-stop-state.mjs`;if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'赠送数量规则停用的后台及客户端状态投影',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({关联场景:count,当前状态转换:states.状态转换.length}));
