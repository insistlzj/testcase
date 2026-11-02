import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(!['group-manage-owner.html','fan-group-chat.html'].includes(r.页面[0]))return [];
 const out=[],proof=extraction.规则.filter(x=>x.页面[0]==='group-manage-owner.html'&&/全员禁言开启|关闭后恢复发言|开启全员禁言|关闭时直接恢复/.test(x.条款)||x.页面[0]==='fan-group-chat.html'&&/输入框显示|点击语音|发送成功/.test(x.条款)).flatMap(x=>x.来源);
 function add(point,steps,result,{closing=false,single=false,owner=false}={}){
  const action=closing?'在本人F1群管理页关闭全员禁言':'在本人F1群管理页开启全员禁言并确认开启';
  const pre=[owner?'执行账号为F1所属主播H1本人，即粉丝群群主；当前可进入本人F1群聊，平台未限制H1发言':'执行账号为普通粉丝群成员M1，账号正常且仍有H1粉丝群F1有效团籍，非群主，无平台发言限制',`本条准备时F1全员禁言${closing?'开启':'关闭'}，M1单人禁言${single?'开启':'关闭'}；F1当前只有已成功发送的历史消息MSG0，输入框为空，无其他成员消息、团籍或权限变化`,`外部配合粉丝群群主H1${action}；本条观察或发送前已生效并完成同步，没有修改M1的单人禁言状态`];
  const state={共同业务对象:'粉丝群全员禁言状态',来源状态:closing?'开启':'关闭',触发动作:closing?'所属主播关闭全员禁言':'所属主播确认开启全员禁言',执行角色:'粉丝群群主',操作端:'用户App',目标状态:closing?'关闭':'开启',观察端:['用户App']};
  out.push({执行角色:owner?'粉丝群群主':'普通粉丝群成员',目标端:'用户App',入口:page.file,页面:['fan-group-chat.html'],验证子项:point,场景:`验证粉丝群全员禁言${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['进入本人F1群聊',...steps],预期结果:[result]},入口证据:proof,外部配合:[{角色:'粉丝群群主',端:'用户App',动作:action,时点:'本条进入群聊观察或发送前，操作及同步均完成',共同对象:'粉丝群F1全员禁言与M1群内发言权限',证据:[...r.来源,...proof].map((e,i)=>e.页面==='group-manage-owner.html'?i:-1).filter(i=>i>=0)}],状态转换:state});
 }
 if(r.条款==='全员禁言开启后，除群主外的所有成员不可在当前粉丝群发言'){
  add('开启后普通成员不能输入文字',['尝试输入文字成员测试甲','查看消息输入框'],'消息输入框不接收文字“成员测试甲”');
  add('开启后普通成员不能发送文字',['尝试输入文字成员测试甲','尝试点击发送按钮','查看F1群消息'],'F1没有生成由M1发送的“成员测试甲”消息');
  add('开启后群主仍可发送文字',['输入文字群主测试甲','点击发送按钮','查看本次新增群消息'],'F1新增一条由H1发送的“群主测试甲”消息',{owner:true});
 }
 if(r.条款==='点击语音、图片、表情均 Toast 提示“当前被禁言”，不打开对应功能')for(const type of ['语音','图片','表情']){
  add(`全员禁言下${type}入口给出提示`,[`点击${type}入口`,'查看本次提示'],'Toast提示“当前被禁言”');
  add(`全员禁言下${type}功能不打开`,[`点击${type}入口`,`查看${type}功能是否打开`],`未打开${type}功能`);
 }
 if(['关闭后恢复发言，单人禁言仍生效','关闭时直接恢复发言权限'].includes(r.条款)){
  add('关闭后无单人禁言成员恢复发送',['输入文字恢复测试甲','点击发送按钮','查看本次新增群消息'],'F1新增一条由M1发送的“恢复测试甲”消息',{closing:true});
  add('关闭后单人禁言成员仍被禁言',['查看消息输入框'],'消息输入框显示“当前被禁言”',{closing:true,single:true});
  add('关闭后单人禁言成员仍不能发送',['尝试输入文字仍禁测试甲','尝试点击发送按钮','查看F1群消息'],'F1没有生成由M1发送的“仍禁测试甲”消息',{closing:true,single:true});
 }
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-group-all-mute-and-restoration.mjs`)}));
