import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const calc=(values,op,meanings,formula)=>({公式:formula,数据范围:'本次赠送或任务实例',结果单位:'金币',证据:[0],变量:values.map((n,i)=>({名称:`V${i}`,业务含义:meanings[i],单位:'金币',数值:n})),表达式:{运算:op,参数:values.map((n,i)=>({变量:`V${i}`}))},最终值:op==='*'?values[0]*values[1]:op==='-'?values[0]-values[1]:values.reduce((a,b)=>a+b,0)});
function author(rule,page,extraction,index){
 const key=rule.页面[0],t=rule.条款,items=[],isGift=key==='views/live-room/gift.html';
 const actual=isGift?index.页面['live-room.html']:page;
 const add=(point,pre,steps,result,extra={})=>items.push({页面:[isGift?'live-room.html':key],执行角色:rule.角色,目标端:actual.endName,入口:actual.file,用例契约:{前置条件:[`执行角色为${rule.角色}，账号可正常访问${actual.name}`,...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${actual.name}的${point}`,用例类型:'业务流程',...extra});
 const open=['进入主播H1当前直播间','点击打开礼物面板入口'];
 if(isGift){
  const entry=index.页面['live-room.html'].entryEvidence.find(e=>e.原文.includes('打开礼物面板'));
  const source=rule.来源[0];
  const entrance=[{路径:source.路径,SHA256:source.SHA256,位置:`MainBasis统一需求文档.md:${entry.行}`,原文:entry.原文,证明内容:'直播间真实控件打开礼物面板，礼物视图不是独立页面'}];
  const giftBase=['普通观众U1已进入可访问的H1当前场次S1；G1上架且未过期'];
  if(t==='默认 1')add('礼物数量默认一份',giftBase,[...open,'查看赠送数量'],'赠送数量默认选中1',{入口证据:entrance});
  if(t==='普通用户显示真实金币余额')add('礼物面板显示真实余额',[...giftBase,'U1真实金币余额500，账号不存在虚拟金币'],[...open,'查看金币余额'],'金币余额显示500',{入口证据:entrance});
  if(t==='选择礼物和数量 -> 显示送出价值')for(const quantity of [1,10])add(`普通礼物${quantity}份价值`,[...giftBase,`普通礼物G1单价10金币，当前后台允许赠送数量${quantity}`],[...open,'选择普通礼物G1',`选择数量${quantity}`,'查看送出价值'],`送出价值计算结果为10×${quantity}=${10*quantity}金币`,{入口证据:entrance,计算:{...calc([10,quantity],'*',['礼物单价','赠送数量'],'送出价值 = 礼物单价 × 赠送数量'),变量:[{名称:'V0',业务含义:'礼物单价',单位:'金币/份',数值:10},{名称:'V1',业务含义:'赠送数量',单位:'份',数值:quantity}]}});
  if(t==='下架后不可继续赠送，历史记录保留')add('下架礼物禁止继续赠送',['U1已进入H1场次S1；礼物G1曾上架，现已下架'],[...open,'查看G1赠送操作的可用状态'],'G1不允许继续赠送',{入口证据:entrance,用例类型:'异常用例'});
  if(t==='净消耗为负时余额增加')add('幸运返奖大于价值增加余额',[...giftBase,'幸运礼物G1价值10金币；U1赠送前余额100金币；该笔成功赠送开奖返奖50金币且已全部结算，无其他资产变动'],[...open,'查看当前金币余额'],'金币余额计算结果为100+40=140金币',{入口证据:entrance,计算:calc([100,40],'+',['赠送前余额','返奖超过礼物价值的净增额'],'结算后余额 = 原余额 + (返奖50 - 礼物价值10)')});
  if(t==='请求失败或余额不足时不开奖、不扣款')for(const fail of ['请求失败','余额不足'])add(`${fail}保留原余额`,[...giftBase,`U1赠送前余额9金币，礼物G1单价10金币；本次赠送${fail}`],[...open,'选择礼物G1','选择数量1','点击礼物送出入口','查看当前金币余额'],'金币余额仍为9',{入口证据:entrance,用例类型:'异常用例'});
  if(t==='普通用户余额不足 -> 不开奖、不扣款并打开充值视图')add('普通观众不足打开充值',[...giftBase,'U1余额9金币，G1单价10金币'],[...open,'选择礼物G1','选择数量1','点击礼物送出入口'],'打开充值视图',{入口证据:entrance,用例类型:'异常用例'});
 }
 if(key==='all-tasks.html'){
  if(t==='点击领取 -> 发放奖励并切换为已领取')add('完成任务领取状态变更',['普通用户U1今日观看任务T1已完成，奖励10金币，尚未领取'],['进入全部任务页面','点击T1领取入口','查看T1操作状态'],'T1状态显示已领取');
  if(t==='点击已领取 -> 不重复发放')add('重复点击已领取不增余额',['普通用户U1今日任务T1已领取，余额100金币；测试期间无其他资产变化'],['进入全部任务页面','点击T1已领取状态入口','查看当前金币余额'],'金币余额仍为100');
  if(t==='每个任务实例仅可领取一次，领取后生成对应资产流水')add('任务首次领取发放奖励',['普通用户U1今日任务T1已完成且未领取，奖励10金币；当前余额100金币'],['进入全部任务页面','点击T1领取入口','查看当前金币余额'],'金币余额计算结果为100+10=110金币',{计算:calc([100,10],'+',['领取前余额','本次任务奖励'],'领取后余额 = 原余额 + 本次奖励')});
 }
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-gift-task-contracts.mjs`)}));
