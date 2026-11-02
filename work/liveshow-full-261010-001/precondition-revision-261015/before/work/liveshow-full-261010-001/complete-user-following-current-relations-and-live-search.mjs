import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='my-following.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['my-following.html','profile.html','user-home.html','host-home.html']);
 const pre=['普通用户U1(ID1001)本人正常登录；业务日期2026年10月14日，服务正常，没有并发关注、拉黑、资料或直播状态变更',
 'U1当前有效关注只有普通用户U2(ID2002，BetaUser)、主播H1(ID3001，AlphaHost)、主播H2(ID3002，alpineHost)；均未开播且双方无账号拉黑；U1与三人均无好友关系或粉丝团关系',
 'U1曾关注普通用户U3(ID2003，AlphaFormer)但已成功取消；曾关注主播H3(ID3003，AlphaBlocked)但已成功拉黑且关注关系解除；普通用户U4(ID2004，AlphaNever)从未关注；另一个账号U9关注H9(ID3009，AlphaOther)，该关系不属于U1；账号资料与关系均已同步'];
 const enter=['进入本人我的页','点击本人关注入口','清空搜索用户名'];
 const add=(point,steps,result,state)=>items.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:['my-following.html'],入口:page.file,入口证据:proof,验证子项:point,场景:'验证本人关注列表仅使用当前有效关系并随用户名输入实时更新',用例类型:state?'业务流程':'逻辑校验',...(state?{状态转换:state}:{}),用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.条款==='仅展示当前有效关注关系'){
  add('本人关注列表仅列三名有效关注',[...enter,'查看全部关注账号昵称集合'],'关注账号昵称集合为BetaUser、AlphaHost、alpineHost');
  for(const [label,name]of [['已取消','AlphaFormer'],['已拉黑','AlphaBlocked'],['从未关注','AlphaNever'],['他人关系','AlphaOther']])add(`本人关注列表排除${label}账号`,[...enter,`输入搜索用户名${name}`,'查看匹配关注账号数量'],'匹配关注账号数量为0');
 }
 if(r.条款==='输入用户名 -> 实时模糊筛选'){
  for(const [label,term,expected]of [['局部','al','AlphaHost、alpineHost'],['大写','AL','AlphaHost、alpineHost'],['中间片段','pha','AlphaHost'],['完整','BetaUser','BetaUser']])add(`关注用户名${label}输入实时筛选`,[...enter,`输入搜索用户名${term}`,'查看当前匹配账号昵称集合'],`匹配账号昵称集合为${expected}`);
  add('关注搜索连续修改只保留最新匹配',[...enter,'输入搜索用户名al','清空搜索用户名','输入搜索用户名Beta','查看当前匹配账号昵称集合'],'匹配账号昵称集合为BetaUser');
  add('关注搜索清空恢复三名有效关注',[...enter,'输入搜索用户名Beta','清空搜索用户名','查看全部关注账号昵称集合'],'关注账号昵称集合为BetaUser、AlphaHost、alpineHost');
 }
 if(r.条款==='取消关注或拉黑后立即移出')for(const [kind,target,id,name]of [['普通用户','U2',2002,'BetaUser'],['主播','H1',3001,'AlphaHost']]){
  const open=[...enter,`点击${name}头像进入${kind}主页`],back=['点击主页返回按钮','清空搜索用户名',`输入搜索用户名${name}`,'查看匹配关注账号数量'];
  add(`取消${kind}关注立即移出本人列表`,[...open,`点击${target}主页关注状态按钮执行取消关注`,...back],'匹配关注账号数量为0',{共同业务对象:`U1与${target}关注关系`,来源状态:`U1有效关注${target}`,触发动作:'取消关注',执行角色:'普通用户U1本人',操作端:'用户App',目标状态:`U1不再关注${target}`,观察端:['用户App'],分支:'成功'});
  add(`拉黑${kind}立即移出本人关注列表`,[...open,'点击更多按钮','点击拉黑按钮','点击确认拉黑按钮',...back],'匹配关注账号数量为0',{共同业务对象:`U1与${target}关注关系`,来源状态:`U1有效关注${target}且无账号拉黑`,触发动作:'确认拉黑',执行角色:'普通用户U1本人',操作端:'用户App',目标状态:`U1拉黑${target}且关注关系解除`,观察端:['用户App'],分支:'成功'});
 }
 return items;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-following-current-relations-and-live-search.mjs`)}));
