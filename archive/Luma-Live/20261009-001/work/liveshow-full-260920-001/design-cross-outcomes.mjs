import fs from 'node:fs/promises';
import {task} from './design-current.mjs';
const transitions=JSON.parse(await fs.readFile(`${task}/state-transition-baseline.json`,'utf8')).状态转换;
export function designCrossOutcomes(add){
 const c=(object,action,data)=>{
  const matches=transitions.filter(t=>t.共同业务对象===object&&t.触发动作===action&&(object!=='金币消费'||t.分支类型==='正常'));
  if(matches.length!==1)throw new Error(`转换必须唯一：${object}/${action}`);
  const t=matches[0];
  add({...data,object,state:t.来源状态,flow:t.流程编号,transition:t.状态转换标识,priority:data.priority||'P1',priorityReason:'验证已确认状态转换在本端产生的实际业务结果；外部操作作为配合条件，当前步骤只验证本端。'});
 };
 for(const [event,action] of [['待公会审核','提交认证资料和入会申请'],['平台终审通过','通过终审']])c('入会申请',action,{end:'公会App',role:'公会长',page:'guild-notifications.html',title:`入会流程${event}通知`,point:'入会业务通知',pre:[`同一用户U1的新申请J1刚进入${event}；当前公会为申请目标`],steps:['查看通知消息'],result:'当前公会收到与申请J1关联的业务通知',refs:['fbccc72d47be8a4e']});
 c('入会申请','通过终审',{page:'host-center-pending.html',role:'申请者',title:'平台通过后用户获得主播身份',point:'平台终审身份生效',pre:['当前申请J1已通过公会初审；平台审核员刚通过J1终审'],steps:['刷新主播申请页'],result:'成为主播的最终节点显示已完成',refs:['ef30ef06e0fd6308','5. 平台通过后，用户加入公会']});
 c('入会申请','通过初审',{page:'host-center-pending.html',role:'申请者',title:'公会初审通过不提前授予开播',point:'平台终审前开播限制',pre:['当前申请J1刚通过公会初审，平台终审未处理'],steps:['查看申请页可用操作'],result:'仍不能开播',refs:['87dc16af1c55837e']});
 c('公会','停用公会',{page:'guild-management.html',title:'公会停用后用户搜索不到',point:'停用公会搜索排除',pre:['目标公会G1原有效；平台已将G1停用；当前用户正常'],steps:['输入G1名称搜索公会'],result:'搜索结果不包含G1',refs:['公会冻结后，平台搜索不到','b9e8f5290ba9e7cf']});
 c('公会长账号','停用公会长账号',{end:'公会App',role:'公会长',page:'guild-login.html',title:'公会长停用后禁止登录',point:'公会长账号停用',pre:['当前公会有效；平台已停用公会长账号G1；密码正确'],steps:['输入G1账号和正确密码','点击登录'],result:'G1不能登录公会App',refs:['无法登录公会APP，对公会中主播无影响']});
 c('用户账号','封禁账号',{page:'auth-phone-login.html',title:'账号封禁后禁止手机号登录',point:'封禁账号登录拒绝',pre:['平台已封禁账号U1；U1已绑定手机号；当前未登录；手机号和密码正确且协议已勾选'],steps:['点击使用密码登录','输入U1手机号和正确密码','点击继续'],result:'提示“账号已封禁”',refs:['|封禁账号|已登录账号强制下线','b8faeef19c519df2']});
 c('直播权限','关闭最终直播权限',{page:'live-room-host.html',role:'主播',title:'直播权限关闭立即结束当前场次',point:'权限关闭强制结束',pre:['主播正在场次S1直播；配合平台管理员关闭该主播最终直播权限'],steps:['查看当前场次画面'],result:'当前场次S1结束',refs:['直播权限被关闭后，主播不能再次开播']});
 c('直播举报','警告',{page:'live-room-host.html',role:'主播',title:'举报警告向主播强提示',point:'举报警告接收',pre:['主播正在场次S1直播；配合平台审核员对本场举报执行警告'],steps:['查看当前直播间'],result:'强提示内容为“直播间存在违规，请及时调整”',refs:['|警告|主播直播间弹窗强提示']});
 c('直播举报','警告',{page:'system-notifications.html',title:'举报成立后通知举报人',point:'举报处理结果通知',pre:['当前用户为直播举报R1举报人；配合平台审核员对R1执行警告'],steps:['查看系统通知'],result:'收到“举报成立，平台已依规处理”的处理通知',refs:['|警告|主播直播间弹窗强提示','3710d7115b92e68c']});
 c('任务奖励','领取请求失败',{page:'welfare-center.html',title:'奖励领取失败保留重试资格',point:'领取失败状态保持',pre:['任务已达标且奖励未过期；环境准备要求：使本次领奖请求明确失败而非成功后响应丢失'],steps:['点击该任务领取按钮'],result:'该任务未变为已领取',refs:['4d23a709cc93c1ff']});
 c('任务奖励','重复点击或重试领取',{page:'balance-detail.html',title:'重复领奖请求只入账一次',point:'领奖幂等流水',pre:['任务奖励10金币，领取有效期内；环境准备要求：同一账号对同一任务同一条件同一周期并发提交两次领取，并记录任务标识'],steps:['查看该任务对应奖励流水'],result:'仅有一笔10金币奖励入账',refs:['4d23a709cc93c1ff']});
 c('金币消费','赠送礼物',{page:'balance-detail.html',title:'重复消费回调不重复扣款',point:'礼物消费幂等流水',pre:['普通礼物单价10金币，数量1；环境准备要求：已成功完成一笔送礼，对同一业务订单重复通知处理完成，记录订单号'],steps:['查看该订单关联消费流水'],result:'同一订单仅有一次10金币扣款',refs:['- 消费成功只扣减一次金币']});
 for(const reward of [0,5,10,50,100,1000]){
  const total=100-10+reward;
  add({page:'views/live-room/gift.html',title:`幸运礼物单件开奖返${reward}金币`,point:'幸运礼物真实余额',pre:[`普通用户真实余额100金币；幸运礼物价格10金币且已上架；环境准备要求：本次单件开奖可控为${reward}金币，无其他账户收支`],steps:['选择该幸运礼物','选择数量1','点击赠送','查看金币余额'],result:`余额计算结果为：100 - 10 + ${reward} = ${total} 金币`,refs:['每个礼物独立开奖，用户可能获得','02b4cec6f7123bcf','a3146ce60af1d47d'],priority:'P1',priorityReason:'直接检查幸运礼物扣款和返奖后的真实资产结果。',calculation:{公式:'余额=原余额-价格+返奖',数据范围:'本账号本次单件赠礼，无其他收支',结果单位:'金币',证据:[0,2],变量:[{名称:'原余额',数值:100,业务含义:'赠礼前真实金币余额',单位:'金币'},{名称:'价格',数值:10,业务含义:'单件幸运礼物扣款',单位:'金币'},{名称:'返奖',数值:reward,业务含义:'本件开奖返回金币',单位:'金币'}],表达式:{运算:'+',参数:[{运算:'-',参数:[{变量:'原余额'},{变量:'价格'}]},{变量:'返奖'}]},最终值:total}});
 }
}
