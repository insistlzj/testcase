import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-task-save-trigger-projections.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');const registry=JSON.parse(await fs.readFile(family+'/reviewed-state-transitions.json'));
function author(r,page){
 if(r.规则标识!=='BR-738A5F5FA546DA')return [];
 const proof=currentPageEvidence(['admin-task-config.html','admin-task-detail.html']),out=[];
 for(const [kind,oldGoal,newGoal,en,id,ms,stid]of [['观看直播','10分钟','20分钟','Watch','Tonton','Tonton','ST-CCA0371D2710AD4E'],['送出礼物','1个','2个','Gift','Hadiah','Hadiah','ST-C8C0F6F669C2E2D2'],['分享直播间','1个','2个','Share','Bagikan','Kongsi','ST-0BEBB5A3940B89FF'],['每日签到','','','','','','ST-8F714D3C1AA6B8B0']]){
  const st=registry.状态转换.find(x=>x.状态转换标识===stid);if(!st)throw Error('当前状态基线缺失');const core=Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,st[k]]));
  const steps=['进入后台任务配置页','点击'+kind+'固定任务编辑入口'];let old;
  if(kind==='每日签到'){old='每日签到原条件仅第1天10金币、第2天15金币；四语名称均已有效填写';steps.push('输入第2天金币奖励20','点击添加条件按钮','输入第3天达成条件3','输入第3天金币奖励25');}
  else{old=kind+'原四语名称为'+kind+'甲、'+en+' A、'+id+' A、'+ms+' A，唯一条件'+oldGoal+'、奖励10金币';steps.push('输入中文任务名称'+kind+'乙','输入英语任务名称'+en+' B','输入印尼语任务名称'+id+' B','输入马来语任务名称'+ms+' B','输入唯一达成条件'+newGoal,'输入唯一金币奖励20');}
  steps.push('点击保存按钮','点击返回任务配置入口','刷新任务配置页','查看本条固定任务最近保存时间');
  out.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-task-config.html'],入口:page.file,验证子项:kind+'实际修改保存记录12点时间',场景:'验证管理员保存次日配置的实际触发与本端保存时间',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:['平台管理员A1(ID9001)本人有效登录，具备任务配置编辑权限；四个固定任务均已开启，本条仅修改'+kind+'配置，系统固定ID及编辑入口对应关系已经记录；其余任务不改，任务保存与列表查询正常，无并发编辑',old+'；原最近保存时间为2026年10月13日10:00，本条四语名称、条件与金币字段均合法，保持任务开启',
   '本次系统业务自然日为2026年10月14日，测试业务时钟固定12:00且保存、查询与客户端时钟一致；保存请求会正常送达，不预设本次已保存或生效；条件奖励将在次日00:00生效，本端本条只观察保存时间，不以时间戳证明用户端提前应用新配置'],操作步骤:steps,预期结果:['本条任务最近保存时间为2026年10月14日12:00']},状态转换:core,状态转换标识:stid,投影类型:'触发动作',投影依据:{触发操作步骤:['点击保存按钮'],结果观察端:['用户App'],结果观察场景:[...st.关联场景],说明:'管理员实际保存新的合法配置，本端只验证最近保存时间；当前生效版本及次日用户端发奖由已独立设计的用户App边界场景观察，不把后台编辑值当作用户端立即生效。'}});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/admin',author,script)));
