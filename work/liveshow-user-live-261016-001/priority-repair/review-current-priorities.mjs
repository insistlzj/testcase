import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
import fs from 'node:fs/promises';
import {priorityIssues,recordPriorityDistribution} from '../../../scripts/priority-review.mjs';
const b='work/liveshow-user-live-261016-001', d=b+'/user', before=b+'/priority-repair/before/'+d;
const read=async f=>JSON.parse(await fs.readFile(f,'utf8')),save=async(f,v)=>fs.writeFile(f,JSON.stringify(v,null,2)+'\n');
const original=await read(before+'/final-testcases.json'),specs=await read(before+'/semantic-scenario-specifications.json');
const ids=s=>s.split(/[,\s]+/).filter(Boolean).flatMap(x=>{const [a,z]=x.split('-').map(Number);return z?Array.from({length:z-a+1},(_,i)=>a+i):[a];});
// Explicit decisions after reading each current live point/result. No fallback level.
const groups={
 P0:ids('1,41,51,64'),
 P2:ids('4-8,17-21,25,30-32,39,44-46,48,50,52,56-57,59-60,63,68-87,94-97,99,105,108-114,120,124-127,129-130,139-147,148-149,152,155,171-175,176-184,186-188,190-192,195-196,198,201-202,204,209-225,227,229,237,239-240,242-243,259-261,268-291,297-302,304-305,312,316-322,325-326,328-329'),
 P3:ids('58,98,199,323-324'),
 P4:ids('315,327'),
};
const decision=new Map();for(const [level,values]of Object.entries(groups))for(const n of values){if(decision.has(n))throw Error('重复分级'+n);decision.set(n,level);}
const major=ids('2,3,9-16,22-24,26-29,33-38,40,42-43,47,49,53-55,61-62,65-67,88-93,100-104,106-107,115-119,121-123,128,131-138,150-151,153-154,156-159,160-170,185,189,193-194,197,200,203,205-208,226,228,230-236,238,241,244-258,262-267,292-296,303,306-311,313-314,330');
for(const n of major){if(decision.has(n))throw Error('重大风险与其他决策冲突'+n);decision.set(n,'P1');}
const money=new Set(ids('10-11,26-29,61-62,65-67,118,131-132,160-165,197,245-256,264-265,313-314'));
const sessions=new Set(ids('23-24,40,42,47,49,100-103,119,121-122,138,150,154,156,159,185,189,232,238,241,303,330'));
const specByScene=new Map(specs.场景.map(s=>['SC-MAN-'+fingerprint([s.page,s.title,s.anchor]).slice(0,12).toUpperCase(),s]));
const riskNames={P0:'核心可用性',P1:'重大业务风险',P2:'主要功能',P3:'低风险健壮性',P4:'体验补充'};
const low={
 58:['持续超过200条评论时旧消息淘汰异常，影响高消息量下的公屏容量管理','持续消息量达到原型容量上限后再增加评论','新消息仍可继续发送；重新进房核对评论窗口，不涉及资金或准入'],
 98:['重复搜索同一关键词时历史重复，仅影响最近搜索记录的去重顺序','同一个主播关键词被再次搜索并写入历史','可重新输入主播关键词继续搜索；清理历史后重新建立记录'],
 199:['充值失败后礼物选择丢失，需要重新选择礼物和数量','充值已明确失败后返回原礼物面板','可重新选择原礼物与数量；本条不验证充值入账或扣费'],
 323:['密码校验失败后输入丢失，只增加重新输入的操作','输入格式合法但内容错误的密码并收到校验失败结果','可重新输入密码；本条不验证错误密码能否绕过准入'],
 324:['在播改密格式失败后输入丢失，只增加重新输入的操作','主播输入含字母的无效密码并收到格式校验结果','可重新输入合法密码；本条不验证密码是否实际更新'],
};
const changes=[],live=[];
for(const c of original.测试用例.filter(c=>c.功能模块==='直播')){
 const n=Number(c.用例编号.split('-').at(-1)),level=decision.get(n);
 if(!level)throw Error('尚未逐条分级'+c.用例编号);
 const scene=c.备注.find(x=>x.startsWith('场景：')).slice(3),plan=(await read(before+'/independent-source-contracts.json')).场景契约.find(p=>p.场景标识===scene);
 const spec=specByScene.get(scene);if(!spec)throw Error('缺源规格'+scene);
 let impact,recovery,range;
 if(level==='P0'){
  impact=`${c.验证用例子项}失败使本条核心成功路径无法完成，阻断后续依赖该路径的直播测试`;
  range=`当前${c.功能结构}的观看、消费或结束场次核心路径`;
  recovery='需先恢复该核心成功路径再执行其依赖测试，不能仅跳过本次检查';
 }else if(level==='P1'){
  const category=money.has(n)?'该笔消费、充值或交易记录的资金正确性':sessions.has(n)?'当前直播或连麦会话的连续性和有效状态':'当前账号准入、角色授权或关键身份关系';
  impact=`未满足“${c.预期结果[0]}”会破坏${category}`;
  range=`${c.功能结构}中本条限定的${category}`;
  recovery=money.has(n)?'需核对该笔交易与钱包流水并处理差异，当前证据不保证刷新可纠正资金错误':sessions.has(n)?'需核对场次或邀请的有效状态，当前证据不保证重新进入可恢复已丢失会话':'需核对并纠正当前授权或身份关系，不能依靠隐藏按钮证明权限已恢复';
 }else if(level==='P2'){
  impact=`“${c.预期结果[0]}”不成立会使${c.验证用例子项}这一局部功能结果错误`;
  range=`当前${c.功能结构}的${c.验证用例子项}，本条不以所属业务链路推定额外资金或权限影响`;
  recovery=`可回到${c.功能结构}入口重新操作或核查对应原始记录；不将重试当作产品必然恢复的承诺`;
 }else if(level==='P3'){
  [impact,,recovery]=low[n];range=`当前${c.功能结构}的${c.验证用例子项}低风险分支`;
 }else{
  impact=n===315?'缺少文明互动说明，影响辅助提示但不阻止观看或发送评论':'答谢输入未自动聚焦，需要用户手动点击输入区，不改变答谢正文或发送结果';
  range=n===315?'本次进房的初始辅助说明，不包含评论审核或发送权限':'当前答谢输入框焦点，不包含礼物交易与答谢发送结果';
  recovery=n===315?'用户仍可直接观看或输入评论；辅助说明修复后再复核':'用户可以手动点击公屏输入框继续编辑并发送答谢';
 }
 const assessment={风险类型:riskNames[level],冒烟:level==='P0',失败影响:impact,发生条件:low[n]?.[1]||spec.conditions.map(x=>x[0]).join('；')||`通过当前${c.功能结构}入口执行本条操作`,影响范围:range,恢复方式:recovery};
 const why=`${c.功能结构}中“${spec.title}”：${impact}；${level==='P0'?'纳入本轮明确的最小冒烟路径':level==='P1'?'涉及本条明确的重大业务结果':level==='P2'?'按局部主要功能正确性执行':level==='P3'?'仅此异常组合影响有限且有人工恢复路径':'仅为不阻断操作完成的辅助体验'}。`;
 const current={优先级:level,优先级依据:why,优先级评估:assessment};const issues=priorityIssues(current);if(issues.length)throw Error(c.用例编号+issues.join('；'));
 Object.assign(spec,{priority:level,why,priorityAssessment:assessment});
 changes.push({用例编号:c.用例编号,场景标识:scene,验证子项:c.验证用例子项,原等级:c.优先级,新等级:level,调整原因:why,优先级评估:assessment});live.push(spec);
}
if(live.length!==330||decision.size!==330)throw Error('范围或评估数量不一致：'+live.length+'/'+decision.size);
await save(d+'/semantic-scenario-specifications.json',{...specs,场景:live,范围说明:'仅当前原型目录用户端直播模块；其他模块仅关联取证，不生成用例'});
await save(b+'/priority-repair/priority-changes.json',{范围:'用户App-直播',逐条复核:changes,变更:changes.filter(x=>x.原等级!==x.新等级),说明:'逐条从源规格和当前结果判断；非依据历史业务规则，不按比例分级。仅修正优先级，不修改预期或补写产品规则。'});
console.log('复核完成',changes.reduce((a,x)=>(a[x.新等级]=(a[x.新等级]||0)+1,a),{}),'变更',changes.filter(x=>x.原等级!==x.新等级).length);
