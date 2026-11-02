import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
await Promise.all(['P1.jpg','photo.jpg'].map(n=>fs.access(`${family}/guild/test-fixtures/${n}`)));
function author(r,page){
 const key=r.页面[0],out=[],names={'guild-host-list.html':'主播业绩列表','guild-host-summary.html':'主播业绩汇总','guild-host-detail.html':'主播主页','guild-income-day-detail.html':'当日主播业绩','guild-host-select.html':'运营消息主播选择','guild-violation-host-select.html':'数据记录主播选择'},name=names[key];
 const add=(point,pre,steps,result,extra=[])=>out.push({执行角色:'公会长C1本人',目标端:'公会App',入口:page.file,入口证据:currentPageEvidence([key,...extra]),验证子项:point,场景:`验证${name}${point}`,用例类型:'逻辑校验',用例契约:{前置条件:['公会长C1本人正常登录，当前管理启用公会G1，具有本条主播资料及数据查看权限；H1(ID500001)为G1在会主播，G2的H2(ID500002)不是本条对象；无并发关系、等级配置、消费或资料变更',...pre],操作步骤:steps,预期结果:[result]}});
 if(['BR-1E1E55A19181F9','BR-2EDE97320F5B41','BR-4E860137CA46AF','BR-060CAFFA97DC62'].includes(r.规则标识)){
  for(const [point,amount,virt,wealth,expected]of [['累计收益99未达二级',99,0,9,1],['累计收益100达到二级',100,0,9,2],['累计收益101仍取二级',101,0,9,2],['累计收益250取最高三级',250,0,9,3],['虚拟消费500不提高主播等级',99,500,9,1],['主播等级不取财富九级',100,0,9,2]])add(`${name}${point}`,[
   '平台当前已保存并生效的主播等级只有1至3级，累计金币门槛分别为0、100、200，各级图片有效；该配置是本条测试数据，不作为固定产品门槛',
   `H1在G1本次持续有效关系内累计非运营账号成功普通礼物消费形成分成前收益${amount}金币；运营账号虚拟消费${virt}金币不属于真实收益；H1财富等级当前为${wealth}级；没有其他公会收益或其他收入，所选日期内H1有可查询记录`],
   [`进入本公会${name}`,...(key==='guild-host-summary.html'||key==='guild-host-detail.html'?['打开H1对应页面']:[]),'查看H1的主播等级'],`H1主播等级为${expected}级`,['admin-level-config.html']
  );
 }
 if(['BR-06C12C459433D0','BR-AD0B159A4385CD','BR-AD7A3E556D48ED','BR-CD2EBCEB49AC62'].includes(r.规则标识))add(`${name}头像取当前生效P1`,['H1入会时头像为本轮guild/test-fixtures/photo.jpg，当前通过风控且已成功生效的头像为本轮guild/test-fixtures/P1.jpg，两张图内容不同；H1在所选日期内有可查询直播及业绩记录；无待审核头像'],[`进入本公会${name}`,...(key==='guild-host-detail.html'?['打开H1对应页面']:[]),'查看H1当前头像'],'H1当前头像为本轮P1.jpg');
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-host-level-and-current-avatar.mjs`)));
