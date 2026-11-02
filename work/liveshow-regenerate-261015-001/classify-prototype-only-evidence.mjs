import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,reviewHash} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/classify-prototype-only-evidence.mjs',file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),sha=fingerprint(raw),lines=raw.toString().split(/\r?\n/);
// This explicit list excludes mixed clauses containing real business requirements.
const checks=new Map([
 [5,['当前批次：','批次与来源版本元数据，不独立定义业务结果']],
 [11,['来源策略：','来源策略说明，不独立定义产品功能']],
 [12422,['来源策略：','公会端来源策略说明，不独立定义产品功能']],
 [15052,['来源策略：','后台来源策略说明，不独立定义产品功能']],
 [94,['进房演示固定为：Ayu','仅说明指定Mock卡片的演示拦截与交替行为；实际准入规则仍按当前用户状态、房型及权限来源设计，不以Ayu、Intan、Lala名称建立业务分支']],
 [551,['原型以 Toast 代替前往观看或分享的业务动作','仅记录原型用Toast替代业务、未实际发币或持久化的演示限制；任务实际发币、领取幂等及实例状态规则仍保留，不能据此断言真实产品不发币']],
 [5474,['同一会话内每次点击注销账号','仅为校对余额两种视角的交替演示；真实注销须依据账号实际余额，不能因点击次数改变余额或业务资格']],
 [12995,['通过退会前的二次确认尚未实现','仅记录二次确认的原型实现缺口，不废止12991行“通过需二次确认”的需求，已确认的审核路径保持']],
 [13159,['列表收益及汇总人数尚未完整随日期重新计算','仅记录原型统计尚未完成的实现缺口；按日期计算收益及人数的有效业务需求继续保留，不生成固定示例值验收']],
 [13523,['原型每次重新进入页面时，权限已锁定和正常视角交替展示','仅用于校对锁定与正常视角；实际权限锁定状态不能由重新进页次数决定，真实权限规则及状态场景保留']],
 [14058,['原型每次重新进入页面时，锁定和未锁定视角交替展示','仅用于校对运营账号锁定视角；真实锁定条件与操作限制仍独立保留，不以进页次数切换权限']],
 [14500,['开播人数当前固定为 20','仅记录原型开播人数Mock固定20及未随筛选计算的缺口；14484行按主播及范围去重的真实计数需求仍是验收依据']]
]);
assert(lines[12990].includes('通过需二次确认'));assert(lines[14483].includes('去重主播数'));
let changed=0;
for(const end of ['user','guild','admin']){
 const d=base+'/'+end,read=async n=>JSON.parse(await fs.readFile(d+'/'+n));
 const [coverage,units,extraction,contracts,m]=await Promise.all(['requirement-coverage.json','requirement-units.json','source-rule-extraction.json','independent-source-contracts.json','generation-input-manifest.json'].map(read));
 for(const [line,[literal,reason]]of checks){assert(lines[line-1].includes(literal));const unit=units.find(u=>!u.风险&&u.行===line),row=coverage.逐项.find(r=>r.来源标识===unit?.标识);if(!row||(row.状态==='不适用'&&!row.来源性质复核))continue;
  assert.equal(unit.原文,lines[line-1]);assert(['未覆盖','不适用'].includes(row.状态));assert(!row.分支?.some(b=>b.状态==='已设计'));
  const ids=extraction.规则.filter(r=>r.来源.some(e=>Number(e.位置.split(':').at(-1))===line)).map(r=>r.规则标识);
  assert(!contracts.场景契约.some(p=>p.用例契约&&!p.尚缺内容.length&&p.规则标识.some(id=>ids.includes(id))),'发现已设计来源，须另行检查，不得自动撤销');
  row.来源性质复核??={时间:new Date().toISOString(),路径:file,SHA256:sha,行:line,原文:unit.原文,性质:line===5||unit.原文.startsWith('来源策略：')?'过程元数据':'原型演示或实现差异',原因:reason,原处理:{状态:row.状态,说明:row.说明},原独立分支保留:true,未转换为业务待确认:true};
  assert.equal(row.来源性质复核.SHA256,sha);
  row.来源性质复核.原分支记录??=Object.fromEntries(['分支','分支基线','结果基线','分支基线复核','分支基线锁定SHA256'].filter(k=>row[k]!==undefined).map(k=>[k,structuredClone(row[k])]));
  row.分支=[];for(const k of ['分支基线','结果基线','分支基线复核','分支基线锁定SHA256'])delete row[k];
  row.状态='不适用';row.说明=reason+'。不作为独立业务用例来源，不撤销关联的已确认需求；原规则及场景保持，原解析分支完整保存在本行来源性质复核中，不留作活动业务分支。';row.不适用依据={来源片段:unit.原文,原因:row.说明};changed++;
 }
 coverage.语义复核={说明:'只逐条分类所列纯演示、实现差异及过程元数据；混合真实业务与Mock描述的14863等行未整体排除，实际业务缺口保持',内容SHA256:reviewHash(coverage)};
 await fs.writeFile(d+'/requirement-coverage.json',JSON.stringify(coverage,null,2)+'\n');
 if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮明确列举的非业务来源分类，不撤销真实业务或原始场景记录',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(d+'/generation-input-manifest.json',JSON.stringify(m,null,2)+'\n');
}
assert.equal(changed,14);console.log({逐条来源性质复核:changed,新增用例:0,原始解析记录:'完整保留于原覆盖行'});
