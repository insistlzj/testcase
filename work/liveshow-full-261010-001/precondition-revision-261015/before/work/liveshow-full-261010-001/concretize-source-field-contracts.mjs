import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
// Values below are prepared test fixtures, not prototype samples or product
// thresholds. Source contracts still decide which fields belong to each page.
const fixtures={
 'live-room-host.html':{pre:'主播H1正在自己的普通房S1直播；当前公屏有系统互动提示“请文明互动，友善交流。”，观众U2已审核通过评论“支持主播甲”，以及U2成功送出普通礼物G1（鲜花）1个的轻消息',values:{'系统提示':'公屏显示“请文明互动，友善交流。”','评论':'公屏显示U2评论“支持主播甲”','普通/定制礼物轻消息':'公屏有U2赠送鲜花G1的轻消息'}},
 'guild-join-review.html':{pre:'公会长管理G1；G1有三笔不同申请J1、J2、J3，公会审核状态分别审核中、已通过、已驳回；其他公会申请不作为本条对象',values:{'审核中':'审核中Tab可见','已通过':'已通过Tab可见','已驳回':'已驳回Tab可见'}},
 'guild-leave-review.html':{pre:'公会长管理G1；G1有三笔不同退会申请L1、L2、L3，审核状态分别审核中、已通过、已驳回；其他公会申请不作为本条对象',values:{'审核中':'审核中Tab可见','已通过':'已通过Tab可见','已驳回':'已驳回Tab可见'}},
 'guild-join-review-detail.html':{pre:'公会长正在查看G1入会申请J1；J1被公会初审驳回，公会驳回原因为“材料不清楚”，平台未执行终审',values:{'在对应审核节点':'公会审核节点显示驳回原因“材料不清楚”'}},
 'guild-operation-account-select.html':{pre:'公会长正在为G1选择运营账号；G1账号O1头像O1.jpg、名称“运营甲”、登录账号ops1001；另有G2账号O2且不得归G1选择',values:{'当前公会运营账号资料':'O1登录账号显示为ops1001'}},
 'admin-placement-detail.html':{pre:'平台管理员维护展示位P1和P2，P1位置为直播广场运营位，P2位置为福利中心轮播位；均为有效已保存配置',values:{'位置仅直播广场运营位':'P1展示位置为直播广场运营位','福利中心轮播位':'P2展示位置为福利中心轮播位'}},
 'search-results.html':{pre:'U1已按用户ID2002完成搜索，结果仅账号U2；U2当前昵称“用户乙”，与旧昵称“旧用户”不同',values:{'匹配账号的当前资料':'匹配账号U2昵称为“用户乙”'}},
 'welfare-center.html':{pre:'U1使用中文，已连续手动签到成功3天，今日尚未签到；当前邀请配置奖励提示“邀请奖励10金币”，充值活动配置提示“额外赠送100金币”；观看任务中文名称“观看直播”、当前进度10分钟、下一目标30分钟、奖励20金币、尚未达成',values:{'当前活动配置的邀请奖励入口及奖励提示':'邀请奖励提示为“邀请奖励10金币”','当前活动配置的充值赠送金币提示':'充值赠送提示为“额外赠送100金币”','当前账号连续手动签到成功的天数':'连续签到天数为3','后台配置的任务名称':'观看任务名称为“观看直播”','当前进度':'观看任务当前进度为10分钟','目标值':'观看任务目标值为30分钟','金币奖励':'观看任务金币奖励为20','领取状态':'观看任务状态为去完成'}},
 'all-tasks.html':{pre:'U1当前自然日观看直播累计10分钟，观看任务目标30分钟，尚未达成或领取；送礼与分享任务不作为本条观察对象',values:{'当前值':'观看任务当前值为10分钟','目标值':'观看任务目标值为30分钟','完成状态':'观看任务为未完成'}},
 'invite-friends.html':{pre:'U1已成功邀请2位好友，当前活动单人奖励10金币且两笔邀请奖励均已发放；其中U2昵称“用户乙”，邀请日期为2026年1月2日，无其他成功邀请',values:{'邀请好友获得的金币合计':'累计邀请金币为2×10=20金币','好友昵称':'U2邀请记录昵称为“用户乙”','邀请日期':'U2邀请日期为02/01/2026'}},
 'my-following.html':{pre:'U1当前关注账号U2，U2头像U2.jpg、昵称“用户乙”，正在普通房直播；账号资料已更新且无拉黑关系',values:{'头像':'U2头像与U2.jpg一致','昵称及当前开播状态':'U2昵称为“用户乙”'}},
 'my-decoration.html':{pre:'U1当前头像U1.jpg，佩戴有效勋章M1，效果资源为M1.png；商城商品D1为允许购买且已上架的头像框，名称“星光框”、效果资源D1.png、售价100金币、可佩戴期2026年10月1日至31日；U1尚未持有D1',values:{'当前账号头像及已佩戴勋章':'当前佩戴勋章与M1.png一致','装扮效果':'D1装扮效果资源与D1.png一致','名称':'D1名称为“星光框”','可佩戴期限值':'D1期限为01/10/2026-31/10/2026','金币价格':'D1金币价格为100'}},
 'friend-list.html':{pre:'U1与U2的好友关系当前有效；U2昵称“用户乙”、财富等级4，当前显示的有效勋章为M1，效果资源M1.png',values:{'当前有效好友的账号资料':'好友U2昵称为“用户乙”','该好友的财富等级':'U2财富等级为4','该好友当前显示的勋章':'U2勋章与M1.png一致'}},
 'follower-list.html':{pre:'U1正在自己的粉丝列表，U2当前关注U1；U2财富等级4、当前有效显示勋章M1，资源M1.png',values:{'该账号的财富等级':'U2财富等级为4','该账号当前显示的勋章':'U2勋章与M1.png一致'}},
 'guild-detail.html':{pre:'U1有对G1的可查询历史申请J1；G1当前名称“测试公会”；J1提交于2026年1月2日10:05，退出原因“时间安排”，本人认证照片为J1.jpg；当前账号头像后来更换为U1-new.jpg',values:{'所选公会的当前资料':'当前公会名称为“测试公会”','对应申请的提交时间，用于时间轴排序':'J1提交时间为02/01/2026 10.05','该笔申请填写的原因':'J1原因内容为“时间安排”','本次申请提交的本人照片材料':'J1认证照片与J1.jpg一致'}},
 'balance-detail.html':{pre:'U1有已入账金币流水T1，发生时间为2026年1月2日10:05，当前按该日期查看流水分组',values:{'该条金币流水的日期':'T1日期为02/01/2026','时间':'T1时间为10.05'}},
 'settings.html':{pre:'本条执行账号为U1；绑定手机号+6281234567890，绑定邮箱user.one@example.com；系统通知已授权开启，当前有效协议正文标题“用户协议A”、隐私政策正文标题“隐私政策A”',values:{'已绑定手机号':'手机号字段不显示完整号码81234567890','已绑定邮箱，邮箱账号部分脱敏':'邮箱字段不显示完整账号部分user.one','已拒绝或已开启':'通知权限状态为已开启','当前有效版本的用户协议':'用户协议正文包含“用户协议A”','隐私政策':'隐私政策正文包含“隐私政策A”'}},
 'host-gift-gallery.html':{pre:'U1正在H1礼物图鉴，当前图鉴中有普通礼物G1，名称“测试鲜花”、图标G1.png；G1在礼物目录中有效',values:{'礼物目录中的礼物':'图鉴包含名称为“测试鲜花”的G1'}},
 'fan-list.html':{pre:'U1正在当前查看对象的粉丝列表；其中U2当前穿戴有效头像框D1，资源D1.png；U2没有其他代表性装扮',values:{'当前已穿戴且有效的一个代表性装扮':'U2代表性装扮与D1.png一致'}},
 'my-fan-clubs.html':{pre:'U1为H1粉丝团F1当前有效成员；F1本周贡献前三名依次U2、U3、U4，头像分别U2.jpg、U3.jpg、U4.jpg，贡献值30、20、10金币，无其他并列成员',values:{'本周贡献榜前三名用户头像，按排名顺序排列':'F1前三头像顺序为U2.jpg > U3.jpg > U4.jpg'}},
 'live-plaza.html':{pre:'首页有主播H1当前普通房场次S1的可见卡片；S1封面为测试图片Cover1.jpg、主题“直播S1”、分类“唱歌”；H1昵称“主播甲”；S1已成功进入的非运营账号访问事件恰为3次',values:{'本场封面':'本场封面与Cover1.jpg一致','主题':'主题为“直播S1”','主播':'主播名称为“主播甲”','分类':'分类为“唱歌”','本场直播间访问次数':'本场直播间访问次数为3'}},
 'host-ranking.html':{pre:'主播H1已进入当前查看周期的主播榜；当前头像为H1.jpg、昵称“主播甲”、主播等级3，H1正在普通房直播；这些账号值已由数据准备确认',values:{'头像':'H1头像与H1.jpg一致','昵称':'H1昵称为“主播甲”','主播等级':'H1主播等级为3','当前开播状态':'H1开播状态为直播中'}},
 'contribution-ranking.html':{pre:'账号U2已进入当前查看周期的贡献榜；当前头像为U2.jpg、昵称“用户乙”、财富等级4；账号状态及榜单数据已准备',values:{'头像':'U2头像与U2.jpg一致','昵称':'U2昵称为“用户乙”','财富等级':'U2财富等级为4'}},
 'profile.html':{pre:'本条执行账号为U1，当前头像U1.jpg、昵称“用户甲”、用户ID1001、财富等级2、可用金币500；账号正常且无待结算变更',values:{'当前账号头像':'当前头像与U1.jpg一致','昵称':'昵称为“用户甲”','用户 ID':'用户ID为1001','财富等级':'财富等级为2','当前账号可用金币':'可用金币为500'}},
 'message-center.html':{pre:'U1与好友U2的普通私信会话C1已存在；U2头像U2.jpg、昵称“用户乙”；最后消息为“你好甲”，服务端显示时间2026年1月2日10:05；U1当前未读消息恰为2条',values:{'头像':'C1对方头像与U2.jpg一致','名称':'C1对方名称为“用户乙”','最后一条消息':'C1最后消息为“你好甲”','最后消息时间':'C1最后消息时间为02/01/2026 10.05','未读数':'C1未读数为2'}},
 'live-notifications.html':{pre:'U1收到主播H1场次S1的开播提醒；H1昵称“主播甲”、S1主题“直播S1”、开播时间为2026年1月2日10:05；S1仍在播',values:{'主播':'S1提醒主播名称为“主播甲”','直播标题':'S1提醒直播标题为“直播S1”','开播时间，按开播时间倒序':'S1提醒开播时间为02/01/2026 10.05'}},
 'live-room.html':{pre:'观众U1在主播H1普通房S1观看；H1昵称“主播甲”、主播等级3、财富等级4；U1与H1没有关注、好友或拉黑关系',values:{'主播账号':'主播名称为“主播甲”','主播等级':'主播等级为3','财富等级':'主播财富等级为4','关系状态':'对H1的关注状态为未关注'}},
 'live-end-viewer.html':{pre:'U1刚观看的H1场次S1已结束；H1当前头像H1.jpg、昵称“主播甲”；当前是S1结束页',values:{'当前已结束直播场次对应主播的头像':'主播头像与H1.jpg一致','名称':'主播名称为“主播甲”','“主播名称 的直播已结束”':'显示“主播甲 的直播已结束”','“主播正在整理本场内容”':'显示“主播正在整理本场内容”'}},
 'user-home.html':{pre:'U1正在查看对方普通账号U2的主页；U2头像U2.jpg、昵称“用户乙”、用户ID2002、签名“欢迎来访”；U2当前佩戴有效头像框D1，资源D1.png；不是U1自己的主页',values:{'头像':'U2头像与U2.jpg一致','昵称':'U2昵称为“用户乙”','用户 ID':'用户ID为2002','签名':'签名为“欢迎来访”','有效装扮':'U2当前头像框与D1.png一致'}},
 'host-home.html':{pre:'U1正在查看主播H1主页；H1昵称“主播甲”、主播等级3、财富等级4、当前在播；H1粉丝团F1名称“星光团”、等级2，当前恰有5名有效成员且包括U1',values:{'账号资料':'主播昵称为“主播甲”','主播等级':'主播等级为3','财富等级':'财富等级为4','当前开播状态':'开播状态为直播中','团名称':'粉丝团名称为“星光团”','等级':'粉丝团等级为2','成员数及当前用户团籍':'F1成员数为5'}},
 'guild-management.html':{pre:'当前执行账号与启用公会G1的在会关系有效；G1头像G1.jpg、当前名称“测试公会”、公会ID3001、简介“共同成长”',values:{'公会当前头像':'公会头像与G1.jpg一致','名称':'公会名称为“测试公会”','唯一标识':'公会ID为3001','公会简介':'公会简介为“共同成长”'}},
 'guild-application-records.html':{pre:'U1有一笔关联公会G1的历史申请J1；G1当前头像G1.jpg、当前名称“测试公会”，与提交时旧名称不同；J1记录可查询',values:{'对应公会的头像':'J1关联公会头像与G1.jpg一致','对应公会的当前名称':'J1关联公会名称为“测试公会”'}},
 'chat-settings.html':{pre:'U1与当前有效好友U2的会话C1已打开；当前私信对象U2头像U2.jpg、昵称“用户乙”、财富等级4，并佩戴有效勋章M1',values:{'当前私信对象的头像':'私信对象头像与U2.jpg一致','昵称':'私信对象昵称为“用户乙”','等级与勋章':'私信对象U2财富等级为4'}},
 'blacklist-management.html':{pre:'U1的黑名单中有账号U2；U2当前头像U2.jpg、昵称“用户乙”；不存在同名干扰记录',values:{'头像':'U2头像与U2.jpg一致','昵称':'U2昵称为“用户乙”'}},
 'moderator-management.html':{pre:'主播H1正在管理自己的房管；M1当前头像M1.jpg、昵称“房管甲”、用户ID4001，仍关注H1且当前授权有效',values:{'头像':'M1头像与M1.jpg一致','昵称':'M1昵称为“房管甲”','用户 ID':'M1用户ID为4001','授权状态':'M1授权状态为已授权'}},
 'group-manage-member.html':{pre:'U1为F1当前有效普通成员，正在F1粉丝群管理页；当前群公告为“本周正常直播”，U1不是群主',values:{'当前粉丝群的公告内容':'群公告为“本周正常直播”'}},
 'group-manage-owner.html':{pre:'主播H1为F1群主，正在自己F1粉丝群管理页；当前群公告为“本周正常直播”',values:{'当前粉丝群的公告内容':'群公告为“本周正常直播”'}},
 'host-guild-notifications.html':{pre:'主播H1当前属于G1并收到通知N1，通知标题“九月安排”、公会实际发送时间为2026年1月2日10:05，非通知编辑时间',values:{'公会发布的通知标题':'N1标题为“九月安排”','公会实际发送通知的时间':'N1发送时间为02/01/2026 10.05'}},
 'live-records.html':{pre:'H1在当前可查询公会关系期间有已结束场次S1，场次ID5001、主题“历史S1”、封面Cover1.jpg、房型普通房、分类快照“唱歌”；当前分类名称后续已改为“音乐”',values:{'场次 ID':'S1场次ID为5001','开播主题':'S1主题为“历史S1”','封面':'S1封面与Cover1.jpg一致','房型':'S1房型为普通房','分类快照':'S1分类仍为“唱歌”'}},
 'customer-service.html':{pre:'当前运营配置的官方WhatsApp号码为+6281234567890，官方客服邮箱为support@example.com；配置已生效',values:{'运营配置的官方客服 WhatsApp 号码':'官方WhatsApp号码为+6281234567890','运营配置的官方客服邮箱':'官方客服邮箱为support@example.com'}},
 'fan-group-chat.html':{pre:'当前执行账号为F1有效成员；群中U2的消息M1已审核通过，正文“大家好”，发送时间为2026年1月2日10:05；U2昵称“用户乙”，为普通群成员，当前粉丝等级3',values:{'发送人':'M1发送人名称为“用户乙”','内容':'M1正文为“大家好”','发送时间':'M1发送时间为02/01/2026 10.05','身份标签':'M1显示发送人U2的身份标签','灯牌':'M1显示“灯牌 3”'}},
 'fan-club.html':{pre:'主播H1当前粉丝团F1有有效成员U2；U2头像U2.jpg、昵称“用户乙”、在F1粉丝等级3、亲密度120、加入时间2026年1月2日10:05；U2当前仍关注H1',values:{'头像':'U2头像与U2.jpg一致','昵称':'U2昵称为“用户乙”','粉丝等级':'U2粉丝等级为3','亲密度':'U2亲密度为120','加入时间':'U2加入时间为02/01/2026 10.05','当前关注':'U2关注状态为已关注'}},
};
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[contracts,coverage,units,manifest]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),records=[];
 for(const p of contracts.场景契约){
  if(p.尚缺内容.length||p.源场景类型!=='字段存在')continue;
  let fixture=fixtures[p.页面[0]];const field=p.验证子项.replace(/呈现$/u,'').trim();
  if(p.页面[0]==='guild-application-records.html'&&['当前账号与该公会的关系状态：申请中','已加入','已驳回','已失效或已退出'].includes(field)){
   const state={'当前账号与该公会的关系状态：申请中':'申请中','已加入':'已加入','已驳回':'已驳回','已失效或已退出':'已退出'}[field];
   fixture={pre:`U1有对G1的申请历史；当前与G1的关系状态确认为${state}，没有对G1的其他处理中申请；当前查看U1自己的公会申请记录`,values:{[field]:`G1卡片关系状态为${state}`}};
  }
  if(p.页面[0]==='settings.html'&&field==='手机系统通知权限状态：未开启')fixture={pre:'当前执行账号为U1，本设备尚未请求系统通知授权；当前系统授权状态为未开启',values:{[field]:'通知权限状态为未开启'}};
  const expected=fixture?.values[field];if(!expected)continue;
  const old=fingerprint(p.用例契约);p.用例契约.前置条件=[`执行角色为${p.执行角色}，使用当前来源规定的查看视角`,fixture.pre];p.用例契约.预期结果=[expected];
  if(p.页面[0]==='my-decoration.html'&&field!=='当前账号头像及已佩戴勋章'&&!p.用例契约.操作步骤.includes('点击商城Tab'))p.用例契约.操作步骤.splice(1,0,'点击商城Tab');
  if(p.页面[0]==='settings.html'&&['当前有效版本的用户协议','隐私政策'].includes(field)){const label=field==='隐私政策'?'隐私政策':'用户协议';p.用例契约.操作步骤=[p.用例契约.操作步骤[0],`点击${label}入口`,`查看${label}正文`];}
  if(p.页面[0]==='guild-detail.html'){
   p.用例契约.前置条件=[`执行角色为${p.执行角色}，U1正在查看自己与G1的关系及申请记录`,'G1当前名称“测试公会”；U1的入会申请J1提交于2026年1月2日10:05，本人照片材料为J1.jpg，U1后来更换头像为U1-new.jpg；另有退会申请L1，退出原因为“时间安排”'];
   if(field==='该笔申请填写的原因'){p.用例契约.操作步骤=[p.用例契约.操作步骤[0],'查看退会申请L1的申请原因'];p.用例契约.预期结果=['L1申请原因为“时间安排”'];}
   if(field==='本次申请提交的本人照片材料'){p.用例契约.操作步骤=[p.用例契约.操作步骤[0],'展开入会申请J1的提交资料','查看J1本人照片材料区域'];p.用例契约.预期结果=['J1本人照片材料区域显示材料占位'];}
  }
  if(p.页面[0]==='admin-placement-detail.html'){const item=field==='福利中心轮播位'?'P2':'P1';p.用例契约.操作步骤=[`进入展示位${item}详情`,'查看展示位置'];}
  if(old===fingerprint(p.用例契约))continue;
  for(const row of coverage.逐项){let changed=false;for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.用例契约=p.用例契约;changed=true;}if(changed)touched.add(row.来源标识);}
  records.push({场景:p.场景标识,字段:field,说明:'回读当前字段来源，使用可准备的账号及业务对象值替换单纯字段存在断言；未改变业务规则'});
 }
 for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;b.说明='具体字段数据及单一值断言修正后重新绑定';}row.分支基线复核={说明:'当前来源确认字段归属；测试样本数值不作为产品阈值，具体字段断言设计先于候选重建',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
 const record=`${task}/source-field-data-review.json`;await save(record,{数据复核:records});
 for(const [p,role]of[[`${family}/concretize-source-field-contracts.mjs`,'执行工具'],[record,'本次派生产物']])if(!manifest.输入文件.some(e=>e.路径===p))manifest.输入文件.push({路径:p,角色:role,内容类型:'当前来源字段具体数据及断言设计复核',允许定义业务规则:false});
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:end,具体化字段契约:records.length}));
}
