import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const registry=await read(`${family}/reviewed-state-transitions.json`),contracts=await read(`${family}/user/independent-source-contracts.json`);
const transition=registry.状态转换.find(s=>s.状态转换标识==='ST-9AD2EC9486381213');if(!transition)throw Error('先行封禁会话状态基线不存在');
const {状态转换标识,证据,关联场景,...fields}=transition;
const providers=['Google','Facebook','Apple ID','TikTok'];let count=0;
for(const provider of providers)for(const point of [`${provider}封禁账号禁止登录`,`${provider}封禁授权后停留登录页`]){
 const scenes=contracts.场景契约.filter(s=>!s.尚缺内容.length&&s.验证子项===point);if(!scenes.length)throw Error('当前原文结果观察缺失：'+point);
 for(const scene of scenes){if(!scene.来源.some(e=>e.位置==='MainBasis统一需求文档.md:4409'))throw Error('封禁授权路径没有绑定对应来源');scene.状态转换=fields;transition.关联场景=[...new Set([...transition.关联场景,scene.场景标识])];count++;}
}
await save(`${family}/reviewed-state-transitions.json`,registry);await save(`${family}/user/independent-source-contracts.json`,contracts);
for(const end of ['user','guild','admin']){const p=`${family}/${end}/generation-input-manifest.json`,m=await read(p),script=`${family}/bind-third-party-banned-session-observations.mjs`;if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前第三方封禁登录的会话及过程结果映射',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({状态转换标识,关联观察:count}));
