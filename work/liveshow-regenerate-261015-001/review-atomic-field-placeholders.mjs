import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/guild',script=base+'/review-atomic-field-placeholders.mjs';
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [x,c,cov,units,discovery]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','source-scenario-discovery.json'].map(read));
const bytes=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md'),hash=fingerprint(bytes);
const checks=[
 ['BR-BEF898144407DF','本次发送时间','SC-B7E8706F716959','从独立记录的实际发送时间T核对本条消息时间，不用查询时间或详情当前值作预期'],
 ['BR-2F8C2A0087B824','执行发送的公会长名称','SC-F4B4EA74C27DF4','已记录实际发送公会长，不以当前查看者替代发送者'],
 ['BR-D71C64605F3B0C','发送时的文字内容','SC-B438900C4F5D31','以唯一原始发送文字核对本条正文，其他场景另行验证只读和接收人快照'],
 ['BR-F7EAA8F644B5F0','主播账号唯一标识','SC-CE01F05607E1D1','用两名同名、不同实际ID主播核对身份识别，避免只看名称'],
 ['BR-1FFB6B4E5789FE','本场开始时间','SC-294DF6A43C1AEF','绑定实际场次的日期和开播时刻，未把当前查询时间或房间创建时间当成开播时间'],
 ['BR-8698AACEDB6BA3','该笔成功赠送发生时间','SC-31B33F9AE3B6A8','绑定本场指定成功赠送记录及已记录发生时刻'],
 ['BR-D8E5FD3B579D9A','赠送礼物名称','SC-8B76C61123DA2E','在同场不同名称礼物中打开指定记录，核对其独立记录的礼物名称'],
 ['BR-164BAF5F534182','该笔礼物件数，单位为件','SC-2AF3793D5AB39B','以一名用户单笔3件礼物核对件数，区分用户人数和送礼记录数']
];
const planned=[];
for(const [rid,clause,scene,judgment]of checks){const r=x.规则.find(r=>r.规则标识===rid);assert.equal(r.条款,clause);assert(r.来源.every(e=>e.SHA256===hash));const unit=units.find(u=>!u.风险&&u.行===Number(r.来源[0].位置.split(':').at(-1))),row=cov.逐项.find(r=>r.来源标识===unit.标识),children=row.分支基线.filter(b=>b.源规则标识===rid&&b.源场景标识===scene);assert.equal(children.length,1);const p=c.场景契约.find(p=>p.场景标识===scene);assert(p&&!p.尚缺内容.length);assert.equal(p.用例契约.预期结果.length,1);
 const parents=row.分支基线.filter(b=>b.源规则标识===rid&&b.尚缺内容.length&&Object.keys(b.用例契约).length===0);assert.equal(parents.length,1);const parent=parents[0];assert(!c.场景契约.some(p=>p.场景标识===parent.源场景标识));assert(!JSON.stringify(discovery).includes(parent.源场景标识));planned.push({r,unit,row,children,parent,judgment});}
for(const {r,unit,row,children,parent,judgment}of planned){const before=row.分支基线.length,reason=`逐条回读当前原文“${r.条款}”：该条只定义一个字段或单一记录定位约束。${judgment}。当前独立来源契约已在候选渲染前完成准备、动作和单一观察结果；原空占位不含额外业务分支，也未进入独立来源场景库。以具体子分支承担本条约束，原始空分支及结果保留于本行细化记录；其他缺口不删除。`;
 row.分支细化记录??=[];row.分支细化记录.push({时间:new Date().toISOString(),原始需求:unit.原文,原始来源SHA256:hash,原因:reason,原始分支基线:structuredClone(parent),原始分支处理:structuredClone(row.分支.find(b=>b.标识===parent.标识)),原始结果基线:structuredClone(row.结果基线.filter(r=>r.分支标识.includes(parent.标识))),替代分支标识:children.map(b=>b.标识)});
 row.分支基线=row.分支基线.filter(b=>b.标识!==parent.标识);row.分支=row.分支.filter(b=>b.标识!==parent.标识);row.结果基线=row.结果基线.filter(r=>!r.分支标识.includes(parent.标识));assert.equal(row.分支基线.length,before-1);row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;b.说明='字段占位细化后先重新锁定，再按已复核的来源契约渲染'}row.分支基线复核={说明:reason,内容SHA256:requirementBranchHash(unit,row)};
}
sealCoverageBranches(units,cov);cov.语义复核={说明:'仅逐条复核列明的8个原子字段重复占位，不从用例数量推断语义完整，不处理多结果或未知来源',内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
const m=await read('generation-input-manifest.json');if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮8个原子字段来源占位复核工具，原始记录在覆盖行内保留',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',m);console.log(JSON.stringify({原文逐条复核:planned.length,空占位细化:planned.length,正式用例新增:0}));
