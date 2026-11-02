import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const task=`${family}/admin`,rules=await read(`${task}/source-rule-extraction.json`),contracts=await read(`${task}/independent-source-contracts.json`);
const rule=rules.规则.find(r=>r.页面[0]==='admin-task-detail.html'&&r.条款==='每个任务由系统固定，只读');if(!rule)throw Error('当前固定任务只读来源缺失');let linked=0;
for(const kind of ['签到','观看直播','送出礼物','分享直播间'])for(const scene of contracts.场景契约.filter(s=>s.验证子项===`${kind}任务周期固定且只读`&&!s.尚缺内容.length)){
 if(!scene.用例契约.预期结果[0].includes('只读')||!scene.来源.some(s=>rule.来源.some(r=>r.位置===s.位置&&r.SHA256===s.SHA256&&r.原文===s.原文)))throw Error('周期只读契约与同条原文不一致');
 if(!scene.规则标识.includes(rule.规则标识)){scene.规则标识.push(rule.规则标识);scene.同源字段关联={说明:'周期只读行为同时满足同一行固定且只读条款；只关联明确周期字段，不替代用户动作与统计维度的单独检查',规则标识:rule.规则标识,证据:rule.来源};linked++;}
}
await save(`${task}/independent-source-contracts.json`,contracts);
for(const end of ['user','guild','admin']){const p=`${family}/${end}/generation-input-manifest.json`,m=await read(p),script=`${family}/link-task-cycle-to-same-source-readonly-rule.mjs`;if(!m.输入文件.some(x=>x.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'同一原文固定任务周期只读关联',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({同源关联:linked,新增业务用例:0}));
