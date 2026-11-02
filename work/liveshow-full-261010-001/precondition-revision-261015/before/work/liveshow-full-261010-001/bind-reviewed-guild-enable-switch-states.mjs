import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/guild`,script=`${family}/bind-reviewed-guild-enable-switch-states.mjs`,reportPath=`${task}/guild-enable-switch-state-binding.json`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const c=await read(`${task}/independent-source-contracts.json`),states=await read(`${family}/reviewed-state-transitions.json`),report=await read(reportPath).catch(()=>({绑定:[]}));
for(const [id,point,step]of [['ST-441DFA0E38384D13','公会把运营账号改为禁用','点击账号状态开关使其禁用'],['ST-0ADF05F3ACE1EB78','公会把运营账号改为启用','点击账号状态开关使其启用']]){
 const st=states.状态转换.find(s=>s.状态转换标识===id);assert(st);assert.equal(st.操作端,'公会App');assert.equal(st.共同业务对象,'运营账号公会启用状态');
 const donors=c.场景契约.filter(p=>p.验证子项===point&&!p.尚缺内容.length);assert(donors.length);
 for(const p of donors){assert(p.用例契约.操作步骤.includes(step));assert(p.用例契约.前置条件.some(s=>s.includes('原账号状态'+st.来源状态)));assert(p.用例契约.预期结果.includes('运营账号O1状态为'+st.目标状态));
  const {状态转换标识,证据,关联场景,复核说明,...core}=st;p.状态转换=core;p.状态转换标识=id;p.投影类型='触发动作';p.投影依据={触发操作步骤:[step],结果观察端:['公会App'],结果观察场景:[p.场景标识],说明:'本端实际状态开关动作与本端启用状态字段观察，平台停用及管理锁定保持各自独立，不据此声称其他端投影完成'};
  st.关联场景=[...new Set([...st.关联场景,p.场景标识])];if(!report.绑定.some(x=>x.场景===p.场景标识&&x.状态转换===id))report.绑定.push({场景:p.场景标识,状态转换:id,动作:step,本端预期:p.用例契约.预期结果,依据:st.证据,时间:new Date().toISOString()});
 }
}
await save(`${task}/independent-source-contracts.json`,c);await save(`${family}/reviewed-state-transitions.json`,states);await save(reportPath,report);
for(const end of ['user','guild','admin']){const path=`${family}/${end}/generation-input-manifest.json`,m=await read(path);for(const [p,role]of [[script,'执行工具'],...(end==='guild'?[[reportPath,'本次派生产物']]:[])])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:role,内容类型:'当前运营账号启用状态动作投影核对',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({绑定:report.绑定.length,新增状态语义:0}));
