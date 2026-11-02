import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',version=await verifyMainBasis(process.cwd(),'liveshow-proto'),formal=version.baseline.文档[0];
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
// Scope comes from the sealed overview. A witness is a source-authored design,
// never a generated testcase. Unfinished capability paths remain explicit.
const specs={
 user:[
  [48,'用户',[['注册','Google首次授权进入补全'],['登录','Google已有账号授权成功'],['退出','退出登录确认返回登录'],['重置密码',''],['注销','取消注销倒计时不提交']]],
  [49,'用户',[['个人资料','头像风控通过保存'],['隐私',''],['通知','系统通知权限状态呈现'],['语言','中文语言切换'],['装扮','头像框卡片直接佩戴']]],
  [50,'观众',[['普通房',''],['门票房',''],['密码房','']]],
  [51,'观众',[['公屏消息',''],['点赞',''],['关注',''],['分享','']]],
  [52,'观众',[['常规礼物',''],['连续礼物',''],['幸运礼物','幸运返奖大于价值增加余额'],['中奖结果','']]],
  [53,'用户',[['签到','签到第一天实际发奖励'],['任务','任务首次领取发放奖励'],['邀请','邀请好友获得的金币合计呈现']]],
  [54,'用户',[['关注关系','用户名搜索忽略大小写'],['好友关系','解除拉黑不恢复好友'],['私信',''],['拉黑关系','']]],
  [55,'用户',[['加入粉丝团',''],['退出粉丝团','主动退出移除粉丝团卡片'],['粉丝团群聊','']]],
  [56,'用户',[['充值','支付成功到账基础与赠送金币'],['购买门票',''],['赠送礼物','']]],
  [57,'用户',[['申请加入公会','入会提交转公会初审'],['申请退出公会','退会提交待公会审核']]],
  [58,'观众',[['举报用户',''],['举报主播','']]],
  [66,'主播',[['提交认证资料',''],['补充认证资料',''],['主播身份',''],['直播权限','']]],
  [67,'主播',[['直播信息',''],['房间类型','开播密码4位有效'],['画面参数',''],['开始直播','']]],
  [68,'主播',[['观众互动',''],['结束直播','']]],
  [69,'主播',[['清屏',''],['禁言',''],['踢出',''],['黑名单','']]],
  [70,'主播',[['发起连麦',''],['接受连麦',''],['结束连麦','']]],
  [71,'主播',[['创建粉丝团',''],['设置粉丝团','粉丝团空名称禁保存'],['管理成员',''],['群聊',''],['禁言','']]],
  [72,'主播',[['添加房管','三名房管阻止继续添加'],['移除房管','取消房管确认移出列表'],['禁言',''],['踢出',''],['评论管理','']]],
 ],
 guild:[
  [78,'公会长',[['维护公会资料','四十字公会名称允许保存'],['公告','确认成功返回消息列表'],['公会账号','确认退出返回登录']]],
  [79,'公会长',[['审批入会','公会初审通过转平台终审'],['审批退会','退会通过解除公会关系'],['名下主播','在会列表仅当前公会有效主播'],['主播状态','移除主播后公会关系']]],
  [80,'公会长',[['开启直播权限',''],['关闭直播权限',''],['平台授权范围','平台锁定主播权限开关']]],
  [81,'公会长',[['运营消息发送','确认成功返回消息列表']]],
  [82,'公会长',[['创建运营账号',''],['启停运营账号',''],['额度内发放虚拟金币','账号100公会200可发上限']]],
 ],
 admin:[
  [88,'平台管理员',[['用户资料','首次注册时间保留'],['账号状态','确认解封恢复账号正常'],['封禁','确认封禁更新账号状态']]],
  [89,'平台管理员',[['审核主播认证','终审通过加入申请公会'],['管理直播权限','关闭平台权限结束当前场次'],['主播封禁','']]],
  [90,'平台管理员',[['创建公会',''],['启停公会','停用公会停用管理账号'],['公会长',''],['登录账号','单独停用账号不改变公会状态']]],
  [91,'平台管理员',[['监控',''],['巡查',''],['抽检',''],['警告','确认警告保持直播中'],['关播','确认关播结束当前场次']]],
  [92,'平台管理员',[['机审告警',''],['人工复审',''],['举报','已结束举报禁止关闭直播权限'],['关播',''],['关闭直播权限',''],['封禁','']]],
  [93,'平台管理员',[['礼物',''],['商品SKU',''],['道具',''],['分成规则','']]],
  [94,'平台管理员',[['展示位',''],['推送',''],['榜单',''],['充值','常规套餐有效时间不限'],['签到',''],['任务',''],['公会推荐','']]],
  [95,'平台管理员',[['退款','原渠道全额退款金额'],['拒付','用户拒付归被动退款'],['渠道对账',''],['资金对账','']]],
  [96,'平台管理员',[['核算主播收益',''],['记录线下结算','导入分成总金额']]],
  [97,'平台管理员',[['启停运营账号',''],['公会管理账号权限',''],['发放额度限制','']]],
 ],
};
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[units,coverage,contracts,extraction,index,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','mainbasis-page-index.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));let rows=0,ready=0,pending=0;
 for(const [line,role,caps]of specs[end]){
  const unit=units.find(u=>u.路径===formal.路径&&u.行===line),row=coverage.逐项.find(r=>r.来源标识===unit.标识);if(row.状态==='不适用'||row.分支基线?.length)continue;
  row.分支基线=[];row.结果基线=[];row.分支=[];
  for(const [cap,point]of caps){
   const witness=point?contracts.场景契约.find(p=>!p.尚缺内容.length&&p.验证子项===point&&p.执行角色===role):null;
   const ruleId=`BR-${fingerprint([unit.标识,cap,'核心职责分解']).slice(0,14).toUpperCase()}`,sceneId=witness?.场景标识||`SC-${fingerprint([ruleId,'待完成']).slice(0,14).toUpperCase()}`,bid=`RB-${fingerprint([unit.标识,cap,sceneId]).slice(0,16).toUpperCase()}`,evidence={路径:formal.路径,SHA256:formal['SHA-256'],位置:`MainBasis统一需求文档.md:${line}`,原文:unit.原文,证据类型:'MainBasis系统概要核心用例'};
   extraction.规则.push({规则标识:ruleId,业务对象:cap,角色:role,页面:witness?.页面||[],字段:cap,条款:unit.原文,上下文:unit.原文,章节:'系统概要核心用例拆分',模型:{类型:'核心职责独立分支'},来源:[evidence],建模状态:witness?'已结构化':'生成待复核',建模说明:witness?'核心职责与同端实际入口的先行独立设计建立可追溯关联，仍不宣称全部细节覆盖':'核心功能已按源文分解，但实际入口及完整场景设计尚待继续复核，不是业务待确认'});
   if(witness){witness.规则标识.push(ruleId);if(!witness.来源.some(e=>e.位置===evidence.位置))witness.来源.push(evidence);ready++;}else{contracts.场景契约.push({场景标识:sceneId,规则标识:[ruleId],来源:[evidence],页面:[],执行角色:role,目标端:index.页面[Object.keys(index.页面)[0]].endName,源场景类型:'核心职责待逐场景设计',尚缺内容:['入口','前置条件','操作步骤','预期结果'],说明:'按当前概要逐职责保留生成缺口；后续必须从当前明细来源及入口设计，不能使用概要编造界面或结果'});pending++;}
   const missing=witness?[]:['入口','前置条件','操作步骤','预期结果'];
   row.分支基线.push({标识:bid,来源片段:unit.原文,执行角色:role,目标端:index.页面[Object.keys(index.页面)[0]].endName,入口:witness?.入口||'',用例契约:witness?.用例契约||{},尚缺内容:missing,源场景标识:sceneId,源规则标识:ruleId});row.结果基线.push({标识:`RR-${fingerprint(bid).slice(0,16).toUpperCase()}`,来源片段:unit.原文,结果说明:`${cap}职责的本端可执行、可观察路径`,分支标识:[bid]});row.分支.push({标识:bid,来源片段:unit.原文,状态:'未覆盖',说明:witness?'概要职责关联当前独立设计，等待渲染及结果绑定':'职责实际入口与可执行结果需继续设计，缺口保留'});
  }
  row.状态='未覆盖';row.说明='按概要原文逐职责拆分，已具备独立设计的路径和未完成路径均保留';row.分支基线复核={说明:'直接回读当前概要及当前明细来源独立契约，不读取候选JSON、Excel或历史；未完成职责不以泛化预期填充',内容SHA256:requirementBranchHash(unit,row)};rows++;
 }
 sealCoverageBranches(units,coverage);for(const [name,value]of [['requirement-coverage.json',coverage],['independent-source-contracts.json',contracts],['source-rule-extraction.json',extraction]])await save(`${task}/${name}`,value);
 const script=`${family}/split-core-capability-baselines.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前概要逐职责拆分',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:end,拆分概要条款:rows,已有独立路径:ready,仍需设计路径:pending}));
}
