import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/guild`,script=`${family}/bind-guild-operation-projections-to-shared-states.mjs`,reportPath=`${task}/guild-operation-state-projection-review.json`,read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const [contracts,coverage,units,states]=await Promise.all([`${task}/independent-source-contracts.json`,`${task}/requirement-coverage.json`,`${task}/requirement-units.json`,`${family}/reviewed-state-transitions.json`].map(read)),report=await read(reportPath).catch(()=>({说明:'STATE-01分别投影真实操作动作与观察端结果；公会操作契约不伪装为主播身份观察',投影:[]})),touched=new Set();let added=0;
for(const [stid,point,steps]of [
 ['ST-E923F3A98209EFB2','退会通过解除公会关系',['选择退会申请L1的通过操作','点击确认按钮']],
 ['ST-80F31D17C8730374','本次移除使待审L01失效',['点击管理按钮','点击移出公会按钮','点击确认按钮']],
 ['ST-35077B33F408871E','公会初审通过转平台终审',['选择入会申请J1的通过操作','点击确认通过按钮']],
 ['ST-127500E098A299FC','公会初审通过转平台终审',['选择入会申请J1的通过操作','点击确认通过按钮']]
]){
 const st=states.状态转换.find(s=>s.状态转换标识===stid);assert(st);assert.equal(st.操作端,'公会App');assert(st.观察端.includes('用户App'));assert(st.关联场景.length,'结果观察端的独立来源场景必须存在');
 const donor=contracts.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&steps.every(s=>p.用例契约.操作步骤.includes(s)));assert(donor);
 const id=`SC-${fingerprint([donor.场景标识,stid,'current-operation-projection']).slice(0,14).toUpperCase()}`;if(contracts.场景契约.some(p=>p.场景标识===id))continue;
 const {状态转换标识,证据,关联场景,复核说明,...core}=st;
 const p=structuredClone(donor);p.场景标识=id;p.源场景类型='当前来源操作端投影';p.状态转换=core;p.状态转换标识=stid;p.投影类型='触发动作';p.投影依据={触发操作步骤:steps,结果观察端:[...st.观察端],结果观察场景:[...st.关联场景],说明:'本端验证有依据的审批或移除触发动作及本端可观察处理结果，跨端身份或关系终态由既有用户App独立结果场景验证，不声称公会端具有该身份观察入口'};
 p.说明=p.投影依据.说明;p.入口证据??=[];for(const e of st.证据)if(![...p.来源,...p.入口证据].some(x=>fingerprint(x)===fingerprint(e)))p.入口证据.push(e);
 contracts.场景契约.push(p);st.关联场景=[...new Set([...st.关联场景,id])];
 for(const e of donor.来源){const unit=units.find(u=>!u.风险&&u.行===Number(e.位置.split(':').at(-1)));assert(unit);const row=coverage.逐项.find(r=>r.来源标识===unit.标识),bid=`RB-${fingerprint([unit.标识,donor.规则标识[0],id,'operation-projection']).slice(0,16).toUpperCase()}`,fragment=unit.原文;row.分支基线??=[];row.结果基线??=[];
  row.分支基线.push({标识:bid,来源片段:fragment,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:id,源规则标识:donor.规则标识[0]});row.结果基线.push({标识:`RR-${fingerprint(bid).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:p.用例契约.预期结果[0],分支标识:[bid]});row.分支.push({标识:bid,来源片段:fragment,状态:'未覆盖',说明:'当前操作端的独立动作投影；最终身份或关系观察保留用户App去向'});touched.add(unit.标识);
 }
 report.投影.push({状态转换标识:stid,来源设计:donor.场景标识,触发投影:id,实际操作步骤:steps,本端可观察预期:p.用例契约.预期结果,结果观察端:[...st.观察端],结果观察场景:p.投影依据.结果观察场景,时间:new Date().toISOString()});added++;
}
for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'仅依据当前先行独立来源操作契约关联有依据的共同业务对象触发，保留真实观察端及其场景；不读取候选或Excel，不改变已固定状态语义',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);await save(`${family}/reviewed-state-transitions.json`,states);await save(reportPath,report);
for(const end of ['user','guild','admin']){const p=`${family}/${end}/generation-input-manifest.json`,m=await read(p);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'公会实际操作端与共享状态转换的逐动作来源投影',允许定义业务规则:false});if(end==='guild'&&!m.输入文件.some(e=>e.路径===reportPath))m.输入文件.push({路径:reportPath,角色:'本次派生产物',内容类型:'公会操作投影与用户App结果观察的来源去向复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({补齐公会操作投影:added,改变业务状态语义:0,用户结果观察保留:true}));
