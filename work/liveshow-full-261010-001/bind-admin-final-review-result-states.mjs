import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/bind-admin-final-review-result-states.mjs`,auditPath=`${family}/admin/final-review-result-state-bindings.json`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const states=await read(`${family}/reviewed-state-transitions.json`),contracts=await read(`${family}/admin/independent-source-contracts.json`),formal=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8');
if(!formal.split('\n')[9591]?.includes('主播身份来自认证通过；公会为当前有效关系'))throw Error('结果观察依据发生变化');
const audit=await read(auditPath).catch(()=>({说明:'只将已锁定的当前来源结果契约绑定到相应业务对象状态，不新增业务事实或用例',绑定:[]}));let count=0;
for(const [point,id]of [['终审通过获得主播身份','ST-9AB4FEA0F7C934EF'],['终审通过加入申请公会','ST-B917E5666CA7D6B7']]){
 const st=states.状态转换.find(s=>s.状态转换标识===id);if(!st)throw Error('当前共同业务状态缺失');
 const plans=contracts.场景契约.filter(p=>p.验证子项===point&&!p.尚缺内容.length);
 if(!plans.length)throw Error('来源结果契约缺失');
 if(!st.观察端.includes('管理后台'))st.观察端.push('管理后台');
 if(!st.复核说明.includes('管理后台通过当前主播列表'))st.复核说明+='；管理后台通过当前主播列表的认证身份记录和有效公会字段分别观察终审生效结果。';
 for(const p of plans){
  if(!p.用例契约.操作步骤[0].includes('确认')||!p.用例契约.操作步骤.some(s=>s.includes('主播列表'))||p.页面[0]!=='admin-host-list.html')throw Error('审批与结果观察链不完整');
  if(p.状态转换标识===id)continue;
  audit.绑定.push({场景标识:p.场景标识,验证子项:point,原状态转换:p.状态转换,原状态转换标识:p.状态转换标识||null,状态转换标识:id,说明:'审批申请单、有效公会关系和认证身份分别建模；保留原状态绑定纠错追溯',依据:'MainBasis统一需求文档.md:9592',复核时间:new Date().toISOString()});
  const {状态转换标识,证据,关联场景,复核说明,...core}=st;p.状态转换=core;p.状态转换标识=id;
  st.关联场景=[...new Set([...st.关联场景,p.场景标识])];count++;
 }
}
await save(`${family}/reviewed-state-transitions.json`,states);await save(`${family}/admin/independent-source-contracts.json`,contracts);await save(auditPath,audit);
for(const end of ['user','guild','admin']){const path=`${family}/${end}/generation-input-manifest.json`,m=await read(path);const localAudit=`${family}/${end}/final-review-result-state-bindings.json`;await save(localAudit,audit);m.输入文件=m.输入文件.filter(e=>e.路径!==auditPath||end==='admin');for(const [p,role,type]of [[script,'执行工具','终审通过身份与公会关系的当前独立结果绑定'],[localAudit,'本次派生产物','终审结果状态绑定及原申请单绑定纠错追溯']])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:role,内容类型:type,允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({纠正状态绑定:count,新增用例:0}));
