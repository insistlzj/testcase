import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-report-history.mjs';
const file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw);
const proof=(line,证明内容)=>({路径:file,SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
assert(lines[16552].includes('历史保留提交时名称'));
const check=await runGeneratorPreflight(process.cwd());
const rows=[];
for(const kind of ['账号','直播场次'])for(const change of ['改名','停用','删除']){
 const list=kind==='账号'?'账号违规':'直播间违规',page=kind==='账号'?'admin-account-violation.html':'admin-report-handling.html';
 rows.push({rule:kind==='账号'?'BR-04DF81F2F3D71F':'BR-C59C5FBB5BF2A4',page,
 description:`验证${kind}举报在类型${change}后仍显示提交时名称`,point:`历史类型快照在${change}后的保留`,
 pre:[`R为用户在设置中选择中文后通过正常举报创建的${kind}举报工单；T为当时启用的自定义违规类型，已在提交前独立记录T实际ID及中文名称N0，并从后台确认R对应对象和提交记录`,
 `已在R创建后通过违规类型正常维护入口${change==='改名'?'将T中文名称改为不同于N0的N1并保存':change==='停用'?'停用T并保存':'确认删除T'}，已确认操作成功；R期间未被处理，其他类型和工单数据不变`],
 steps:[`进入${list}`,'点击重置',...(kind==='账号'?['点击全部']:['点击待处理']),`输入R对应的完整${kind==='账号'?'账号':'场次'}ID`,'点击查询','查看已独立匹配的R举报类型名称'],result:'R的举报类型名称仍为独立记录的提交时中文名称N0'});
}
for(const kind of ['账号','直播场次']){
 const list=kind==='账号'?'账号违规':'直播间违规',page=kind==='账号'?'admin-account-violation.html':'admin-report-handling.html';
 rows.push({rule:kind==='账号'?'BR-AD5992B4E82413':'BR-A43D0F176677B5',page,
 description:`验证${kind}举报查看入口保持对应对象`,point:'举报详情的对象传递',pre:[`R为通过正常举报创建的待处理${kind}举报，已独立记录${kind==='账号'?'被举报账号实际ID':'被举报场次实际ID及主播实际ID'}，并以实际对象和提交记录匹配后台R；无其他相同条件工单干扰识别`],
 steps:[`进入${list}`,'点击重置',...(kind==='账号'?['点击全部']:['点击待处理']),`输入R对应的完整${kind==='账号'?'账号':'场次'}ID`,'点击查询','点击R的查看','查看举报对象'],result:kind==='账号'?'举报对象账号ID等于独立记录的被举报账号实际ID':'举报对象场次ID等于独立记录的被举报场次实际ID'});
}
rows.push({rule:'BR-D0E80FA8CD051A',page:'admin-report-detail.html',description:'验证正常账号待处理举报仅提供账号处置',point:'账号工单处置集合',pre:['R为正常账号的待处理账号举报，账号未被其他工单封禁；已通过实际账号及提交记录匹配R'],steps:['进入账号违规','点击重置','点击全部','输入R对应的完整账号ID','点击查询','点击R的查看','点击处理','查看处置类型可选集合'],result:'可选处置集合为[不处置 / 封禁账号]'});
rows.push({rule:'BR-1F76389E585534',page:'admin-report-detail.html',description:'验证直播中举报提供完整直播处置选项',point:'有效直播工单处置集合',pre:['R为仍在直播中的正常主播场次待处理举报，主播账号和直播权限正常；实际场次ID及主播ID已独立记录，无其他工单已执行关播或封禁'],steps:['进入直播间违规','点击重置','点击待处理','输入R对应的完整场次ID','点击查询','点击R的查看','点击处理','查看处置类型可选集合'],result:'可选处置集合为[不处置 / 警告 / 强制关播 / 关闭直播权限 / 封禁账号]'});
rows.push({rule:'BR-77380D9D724FC0',page:'admin-report-detail.html',description:'验证已结束场次的举报不能选择强制关播',point:'结束场次的重复关播限制',pre:['R是在直播中通过正常举报形成的待处理工单；随后主播正常结束该场次，实际场次ID及结束事实已独立确认，R未处理且账号未封禁'],steps:['进入直播间违规','点击重置','点击待处理','输入R对应的完整场次ID','点击查询','点击R的查看','点击处理','查看强制关播选项可选状态'],result:'强制关播不可选'});
assert.equal(rows.length,11);
const review='从当前MainBasis独立设计：历史名称在提交前记录，R真实创建后再正常改名、停用或删除T；读取列表快照不依赖已删除类型筛选项。账号与直播场次入口分开，先重置列表避免旧筛选误判。对象传递只断言有独立实际ID的观察字段，不用详情读数证明自身。处置集合依赖正常账号、直播权限及未被其他工单处罚的具体状态；结束场次只验证不可关播，不假定选项一定隐藏或一定灰显。本批不实际举报、处罚或修改配置，生成设计全部未测；跨端通知和处罚效果仍需分别设计。';
console.log(await publishSourceContracts(base+'/admin',(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{
 const p=currentDesign(r,index.页面[row.page],{description:row.description,point:row.point,pre:[`平台管理员已登录并具有举报查询${row.page==='admin-report-detail.html'?'及处理':row.point==='举报详情的对象传递'?'及详情查看':''}权限`,...row.pre],steps:row.steps,result:row.result,role:'平台管理员',priority:row.point.includes('处置')||row.point.includes('关播')?'P1':'P2',priorityReason:row.point.includes('处置')||row.point.includes('关播')?'处置动作必须与举报对象和当前状态一致':'历史工单内容与被举报对象需保持独立可追溯',type:'功能需求',proof:[proof(16250,'账号举报使用提交时快照'),proof(16351,'直播举报使用提交时快照'),proof(16553,'类型停用或删除保留历史提交时名称'),proof(16442,'账号和直播举报对象字段'),proof(16450,'账号和直播工单分别提供处置集合'),proof(16466,'已结束直播不能再强制关播')],review});p.页面=[row.page];return p;
}),script));
console.log(await refineContracts('admin',()=>undefined));
await assertGeneratorPreflightCurrent(process.cwd(),check);
