import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/refresh-current-semantic-design-records.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[c,d,m]=await Promise.all(['independent-source-contracts.json','semantic-scenario-designs.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));
 for(const e of d.MainBasis版本)assert.equal(fingerprint(await fs.readFile(e.路径)),e['SHA-256']);
 d.语义设计=c.场景契约.filter(p=>!p.尚缺内容.length).map(p=>({场景标识:p.场景标识,规则标识:p.规则标识,执行角色:p.执行角色,目标端:p.目标端,来源:p.来源,MainBasis版本:d.MainBasis版本,语义设计:{...p.用例契约,用例描述:p.场景,验证用例子项:p.验证子项,用例类型:p.用例类型,优先级:p.优先级||'',优先级依据:p.优先级依据||'',优先级复核状态:p.优先级&&p.优先级依据?'已复核':'生成待复核',设计依据:p.来源.map(e=>`${e.位置}：${e.原文}`).join('\n'),观察位置:p.入口,观察方法:`${p.用例契约.操作步骤.at(-1)}；核对${p.用例契约.预期结果[0]}`},契约SHA256:fingerprint([p.执行角色,p.目标端,p.入口,p.用例契约])}));
 d.说明='本轮现有逐场景语义设计的受控记录，直接保存先于渲染锁定的来源契约；未读取候选、最终JSON或Excel。尚缺内容的场景继续留在原独立场景与覆盖记录，不表示完整设计或执行通过。';
 await save(`${task}/semantic-scenario-designs.json`,d);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮现有语义设计记录更新',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({端:end,已保存逐场景设计:d.语义设计.length}));
}
