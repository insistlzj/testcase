import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='views/live-room-host/focus-viewers.html')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源);
 const base=['主播H1本人正常登录，正在普通房S1直播，账号和直播权限正常；重点观众查询服务正常，数据读取时无并发进出、送礼、关注或团籍变化'];
 const entry=['点击直播间顶部重点观众入口'];
 const make=(point,pre,steps,result,open=true)=>({执行角色:'当前场次主播H1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证H1在S1查看重点观众时的${point}结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:[...(open?entry:[]),...steps],预期结果:[result]},入口证据:proof});
 const two='S1当前仅有在线普通观众U1(ID1001，昵称观众甲)和U2(ID1002，昵称观众乙)，均非运营账号；二人粉丝等级数据来自H1有效团籍';
 const rank=(point,pre,result)=>make(point,[two,...pre],['查看重点观众抽屉中的观众甲与观众乙顺序'],result);
 if(r.条款.startsWith('筛选排序：'))return [
  rank('重点贡献优先于财富',['U1贡献100、财富等级1、粉丝等级1；U2贡献50、财富等级9、粉丝等级9'],'观众甲排在观众乙之前'),
  rank('重点同贡献财富先于粉丝',['U1和U2贡献均100；U1财富等级3、粉丝等级1；U2财富等级2、粉丝等级9'],'观众甲排在观众乙之前'),
  rank('重点贡献财富相同粉丝优先',['U1和U2贡献均100、财富等级均3；U1粉丝等级2，U2粉丝等级1'],'观众甲排在观众乙之前'),
  rank('重点三级相同按数字ID升序',['U1和U2贡献均100、财富等级均3、粉丝等级均2；数据初始列表顺序为观众乙、观众甲'],'观众甲排在观众乙之前')
 ];
 const many=n=>[`S1当前仅有${n}名在线普通非运营观众，编号U01至U${String(n).padStart(2,'0')}，ID依次1001至${1000+n}，昵称依次观众01至观众${String(n).padStart(2,'0')}；Ui本场有效贡献为${n+1}-i金币，因此U01贡献最高，依编号依次降低；所有财富等级均1、无团籍，贡献记录均成功，无其他用户`];
 if(r.条款==='展示数据：底部抽屉展示 20 名重点在线观众')return [19,20,21].map(n=>make(`重点抽屉${n}名在线时取前二十`,many(n),['查看重点观众抽屉中的账号名单'],`抽屉账号名单为U01至U${String(Math.min(20,n)).padStart(2,'0')}`));
 if(r.条款==='顶部入口展示排序后的前 3 名头像')return [2,3,4].map(n=>make(`重点顶部${n}名在线时取前三`,[...many(n),'每个账号头像分别带有其唯一ID标记，便于区分'],['查看顶部重点观众头像对应的账号顺序'],`顶部头像对应账号依次为${Array.from({length:Math.min(3,n)},(_,i)=>'U'+String(i+1).padStart(2,'0')).join('、')}`,false));
 if(r.条款==='（不包含运营账号）')return [make('重点观众排除高贡献运营号',[two,'另有运营账号O1(ID9001，昵称运营甲)在线，虚拟送礼金额10000；U1贡献100、U2贡献50，无离线观众'],['查看重点观众抽屉账号名单'],'重点观众名单仅包含观众甲和观众乙')];
 const labels='S1当前只有两名在线普通非运营观众U1(ID1001，昵称观众甲)与U2(ID1002，昵称观众乙)，均在重点观众前20名，账号之间无拉黑';
 if(r.条款==='a. 新粉丝：本场直播首次关注主播，且关注关系仍有效')return [
  make('重点本场新关注显示新粉丝',[labels,'U1在S1开始前从未关注H1，在S1首次关注H1后关系仍有效；U2在S1开播前已关注H1，未发生新的关注动作'],['查看观众甲的标签'],'观众甲显示新粉丝标签'),
  make('重点开播前关注不标新粉丝',[labels,'U1在S1开播前已关注H1，开播后未执行关注动作；当前关系仍有效'],['查看观众甲的标签'],'观众甲不显示新粉丝标签'),
  make('重点本场关注后取关不标新粉丝',[labels,'U1在S1开始前从未关注H1，在S1首次关注后已取消关注；当前关系无效，U1仍在线'],['查看观众甲的标签'],'观众甲不显示新粉丝标签')
 ];
 if(r.条款==='b. 本场最高：有效贡献值最高的用户')return [make('重点最高贡献标本场最高',[labels,'U1本场有效贡献100，U2有效贡献50，没有其他贡献记录'],['查看观众甲的标签'],'观众甲显示本场最高标签'),make('重点非最高贡献不标本场最高',[labels,'U1本场有效贡献100，U2有效贡献50，没有其他贡献记录'],['查看观众乙的标签'],'观众乙不显示本场最高标签')];
 if(r.条款==='并列最高时均显示该标签')return ['甲','乙'].map(w=>make(`重点并列最高观众${w}有标签`,[labels,'U1与U2本场有效贡献均100，并列最高'],[`查看观众${w}的标签`],`观众${w}显示本场最高标签`));
 if(r.条款==='c. 未加入粉丝团：当前未加入该主播粉丝团的用户')return [make('重点无本主播团籍显示未加入',[labels,'U1不是H1的F1有效成员，但为H2的F2有效成员；U2为H1的F1有效成员'],['查看观众甲的标签'],'观众甲显示未加入粉丝团标签'),make('重点有效本团成员不标未加入',[labels,'U1是H1的F1有效成员，团籍正常；U2无F1团籍'],['查看观众甲的标签'],'观众甲不显示未加入粉丝团标签')];
 if(r.条款==='标签：只命中这 20 名重点在线观众，同一个用户可展示多个标签')return [make('重点同一观众可同时展示三标签',[labels,'U1在S1首次关注H1且关系仍有效，当前无F1团籍；U1本场有效贡献100，U2贡献50'],['查看观众甲的标签集合'],'观众甲的标签集合为新粉丝、本场最高、未加入粉丝团')];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-focus-viewer-results.mjs`)}));
