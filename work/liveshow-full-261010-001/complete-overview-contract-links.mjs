import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const specs={user:{
 '注册':['Google首次授权进入补全','Facebook首次授权进入补全','Apple ID首次授权进入补全','TikTok首次授权进入补全','首次补全1字昵称保存进入首页','首次补全1字昵称保存本人资料','首次补全20字昵称保存进入首页','首次补全20字昵称保存本人资料','首次补全跳过进入首页','首次补全跳过保留系统昵称','首次补全跳过保留系统头像'],
 '登录':['Google已有账号授权成功','Facebook已有账号授权成功','Apple ID已有账号授权成功','TikTok已有账号授权成功','普通用户手机号正常账号允许登录','普通用户邮箱正常账号允许登录','主播手机号正常账号允许登录','主播邮箱正常账号允许登录'],
 '密码房':['正确当前密码进入本场直播','格式合法错误密码给出明确提示','粉丝限制先于密码输入'],
 '公屏消息':['其他观众对审核通过评论的可见性','其他观众对待审核评论的可见性'],
 '关注':['直播关注成功可在主播主页核对关系','直播关注成功更新主播粉丝人数'],
 '分享':['直播转发给我的消息成功提示','直播转发给好友甲成功提示'],
 '举报用户':['账号举报提交成功回实际来源'],
 '举报主播':['主播账号举报提交成功回来源'],

 '退出':['退出登录先显示二次确认','退出登录确认返回登录入口'],
 '语言':['中文语言切换','English语言切换','Bahasa Indonesia语言切换','Bahasa Melayu语言切换'],
 '装扮':['足额金币购买显示成功','成功购买扣减本次道具价格','头像框卡片直接佩戴','聊天气泡卡片直接佩戴','勋章卡片直接佩戴'],
 '签到':['签到成功显示已签到','第一个连续日领取首日奖励','第二个连续日领取第二档'],
 '任务':['任务首次领取发放奖励','观看直播全部领取完成','送出礼物全部领取完成','分享直播间全部领取完成'],
 '邀请':['邀请人数仅计本人成功记录','成功邀请3人累计奖励','邀请记录不混入他人邀请'],
 '退出粉丝团':['主动退出移除粉丝团卡片'],
 '赠送礼物':['普通礼物1份成功扣款','普通礼物10份成功扣款'],
 '开始直播':['iOS倒计时结束进入主播直播页','Android倒计时结束进入主播直播页'],
 '结束连麦':['确认退出恢复本人单人直播','对方退出后本人恢复单人直播','取消退出保留连麦'],
 '个人资料':['昵称风控通过保存','昵称风控失败提示'],
 '通知':['已授权时开播提醒切换为开启','已授权时开播提醒切换为关闭','系统权限未开启仍生成站内开播提醒','提醒关闭不新增本站内记录'],
 '门票房':['购票成功移除直播遮挡','门票场次已结束不返还金币'],
 '购买门票':['购票成功移除直播遮挡','购票成功生成单笔门票支出'],
 '常规礼物':['普通礼物1份成功扣款','普通礼物1份成功播放效果'],
 '连续礼物':['普通礼物10份成功扣款','普通礼物10份成功播放效果'],
 '房间类型':['开播密码4位有效','门票未选价格拒绝确认','普通房清除门票密码必填'],
 '画面参数':['美颜恢复默认数值'],
 '发起连麦':['成功邀请显示邀请中','已有发出邀请拒绝再邀请'],
 '清屏':['主播清屏移除全部既有评论'],
 '重置密码':['手机号验证重置密码返回设置','重置后手机号使用新密码成功','重置后邮箱使用新密码成功','重置后手机号旧密码不能登录','重置后邮箱旧密码不能登录'],
 '普通房':['普通房直播内容','普通房准入无遮罩'],
 '关注关系':['关注成功更新本人关系状态','取消关注成功更新本人关系状态'],
 '好友关系':['同意申请后本人好友列表新增申请人','确认删除好友更新本人关系'],
 '私信':['本人私信成功写入会话','本人私信成功更新会话摘要'],
 '拉黑关系':['确认拉黑变更关系状态','确认取消拉黑移除记录'],
 '粉丝团群聊':['有效成员成功发送粉丝群消息','群消息成功更新本人会话摘要']
},guild:{
 '维护公会资料':['四十字公会名称允许保存','保存资料不改变公会ID'],
 '公会账号':['当前登录公会长账号标识','停用公会长拒绝登录','公会密码修改成功返回设置','确认退出返回登录'],
 '审批入会':['公会初审通过转平台终审','公会驳回申请终态','入会旧单已通过审核只读','入会旧单已驳回审核只读'],
 '审批退会':['退会通过解除公会关系','退会旧单已通过审核只读','退会旧单已驳回审核只读'],
 '名下主播':['在会列表仅当前公会有效主播','退会列表仅当前公会历史主播'],
 '平台授权范围':['平台锁定主播权限开关','解除平台锁定恢复开启','解除平台锁定恢复关闭'],
 '创建运营账号':['创建成功列表新增本人公会运营账号','创建时初始发放计入新账号余额'],
 '开启直播权限':['公会开启本端直播权限','取消开启公会权限保留关闭'],
 '关闭直播权限':['公会关闭未开播主播权限','取消关闭公会权限保留开启'],
 '启停运营账号':['公会把运营账号改为启用','公会把运营账号改为禁用']
},admin:{
 '账号状态':['账号状态正常展示','账号状态封禁展示'],
 '管理直播权限':['关闭平台权限结束当前场次'],
 '启停公会':['停用公会停用管理账号','停用公会保留已有主播关系','停用公会不结束正在直播','启用公会恢复原启用账号','启用公会不启用原停用账号'],
 '关播':['确认关播结束当前场次','已结束场次不显示关播入口'],
 '退款':['原渠道全额退款金额','手动退款扣回基础及赠送金币','支付失败订单不可手动退款','已退款订单不可手动退款'],
 '拒付':['用户拒付归被动退款','拒付成功计入被动退款'],
 '用户资料':['用户详情用户ID取当前资料','用户详情昵称取当前资料','用户详情地区取当前资料'],
 '启停运营账号':['平台确认停用运营账号','平台确认启用运营账号'],
 '公会管理账号权限':['平台关闭运营账号公会管理权限','平台开启运营账号公会管理权限'],
 '发放额度限制':['额度降低不追回既有虚拟余额','已发放超过新月额度剩余归零']
}};
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[units,cov,catalog,extraction,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));let n=0;const touched=new Set();
 for(const rule of extraction.规则.filter(r=>r.章节==='系统概要核心用例拆分')){
  const points=specs[end][rule.业务对象];if(!points)continue;
  const plans=points.map(point=>catalog.场景契约.find(p=>!p.尚缺内容.length&&p.验证子项===point));if(plans.some(p=>!p))continue;
  for(const row of cov.逐项.filter(r=>r.分支基线?.some(b=>b.源规则标识===rule.规则标识))){
   const old=row.分支基线.find(b=>b.源规则标识===rule.规则标识);if(plans.every(p=>row.分支基线.some(b=>b.源规则标识===rule.规则标识&&b.源场景标识===p.场景标识&&!b.尚缺内容.length)))continue;
   const oldIds=new Set(row.分支基线.filter(b=>b.源规则标识===rule.规则标识).map(b=>b.标识));
   // Replace the incomplete discovery placeholder with independently authored
   // paths for the same source obligation; retain its stable branch ID on the
   // first path and preserve the retired placeholder's explicit destination.
   for(const previous of catalog.场景契约.filter(p=>p.规则标识.includes(rule.规则标识)&&!plans.includes(p))){previous.规则标识=previous.规则标识.filter(id=>id!==rule.规则标识);if(!previous.规则标识.length)Object.assign(previous,{规则标识:[rule.规则标识],处理去向:plans.map(p=>p.场景标识),说明:'原概要占位已由下列同义务的先行独立契约完成拆分，保留本发现记录及去向；不是新增业务事实'});}
   row.分支基线=row.分支基线.filter(b=>!oldIds.has(b.标识));row.分支=row.分支.filter(b=>!oldIds.has(b.标识));row.结果基线=row.结果基线.filter(r=>!r.分支标识.some(id=>oldIds.has(id)));
   const allocated=new Set(row.分支基线.map(b=>b.标识));
   for(const [i,p]of plans.entries()){
    if(!p.规则标识.includes(rule.规则标识))p.规则标识.push(rule.规则标识);for(const e of rule.来源)if(!p.来源.some(x=>x.位置===e.位置))p.来源.push(e);
    let bid=i===0?old.标识:`RB-${fingerprint([row.来源标识,rule.规则标识,p.场景标识]).slice(0,16).toUpperCase()}`;
    // The retained first ID may have originally belonged to a later path.
    // Give that later path its own stable ID instead of repeating the retained ID.
    if(allocated.has(bid))bid=`RB-${fingerprint([row.来源标识,rule.规则标识,p.场景标识,'overview-independent-path']).slice(0,16).toUpperCase()}`;
    if(allocated.has(bid))throw Error(`概要独立路径编号仍重复：${bid}`);
    allocated.add(bid);
    row.分支基线.push({标识:bid,来源片段:old.来源片段,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rule.规则标识});row.结果基线.push({标识:`RR-${fingerprint(bid).slice(0,16).toUpperCase()}`,来源片段:old.来源片段,结果说明:p.用例契约.预期结果[0],分支标识:[bid]});row.分支.push({标识:bid,来源片段:old.来源片段,状态:'未覆盖',说明:'同一概要职责与先行独立设计建立语义关联；全部详细需求仍逐项保持自身覆盖去向'});
   }
   rule.页面=[...new Set(plans.flatMap(p=>p.页面))];rule.建模状态='已结构化';rule.建模说明='概要字面职责的独立执行路径已关联，详细字段、分支及业务状态不得由概要关联替代';touched.add(row.来源标识);n++;
  }
 }
 for(const row of cov.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'回读概要的字面职责及当前独立源契约，逐操作及观察位置关联；没有从候选JSON、工作簿或历史数据回填，没有核销其详细原文缺口',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 sealCoverageBranches(units,cov);await save(`${task}/requirement-coverage.json`,cov);await save(`${task}/independent-source-contracts.json`,catalog);await save(`${task}/source-rule-extraction.json`,extraction);
 const script=`${family}/complete-overview-contract-links.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'概要与当前先行独立设计的职责关联',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,概要职责补齐独立路径:n,新增业务用例:0}));
}
