import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const state=(from,action,to)=>({共同业务对象:'主播连麦邀请',来源状态:from,触发动作:action,执行角色:'主播',操作端:'用户App',目标状态:to,观察端:['用户App']});
function author(rule,page,extraction,index){
 const key=rule.页面[0],t=rule.条款,items=[];
 if(!['views/live-room-host/cohost-hosts.html','views/live-room-host/cohost-hosts-search-result.html','views/live-room-host/cohost-invite-notice.html'].includes(key))return items;
 const physical=index.页面['live-room-host.html'];
 const add=(point,pre,steps,result,transition,type='逻辑校验')=>items.push({执行角色:'主播',目标端:'用户App',入口:physical.file,页面:['live-room-host.html'],用例契约:{前置条件:['执行角色为主播H1，正在自己的普通房场次S1直播且未连麦；账号正常',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证主播连麦的${point}`,用例类型:type,...(transition?{状态转换:transition}:{})});
 const open=['进入自己的普通房直播页面','点击发起主播连麦入口'];
 if(key.endsWith('/cohost-hosts-search-result.html')&&t==='仅返回当前在普通房直播、未连麦且双方无账号拉黑关系的主播')for(const [label,condition]of [['未开播','H2当前未开播'],['门票房','H2当前在门票房直播'],['密码房','H2当前在密码房直播'],['正在连麦','H2在普通房直播但已与H3连麦'],['发起方拉黑','H2在普通房直播且未连麦，但H1拉黑了H2'],['接收方拉黑','H2在普通房直播且未连麦，但H2拉黑了H1']])add(`${label}主播不进入结果`,[`H2昵称为“目标主播”，ID为2002；${condition}；没有其他同ID账号`],[...open,'输入主播ID2002','提交搜索','查看主播搜索结果'],'搜索结果不包含H2',null,'异常用例');
 if(key.endsWith('/cohost-hosts-search-result.html')&&t==='已有发出的请求 -> 提示“已有发出请求，请先取消”')add('已有发出邀请拒绝再邀请',['H1向H2的邀请I1尚待处理；H3在普通房直播、未连麦且与H1无拉黑关系'],[...open,'输入H3主播ID','提交搜索','点击H3结果','查看提示'],'显示“已有发出请求，请先取消”',state('已有待处理发出邀请','主播再次发起邀请','原邀请仍待处理'),'异常用例');
 if(key.endsWith('/cohost-hosts.html')&&t==='邀请成功 -> 标记邀请中并禁止重复发送')add('成功邀请显示邀请中',['H1没有发出的待处理邀请；H2在普通房直播、未连麦，双方无拉黑关系；本次邀请服务处理成功'],[...open,'输入H2主播ID','提交搜索','点击H2结果','查看H2邀请状态'],'H2邀请状态为邀请中',state('无待处理发出邀请','主播发送邀请成功','待对方处理'));
 if(key.endsWith('/cohost-hosts.html')&&t==='请求失败 -> 不生成邀请并提示“请求失败”')add('邀请请求失败明确提示',['H1没有待处理发出邀请；H2在普通房直播、未连麦且双方无拉黑关系；测试配合使本次邀请请求返回失败'],[...open,'输入H2主播ID','提交搜索','点击H2结果','查看提示'],'显示“请求失败”',state('无待处理发出邀请','主播邀请请求失败','无待处理发出邀请'),'异常用例');
 if(key.endsWith('/cohost-hosts.html')&&t==='提交搜索或从结果发起邀请 -> 关键词去重后移到历史首位，最多保留 10 条'){
  add('重复搜索移到历史首位',['H1当前历史从新到旧为“甲”“乙”“丙”；三者为搜索关键词记录'],[...open,'输入搜索关键词乙','提交搜索','清空搜索框','点击搜索框','查看搜索历史顺序'],'搜索历史顺序为乙 > 甲 > 丙');
  add('第十一条历史淘汰最旧',['H1当前历史从新到旧为K10至K1，共10条；K11尚不存在'],[...open,'输入搜索关键词K11','提交搜索','清空搜索框','点击搜索框','查看全部搜索历史'],'搜索历史为K11至K2，共10条');
 }
 if(key.endsWith('/cohost-invite-notice.html')&&t==='失效邀请立即关闭或从列表移除')add('失效邀请从待处理列表移除',['H1原收到H2邀请I1；H2结束直播后I1已失效，H3的邀请I2仍有效'],['进入自己的普通房直播页面','点击待处理连麦邀请提示','查看全部待处理邀请'],'待处理邀请不包含I1',state('收到有效邀请','对方结束直播','邀请失效'));
 if(key.endsWith('/cohost-invite-notice.html')&&t==='新增邀请更新当前提示，不重复叠加')add('新增邀请不叠加提示',['H1已收到H2有效邀请且提示出现未满4秒；H3的新有效邀请已到达'],['进入自己的普通房直播页面','查看当前连麦邀请提示数量'],'当前仅显示一个连麦邀请提示');
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-cohost-contracts.mjs`)}));
