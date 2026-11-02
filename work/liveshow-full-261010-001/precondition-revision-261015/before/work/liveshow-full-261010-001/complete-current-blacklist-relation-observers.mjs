import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-blacklist-relation-observers.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const normal=['当前界面中文，正常注册的非运营账号身份与昵称唯一，查询和关系写入服务正常；只存在本条指定关系，无并发关系操作','观察者本人已登录；外部配合仅由所列账号本人执行，观察者不切换账号代替对方操作'];
function author(r,page,ex,index){
 const out=[],add=(point,role,key,pre,steps,result)=>out.push({执行角色:role,目标端:'用户App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:'确认或取消拉黑后的单一关系结果',用例类型:'业务流程',入口证据:currentPageEvidence([r.页面[0],key,'profile.html','host-center.html','user-home.html','host-home.html','chat-settings.html','friend-list.html','my-following.html','my-fan-clubs.html','moderator-management.html','interaction-notifications.html','blacklist-management.html']),用例契约:{前置条件:[...normal,...pre],操作步骤:steps,预期结果:[result]}});
 const list={关注:['my-following.html',['进入本人我的页','点击关注数量入口','查看本人关注列表']],好友:['friend-list.html',['进入本人我的页','点击好友数量入口','查看本人好友列表']],粉丝团:['my-fan-clubs.html',['进入本人我的页','点击我的粉丝团入口','查看本人当前粉丝团卡片']],房管:['moderator-management.html',['进入本人主播中心','点击房管管理入口','查看本人有效房管列表']]};
 const hosts=['H1(ID2001，主播甲)与H2(ID2002，主播乙)均已具有有效主播身份；双方原无任何方向拉黑','双方原互相关注且为好友，分别有效加入对方创建的粉丝团F1和F2；H1创建F1，H2创建F2，双方各自创建的团不会因取消弹窗或本条关系解除而解散','H1是H2的有效房管，H2是H1的有效房管；双方房管授权与当前关注关系均有效；不存在待处理好友申请'];
 if(r.规则标识==='BR-E9D9F05F367F35'){
  for(const entry of ['user-home.html','host-home.html','chat-settings.html']){
   const ordinary=entry==='user-home.html',a=ordinary?'U1(ID1001，用户甲)':'H1(ID2001，主播甲)',b=ordinary?'U2(ID1002，用户乙)':'H2(ID2002，主播乙)',an=ordinary?'用户甲U1':'主播甲H1',bn=ordinary?'用户乙U2':'主播乙H2';
   const pre=ordinary?[a+'与'+b+'均为普通用户，原互相关注且为好友，无任何方向拉黑；本条没有主播团籍或房管关系']:hosts;
   const open=entry==='chat-settings.html'?['进入与'+bn+'的已有私信会话','点击聊天设置入口']:['进入'+bn+'的'+(ordinary?'用户':'主播')+'主页','点击更多操作'];
   for(const observer of ['主动方','对方'])for(const relation of ordinary?['关注','好友']:['关注','好友','粉丝团','房管']){
    const own=observer==='主动方',who=own?an:bn,target=own?bn:an,[key,steps]=list[relation];
    const act=[...open,'点击拉黑','点击拉黑确认弹窗的取消按钮'];
    const setup=[...pre,own?'本条'+an+'本人准备发起拉黑后取消':'外部配合：'+an+'本人'+act.join('，')+'，取消成功；'+bn+'本人没有操作关系'];
    let result=who+'本人'+(relation==='关注'?'关注列表仍包含':relation==='好友'?'好友列表仍包含':relation==='粉丝团'?'我的粉丝团仍包含':'房管管理仍包含')+(relation==='粉丝团'?(own?'主播乙H2创建的F2卡片':'主播甲H1创建的F1卡片'):target);
    add(entry+'取消确认后'+observer+relation+'关系保留',who+'本人',key,setup,[...(own?act:[]),...steps],result);
   }
  }
 }
 if(r.规则标识==='BR-49C1BD0E5EAB18'){
  for(const observer of ['主动方','被拉黑方']){
   const own=observer==='主动方',who=own?'用户甲U1':'用户乙U2',target=own?'用户乙U2':'用户甲U1';
   add('确认拉黑后'+observer+'关注列表移除对方',who+'本人','my-following.html',['U1(ID1001，用户甲)与U2(ID1002，用户乙)原互相关注，均为普通用户，无任何方向拉黑',...(own?[]:['外部配合：U1本人进入U2用户主页，从更多操作点击拉黑，在二次确认弹窗确认拉黑成功；U2没有取消关注'])],[...(own?['进入用户乙U2的用户主页','点击更多操作','点击拉黑','点击确认拉黑']:[]),...list.关注[1]],who+'本人关注列表不包含'+target);
  }
 }
 if(r.规则标识==='BR-300128D3632439')for(const trigger of ['H1','H2'])for(const observer of ['H1','H2'])for(const relation of ['粉丝团','房管']){
  const own=trigger===observer,who=observer==='H1'?'主播甲H1':'主播乙H2',other=observer==='H1'?'主播乙H2':'主播甲H1',tn=trigger==='H1'?'主播甲H1':'主播乙H2',target=trigger==='H1'?'主播乙H2':'主播甲H1';
  const act=['进入'+target+'的主播主页','点击更多操作','点击拉黑','点击确认拉黑'];
  const [key,steps]=list[relation];
  add(trigger+'确认拉黑后'+observer+relation+'关系解除',who+'本人',key,[...hosts,...(own?[]:['外部配合：'+tn+'本人'+act.join('，')+'，拉黑成功；'+who+'本人没有退出团籍或取消房管'])],[...(own?act:[]),...steps],relation==='粉丝团'?who+'本人我的粉丝团不包含'+(observer==='H1'?'主播乙H2创建的F2卡片':'主播甲H1创建的F1卡片'):who+'本人房管管理不包含'+other);
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
