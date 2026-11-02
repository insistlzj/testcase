import{publishSourceContracts}from'./source-contract-publisher.mjs';
import{currentDesign}from'./reviewed-current-design.mjs';
const base='work/liveshow-regenerate-261015-001';
function author(r,page,extraction){
 const rows=[],id=r.规则标识,enter='进入与B的1对1私信';
 const add=(description,point,pre,steps,result,priority='P2')=>rows.push({description,point,pre:['用户A已登录',...pre],steps,result,priority});
 const send=type=>type==='文字'?['输入文字私信测试甲','点击发送']:type==='图片'?['选择图片A','点击发送']:['录制语音你好甲','点击发送'];
 if(id==='BR-F2237B47F8E209')for(const type of ['文字','图片','语音'])add(`验证有效好友已发送三条后仍可发送${type}`,'好友持续私信资格',['A与B为当前有效好友，双方没有拉黑或平台发送限制；A已向B成功发送三条私信'],[enter,...send(type),'查看本次发送结果'],`本次${type}消息发送成功`);
 if(id==='BR-96E5312C8F581D')for(const [sent,other]of [[0,3],[2,0],[2,3]])add(`验证陌生人A已发${sent}条且B已发${other}条时A仍可发送`,'陌生人配额按方向独立计算',[`A与B从未建立好友关系，当前没有待处理好友申请、拉黑或平台发送限制；A向B已成功发送${sent}条，B向A已成功发送${other}条`],[enter,'输入文字配额验证甲','点击发送','查看本次发送结果'],'本次文字消息发送成功');
 if(id==='BR-968FB262DEB994')for(const type of ['文字','图片','语音'])for(const observed of ['提示','消息数'])add(`验证陌生人第三条之后再发${type}的${observed}`,'陌生人主动消息上限',[`A与B从未建立好友关系，没有待处理好友申请、拉黑或平台限制；A已向B成功发送三条消息，B未向A发送消息`],[enter,...send(type),observed==='提示'?'查看发送限制提示':'查看A向B已成功发送的消息数量'],observed==='提示'?'显示“最多发送三条”':'A向B已成功发送的消息仍为3条');
 if(id==='BR-F09A83F43E4D73')for(const [state,label]of [['A和B曾是好友但当前已解除关系','解除好友'],['A向B的好友申请仍在处理中','待处理申请'],['B向A的好友申请仍在处理中','反向待处理申请'],['A已拉黑B','主动拉黑'],['B已拉黑A','被拉黑']])for(const type of ['文字','图片','语音'])add(`验证${label}状态下A不能发送${type}`,'关系限制覆盖全部消息类型',[state,'A与B已有可打开的历史会话；A当前单聊发送界面可观察，除所列状态外没有其他发送限制'],[enter,`查看${type}消息的发送可用性`],`${type}消息不可发送`,'P1');
 if(id==='BR-51F4CFCC516FE7')add('验证私信会话只展示当前账号与所选对象记录','单聊对象和账号数据隔离',['A与B为有效好友；A和B之间仅有消息M1，A和C之间有M2，B和C之间有M3，另一账号D和B之间有M4；无平台发送限制'],[enter,'查看会话消息集合'],'会话消息集合仅包含M1','P1');
 if(id==='BR-7C3A94D2C4EF3E')add('验证私信按服务端发送时间正序展示','消息排序使用服务端时间',['A与B为有效好友且历史会话仅有M1、M2、M3，服务端发送时间依次为10时01分、10时03分、10时02分，客户端接收顺序为M2、M1、M3，三条均为同日记录'],[enter,'查看消息顺序'],'消息顺序为M1、M3、M2');
 if(id==='BR-FCCA32AAC3A072')add('验证服务端发送时间相同时按消息ID升序排列','私信排序的第二关键字',['A与B为有效好友且历史会话仅有ID101、ID103、ID102三条消息，三者服务端发送时间完全相同，客户端接收顺序为103、101、102'],[enter,'查看消息顺序'],'消息ID顺序为101、102、103');
 if(id==='BR-02AB11DB273CB1')add('验证对方进入会话后发送方显示已读','私信已读状态更新',['A与B为有效好友，A已成功向B发送消息M1且原状态未读；B已在另一设备进入与A的会话，A当前仍停留该会话，无网络故障'],['查看M1已读状态'],'M1状态为已读');
 if(id==='BR-588D2782524177'){
 add('验证发送失败消息保留原文字内容','失败消息内容保留',['A与B为有效好友，当前会话已有明确发送失败的文字消息M1，原文为需保留文字甲；不属于仅结果未知的超时状态'],[enter,'查看M1消息内容'],'M1消息内容仍为需保留文字甲');
 add('验证发送失败消息显示可重试图标','失败消息的重试入口',['A与B为有效好友，当前会话已有明确发送失败的消息M1；不属于仅结果未知的超时状态'],[enter,'查看M1失败图标'],'M1显示可点击的发送失败重试图标');
 }
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priorityReason:row.priority==='P1'?'社交关系和账号隔离限制涉及隐私及消息权限':'私信方向配额、排序、已读和失败状态',type:'功能需求',review:`对照当前条款“${r.条款}”。本条执行者始终是A；B进入会话作为已完成前提，不混写另一账号操作。陌生人配额按各自方向计数，解除好友、待处理申请和拉黑分别设计，三类消息各自观察。不能发送仅观察可用性，不虚构错误文案。失败消息使用已明确失败的可准备状态，不把客户端超时当失败，也不编造可确定触发的故障工具。`}));
}
console.log(JSON.stringify(await publishSourceContracts(base+'/user',author,base+'/author-resumed-private-messages.mjs')));
