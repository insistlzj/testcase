import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-blacklist-discovery-and-live-exit.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,ex,index){
 const out=[],add=(point,key,pre,steps,result,extra={})=>out.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:'验证当前拉黑关系的发现或观看限制',用例类型:'业务流程',入口证据:currentPageEvidence([r.页面[0],key,'live-plaza.html','search.html','search-results.html','host-home.html','live-room.html','live-room-host.html','views/host-home/block-confirm.html']),用例契约:{前置条件:['U1(ID1001，用户甲)为已正常登录的非运营普通用户；H1(ID2001，主播甲)为正常认证主播；账号未禁用，服务和网络正常，无其他账号关系处置',...pre],操作步骤:steps,预期结果:[result]},...extra});
 const block=['进入主播甲H1的主播主页','点击更多操作','点击拉黑','点击确认拉黑'];
 if(r.规则标识==='BR-6FCE062019F40B')for(const direction of ['U1拉黑H1','H1拉黑U1'])for(const area of ['热门区','分类']){
  const own=direction==='U1拉黑H1';
  add(direction+'后'+area+'不显示H1','live-plaza.html',['H1当前普通房S1正在正常直播，当前有效分类为平台已配置启用的音乐，正常查询已在'+area+'显示S1卡片；没有广场隐藏、停播、分类变更、推荐配置变更或其他筛选条件','双方原无任何方向拉黑，本条只建立'+direction+'的单向拉黑记录；列表服务已完成关系更新并按当前关系返回结果',...(own?[]:['外部配合：H1本人进入U1用户主页，从更多操作点击拉黑并确认成功；S1持续直播，U1本人未拉黑H1'])],[...(own?block:[]),'进入首页直播广场',...(area==='热门区'?['点击热门Tab']:['选择音乐分类']),'查看当前直播列表'],'当前'+area+'直播列表不包含主播甲H1的S1卡片');
 }
 if(r.规则标识==='BR-DE97156E196C96')for(const direction of ['U1拉黑H1','H1拉黑U1']){
  const own=direction==='U1拉黑H1';
  add(direction+'后精确账号搜索不返回H1','search-results.html',['双方原无任何方向拉黑，H1当前唯一账号ID为2001，其他账号ID均不同；搜索服务按当前真实关系正常查询','H1已具有主播身份，但本条验证账号结果，不将账号列表写成不存在的直播卡片列表',...(own?[]:['外部配合：H1本人进入U1用户主页，从更多操作点击拉黑并确认成功；U1未拉黑H1'])],[...(own?block:[]),'进入首页','点击搜索入口','输入账号ID2001','点击搜索按钮','查看账号搜索结果'],'账号搜索结果不包含主播甲H1');
 }
 if(r.规则标识==='BR-AB121B52AD73B3')add('所属主播拉黑使在线观众立即离场','live-room.html',['U1已通过正常准入进入H1普通房S1并持续正常观看；双方原无任何方向拉黑，U1不是主播或房管，无门票和粉丝团限制','外部配合：H1本人在S1主播直播间打开在线观众U1资料卡，点击更多操作的拉黑入口并确认拉黑成功；S1本身持续直播，U1客户端保持原在线会话接收关系处置，无后台关播、主播踢出、退出按钮操作或断网'],['查看本人客户端当前直播页面'],'U1客户端已离开S1直播间',{状态转换:{共同业务对象:'U1在H1当前普通房S1的观看资格',来源状态:'双方无拉黑且U1正在S1观看',触发动作:'所属主播H1在当前S1确认拉黑在线观众U1',执行角色:'所属主播H1本人',操作端:'用户App',目标状态:'U1立即退出S1且不能观看H1直播',观察端:['用户App']}});
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
