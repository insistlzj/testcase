import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const out=[];
 const add=(point,pre,steps,result,pages=[r.页面[0]],extra={})=>out.push({执行角色:'公会长C1本人',目标端:'公会App',入口:page.file,入口证据:currentPageEvidence(pages),验证子项:point,场景:`验证${point}`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},...extra});
 if(r.规则标识==='BR-C82A303E59CA91'){
  const pre=['公会长C1本人已登录启用公会G1；G1当前只有运营账号O0(ID5000，旧运营)，没有名为运营甲的账号；Operate123在全平台未使用；服务正常，没有并发创建、送礼或发放','G1本月仅向O0成功发放100虚拟金币，O0无其他历史发放或消费；单账号月额度100、公会月额度200','从运营账号列表点击创建，选择本轮合法图片 /Users/geekonup/testcase/work/liveshow-full-261010-001/guild/test-fixtures/photo.png，输入名称运营甲、账号Operate123，保留默认初始密码123456//及启用状态，输入初始发放80；保持此表单不重置','外部配合平台管理员P1在当前创建表单打开并输入80后、确认创建前，将G1公会月额度从200改为150并保存同步，单账号额度仍100；最新公会可发剩余50，小于输入80'];
  const proof=currentPageEvidence(['admin-operation-guild-controls.html']);
  const extra={外部配合:[{角色:'平台管理员P1',端:'管理后台',动作:'将G1公会月额度200改为150并保存',时点:'表单打开并输入80后、确认创建前，已完成同步',共同对象:'G1公会月额度',证据:[]} ]};
  for(const [point,last,result]of[['最新额度拒绝创建不新增运营甲','查看当前运营账号名单','当前运营账号名单仅包含O0(ID5000，旧运营)'],['最新额度拒绝创建不增加已发放','查看公会本月已发放指标','公会本月已发放仍为100虚拟金币']]){
   add(point,pre,['点击确认创建按钮','点击创建页返回入口返回运营账号列表',last],result,['guild-operation-account-compose.html','guild-operation-accounts.html','admin-operation-guild-controls.html'],extra);
   const item=out.at(-1);item.外部配合=extra.外部配合.map(x=>({...x,证据:proof.map(e=>r.来源.length+item.入口证据.findIndex(v=>v.位置===e.位置))}));
  }
 }
 if(r.规则标识==='BR-E078D969CA6151'){
  const pre=['公会长C1本人正常登录启用G1(ID2001)，有违规查询权限；当前公会仅有H1(ID3001，主播甲)、H2(ID3002，主播乙)；服务正常，无并发记录或关系变更','直播间违规V1属于H1、举报时间2026年10月11日12:00，V2属于H2、举报时间10月12日12:00，V3属于H1、举报时间10月13日12:00；账号违规A1属于H1、发生时间10月11日12:00；无其他违规记录','当前违规范围为直播间违规，主播范围为全部，已应用10月11日至10月13日日期；各记录可通过主播ID及所述举报或发生时间唯一识别，不要求界面显示内部记录ID'];
  add('违规更改日期后仅保留12日直播记录',pre,['进入违规记录页','点击日期范围入口','选择开始日期2026年10月12日','选择结束日期2026年10月12日','点击确定','查看当前违规记录的主播ID及举报时间'],'当前违规记录集合仅为H2(ID3002)于12/10/2026 12.00被举报的V2');
  add('违规更改主播后仅保留H2记录',pre,['进入违规记录页','点击主播筛选入口','点击取消全选按钮','点击H2(ID3002)选中','点击完成选择按钮','查看当前违规记录的主播ID及举报时间'],'当前违规记录集合仅为H2(ID3002)于12/10/2026 12.00被举报的V2',['guild-all-violations.html','guild-violation-host-select.html']);
  add('违规从账号切回直播间刷新记录',[...pre,'本条当前已切换为账号违规，当前记录仅为A1；日期与全部主播条件保持不变'],['进入违规记录页','点击违规范围选择器','选择直播间违规','查看当前违规记录的主播ID及举报时间'],'当前违规记录集合为H1于11/10/2026 12.00的V1、H2于12/10/2026 12.00的V2、H1于13/10/2026 12.00的V3');
 }
 if(r.规则标识==='BR-2436ABA4C9053F'){
  const pre=['公会长C1本人管理启用G1(ID2001)，正常登录且有直播记录查询权限；当前公会可选主播恰为H1(ID3001，主播甲)、H2(ID3002，主播乙)、H3(ID3003，主播丙)，无并发数据变更','从直播记录页的主播筛选入口进入当前选择页；直播记录原选择仅H3，原日期范围为2026年10月11日至10月12日；服务正常'];
  const steps=['清空搜索词','点击H3(ID3003)取消选中','点击H1(ID3001)','点击H2(ID3002)','点击完成选择按钮'];
  add('直播多选完成返回直播记录页',pre,[...steps,'查看当前页面'],'当前页面为直播记录页',['guild-violation-host-select.html','guild-host-data.html']);
  add('直播多选完成回填H1H2',pre,[...steps,'查看直播记录页已选主播'],'直播记录页已选主播为H1(ID3001)、H2(ID3002)',['guild-violation-host-select.html','guild-host-data.html']);
  add('直播多选返回保留原日期',pre,[...steps,'查看直播记录页日期范围'],'直播记录页日期范围仍为2026年10月11日至2026年10月12日',['guild-violation-host-select.html','guild-host-data.html']);
 }
 if(r.规则标识==='BR-A15CA196F77183'){
  const pre=['公会长C1本人管理启用G1，正常登录并进入新建运营消息页；选择全体主播，公会有1名可接收消息的主播H1；没有并发输入或发送，服务正常','文字内容当前为500个英文字母A，不含换行、空格或其他字符，当前字数显示500/500；本条不发送消息'];
  add('运营消息删除一字符计数变499',pre,['在文字内容中删除最后1个字母A','查看当前字数'],'当前字数显示499/500');
  add('运营消息清空500字符计数归零',pre,['清空文字内容输入框','查看当前字数'],'当前字数显示0/500');
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-quota-and-filter-result-gaps.mjs`)));
