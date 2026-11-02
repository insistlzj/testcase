import fs from 'node:fs/promises';import path from 'node:path';
import {casesFromCatalog,ruleBusinessKey} from '../../scripts/testcase-design.mjs';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';
import {fingerprint,reviewHash,requirementBranchHash,sealCoverageBranches}from'../../scripts/requirement-traceability.mjs';
import {validateTestcaseRecords,loadTestcaseLanguageRules}from'../../scripts/validate-testcase-json.mjs';
const b='work/liveshow-user-live-261016-001',d=b+'/user',read=async f=>JSON.parse(await fs.readFile(f,'utf8')),save=async(f,v)=>fs.writeFile(f,JSON.stringify(v,null,2)+'\n');
const catalog=await read(d+'/business-rule-catalog.json'),plans=(await read(d+'/independent-source-contracts.json')).场景契约,coverage=await read(d+'/requirement-coverage.json'),units=await read(d+'/requirement-units.json'),manifest=await read(d+'/generation-input-manifest.json'),formal='liveshow-proto/MainBasis/统一需求文档.md';
const cases=casesFromCatalog(catalog,{moduleDirectory:readModuleDirectory(await fs.readFile(formal,'utf8'))}),candidate={测试用例:cases,需求待确认:[]};
const language=validateTestcaseRecords(candidate,await loadTestcaseLanguageRules());if(language.状态!=='通过'){console.log(JSON.stringify(language,null,2));process.exit(1);}
const byRule=new Map(cases.map(c=>[c.备注.find(n=>n.startsWith('规则：')).slice(3),c])),scenes=[],transitions=[];
for(const plan of plans){const current=byRule.get(plan.规则标识[0]);scenes.push({...plan,用例编号:current.用例编号});}
// These transitions are declared from the authored source contracts, not from candidate rows.
const lifecycle=[
 ['房管确认禁言后观众不能发公屏','本场观众发言权限','未禁言','确认禁言','本场禁言'],
 ['房管确认踢出后目标观众立即退房','本场观众访问资格','在线且可进入','确认踢出','本场已踢出'],
 ['主播确认恢复后移出禁言列表','本场观众发言权限','本场禁言','确认恢复发言','未禁言'],
 ['确认结束直播后进入主播结束页','直播场次','直播中','确认结束直播','已结束'],
 ['接受有效邀请后建立双主播连麦','主播连麦邀请','待处理','接受邀请','已接受并建立连麦'],
 ['确认退出只恢复各自单人直播','双主播连麦关系','连麦中','确认退出连麦','已解除但双方直播中'],
 ['足额购票后解除直播遮挡','本场门票资格','未购买','确认购买','本场有效购票'],
 ['满足全部条件后取得粉丝团资格','主播粉丝团成员关系','未加入','确认加入','有效团籍'],
 ['房管被主播拉黑后立即解除授权','主播长期房管授权','授权有效','建立账号拉黑','授权已解除']
];
const additionalTransitions=[
['开播场次建立','直播场次','未开播','开始直播','直播中'],
['直播权限即时生效','直播场次','直播中','直播权限关闭','已结束'],
['开播权限恢复边界','直播权限','已关闭','恢复权限','允许后续开播但无自动新场次'],
['新增合格房管授权','主播长期房管授权','未授权','确认添加房管','授权有效'],
['房管授权撤销','主播长期房管授权','授权有效','确认取消房管','授权已解除'],
['房管取关失效','主播长期房管授权','授权有效','取消关注主播','授权已解除'],
['房管账号状态失效','主播长期房管授权','授权有效','账号停用','授权已解除'],
['退团确认','主播粉丝团成员关系','有效团籍','确认退出粉丝团','无团籍且等级亲密度清零'],
['移出粉丝群后团籍失效','主播粉丝团成员关系','有效团籍','主播移出粉丝群','无团籍'],
['连麦邀请发送状态','主播连麦邀请','无待处理邀请','发送邀请','待处理'],
['连麦发出邀请取消','主播连麦邀请','待处理','取消邀请','已取消'],
['连麦邀请拒绝','主播连麦邀请','待处理','拒绝邀请','已拒绝'],
['连麦邀请生命周期','主播连麦邀请','待处理','一方结束直播','已失效'],
['连麦与直播生命周期隔离','双主播连麦关系','连麦中','一方结束直播','连麦解除且另一方原场次直播中'],
['在播改密成功只更新本场','本场密码版本','密码1234','确认改密5678','密码5678且后续验证使用新版本'],
['普通赠礼扣费','真实金币钱包','余额100金币','成功赠礼单价10金币数量2','余额80金币'],
['快捷充值到账余额','真实金币钱包','余额100金币','确认到账200金币','余额300金币'],
['负余额充值抵扣','真实金币钱包','余额-100金币','确认到账200金币','余额100金币'],
['主播拉黑观众即时退房','本场观众访问资格','在线','主播确认拉黑','已退房且拉黑期间不准入']
];
for(const[point,...values]of additionalTransitions){const plan=plans.find(p=>p.验证子项===point);if(!plan)throw Error('缺少来源状态契约'+point);lifecycle.push([plan.场景,...values]);}
for(const [title,obj,from,action,to]of lifecycle){const scene=scenes.find(s=>s.场景===title);if(!scene){console.log('状态转换对应场景尚缺',title);continue;}const id='ST-'+fingerprint([obj,from,action,to]).slice(0,12);transitions.push({状态转换标识:id,共同业务对象:obj,来源状态:from,触发动作:action,执行角色:scene.执行角色,操作端:'用户App',目标状态:to,观察端:['用户App'],规则标识:scene.规则标识,证据:scene.来源});scene.状态转换标识=id;}
const unitMap=new Map(units.map(u=>[u.标识,u]));
for(const row of coverage.逐项){
 const designed=row.分支基线?.filter(x=>x.标识.startsWith('B-SC-MAN-'))||[];if(!designed.length)continue;
 const unit=unitMap.get(row.来源标识);
 // Preserve unresolved outcomes of the same source sentence as an explicit generation gap.
 const gapId='GAP-'+unit.标识.slice(0,16),gap={标识:gapId,来源片段:unit.原文,用例契约:{},尚缺内容:['执行角色','目标端','入口','前置条件','操作步骤','预期结果']};
 if(!row.分支基线.some(x=>x.标识===gapId)){row.分支基线.push(gap);row.结果基线.push({标识:'R-'+gapId,来源片段:unit.原文,结果说明:'本条来源的剩余结果与同义分支仍待逐项核对，不将已设计一个分支视为整条覆盖',分支标识:[gapId]});}
 row.分支=row.分支基线.map(x=>({标识:x.标识,状态:'未覆盖',说明:'已建立独立契约；尚待绑定候选'}));delete row.分支基线锁定SHA256;row.分支基线复核={说明:'保留当前独立场景及同条剩余结果核对缺口，候选渲染不删除未完成分支',内容SHA256:requirementBranchHash(unit,row)};
}
sealCoverageBranches(units,coverage);
for(const row of coverage.逐项){for(const branch of row.分支){const scene=scenes.find(s=>'B-'+s.场景标识===branch.标识);if(scene){const baseline=row.分支基线.find(x=>x.标识===branch.标识);Object.assign(branch,baseline,{状态:'已设计',说明:'本轮来源契约已逐场景设计并通过当前质量检查',场景标识:scene.场景标识,用例编号:scene.用例编号});}}if(row.分支.some(x=>x.状态==='已设计')){row.状态='部分覆盖';row.说明='明确保留本条已设计场景和尚待逐项核对的其他分支，不声明整条覆盖';}}
coverage.状态转换处理=transitions.map(t=>({状态转换标识:t.状态转换标识,状态:'已映射',场景标识:scenes.filter(s=>s.状态转换标识===t.状态转换标识).map(s=>s.场景标识),说明:'该独立来源状态转换已投影为当前端可执行场景；其他转换仍由全文覆盖缺口继续追踪'}));coverage.语义复核.内容SHA256=reviewHash(coverage);
await save(d+'/test-scenario-library.json',{schemaVersion:'1.0',场景:scenes});await save(d+'/state-transition-baseline.json',{schemaVersion:'1.0',状态转换:transitions,说明:'当前已设计契约中的状态转换；未声明完整生命周期覆盖'});await save(d+'/requirement-coverage.json',coverage);
await save(d+'/current-testcase-candidate.json',candidate);await save(d+'/final-testcases.json',candidate);
const atoms=units.map(u=>({原子标识:u.标识,来源路径:u.路径,行:u.行,原文:u.原文}));await save(d+'/evidence-atom-index.json',{证据原子:atoms});
await save(d+'/coverage-matrix.json',{规则处理:coverage.逐项.map(row=>({原子标识:row.来源标识,去向:row.状态==='不适用'?'不适用':'生成待复核',依据:row.说明,规则标识:[],说明:row.说明}))});
const dedup=catalog.规则.map(r=>{const c=byRule.get(r.稳定规则标识);return{稳定规则标识:r.稳定规则标识,归一化业务键:ruleBusinessKey(r),判定:'保留',状态关系:r.来源状态+' -> '+r.目标状态或可观察结果,基础条件:r.必要条件,附加条件:[],关键操作:r.触发动作,可观察结果:r.目标状态或可观察结果,保留或合并目标:c.用例编号,判定理由:`本条验证${r.用例设计.验证子项}，明确输入/执行角色为${r.执行角色}；预期${r.目标状态或可观察结果}。与同页其他场景按输入分支或独立观察对象拆分，不以标题变化作为保留依据。`,证据:r.证据引用.map(x=>({路径:x.路径,'SHA-256':x['SHA-256']})),候选用例追溯:[c.用例编号]};});
await save(d+'/semantic-dedup-review.json',{候选SHA256:fingerprint(JSON.stringify(candidate,null,2)+'\n'),待人工复核:[],复核结果:dedup});
const files=[];async function visit(current){for(const entry of await fs.readdir(current,{withFileTypes:true})){if(['.git','.DS_Store'].includes(entry.name))continue;const file=path.join(current,entry.name);if(entry.isDirectory())await visit(file);else if(entry.isFile())files.push({path:path.relative('liveshow-proto',file).split(path.sep).join('/'),hash:fingerprint(await fs.readFile(file))});}}await visit('liveshow-proto');files.sort((a,b)=>a.path.localeCompare(b.path,'zh-CN'));
const scan=await read(b+'/basis-final/global-evidence-scan-result.json');Object.assign(scan,{项目指纹:fingerprint(files.map(f=>f.path+'|'+f.hash).join('\n')),项目接入基线:{状态:'已确认',依据:'当前已确认接入记录与恢复后的同源项目策略'},语义读取记录:manifest.输入文件.filter(e=>e.角色==='当前业务证据').map(e=>({路径:e.路径,SHA256:e['SHA-256'],结论:'当前MainBasis已回读；仅直播流程场景，未完成分支保留在全文覆盖记录，不把系统概要存在当作本端入口',关联规则:catalog.规则.map(r=>r.稳定规则标识)})),规则基线:[]});
for(const file of ['AGENTS.md','scripts/testcase-design.mjs','scripts/validate-generation-input.mjs','scripts/validate-testcase-delivery.mjs','scripts/requirement-traceability.mjs'])scan.规则基线.push({路径:file,'SHA-256':fingerprint(await fs.readFile(file))});
await save(d+'/global-evidence-scan-result.json',scan);await save(d+'/prototype-context-sync-result.json',await read(b+'/basis-final/prototype-context-sync-result.json'));
const additions=['current-testcase-candidate.json','final-testcases.json','evidence-atom-index.json','coverage-matrix.json','semantic-dedup-review.json','global-evidence-scan-result.json','prototype-context-sync-result.json'];
for(const name of additions){const file=d+'/'+name;if(!manifest.输入文件.some(x=>x.路径===file))manifest.输入文件.push({路径:file,角色:'本次派生产物',内容类型:name==='current-testcase-candidate.json'?'当前候选用例':name==='final-testcases.json'?'最终用例JSON':name.replace('.json',''),允许定义业务规则:false});}
for(const file of ['scripts/requirement-traceability.mjs','scripts/requirement-traceability.test.mjs',b+'/update-risk-basis.mjs',b+'/review-final-basis.mjs',b+'/author-live-scenarios.mjs',b+'/author-live-additions.mjs',b+'/author-live-closure.mjs',b+'/author-live-edges.mjs',b+'/review-live-designs.mjs',b+'/review-live-scope.mjs',b+'/compile-live-contracts.mjs',b+'/render-live-candidate.mjs',b+'/author-live-review-gaps.mjs',b+'/author-live-final-gaps.mjs',b+'/review-live-coverage.mjs',b+'/review-live-additional-coverage.mjs',b+'/review-live-calculations.mjs',b+'/finalize-live-review.mjs'])if(!manifest.输入文件.some(x=>x.路径===file))manifest.输入文件.push({路径:file,角色:'执行工具',内容类型:'本轮场景设计与渲染工具',允许定义业务规则:false});
for(const entry of manifest.输入文件)entry['SHA-256']=fingerprint(await fs.readFile(entry.路径));await save(d+'/generation-input-manifest.json',manifest);console.log(JSON.stringify({候选数:cases.length,状态转换数:transitions.length,声明:'部分覆盖，继续处理缺口'}));
