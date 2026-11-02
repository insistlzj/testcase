import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='settings.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const expired=r.条款==='期满仍未取消时，才解除社交关系、解散创建的粉丝团并最终删除账号及相关数据';
 const cooling=r.条款==='期间账号、资产、社交关系、聊天记录及创建的粉丝团均保留';
 if(!expired&&!cooling)return [];
 const proof=extraction.规则.filter(x=>['settings.html','profile.html','my-fan-clubs.html','message-center.html','fan-group-chat.html','fan-club-settings.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const base=['普通用户U2(ID2002)本人已使用有效会话；H1(ID1001，昵称AlphaCreator)是G1已认证主播且拥有已创建的F1，名称TestClubAlpha；H2(ID3003，昵称BetaHost)是G2主播且拥有F2，名称TestClubBeta；H1/H2未直播或连麦',
  'U2只有F1和F2两条有效团籍，无其他团籍；F1已有唯一群消息MSG1，正文“冷静期群消息甲”，F2已有唯一群消息MSG2，正文“其他团群消息乙”；两条群会话已存在，最后消息分别为MSG1与MSG2；U2未禁言，两群未全员禁言，平台未限制群聊',
  'H1于2026年10月12日10:00在余额0金币时成功提交注销申请，截止10月19日10:00；H1未主动退会、未被移除，G1未停用；H1始终未取消注销；H2账号及F2正常，其他关系、成员、消息和配置没有并发变化'];
 return ['card','list','history'].map(kind=>{
  const target=kind==='card'?'my-fan-clubs.html':kind==='list'?'message-center.html':'fan-group-chat.html';
  const point=`${expired?'注销期满':'注销冷静期'}成员侧F1${kind==='card'?'团籍卡片':kind==='list'?'群会话列表':'原群消息访问'}`;
  const steps=kind==='card'?['进入U2本人我的页','点击粉丝团入口','查看本人的全部粉丝团名称集合']:kind==='list'?['进入U2本人消息页','点击粉丝团分类','查看本类全部会话的最后消息正文集合']:expired?['查看到期处理后当前界面是否仍开放F1原MSG1正文']:['进入U2本人我的页','点击粉丝团入口','点击F1卡片的群聊入口','查看原群消息MSG1正文'];
  const result=kind==='card'?(expired?'本人粉丝团名称集合只包含TestClubBeta':'本人粉丝团名称集合包含且仅包含TestClubAlpha和TestClubBeta'):kind==='list'?(expired?'本类会话最后消息正文集合只包含“其他团群消息乙”':'本类会话最后消息正文集合包含且仅包含“冷静期群消息甲”和“其他团群消息乙”'):(expired?'F1原MSG1正文“冷静期群消息甲”不再向U2开放查看':'F1原MSG1正文仍为“冷静期群消息甲”');
  return {执行角色:'普通用户U2本人（F1及F2成员视角）',目标端:'用户App',页面:[target],入口:index.页面[target].file,验证子项:point,场景:'验证主播注销期间及期满后成员所见粉丝团与群聊权限',用例类型:'业务流程',入口证据:proof,
   用例契约:{前置条件:[...base,expired?'当前业务时点为统一时区10月19日10:01；H1期满注销处理已执行完毕，解散事件及客户端查询已完成同步；准备过程不预设U2当前卡片、会话列表或消息正文显示结果':'当前业务时点为统一时区10月13日18:00，H1仍处七日冷静期，尚未到最终删除时间；相关查询服务正常',
    ...(expired&&kind==='history'?['到期前U2已通过F1卡片进入并读取MSG1，保持App前台且未主动离开会话；当前界面由期满事件处理后的实际导航结果决定，不假定仍停留群聊页或指定提示文案']:[])],操作步骤:steps,预期结果:[result]}};
 });
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-deletion-owned-fan-club-observers.mjs`)));
