import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const registry=await read(`${family}/reviewed-state-transitions.json`),contracts=await read(`${family}/user/independent-source-contracts.json`);let added=0;
for(const [point,object,from,action,to]of [
 ['进入C1后本人未读数清零','本人私信会话未读状态','存在未读消息','本人进入该私信会话','该会话未读数已清零'],
 ['首次进入系统通知记为已读','本人系统通知已读状态','未读','本人首次进入并查看系统通知','已读']
]){
 const scenes=contracts.场景契约.filter(s=>s.验证子项===point&&!s.尚缺内容.length);if(!scenes.length)throw Error('当前来源契约缺失：'+point);
 const fields={共同业务对象:object,来源状态:from,触发动作:action,执行角色:'普通用户本人',操作端:'用户App',目标状态:to,观察端:['用户App']},id=`ST-${fingerprint(fields).slice(0,16).toUpperCase()}`;
 for(const s of scenes)s.状态转换=fields;
 if(!registry.状态转换.some(s=>s.状态转换标识===id)){registry.状态转换.push({...fields,状态转换标识:id,证据:scenes.flatMap(s=>[...s.来源,...(s.入口证据||[])]),关联场景:scenes.map(s=>s.场景标识),复核说明:'由当前消息来源的进入会话清除该会话未读数或首次查看系统通知记为已读分别建立业务状态；不将其他会话一起标为已读，不用消息内容展示替代状态结果。'});added++;}
}
await save(`${family}/reviewed-state-transitions.json`,registry);await save(`${family}/user/independent-source-contracts.json`,contracts);
for(const end of ['user','guild','admin']){const p=`${family}/${end}/generation-input-manifest.json`,m=await read(p),script=`${family}/bind-current-message-read-states.mjs`;if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前私信会话和系统通知的已读状态绑定',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({新增状态:added,共同状态总数:registry.状态转换.length}));
