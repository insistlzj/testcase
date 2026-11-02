import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='live-session-detail.html')return [];
 const out=[],t=r.条款,pre=['主播H1本人已登录，具有本人主播中心及直播记录访问资格','H1已结束门票房场次S1、普通房场次S2均有直播记录；平台已完成本场统计，不存在未入账或退款中的记录','S1平台已入账的主播礼物收益为2美元、门票收益为3美元；S2的主播礼物收益为7美元；这些是准备好的已入账收益数据，不以用户消费金币推导分成比例','S1存在普通用户U1昵称用户甲成功赠送记录R1：2026年10月12日12:10、普通礼物鲜花G1单价10金币、数量10、用户实际消费100金币；存在普通用户U2赠送失败记录R2、运营账号O1成功虚拟赠送记录R3，S2另有记录R4'];
 const open=['进入本人主播中心','进入直播记录','选择已结束门票房场次S1并打开场次详情'];
 const add=(point,steps,result,key='live-session-detail.html')=>out.push({执行角色:'主播',目标端:'用户App',页面:[key],入口:index.页面[key].file,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证主播场次详情的${point}`,用例类型:'业务流程',入口证据:extraction.规则.filter(x=>x.页面[0]==='live-records.html').flatMap(x=>x.来源)});
 if(t==='仅展示当前主播从直播记录进入的场次')add('场次详情排除另一个场次送礼记录',[...open,'查看本场送礼明细'],'本场送礼明细不包含S2的记录R4');
 if(t==='返回直播记录')add('详情返回本人直播记录',[...open,'点击返回直播记录入口','查看当前页面'],'当前页面为本人直播记录页','live-records.html');
 if(t==='礼物收益仅包含本场礼物产生的主播收益')add('本场礼物收益排除门票及其他场次收益',[...open,'查看礼物收益金额'],'本场礼物收益为2美元');
 if(t==='门票房列表中的本场收益还包含门票收益，因此两者可能不同')add('门票场次列表收益包含两类本场收益',['进入本人主播中心','进入直播记录','查看S1的本场收益金额'],'S1的本场收益为5美元','live-records.html');
 if(t==='送礼明细的消费金币是用户实际支付金币，不等于主播收益')add('送礼消费金币取实际用户支付值',[...open,'点击用户甲记录R1的送礼详情','查看消费金币'],'记录R1的消费金币为100金币');
 if(t==='仅展示非运营账号成功赠送的记录'){
  add('本场送礼明细包含成功普通用户记录',[...open,'查看本场送礼明细'],'本场送礼明细包含用户甲成功记录R1');
  add('本场送礼明细排除赠送失败记录',[...open,'查看本场送礼明细'],'本场送礼明细不包含失败记录R2');
  add('本场送礼明细排除运营账号虚拟赠送',[...open,'查看本场送礼明细'],'本场送礼明细不包含运营账号记录R3');
 }
 if(t==='点击一笔记录查看赠送时间、礼物信息、消费金币和送礼用户')for(const [point,result] of [['送礼详情显示赠送时间','记录R1的赠送时间为2026年10月12日12:10'],['送礼详情显示所赠礼物','记录R1的礼物为鲜花G1'],['送礼详情显示送礼用户','记录R1的送礼用户为用户甲']])add(point,[...open,'点击用户甲记录R1的送礼详情',`查看${point.replace('送礼详情显示','')}`],result);
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-host-session-detail-results.mjs`)}));
