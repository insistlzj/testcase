import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-task-switch-projections.mjs',check=await runGeneratorPreflight(process.cwd());
const file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw);
assert(lines[18797].includes('状态开关 -> 立即生效'));
const proof=(line,证明内容)=>({路径:file,SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
const kinds=['每日签到','观看直播','送出礼物','分享直播间'];
const state=(kind,on)=>({共同业务对象:`平台固定${kind}任务配置开关`,来源状态:on?'关闭':'开启',触发动作:`平台管理员通过任务列表开关${on?'开启':'关闭'}${kind}`,执行角色:'平台管理员',操作端:'管理后台',目标状态:on?'开启':'关闭',观察端:['管理后台','用户App']});
const trigger=(kind,on)=>`点击已记录${kind}任务当前为${on?'关闭':'开启'}的状态开关`;
const rows=[
 {rule:'BR-6EC95AF32D8078',description:'验证任务列表不提供创建入口',point:'固定任务的新建限制',steps:['进入任务配置','查看任务列表操作入口'],result:'任务列表不提供新建任务入口'},
 {rule:'BR-6EC95AF32D8078',description:'验证固定任务不能从列表删除',point:'固定任务的删除限制',steps:['进入任务配置','查看四个任务的行操作入口'],result:'四个固定任务均不提供删除入口'}
];
for(const kind of kinds){
 rows.push({rule:kind==='每日签到'?'BR-C67B153CBAB946':'BR-64273AB4EAFB69',kind,description:`验证${kind}在任务列表中的周期`,point:'任务列表周期展示',steps:['进入任务配置',`查看已记录${kind}任务的任务周期`],result:`该任务周期为${kind==='每日签到'?'无周期（持续累计）':'每日刷新任务进度'}`});
 rows.push({rule:'BR-65F4EFB5900054',kind,description:`验证${kind}编辑入口打开对应任务`,point:'列表到任务编辑页的对象对应',steps:['进入任务配置',`点击已记录${kind}任务的编辑`,'查看编辑页只读任务ID'],result:'编辑页任务ID等于准备时独立记录的该固定任务ID'});
 for(const on of [false,true])rows.push({rule:'BR-253ABEA4589A5E',kind,on,description:`验证${kind}${on?'开启':'关闭'}后列表状态立即变化`,point:'固定任务开关即时更新',pre:[`${kind}任务初始${on?'关闭':'开启'}，期间无其他管理员修改其配置`],steps:['进入任务配置',trigger(kind,on),`查看该任务当前状态`],result:`该任务当前状态为${on?'开启':'关闭'}`});
}
// Four fixed identities are verified through their readonly task action, not customizable names.
rows.push({rule:'BR-6EC95AF32D8078',description:'验证平台固定任务的业务类型范围',point:'固定任务类型集合',steps:['进入任务配置',...kinds.flatMap(kind=>[`点击已记录${kind}任务的编辑`,'查看只读用户动作','返回任务配置'])],result:'四个固定任务的业务类型集合为[每日签到 / 观看直播 / 送出礼物 / 分享直播间]'});
assert.equal(rows.length,19);
const review='按固定业务类型识别任务，名称是可编辑配置，不将当前中文名称作为系统固定文案。通过任务编辑页只读ID和用户动作建立测试数据别名，列表按已记录的当前中文名称匹配；编辑跳转验证独立记录ID，不能从打开后的待测页面反推ID。列表周期与编辑页周期是不同观察入口。状态开关立即生效，与名称、条件、奖励次日生效分离；仅断言本条实际观察结果。未准备可重置的首次部署环境，不将当前全开启状态当作默认初始化已验证；未编造保存时间容差或审计入口。本轮仅生成设计，未实际修改任务或发放奖励。';
console.log(await publishSourceContracts(base+'/admin',(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{
 const s=typeof row.on==='boolean'?state(row.kind,row.on):null;
 const p=currentDesign(r,index.页面['admin-task-config.html'],{description:row.description,point:row.point,pre:['平台管理员A1已登录并具有任务配置查看和编辑权限','准备阶段逐一打开现有四个任务的编辑页，按只读用户动作识别固定业务类型，独立记录各任务只读ID及当前中文名称；四个名称可唯一识别对应行，记录后未修改；准备结束返回任务配置',...(row.pre||[])],steps:row.steps,result:row.result,role:'平台管理员',priority:s?'P1':'P2',priorityReason:s?'开关控制用户是否能使用任务，应避免关闭后仍开放或错误关闭':'固定任务入口和对象对应应准确，避免修改错误任务',type:s?'业务流程':'功能需求',...(s?{state:s}:{}),proof:[proof(18790,'固定四种任务，不支持新建或删除'),proof(18798,'列表状态开关立即生效，编辑进入任务编辑页'),proof(18855,'编辑页任务ID系统固定只读'),proof(18867,'用户动作和任务周期由系统固定只读')],review});p.页面=['admin-task-config.html'];
 if(s){p.状态转换标识='ST-'+fingerprint(s).slice(0,16).toUpperCase();p.投影类型='触发动作';p.投影依据={触发操作步骤:[trigger(row.kind,row.on)],结果观察端:['管理后台']};}
 selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;
}),script));
console.log(await refineContracts('admin',()=>undefined));
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const d=base+'/'+end,path=d+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(path));s.状态转换=root.状态转换;await fs.writeFile(path,JSON.stringify(s,null,2)+'\n');const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);
