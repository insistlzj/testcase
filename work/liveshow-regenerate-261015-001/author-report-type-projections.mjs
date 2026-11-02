import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-report-type-projections.mjs',check=await runGeneratorPreflight(process.cwd());
const file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw),proof=(line,证明内容)=>({路径:file,SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});assert(lines[1628].includes('保留输入并提示重选'));
const state=action=>({共同业务对象:'平台自定义违规类型T配置',来源状态:action==='启用'?'停用':'启用',触发动作:action==='删除'?'平台管理员在违规类型列表确认删除T':`平台管理员在T编辑页${action==='启用'?'勾选':'取消勾选'}启用并保存`,执行角色:'平台管理员',操作端:'管理后台',目标状态:action==='删除'?'已删除':action,观察端:['管理后台','用户App']});
const a=[
 {rule:'BR-CF646F3856C36D',description:'验证系统预置违规类型不能删除',point:'预置类型的删除限制',pre:['T0为实际系统预置类型，当前记录及实际ID已独立确认'],steps:['进入违规类型','查看T0行可用操作'],result:'T0行不提供删除入口'},
 {rule:'BR-B5BF66C5C78C58',description:'验证后台违规类型列表显示已保存中文名称',point:'类型列表标题语言',pre:['自定义T的四语名称已正常保存且各不相同，已独立记录实际ID和中文名称N0'],steps:['进入违规类型','查看T列表名称'],result:'T列表名称为独立记录的中文名称N0'}
];
for(const direction of ['上移','下移'])for(const refresh of [false,true])a.push({rule:'BR-D7B8BFDFCF7A1B',description:`验证${direction}违规类型${refresh?'后刷新保留新顺序':'更新当前相对顺序'}`,point:refresh?'违规类型排序持久化':'违规类型相邻顺序更新',pre:['当前实际列表中A、B、C相邻且顺序为A、B、C，各实际ID及名称已独立记录，B不在首末边界；期间无其他排序或类型变更'],steps:['进入违规类型',`点击B的${direction}`,...(refresh?['刷新违规类型列表']:[]),'查看A、B、C的相对顺序'],result:`相对顺序为[${direction==='上移'?'B / A / C':'A / C / B'}]`});
for(const action of ['启用','停用'])a.push({rule:'BR-ED21E75CEF0CD8',description:`验证自定义违规类型保存为${action}后状态保留`,point:'自定义类型状态保存',action,pre:[`T为已正常创建的自定义类型，当前${action==='启用'?'停用':'启用'}，已独立记录实际ID和名称；其他必填字段有效，期间无其他管理员修改`],steps:['进入违规类型','点击T的编辑',`${action==='启用'?'勾选':'取消勾选'}启用`,'点击保存','进入违规类型','点击T的编辑','查看启用选项状态'],result:`启用选项为${action==='启用'?'选中':'未选中'}`});
a.push({rule:'BR-4F2563BAB35B94',description:'验证确认删除自定义违规类型后移除记录',point:'自定义类型删除确认',action:'删除',pre:['T为当前启用的自定义类型，已独立记录实际ID和中文名称，期间无其他类型变更'],steps:['进入违规类型','点击T的删除','点击确认删除','查看T记录'],result:'违规类型列表不再显示T记录'});
a.push({rule:'BR-4F2563BAB35B94',description:'验证取消删除保留自定义违规类型',point:'自定义类型删除取消',pre:['T为当前启用的自定义类型，已独立记录实际ID和中文名称，期间无其他类型变更'],steps:['进入违规类型','点击T的删除','点击取消','查看T记录'],result:'违规类型列表仍显示T记录'});
assert.equal(a.length,10);
const u=[{rule:'BR-BE5F5B77D6FEEE',description:'验证重新启用自定义类型后新举报表单可选',point:'启用类型的举报选择入口',action:'启用',steps:['点击直播间更多操作','点击举报','选择已记录名称的自定义类型T','查看已选原因'],result:'已选举报原因为T'}];
for(const action of ['停用','删除']){
 for(const field of ['提示','说明'])u.push({rule:'BR-F7E55D80A91A63',description:`验证旧举报原因被${action}后保留${field==='提示'?'重选反馈':'已输入说明'}`,point:field==='提示'?'举报类型失效的提交重验':'类型失效后的说明保留',action,old:true,steps:['点击直播间更多操作','点击举报','选择已记录名称的类型T','输入本条已独立记录的短说明S','点击提交',field==='提示'?'查看提交结果提示':'查看补充说明输入内容'],result:field==='提示'?'提示重新选择举报类型':'补充说明仍为本条独立记录的S'});
}
assert.equal(u.length,5);
const review='预置与自定义分别准备，不以无权限导致的无删除操作证明预置限制。列表中文名称来自实际已保存配置，用户选择按当前中文名称匹配。上下移只核对实际相邻记录的相对顺序，不编造排序数字或边界提示。T停用和删除是独立转换，删除只有确认才执行；新举报不能使用失效类型，但来源未限定新表单隐藏、禁用或提交拦截的唯一表现；本轮不额外生成选择器表现断言。旧表单先选T并输入S，管理员之后完成变更，用户最后提交，重选提示和输入保留分别观察，不假定具体文案或已创建工单。历史提交名称保留仍需独立设计，不能由本批新表单结果代替。仅生成未执行设计，无实际举报或删除。';
const adminData=base+'/admin/test-data/report-types';await fs.mkdir(adminData,{recursive:true});for(const n of ['README.md','execution-record-template.json']){const raw=await fs.readFile(base+'/user/test-data/report-types/'+n);try{const old=await fs.readFile(adminData+'/'+n);assert.equal(fingerprint(old),fingerprint(raw),'不覆盖不同准备记录');}catch(e){if(e.code!=='ENOENT')throw e;await fs.writeFile(adminData+'/'+n,raw);}}
for(const end of ['admin','user']){
 console.log(end,await publishSourceContracts(base+'/'+end,(r,page,x,index)=>(end==='admin'?a:u).filter(row=>row.rule===r.规则标识).map(row=>{
 const admin=end==='admin',s=row.action?state(row.action):null,target=admin?(row.point==='自定义类型状态保存'?'admin-violation-type-detail.html':'admin-violation-types.html'):'live-room-report.html';
 const pre=admin?['平台管理员已登录并具有违规类型维护权限',...row.pre]:['普通用户U1已登录，已在设置页选择中文并正常进入H1正在进行的普通直播间；期间不切换场次或更改其他类型配置',`T为已正常创建的自定义类型，已独立记录实际ID和当前中文名称，T初始${row.action==='启用'?'停用':'启用'}`,row.old?`${s.触发动作}须在U1完成本端第4步后、第5步前完成并确认成功；保持原举报表单及所选T，说明S已独立记录且少于200字符，不重新打开或替换原因为其他类型`:`${s.触发动作}须在本端第1步前完成并确认成功，U1随后打开新的举报表单`];
 const p=currentDesign(r,index.页面[target],{description:row.description,point:row.point,pre,steps:row.steps,result:row.result,role:admin?'平台管理员':'观众',priority:row.action||row.point==='预置类型的删除限制'?'P1':'P2',priorityReason:row.action?'无效举报原因不能被新工单继续接受，配置变化也不能丢失用户说明':row.point==='预置类型的删除限制'?'系统预置基础原因应避免被误删':'类型名称和排序应准确传递当前配置',type:s?'业务流程':'功能需求',...(s?{state:s}:{}),proof:[proof(16553,'停用或删除不用于新举报，历史名称保留需另测'),proof(16557,'类型上下移、删除确认与编辑入口'),proof(16608,'预置固定启用，自定义状态可调'),proof(16612,'合法配置保存后用于新举报'),proof(1629,'用户提交时重验类型并保留输入、提示重选'),proof(1605,'举报原因由平台配置')],review});p.页面=[target];p.用例契约.备注.push(`执行准备：${base}/${end}/test-data/report-types/README.md；空模板不代表操作已执行`);
 if(s){p.状态转换标识='ST-'+fingerprint(s).slice(0,16).toUpperCase();p.投影类型=admin?'触发动作':'结果观察';p.投影依据=admin?{触发操作步骤:row.action==='删除'?['点击确认删除']:[`${row.action==='启用'?'勾选':'取消勾选'}启用`,'点击保存'],结果观察端:['管理后台']}:{共同对象准备:s.共同业务对象,本端观察步骤:row.steps.at(-1),结果观察端:['用户App']};if(!admin)p.外部配合=[{角色:'平台管理员',端:'管理后台',动作:s.触发动作,时点:row.old?'本端第4步之后、第5步之前完成变更并确认成功':'本端第1步之前完成变更并确认成功',共同对象:s.共同业务对象,证据:[r.来源.length]}];}
 selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;
 }),script));console.log(await refineContracts(end,()=>undefined));
}
for(const end of ['admin','user']){const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const n of ['README.md','execution-record-template.json']){const p=base+'/'+end+'/test-data/report-types/'+n;if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'本轮举报类型正常准备说明及空执行记录',允许定义业务规则:false});}await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const d=base+'/'+end,p=d+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(p));s.状态转换=root.状态转换;await fs.writeFile(p,JSON.stringify(s,null,2)+'\n');const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);
