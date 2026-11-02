import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page){
 const key=rule.页面[0],t=rule.条款,items=[];
 const add=(point,pre,steps,result,extra={})=>items.push({执行角色:rule.角色,目标端:page.endName,入口:page.file,用例契约:{前置条件:[`执行角色为${rule.角色}，当前账号A已登录且未被封禁`,...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}的${point}`,用例类型:'业务流程',...extra});
 if(key==='direct-message.html'){
  const open=['进入与B的私信会话'];
  if(t==='从未成为好友且已发送 3 条后继续发送 -> 不生成消息并提示“最多发送三条”')add('陌生人第四条消息限制',['A和B从未成为好友，没有待处理好友申请且无拉黑；A已向B成功发送3条消息'],[...open,'输入文字“第四条消息”','点击发送按钮'],'提示“最多发送三条”',{用例类型:'异常用例'});
  if(t==='双方各自最多主动发送 3 条消息，即 A→B 最多 3 条、B→A 最多 3 条'){
   for(const count of [0,1,2])add(`陌生人已发${count}条仍可发送`,[`A和B从未成为好友，没有待处理好友申请或拉黑；A已向B成功发送${count}条消息，B已向A发送3条`],[...open,'输入文字“本方向额度验证”','点击发送按钮','查看本次发送的消息'],'本次文字消息发送成功',{用例类型:'逻辑校验'});
  }
  if(t==='好友之间可持续私信')add('好友第四条不受陌生人限制',['A和B当前为好友且无拉黑；A已在本会话向B成功发送3条消息'],[...open,'输入文字“好友第四条”','点击发送按钮','查看本次发送的消息'],'本次文字消息发送成功');
  if(t==='曾为好友但已解除、好友申请处理中或存在拉黑关系 -> 文字、图片和语音均不可发送')for(const state of ['曾为好友但已解除','好友申请处理中','A已拉黑B','B已拉黑A'])for(const media of ['文字','图片','语音'])add(`${state}${media}禁发`,[`A与B当前关系为${state}`],[...open,`查看${media}发送操作的可用状态`],`不允许向B发送${media}`,{用例类型:'异常用例'});
  if(t==='发送失败 -> 显示失败图标并保留消息内容，点击失败图标重试'){
   add('发送失败保留原内容',['A与B为好友且无拉黑；测试服务配置本次文字发送请求失败'],[...open,'输入文字“保留这条内容”','点击发送按钮','查看失败消息内容'],'失败消息保留文字“保留这条内容”',{用例类型:'异常用例'});
   add('失败消息重试成功',['A与B为好友且无拉黑；文字“重试内容”已发送失败，失败图标可见；服务已恢复且此次请求可成功'],[...open,'点击“重试内容”的失败图标','查看重试消息状态'],'消息“重试内容”发送成功',{用例类型:'异常用例'});
  }
  if(t==='对方进入会话后更新已读状态')add('接收人打开会话更新已读',['A和B为好友且无拉黑；A成功发送消息M1，B已进入此会话读取M1'],[...open,'查看消息M1已读状态'],'消息M1显示已读');
  if(t==='时间相同按消息 ID 从小到大排序')add('同时间消息按ID正序',['当前会话只有M1 ID为1、M2 ID为2、M3 ID为3，三条消息服务端发送时间完全相同，接收顺序为M3、M1、M2'],[...open,'查看消息排列顺序'],'消息顺序为M1 > M2 > M3',{用例类型:'逻辑校验'});
 }
 if(key==='friend-list.html'){
  if(t==='取消拉黑不自动恢复')add('解除拉黑不恢复好友',['A与B原为好友，因A拉黑B已解除关系；A现已取消拉黑且未重新申请好友'],['进入好友列表','查看好友B'],'好友列表不包含B');
  if(t==='删除好友或任一方拉黑 -> 立即从双方列表移除')for(const who of ['A拉黑B','B拉黑A'])add(`${who}好友列表移除`,[`A和B原为好友，现已发生${who}`],['进入好友列表','查看好友B'],'好友列表不包含B');
 }
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-messaging-contracts.mjs`)}));
