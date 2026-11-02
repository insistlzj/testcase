import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const registry=await read(`${family}/reviewed-state-transitions.json`);
const specs=[
 {end:'user',object:'用户App登录会话',from:'设备D1已登录、设备D2未登录',action:'同一用户在D2成功登录',to:'D1原会话失效、D2会话有效',role:'普通用户',points:['新设备登录使旧会话失效']},
 {end:'guild',object:'公会App登录会话',from:'公会长A1在D1已登录、D2未登录',action:'同一公会长在D2成功登录',to:'D1原会话失效、D2会话有效',role:'公会长',points:['新设备登录使旧会话失效','新设备成功登录旧设备提示']},
 {end:'user',object:'手机号登录验证码',from:'有效验证码，连续错误四次',action:'第五次连续提交错误验证码',to:'本次验证码失效',role:'普通用户',points:['手机号第五次错误使验证码失效']},
 {end:'user',object:'邮箱登录验证码',from:'有效验证码，连续错误四次',action:'第五次连续提交错误验证码',to:'本次验证码失效',role:'普通用户',points:['邮箱第五次错误使验证码失效']},
 {end:'user',object:'普通用户道具持有权',from:'未持有P1、购买尚未确认',action:'用户取消P1购买确认',to:'仍未持有P1，本次未购买',role:'普通用户',points:['取消装扮购买不新增持有道具','取消装扮购买关闭确认弹窗']}
];
const evidenceByEnd={};
for(const spec of specs){
 const endName={user:'用户App',guild:'公会App'}[spec.end],contracts=await read(`${family}/${spec.end}/independent-source-contracts.json`);
 const scenes=spec.points.flatMap(point=>contracts.场景契约.filter(x=>x.验证子项===point&&!x.尚缺内容.length&&!x.处理去向&&x.用例契约));
 if(spec.points.some(point=>!scenes.some(x=>x.验证子项===point)))throw Error(`状态结果独立设计缺失：${spec.object}`);
 const fields={共同业务对象:spec.object,来源状态:spec.from,触发动作:spec.action,执行角色:spec.role,操作端:endName,目标状态:spec.to,观察端:[endName]};
 const id=`ST-${fingerprint(fields).slice(0,16).toUpperCase()}`;
 const evidence=[...new Map(scenes.flatMap(x=>x.来源).map(e=>[fingerprint(e),e])).values()];
 let row=registry.状态转换.find(x=>x.状态转换标识===id);if(!row){row={...fields,状态转换标识:id,证据:evidence,关联场景:scenes.map(x=>x.场景标识),复核说明:'从当前封版MainBasis及先行独立场景建立来源与目标状态；未读取候选、工作簿或历史业务结果。单设备结果仅由旧设备失效观察，不把未定义会话字段伪装为页面字段。'};registry.状态转换.push(row);}else row.关联场景=[...new Set([...row.关联场景,...scenes.map(x=>x.场景标识)])];
 evidenceByEnd[spec.object]=id;
}
await save(`${family}/reviewed-state-transitions.json`,registry);
for(const end of ['user','guild','admin']){const task=`${family}/${end}`,manifest=await read(`${task}/generation-input-manifest.json`),script=`${family}/complete-login-and-cancel-state-baseline.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前登录验证码及取消购买状态语义归一化',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);}
console.log(JSON.stringify(evidenceByEnd));
