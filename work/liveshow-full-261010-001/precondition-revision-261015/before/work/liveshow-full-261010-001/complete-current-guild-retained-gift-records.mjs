import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-guild-retained-gift-records.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.规则标识!=='BR-C138066D6BDCAC')return [];
 const proof=currentPageEvidence(['guild-host-data.html','guild-live-gift-detail.html']);
 const base=['公会长C1本人正常登录有效公会G1(ID7001)，有本会主播数据查看权限；H1(ID2001)当前在G1，公会关系在本条全部业务时点有效','外部准备：H1在2026年10月14日10:00创建S1主题场次甲，普通非运营用户U1(ID1001)于10:05成功赠送普通礼物玫瑰甲一件、单价100金币，生成唯一消费记录D1；该场无其他礼物、门票或运营账号消费，数据同步完成','H1本人于10:10正常结束S1；10:20开始新场S2主题场次乙。当前为10:30，S1的消息、消费、处置及收益数据未因新场混入或被人为清除；本条只通过公会端已有场次及送礼记录入口观察消费和收益，不假设公会端有直播公屏或处置日志页'];
 const steps=['进入公会直播记录页','选择H1(ID2001)，将日期范围设为2026年10月14日','点击主题场次甲的S1直播场次卡片，进入直播场次详情'];
 const add=(point,view,result)=>({执行角色:'公会长C1本人',目标端:'公会App',页面:['guild-host-data.html'],入口:page.file,验证子项:point,场景:'验证直播结束并开始新场后公会端保留旧场消费与收益',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:base,操作步骤:[...steps,...view],预期结果:[result]}});
 return [add('结束旧场后保留成功送礼记录',['查看S1送礼列表中10:05的玫瑰甲记录'],'S1送礼列表包含D1玫瑰甲的成功消费记录'),add('结束旧场后保留送礼消费金额',['点击D1送礼记录，查看消费金币'],'D1消费金币为100'),add('新场不覆盖旧场礼物收益',['查看S1数据中心的礼物收益'],'S1礼物收益为100金币')];
}
console.log(JSON.stringify(await publishSourceContracts(family+'/guild',author,script)));
