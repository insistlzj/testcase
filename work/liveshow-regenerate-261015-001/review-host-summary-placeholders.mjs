import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const d='work/liveshow-regenerate-261015-001/guild',script='work/liveshow-regenerate-261015-001/review-host-summary-placeholders.mjs';
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n));
const [x,c,cov,units,discovery]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','source-scenario-discovery.json'].map(read));
const hash=fingerprint(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md'));
const checks=[
 ['BR-C66408BC1FAEEF','当前主播账号头像和名称',['SC-39B730ABF4534F','SC-893411964CDEBF'],'分别核对已记录目标账号的当前头像及名称，两项实际观察均已存在'],
 ['BR-3FE32773F5CB78','主播账号唯一标识',['SC-988949E59E64CC'],'按实际账号ID核对目标身份，不以名称替代唯一标识'],
 ['BR-A0C69EFED8A2EA','主页入口进入主播详情',['SC-B9C586EC7D2A4D'],'从主页入口进入详情并读取实际目标ID，验证跳转目标'],
 ['BR-80665CEA0AF622','月数据当前无月份筛选控件',['SC-B3074712CE9FBB'],'切换月数据后观察缺少月份筛选控件，不生成不存在的筛选步骤'],
 ['BR-7411644F049E8C','日数据一行一个自然日，月数据一行一个自然月',['SC-3EAA0790CE99A0','SC-04689E5DA8BA63'],'分别准备跨日和跨月记录，独立核对日行及月行集合'],
 ['BR-1F04310EE549B8','日数据时长旁 ✓ 表示本公会关系有效期间当日直播时长满 3 小时，! 表示未达标',['SC-EDF8F9661CF203','SC-287CEC512E88DA','SC-942D47DC9F0155'],'同一有效关系内分别使用179、180、181分钟核对未达标、等于及超过3小时的标记；跨公会规则单独保留'],
 ['BR-1A8590D91C0CA9','所选周期内新增关注人数-取关人数，可以为负',['SC-A24C5586B3DB73','SC-6EB0690BB30038','SC-4067C7A9337748'],'正、负、零净增分别使用独立关注和取关计数计算，不把负值清零'],
 ['BR-4C6B3EFA7D1E2F','有效天不跨公会合并',['SC-9926F8ABC18FE4'],'同日存在两段公会关系且本公会不足3小时，观察不因另一公会时长而达标']
];
const planned=[];
for(const [rid,clause,ids,judgment]of checks){const r=x.规则.find(r=>r.规则标识===rid);assert.equal(r.条款,clause);assert(r.来源.every(e=>e.SHA256===hash));const unit=units.find(u=>!u.风险&&u.行===Number(r.来源[0].位置.split(':').at(-1))),row=cov.逐项.find(r=>r.来源标识===unit.标识);const children=ids.map(id=>{const p=c.场景契约.find(p=>p.场景标识===id);assert(p&&!p.尚缺内容.length&&p.用例契约.预期结果.length===1);const bs=row.分支基线.filter(b=>b.源规则标识===rid&&b.源场景标识===id);assert.equal(bs.length,1);return bs[0];});const parents=row.分支基线.filter(b=>b.源规则标识===rid&&b.尚缺内容.length&&!Object.keys(b.用例契约).length);assert.equal(parents.length,1);const parent=parents[0];assert(!c.场景契约.some(p=>p.场景标识===parent.源场景标识));assert(!JSON.stringify(discovery).includes(parent.源场景标识));planned.push({r,unit,row,children,parent,judgment});}
for(const {r,unit,row,children,parent,judgment}of planned){const reason=`逐条回读当前原文“${r.条款}”：${judgment}。本次仅细化未进入独立场景库的重复空占位；明确列出的当前来源契约承担对应字段或分支，不从导出用例推导业务，不处理未列明的其他约束。`;
row.分支细化记录??=[];row.分支细化记录.push({时间:new Date().toISOString(),原始需求:unit.原文,原始来源SHA256:hash,原因:reason,原始分支基线:structuredClone(parent),原始分支处理:structuredClone(row.分支.find(b=>b.标识===parent.标识)),原始结果基线:structuredClone(row.结果基线.filter(b=>b.分支标识.includes(parent.标识))),替代分支标识:children.map(b=>b.标识)});row.分支基线=row.分支基线.filter(b=>b.标识!==parent.标识);row.分支=row.分支.filter(b=>b.标识!==parent.标识);row.结果基线=row.结果基线.filter(b=>!b.分支标识.includes(parent.标识));row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;b.说明='原文空占位细化后重新绑定当前来源契约';}row.分支基线复核={说明:reason,内容SHA256:requirementBranchHash(unit,row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:'仅复核列明8条主播数据约束的重复空占位；转会数据全维度、等级排除虚拟金币及收益与分成区别仍独立保留，不声明整页完整覆盖',内容SHA256:reviewHash(cov)};await fs.writeFile(d+'/requirement-coverage.json',JSON.stringify(cov,null,2)+'\n');const m=await read('generation-input-manifest.json');if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮主播数据8条当前来源占位细化，原始记录保留在原覆盖行',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(d+'/generation-input-manifest.json',JSON.stringify(m,null,2)+'\n');console.log({逐条复核:planned.length,正式用例新增:0});
