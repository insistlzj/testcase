import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/admin',script=b+'/author-admin-live-detail-basics.mjs',folder=d+'/test-data/live-detail-basics',fixture=folder+'/dataset-template.json',readme=folder+'/README.md',page='admin-live-detail.html',tool='liveshow-proto/prototype/pages/admin/host/admin-live-detail.html';
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [extraction,index,contracts,discovery]=await Promise.all(['source-rule-extraction.json','mainbasis-page-index.json','independent-source-contracts.json','source-scenario-discovery.json'].map(read));
const rule=id=>{const r=extraction.规则.find(x=>x.规则标识===id);assert(r?.页面.includes(page));return r;};
const bytes=await fs.readFile(rule('BR-98079EBEA43DE5').来源[0].路径),lines=bytes.toString().split(/\r?\n/);assert.equal(fingerprint(bytes),rule('BR-98079EBEA43DE5').来源[0].SHA256);
const start=lines.findIndex(s=>s==='## admin-live-management.html / 直播场次'),stop=lines.findIndex((s,i)=>i>start&&s==='## admin-live-detail.html / 直播详情');assert(start>0&&stop>start);
const queryProof=lines.flatMap((s,i)=>i>start&&i<stop&&((s.startsWith('- ')&&/输入场次 ID|重置|查询|全部房型|startDate|endDate|查看；|^- 全部；/u.test(s))||s.includes('| 直播场次 ID |'))?[{路径:rule('BR-98079EBEA43DE5').来源[0].路径,SHA256:fingerprint(bytes),位置:`MainBasis统一需求文档.md:${i+1}`,原文:s}]:[]);assert(queryProof.length>=8);
const base=['平台管理员A1已正常登录，具备直播场次列表及详情查看权限','已独立记录目标S1实际场次ID及实际开播日期，S1由有效主播通过正常开播流程创建；选择来源明确的正常场次，不将长期直播间ID或主播ID当作场次ID'];
const query=['打开主播管理中的直播场次','点击重置','切换状态页签到全部','选择全部房型','选择覆盖S1实际开播日至观察日的起止日期','输入独立记录的S1实际场次ID','点击查询','点击实际场次ID等于S1的记录中的查看'];
const review='直接回读本场快照、已结束无即时处置及两种处置状态规则。快照五条各自只准备本字段的独立正常记录，不要求修改资料、注入时间、制造其他房型或再开播。结束只读采用一个业务限制的完整观察，检查警告及关播均不可发起，未限定隐藏还是禁用。警告及关播均在直播详情完成有效类型、原因及确认，之后观察同一S1实际状态，不能只用弹窗打开代替处置执行。具体按钮及开播时间位置来自当前实现定位，不采用Mock强制结束枚举或示例值定义正式预期。';
const rows=[];
for(const [field,pre,expected] of [
 ['直播场次ID','S1实际场次ID来自正常开播对应记录，执行前已独立保存，不从待核对详情反抄','详情直播场次ID等于独立记录的S1实际场次ID'],
 ['主播','已从本场实际开播主播H1自己的资料独立记录真实用户ID及本场主播身份；不从待核对详情反抄','详情主播身份对应S1实际开播主播H1'],
 ['房型','已独立保留S1正常开播时选用并成功创建的实际房型R，当前详情只查看本场','详情房型等于S1正常开播记录中的房型R'],
 ['直播标题','已独立保留S1正常开播时成功提交的标题T；不从待核对详情反抄','详情直播标题等于S1开播记录中的标题T'],
 ['开播时间','已独立保存S1正常成功开播时的实际时间记录T0，采用当前环境正常显示的时区核对，不规定额外日期精度或格式','详情开播时间对应S1正常开播记录中的时间T0']
])rows.push({rule:'BR-98079EBEA43DE5',description:`验证直播详情的${field}对应选定场次`,point:`本场快照的${field}`,pre:[...base,pre],steps:[...query,`查看S1详情中的${field}`],result:expected,priority:'P2',priorityReason:'本条核对指定场次详情的一个快照字段',type:'功能需求'});
const live=[...base,'S1当前由H1正常推流且仍在直播，除本条明确的处置外无主动结束、断流、其他管理员处置、账号封禁或权限变更','A1另外具备直播即时处置权限；违规类型V当前已启用并可用于直播处置，已独立保存真实类型ID和名称，执行中不改变类型状态'];
for(const [action,rid,expected,trigger,target] of [
 ['警告','BR-150CA00AC3EE04','S1直播状态仍为直播中','管理员确认警告直播场次','直播中'],
 ['关播','BR-87E231F029BE73','S1直播状态为已结束','管理员确认关闭直播场次','已结束']
])rows.push({rule:rid,description:`验证在直播详情确认${action}后的本场状态`,point:`详情${action}处置的场次状态`,pre:live,steps:[...query,`点击本场的${action}`,'选择已独立记录的启用违规类型V',`填写处置原因“直播详情${action}核对”`,'点击确认','重新按本条前八步查询同一实际场次S1并打开详情','查看S1直播状态'],result:expected,priority:'P1',priorityReason:'本条完成直播即时处置并核对实际场次状态',type:'业务流程',supports:['BR-C9A3429E2BDCB0'],state:{共同业务对象:'目标主播的当前直播场次',来源状态:'直播中',触发动作:trigger,执行角色:'平台管理员',操作端:'管理后台',目标状态:target,观察端:['管理后台']},triggerIndex:12});
const readOnly={id:'SC-9FEEFE2397123B',rule:'BR-9573256D4BE4C2',description:'验证正常结束的直播详情不允许再次即时处置',point:'已结束场次的即时处置限制',pre:[...base,'S1已由H1在自己的用户App正常结束并确认，独立保存成功结束记录；A1具备直播即时处置权限，本条不使用无权限账号代替已结束场次限制'],steps:[...query,'检查本场警告和关播即时处置操作的可用性'],result:'S1的即时处置操作均不可发起',priority:'P1',priorityReason:'已结束场次不得再次发起即时直播处置',type:'功能需求',supports:['BR-95DB47CB9D1DA8']};
assert.equal(rows.length,7);const preflight=await runGeneratorPreflight(process.cwd());
const data={性质:'本轮后台直播详情独立正常准备数据，全部未执行',场景:[...rows,readOnly].map((q,i)=>({数据标识:`ADMIN-LIVE-DETAIL-${String(i+1).padStart(2,'0')}`,场景:q.description,准备:q.pre,独立预期:q.result,实际管理员:null,实际场次ID:null,实际开播日期:null,实际字段独立来源:[],实际类型及原因:null,实际处置记录:[],实际结果:null,测试结果:'未测'}))};
await fs.mkdir(folder,{recursive:true});const text='# 后台直播详情数据准备\n\n八组独立执行，全部未测。平台管理员A1使用正常授权账号，选取正常开播且来源明确的实际场次S1；场次ID不是主播ID或长期直播间ID。重置筛选、选择全部状态及房型，用覆盖实际开播日至观察日的日期范围查询同一个S1并点查看。快照组仅准备该条核对字段的独立来源：正常开播记录、开播主播自己的身份资料、选用房型、提交标题或正常开播时间。已有符合条件的场次可直接选用，不强制重开直播、修改资料或构造另一场次。期望不可从被测详情反抄。开播时间按当前环境时区核对同一时刻，不新增显示格式或同步秒数规则。\n\n只读组选择由主播正常结束的场次，A1本身仍具有即时处置权限，检查本场警告和关播均不能发起；当前规则不限定按钮必须隐藏或禁用，不通过真实提交处罚来证明只读。\n\n警告及关播组分别使用仍在正常推流的场次，选择当前启用的真实违规类型V、填写本条原因并确认，再重置并查询同一S1查看直播状态。除本条明确处置外无其他结束、断流、权限变化或处罚。两组各自执行，不能先关播再把结束场次用于警告。关播仅核对本场已结束，不推定永久关闭权限、封禁、下次开播、通知或其他场次已被验证。实际执行前准备账号、场次、类型和记录；模板中的实际值为空，没有登录、开播、处罚或结果观察。\n';
for(const [p,v]of[[fixture,JSON.stringify(data,null,2)+'\n'],[readme,text]]){try{assert.equal(await fs.readFile(p,'utf8'),v,'不覆盖已有不同数据或执行记录');}catch(e){if(e.code!=='ENOENT')throw e;await fs.writeFile(p,v);}}
const locatorBytes=await fs.readFile(tool);assert(locatorBytes.toString().includes('<span>开播时间</span>'));assert(locatorBytes.toString().includes('data-action="强制关播"'));
const make=q=>{const r=rule(q.rule),p=currentDesign(r,index.页面[page],{description:q.description,point:q.point,pre:q.pre,steps:q.steps,result:q.result,data:[`正常准备见${readme}，空执行记录见${fixture}中的“${q.description}”`],role:'平台管理员',priority:q.priority,priorityReason:q.priorityReason,type:q.type,state:q.state,proof:[...r.来源,...(q.supports||[]).flatMap(id=>rule(id).来源),...queryProof],review});p.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(JSON.stringify(data,null,2)+'\n')),位置:q.description,用途:'本条正常准备和空执行记录，禁止定义业务规则'}];p.入口定位依据=[{路径:tool,SHA256:fingerprint(locatorBytes),位置:'baseInfo开播时间、actions警告/关播、actionForm确认',用途:'实现推导的当前控件定位，不定义Mock枚举、显示值或业务预期'}];if(q.state)Object.assign(p,{状态转换标识:'ST-'+fingerprint(q.state).slice(0,16).toUpperCase(),投影类型:'触发动作',投影依据:{触发操作步骤:['点击确认'],结果观察端:['管理后台']}});selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;};
console.log(await publishSourceContracts(d,r=>rows.filter(q=>q.rule===r.规则标识).map(make),script));
const original=contracts.场景契约.find(p=>p.场景标识===readOnly.id);assert(original&&!original.用例契约&&original.尚缺内容.length);
const replacement=make(readOnly);Object.assign(replacement,{场景标识:readOnly.id,源场景类型:original.源场景类型,来源设计复核:{原始契约:structuredClone(original),原因:review}});
console.log(await refineContracts('admin',p=>{if(p.场景标识!==readOnly.id)return;Object.assign(p,replacement);return review;},{includeUnplanned:true}));
for(const s of discovery.场景)if(s.场景标识===readOnly.id){s.结果细化复核={原始结果:s.结果,原因:review};s.结果=readOnly.result;}await save('source-scenario-discovery.json',discovery);
const cov=await read('requirement-coverage.json'),units=await read('requirement-units.json');for(const row of cov.逐项){const ids=new Set((row.分支基线||[]).filter(p=>p.源场景标识===readOnly.id).map(p=>p.标识));let changed=false;for(const rr of row.结果基线||[])if(rr.分支标识.length===1&&ids.has(rr.分支标识[0])){row.分支细化记录??=[];row.分支细化记录.push({原始结果基线:structuredClone(rr),原因:review});rr.结果说明=readOnly.result;changed=true;}if(changed)row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
const root=JSON.parse(await fs.readFile(b+'/reviewed-state-transitions.json'));for(const end of['user','guild','admin']){const dir=b+'/'+end,sp=dir+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=root.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=dir+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(end==='admin')for(const[path,role,type]of[[tool,'执行工具','当前直播详情控件定位，禁止定义业务规则'],[fixture,'本次派生产物','本轮直播详情正常准备数据，未执行业务'],[readme,'本次派生产物','本轮直播详情正常准备说明，未执行业务']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:type,允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),preflight);console.log({新增场景:rows.length,补齐原始只读场景:1,实际业务已执行:false});
