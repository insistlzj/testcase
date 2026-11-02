import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],k=r.页面[0],t=r.条款;
 const add=(point,role,key,pre,steps,result,extra={})=>out.push({执行角色:role,目标端:'用户App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:`验证${point}`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},...extra});
 if(k==='live-session-detail.html'&&t==='仅展示当前主播从直播记录进入的场次')add('本人场次详情排除其他主播记录','主播',k,['H1主播ID1001本人已登录；H1已结束场次S1存在送礼记录R1','其他主播H2的场次S2存在送礼记录R2，全部统计已完成且无其他记录'],['进入H1本人主播中心','进入本人直播记录','选择本人场次S1并打开详情','查看本场送礼明细'],'本場送礼明细不包含其他主播H2的记录R2');
 if(k==='live-session-detail.html'&&t==='点击一笔记录查看赠送时间、礼物信息、消费金币和送礼用户')add('送礼详情显示所赠数量','主播',k,['H1本人已登录，已结束场次S1统计已完成','S1存在普通用户甲成功赠送记录R1：普通礼物鲜花G1单价10金币、数量10、实际消费100金币'],['进入本人主播中心','进入直播记录','选择S1并打开详情','点击用户甲记录R1的送礼详情','查看礼物数量'],'记录R1的礼物数量为10');
 if(k==='views/live-room-cohost-active/cohost-exit-confirm.html'&&t==='确认 -> 双方退出连麦画面并恢复各自单人直播')add('对方退出后本人恢复单人直播','主播','live-room-host.html',['执行者为主播H2本人，H2场次S2与主播H1场次S1均为有效普通房直播，当前已建立连麦','双方账号、公会、认证及权限正常，没有其他关播、断流或并发处置','外部配合主播H1在自己的退出主播连麦确认中点击确认，请求正常成功；H2本人没有结束直播'],['在H2本人主播操作视角查看当前连麦画面','等待外部配合H1确认退出连麦请求成功','查看H2本人当前直播画面'],'H2恢复本人的单人直播画面',{外部配合:[{角色:'主播',端:'用户App',动作:'H1在本人退出主播连麦确认中点击确认并成功退出',时点:'H2观察连麦画面后、观察退出后画面前',共同对象:'H1与H2的连麦关系',证据:[0]}],入口证据:extraction.规则.filter(x=>x.页面[0]==='live-room-host.html'&&/两位主播连麦|结束直播/.test(x.条款)).flatMap(x=>x.来源)});
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-session-and-cohost-counterexamples.mjs`)}));
