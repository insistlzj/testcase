import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-task-user-observations.mjs',check=await runGeneratorPreflight(process.cwd());
const file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw),proof=(line,证明内容)=>({路径:file,SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
const kinds=['每日签到','观看直播','送出礼物','分享直播间'];
const state=(kind,on)=>({共同业务对象:`平台固定${kind}任务配置开关`,来源状态:on?'关闭':'开启',触发动作:`平台管理员通过任务列表开关${on?'开启':'关闭'}${kind}`,执行角色:'平台管理员',操作端:'管理后台',目标状态:on?'开启':'关闭',观察端:['管理后台','用户App']});
const review='关闭与开启用同一固定任务配置对象，管理员先完成外部动作，用户仅执行用户App路径。用户标题取当前语言当日生效配置，不能读取后台刚修改尚未生效的名称。卡片恢复展示不证明历史奖励恢复可领取。关闭后未补发通过关闭前独立记录的实际金币B与关闭后余额比较；B在正常完成任务所需送礼扣币后记录，避免把任务准备的花费算作关闭影响；期间隔离其他余额事件。不推断关闭重开后旧实例规则，不虚构失败接口或并发时间窗口；不自动实际发币。';
const rows=kinds.map(kind=>({rule:kind==='每日签到'?'BR-15CF5224F6162B':'BR-5E264C9E90CF2D',kind,on:true,description:`验证平台开启${kind}后用户可见任务入口`,point:'任务开启后的用户端展示',steps:['进入充值福利',kind==='每日签到'?'查看签到按钮':'查看已记录名称N对应的任务卡片'],result:kind==='每日签到'?'签到按钮显示「签到」':'当前显示已记录名称N对应的任务卡片'}));
for(const kind of kinds.slice(1))rows.push({rule:'BR-97449D0D57159B',kind,on:false,description:`验证关闭已达成未领取的${kind}不自动补发金币`,point:'关闭任务的未领金币处理',steps:['进入我的','查看当前账号可用金币'],result:'当前可用金币等于关闭前独立记录的B'});
assert.equal(rows.length,7);
console.log(await publishSourceContracts(base+'/user',(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{
 const s=state(row.kind,row.on),pre=['普通用户U1已登录，当前语言为中文，操作不跨平台业务日，期间无其他管理员变更任务配置',...(row.on?[
  row.kind==='每日签到'?'每日签到任务当前关闭，无名称、条件或奖励待生效变更':`${row.kind}任务在准备阶段开启，已从用户端记录当前生效的中文名称N；随后通过后台正常关闭，当前任务关闭；无名称、条件或奖励待生效变更`,
  ...(row.kind==='每日签到'?['U1今日尚未手动签到']:[])
 ]:[
  `${row.kind}任务当前开启；U1按当日已生效的目标通过${{'观看直播':'实际有效观看时长','送出礼物':'普通礼物成功赠送并扣币','分享直播间':'复制直播间链接成功'}[row.kind]}正常达成当前条件，奖励R大于0尚未领取；已记录实际目标、奖励及完成行为的时间和结果`,
  '已在全部完成行为结束后、后台关闭之前，从我的页面独立记录U1实际可用金币B；不再送礼、充值、消费、领取或触发任何其他金币变动'
 ]),`${s.触发动作}须在本端第1步之前完成并确认成功，再由U1执行本条观察步骤；观察期间保持该开关状态`];
 const extra=[proof(18798,'任务列表开关立即生效并控制用户端任务可见性'),proof(18891,'任务名称、条件、奖励次日生效，状态立即生效'),...(!row.on?[proof(531,'关闭前已达成未领取奖励不补发'),...x.规则.filter(q=>q.规则标识==='BR-62BA6FC15825B3').flatMap(q=>q.来源)]:[])];
 const p=currentDesign(r,index.页面[row.on?'welfare-center.html':'profile.html'],{description:row.description,point:row.point,pre,steps:row.steps,result:row.result,role:'用户',priority:'P1',priorityReason:'任务开关应准确控制用户入口，关闭不能把未领取奖励自动入账',type:'业务流程',state:s,proof:extra,review});p.页面=[row.on?'welfare-center.html':'profile.html'];p.状态转换标识='ST-'+fingerprint(s).slice(0,16).toUpperCase();p.投影类型='结果观察';p.投影依据={共同对象准备:s.共同业务对象,本端观察步骤:row.steps.at(-1),结果观察端:['用户App']};p.外部配合=[{角色:'平台管理员',端:'管理后台',动作:s.触发动作,时点:'本端第1步之前完成配置切换并确认成功',共同对象:s.共同业务对象,证据:[r.来源.length]}];
 selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;
}),script));
console.log(await refineContracts('user',()=>undefined));
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const d=base+'/'+end,path=d+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(path));s.状态转换=root.状态转换;await fs.writeFile(path,JSON.stringify(s,null,2)+'\n');const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);
