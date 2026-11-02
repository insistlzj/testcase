import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/guild',script=family+'/close-reviewed-guild-date-display-remainder.mjs';
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');await verifyMainBasis(process.cwd(),'liveshow-proto');
const [units,v,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const unit=units.find(x=>!x.风险&&x.行===9298),r=ex.规则.find(r=>r.规则标识==='BR-E69D72406F0136');assert.equal(unit.原文,'- 公会 App 带日期时间的字段统一显示为 `dd/mm/yyyy HH.mm`；仅有日期的字段不附加时间。');
const timed=['通知N1生成时间','通知N1发送时间','申请J1提交时间','申请J1用户提交节点时间','退会L1提交时间','退会L1处理时间','运营消息M1发送时间','运营消息M1详情发送时间','运营赠送E1时间','场次S1开播时间','场次S1详情开播时间','非运营赠送E2时间','直播违规V1举报时间','账号违规V2发生时间','申请J1公会审核节点时间','申请J1平台审核节点时间','申请J1公会停用失效时间','退会L1详情提交时间','退会L1移除失效时间','H1历史入会J1申请时间','H1历史退会L1申请时间','H1历史入会J1公会审核时间','H1历史入会J1平台审核时间','H1历史退会L1公会审核时间','运营赠送E1明细时间','非运营赠送E2明细时间'];
const dated=['H1加入公会日期','H1公会关系生效日期','O1每日消费自然日','H1日数据自然日','公会日数据自然日','经营详情当前自然日','主播业绩列表日期范围','运营消息列表日期范围','O1详情日期范围','直播记录列表日期范围','违规记录列表日期范围','主播日数据筛选日期范围','主播月数据月份字段','公会月数据月份字段'];
const points=[...timed.flatMap(label=>['03','13'].map(hour=>label+'日期时间格式'+hour+'时')),...dated.map(label=>label+'不附加时间')];
const plans=points.map(point=>{const p=c.场景契约.find(p=>p.规则标识.includes(r.规则标识)&&p.验证子项===point&&!p.尚缺内容.length);assert(p,point);assert(p.执行角色==='公会长C1本人'&&p.目标端==='公会App');assert(p.入口证据.some(e=>e.页面===p.页面[0]&&e.证据类型==='MainBasis当前批注'));return p;});assert.equal(new Set(plans.map(p=>p.场景标识)).size,points.length);
// Only this previously identified remainder is resolved. Its original discovery
// and every authored field branch remain in the existing source records.
const pending=c.场景契约.find(p=>p.场景标识==='SC-CBCEEA68F332D1');assert(pending);
if(pending.尚缺内容.length){
 for(const p of plans.filter(p=>/月数据月份字段不附加时间$/.test(p.验证子项))){p.原月份数据前提??=structuredClone(p.用例契约);p.用例契约.前置条件.push('本条受控平台业务时钟为2026年2月1日15:00，当前自然月为2026年2月；本条月份样本属于当前已发生的有效业务记录，不依赖未登记的历史月份筛选入口');}
 const old=structuredClone(pending),w=plans[0];Object.assign(pending,structuredClone(w),{场景标识:old.场景标识,源场景类型:'全端显示口径逐字段复核后的原发现保留',原未完成契约:old,说明:'回读当前公会全部已登记日期字段及相关日期范围；分节点、历史记录、列表与明细分别观察，保留全部逐字段分支，以首条当前独立设计承载原发现，不增加重复正式用例',日期字段复核:{来源位置:'MainBasis统一需求文档.md:9298',当前MainBasisSHA256:r.来源[0].SHA256,字段及场景:plans.map(p=>({页面:p.页面[0],验证子项:p.验证子项,场景标识:p.场景标识})),说明:'月份和纯日期不补写未经定义的日期排列样式；当前章节的全部业务显示字段均列入本次独立设计，未据候选或导出数量判定',复核时间:new Date().toISOString()}});
 const row=v.逐项.find(x=>x.来源标识===unit.标识);for(const b of row.分支基线)if(b.源场景标识===pending.场景标识){b.原未完成基线??=structuredClone(b);b.执行角色=w.执行角色;b.目标端=w.目标端;b.入口=w.入口;b.用例契约=structuredClone(w.用例契约);b.尚缺内容=[];}
 for(const z of row.结果基线)if(z.分支标识.some(id=>row.分支基线.some(b=>b.标识===id&&b.源场景标识===pending.场景标识))){z.原复核结果说明??=z.结果说明;z.结果说明=w.用例契约.预期结果[0];}
 for(const b of row.分支基线){const p=plans.find(p=>p.场景标识===b.源场景标识&&p.原月份数据前提);if(p)b.用例契约=structuredClone(p.用例契约);}
 r.页面=[...new Set(plans.flatMap(p=>p.页面))];r.业务对象='公会端已登记业务日期字段';r.角色='公会长';r.模型={类型:'跨页面日期显示口径逐字段独立设计',时间字段:timed,纯日期及月份字段:dated};r.建模状态='已结构化';r.建模说明='依据当前规范与各实际页面字段完成数据类型及观察位置设计，未添加时区、财务金额或未来页面规则';
 row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'先回读当前公会日期字段及口径，再核对预先独立设计的每个字段与样本；原未完成发现及全部独立分支保留，不读取候选或工作簿作为业务依据',内容SHA256:requirementBranchHash(unit,row)};sealCoverageBranches(units,v);await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',v);await save(task+'/source-rule-extraction.json',ex);
}
for(const end of ['user','guild','admin']){const p=family+'/'+end+'/generation-input-manifest.json',m=await read(p);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前公会日期口径已登记字段独立设计复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({逐字段样本:plans.length,本次处理:'仅补齐已记录的公会日期格式生成缺口',保留原发现:true}));
