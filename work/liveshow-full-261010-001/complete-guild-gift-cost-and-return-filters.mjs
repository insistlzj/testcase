import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-live-gift-detail.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=currentPageEvidence(['guild-live-gift-detail.html','guild-host-data.html','guild-host-select.html']);
 const pre=['公会长C1已登录且当前管理启用公会G1(ID3001)，具有本会主播数据查看权限；H1(ID2001，AlphaHost)和H2(ID2002，BetaHost)均为G1在会主播；业务时钟为2026年10月13日，数据查询服务正常','S1(ID71001)为H1于2026年10月11日09:00至10:00在G1的直播场次，房间号9001；S2(ID71002)属于H2，场次之间独立且没有并发数据变化','S1成功送礼记录R1：普通礼物Rose，单价10金币，数量3件，U1(ID1001，Alpha)赠送，消费30金币；R2：定制礼物Crown，单价25金币，数量2件，U2(ID1002，Beta)赠送，消费50金币；主播分成测试记录分别为6和10金币，这两项是已准备财务数据，不推定适用比例或计算规则'];
 const items=[];
 const add=(point,steps,result,extra=[],observe='guild-live-gift-detail.html')=>items.push({执行角色:'公会长C1本人',目标端:'公会App',页面:[observe],入口:index.页面[observe].file,入口证据:proof,验证子项:point,场景:'验证本场礼物记录的消费金额、所属主播或返回筛选结果',用例类型:'功能需求',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]}});
 const open=['进入S1直播场次送礼记录页面'];
 if(r.条款==='当前场次所属主播'){
  add('本场送礼记录主播昵称采用H1',[...open,'查看本场主播昵称'],'本场主播昵称为AlphaHost');
  add('本场送礼记录主播ID采用H1',[...open,'查看本场主播ID'],'本场主播ID为2001');
 }
 if(r.条款==='本次礼物消费金币，点击进入详情'){
  add('R1送礼列表金币为消费30',[...open,'查看R1记录的金币'],'R1记录的金币为30');
  add('R1金币入口打开本笔送礼详情',[...open,'点击R1记录的金币入口','查看本次详情中的礼物名称'],'本次送礼详情的礼物名称为Rose');
 }
 if(r.条款==='礼物单价 × 赠送数量，不等于主播分成'){
  for(const [id,amount]of [['R1',30],['R2',50]])add(`${id}消费金币按单价乘件数`,[...open,`点击${id}送礼记录`,'查看送礼详情的消费金币'],`消费金币为${amount}金币`);
 }
 if(r.条款==='返回时保留主播和日期筛选条件'){
  const before=['当前在G1主播数据页，主播筛选已选H1和H2且没有其他主播，日期为自定义2026年10月11日至12日，尚未进入S1详情'];
  const steps=['点击S1直播场次记录','点击返回直播记录入口'];
  add('送礼记录返回保留H1和H2筛选',[...steps,'查看已选主播集合'],'已选主播集合仍为H1和H2',before,'guild-host-data.html');
  add('送礼记录返回保留原自定义日期',[...steps,'查看日期筛选范围'],'日期筛选范围仍为2026年10月11日至2026年10月12日',before,'guild-host-data.html');
 }
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-gift-cost-and-return-filters.mjs`)));
