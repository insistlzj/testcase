import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/guild',script=base+'/repair-host-mark-source-scenes.mjs';
const check=await runGeneratorPreflight(process.cwd());
console.log(await refineContracts('guild',p=>{
 if(!['SC-25069440E6348E','SC-DDDE41D5C82B46'].includes(p.场景标识))return;
 p.用例契约.前置条件=p.用例契约.前置条件.map(s=>s.replace('已记录该行日期','已记录该行对应的自然月'));
 p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s.replace('点击已记录日期的月数据行','点击已记录自然月的月数据行'));
 if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
 return p.说明+' 月行术语复核：记录并点击实际自然月，不要求选择某一日；日期范围预期仍为该完整自然月。';
}));
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [discovery,contracts,cov,units]=await Promise.all(['source-scenario-discovery.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(read));
const repairs=[
 ['SC-52F4D105F081A6','SC-538D527C96D8B3',13286,'当前主播正在直播','该主播显示直播中标记','当前正在直播与显示标记为同一条件结果，不将未开播的隐藏结果归到正在直播条件'],
 ['SC-BC16528407AED6','SC-0748A707098056',13286,'当前主播未开播','该主播不显示直播中标记','原解析把“未开播时隐藏”错误地与“当前主播正在直播”组合；依原文改为未开播条件，保留原始解析快照'],
 ['SC-A0A9B34E7AAEFB','SC-AFC8A2119A90FE',13290,'主播已退出当前公会','该主播显示【退会】','已退会条件仅核对历史主播的退会标记；不扩大为退会审核通过或隐藏所有历史数据'],
 ['SC-B30E9135EF66F3','SC-487FFF5B3D8188',13346,'点击主页入口','主播详情的主播ID为已记录的目标主播实际ID','主页入口须进入所查看主播的详情，核对实际ID而不是仅判断任意详情页打开'],
 ['SC-651E156720A689','SC-95FDDE9D5243A6',13302,'首次查看日数据','日期范围为当前业务自然月','原字段默认场景混入全部可选周期，按原文将本场景明确为默认本月；本周、上周、本月、上月、自定义的5条独立选择设计仍各自保留，不以默认值替代可选集合'],
 ['SC-98B28B0C0AF256','SC-EB96A23D22E430',13318,'查看目标自然日的累计直播时长','累计直播时长=70分钟（显示为1小时10分钟）','原解析把日或月范围及显示单位误作一个条件；本场景明确为日累计时长，独立月累计场景SC-3AB61E535FCFA1继续保留，日月均有30与40分钟的独立场次输入及70分钟换算断言'],
 ['SC-6B22ACCAE49820','SC-AE6CD42B04EDA1',13342,'点击已记录日期的日数据行','直播记录的主播筛选仅包含已记录的目标主播','原触发被截断为“点击日”；修正为实际日数据行，导航后检查所传目标主播，日期由同来源的独立日期场景核对'],
 ['SC-EEDFBB961665A7','SC-84D53FB5E5FA9F',13342,'点击已记录日期的日数据行','直播记录日期范围为所点击行对应的完整自然日','将原来混合主播及日或月的结果按实际日行拆明为完整自然日；同来源主播筛选场景继续独立承担身份传递，不混用月份'],
 ['SC-BC7C53A79BD624','SC-25069440E6348E',13342,'点击已记录自然月的月数据行','直播记录的主播筛选仅包含已记录的目标主播','月行导航后检查所传目标主播；完整月份另由月范围场景核对，不把某一天当作月行参数'],
 ['SC-B8ADC97373701F','SC-DDDE41D5C82B46',13342,'点击已记录自然月的月数据行','直播记录日期范围为所点击行对应的完整自然月','将混合日期或月份的旧结果细化为完整自然月；身份参数由对应月行主播筛选场景独立检查，四个日月与参数分支均保留']
];
const raw=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md'),lines=raw.toString().split(/\r?\n/),digest=fingerprint(raw),changes=new Map();
for(const [oldId,childId,line,condition,result,reason]of repairs){
 const old=contracts.场景契约.find(p=>p.场景标识===oldId),child=contracts.场景契约.find(p=>p.场景标识===childId),scene=discovery.场景.find(p=>p.场景标识===oldId);
 assert(old&&child&&scene);
 if(old.来源解析复核?.同义来源设计===childId&&!old.尚缺内容.length)continue;
 assert(old.尚缺内容.length&&!old.用例契约,'仅修复尚未设计的来源场景，不覆盖既有有效设计');assert.equal(child.尚缺内容.length,0);assert.deepEqual(old.规则标识,child.规则标识);assert.equal(child.用例契约.预期结果[0],result);
 assert(old.来源.every(e=>e.SHA256===digest&&Number(e.位置.split(':').at(-1))===line&&lines[line-1].includes(e.原文)));
 const snapshot=structuredClone(old),sourceScene=structuredClone(scene),replacement=structuredClone(child);
 replacement.场景标识=oldId;replacement.源场景类型=old.源场景类型;replacement.来源=old.来源;
 replacement.来源解析复核={时间:new Date().toISOString(),依据:old.来源,原因:reason,原始场景:sourceScene,原始契约:snapshot,同义来源设计:childId};
 replacement.说明=reason+'。执行准备与同一当前来源的独立设计一致，保留原场景标识及全部其他未完成场景；不读取候选或导出用例，也不增加业务规则。';
 contracts.场景契约[contracts.场景契约.indexOf(old)]=replacement;changes.set(oldId,replacement);
 scene.来源解析复核={原始条件:scene.条件,原始结果:scene.结果,原始参数:scene.参数,原因:reason,来源SHA256:digest};
 scene.条件=scene.场景类型==='状态转换'?{触发:condition}:{条件:condition};scene.结果=result;scene.参数=scene.场景类型==='状态转换'?{trigger:condition,effect:result}:{condition,effect:result};
}
for(const row of cov.逐项){let touched=false;for(const b of row.分支基线||[]){const p=changes.get(b.源场景标识);if(!p)continue;row.分支细化记录??=[];row.分支细化记录.push({时间:new Date().toISOString(),原因:p.说明,原始分支基线:structuredClone(b),原始分支处理:structuredClone(row.分支.find(x=>x.标识===b.标识)),同义来源设计:p.来源解析复核.同义来源设计});Object.assign(b,{用例契约:p.用例契约,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,尚缺内容:[]});touched=true;}
 if(!touched)continue;
 // Original combined results remain valid and retain every original branch ID.
 row.状态='未覆盖';for(const branch of row.分支){branch.状态='未覆盖';delete branch.用例编号;branch.说明='当前来源解析修正及源设计补齐后，先重新锁定再回绑；其他缺口保留';}
 row.分支基线复核={说明:'逐原文修正本轮列明的主播标记、字段及日月导航场景；全部原始场景、契约、分支与结果保留，来源独立设计未从候选反推',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};
}
sealCoverageBranches(units,cov);cov.语义复核={说明:'仅修正列明的当前来源场景条件及空设计，未完成来源保持未覆盖；同义设计合并不增加正式用例数量',内容SHA256:reviewHash(cov)};
await assertGeneratorPreflightCurrent(process.cwd(),check);
await save('source-scenario-discovery.json',discovery);await save('independent-source-contracts.json',contracts);await save('requirement-coverage.json',cov);
console.log(await refineContracts('guild',p=>changes.has(p.场景标识)?(p.入口证据=structuredClone(p.入口证据||[]),p.执行准备设计=undefined,p.说明):undefined));
const m=await read('generation-input-manifest.json');if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮主播数据原始来源场景的解析与独立设计修正，保留原始快照',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',m);
await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({修正来源场景:changes.size,删除原场景:0});
