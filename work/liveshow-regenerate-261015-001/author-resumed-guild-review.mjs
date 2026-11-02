import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-resumed-guild-review.mjs';
function author(r,page,extraction){const rows=[],id=r.规则标识,key=r.页面[0],login='公会长已登录且正在管理启用公会G1',open=`进入${page.name}`;
 const add=(description,point,pre,steps,result,{data=[],priority='P2'}={})=>rows.push({description,point,pre,steps,result,data,priority,type:'功能需求'});
 if(id==='BR-EB3D30306EB128')add('验证公会通知按生成时间倒序排列','公会通知时间排序',[login,'通知N1生成时间10:00，N2生成时间12:00，N3生成时间11:00，无其他通知'],[open,'查看通知顺序'],'通知依次为N2、N3、N1');
 if(id==='BR-EDA7EBEC249EAB')for(const read of [true,false])add(`验证${read?'已读':'未读'}公会通知的圆点标记`,'公会通知已读标记',[login,`通知N1状态为${read?'已读':'未读'}`],[open,'查看N1未读圆点'],`N1${read?'不显示':'显示'}未读圆点`);
 if(id==='BR-CA7283CED79472')add('验证点击公会通知进入对应详情','公会通知详情跳转',[login,'当前通知列表有N1、N2'],[open,'点击通知N1'],'进入N1通知详情');
 if(id==='BR-37F83EBA8BB06D')add('验证打开通知详情后通知转为已读','公会通知阅读状态',[login,'通知N1当前未读'],['进入公会通知列表','点击N1通知','返回通知列表','查看N1未读圆点'],'N1不显示未读圆点');
 if(id==='BR-BB91D411667371'){
  add('验证无关联记录的公会通知不显示业务入口','通知无关联记录',[login,'通知N1为无关联业务记录的系统公告'],[open,'打开N1','查看业务入口'],'不显示业务入口');
  add('验证有权限的关联通知显示业务入口','通知关联入口授权',[login,'通知N1关联记录R1且当前公会长具备R1查看权限'],[open,'打开N1','查看业务入口'],'显示R1业务入口');
 }
 if(id==='BR-B2CC751FA447E5'||id==='BR-27DCAD069663F6')add(`验证${page.name}默认选中审核中`,'审核列表默认状态',[login],[open,'查看当前状态Tab'],'当前Tab为审核中');
 if(id==='BR-2B699C04D4ADA4')add('验证入会审核中列表包含两个待处理阶段','入会审核中状态范围',[login,'G1有待公会审核A1、待平台审核A2、已通过A3且没有其他入会单'],[open,'选择审核中','查看申请列表'],'申请列表仅包含A1和A2');
 if(id==='BR-52356D0BC38CA4')for(const level of ['公会','平台'])add(`验证入会驳回状态区分${level}审核`,'入会驳回审核层级',[login,`申请A1已被${level}驳回`],[open,'选择已驳回','查看A1状态'],`A1显示${level}驳回`);
 if(id==='BR-60886E6F97F804'||id==='BR-8C03220E671CE4')for(const tab of ['审核中','已通过','已驳回','已失效'])add(`验证${page.name}切换${tab}只显示对应申请`,'审核状态Tab筛选',[login,`当前公会有${tab}申请A1，另有其他状态申请A2`],[open,`选择${tab}`,'查看申请列表'],'列表仅包含A1');
 if(id==='BR-F3CC589C695E79')add('验证入会详情姓名使用申请材料而非账号昵称','实名与昵称区分',[login,'申请A1的实名为Andi，账号昵称为OceanStar'],[open,'打开A1','查看姓名'],'姓名显示Andi');
 if(id==='BR-5C00D3A600AB7E')add('验证未发生审核节点不显示节点时间','审核节点时间边界',[login,'A1已提交但公会和平台均未审核'],[open,'打开A1','查看平台审核节点时间'],'平台审核节点不显示审核时间');
 if(id==='BR-77E28475131B80'||id==='BR-0FB5490040DD2E')add(`验证${page.name}未填驳回理由显示未填写`,'空驳回理由回显',[login,'申请A1已驳回且审核人未填写驳回理由'],[open,'打开A1','查看驳回理由'],'显示“未填写”');
 if(id==='BR-B904DB06CC6A52'||id==='BR-6C4EF4B65F1C88')for(const state of ['已通过','已驳回'])add(`验证${state}申请的公会审核结果只读`,'已处理审核只读',[login,`A1的公会审核已结束且结果为${state}`],[open,'打开A1','查看公会审核操作'],'不显示可执行的通过或驳回操作',{priority:'P1'});
 if(id==='BR-CC561CEE0D09B8'){
  add('验证公会通过入会申请前要求二次确认','入会审核通过确认',[login,'A1待公会初审'],[open,'打开A1','点击通过'],'显示通过审核确认弹窗',{priority:'P1'});
  add('验证公会确认通过后申请进入平台终审','入会审核阶段衔接',[login,'A1待公会初审'],[open,'打开A1','点击通过','点击确认','查看当前处理阶段'],'当前处理阶段为平台审核中',{priority:'P1'});
 }
 if(id==='BR-18EA1AA6DEC6FC'||id==='BR-26EB892B4F33A2')for(const n of [0,200])add(`验证${page.name}驳回理由${n?'200字符':'留空'}可提交`,'驳回理由可选长度',[login,'A1当前待公会审核'],[open,'打开A1','点击驳回',n?`输入驳回理由“${'甲'.repeat(n)}”`:'清空驳回理由','点击确认','查看申请状态'],'申请状态为已驳回',{priority:'P1'});
 if(id==='BR-C8CFC3C7199455')for(const stage of ['公会初审','平台终审']){
  const pre=[login,`A1此前在${stage}阶段被公会停用失效，G1现已恢复启用`];
  add(`验证恢复公会后${stage}失效申请仍显示停用原因`,'停用导致入会申请失效原因',pre,[open,'打开A1','查看失效原因'],'显示“申请公会已停用”',{priority:'P1'});
  add(`验证恢复公会后不能继续处理${stage}旧失效入会单`,'失效入会旧单不可续审',pre,[open,'打开A1','查看审核操作'],'不显示可执行的通过或驳回操作',{priority:'P1'});
 }
 if(id==='BR-5087D6575FD54C')add('验证重新申请的入会单不继承旧单审核结果','入会新旧申请隔离',[login,'U1旧申请A1被平台驳回；U1现向G1重新提交A2且尚未审核'],[open,'打开A2','查看公会审核节点'],'公会审核节点为待审核',{priority:'P1'});
 if(id==='BR-D54AF0BCB4FCB5')add('验证公会移除主播后退会申请显示失效原因','移除导致退会申请失效',[login,'H1的退会申请A1待审核期间H1已被G1移除'],[open,'打开A1','查看失效原因'],'显示“主播已被公会移除”',{priority:'P1'});
 if(id==='BR-A468B5E9591DE7')add('验证已因移除失效的退会申请不能继续审核','失效退会单处理保护',[login,'H1的待审核退会申请A1已因公会移除H1而失效'],[open,'打开A1','查看审核操作'],'不显示可执行的通过或驳回操作',{priority:'P1'});
 if(id==='BR-4BA7D4A036836C')add('验证通过退会申请前必须二次确认','退会审核二次确认',[login,'H1的退会申请A1待审核'],[open,'打开A1','点击通过'],'显示通过退会确认弹窗',{priority:'P1'});
 if(id==='BR-7123844FBC2F99')add('验证指定主播后发送页回填同一主播','公会消息指定接收人',[login,'G1有主播H1、H2，当前选择指定主播'],[open,'打开主播选择','选择H2','点击完成','查看已选主播'],'已选主播为H2');
 if(id==='BR-A15CA196F77183'){
  add('验证公会消息文字为空时不能发送','公会消息文字必填',[login,'发送对象已选择当前公会主播H1'],[open,'清空文字内容','点击发送','返回消息列表','查看新消息记录'],'未新增本次发送记录');
  add('验证公会消息500字符时字数显示上限','公会消息字数边界',[login],[open,`输入文字“${'甲'.repeat(500)}”`,'查看字数'],'字数显示500/500');
 }
 if(id==='BR-5AB4720B5C466B')for(const ext of ['JPG','PNG','WebP'])add(`验证公会消息图片支持${ext}格式`,'公会消息图片格式',[login],[open,`上传${ext}图片P1`,'点击图片预览'],'预览显示图片P1',{data:[`P1为有效${ext}图片，内容为蓝色圆形，文件未损坏`]});
 if(id==='BR-A8EA2C71F1095B')add('验证发送公会消息前确认接收范围','公会消息发送二次确认',[login,'已选择指定主播H1，文字为今日活动通知'],[open,'点击发送','查看确认弹窗'],'确认弹窗显示接收对象H1');
 if(id==='BR-FFD26391F555C9')add('验证已发送公会消息详情不可编辑','公会消息历史只读',[login,'消息M1已发送'],[open,'打开M1','查看正文编辑状态'],'正文不可编辑');
 if(id==='BR-A0329EB7F480A8')add('验证未附带图片的消息详情不显示图片','公会消息选填图片',[login,'消息M1发送时没有附带图片'],[open,'打开M1','查看图片区域'],'不显示消息图片');
 if(id==='BR-41D4DCA2523FFD')add('验证公会消息接收人名称使用发送时快照','公会消息接收人名称快照',[login,'M1发送时指定H1且其名称为星河，H1后来改名为海风'],[open,'打开M1','查看接收人名称'],'接收人名称显示星河');
 if(id==='BR-FFBC7239D93DA1')add('验证主播退会不改变历史消息接收记录','公会消息接收关系快照',[login,'M1发送时接收人为H1，H1现已退出G1'],[open,'打开M1','查看接收人记录'],'接收人记录仍包含H1');
 const proof=extraction.规则.filter(x=>x.页面[0]===key||['guild-notifications.html','guild-join-review.html','guild-leave-review.html','guild-message-compose.html','guild-message-detail.html'].includes(x.页面[0])).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priorityReason:row.priority==='P1'?'改变申请审核和身份关系的处理资格，错误会造成越权或流程跳转':'通知、审核记录和消息快照的展示或输入行为',review:`当前条款“${r.条款}”是本条结果依据。“${row.result}”为单一验证目标。审核通过和驳回均实际操作；失效、旧单和已发送内容是准备状态，不提前执行本条动作。停用公会的旧记录在公会恢复启用后查看，避免虚构停用期间可管理入口。图片格式使用有效文件，不依赖真实图片识别或故障注入。`}));
}
console.log(JSON.stringify(await publishSourceContracts(base+'/guild',author,script)));
