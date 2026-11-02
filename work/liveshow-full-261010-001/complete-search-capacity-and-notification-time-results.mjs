import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const out=[],add=(point,description,pre,steps,result,pages=[r.页面[0]],extra={})=>out.push({执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,入口证据:currentPageEvidence(pages),验证子项:point,场景:description,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},...extra});
 if(r.规则标识==='BR-A13C7540F26078')add('已有十条搜索历史全部保留','验证搜索历史恰好达到容量上限时保留全部本人记录',['普通用户U1本人正常登录中文用户App，本条使用本人当前设备；本人已成功使用10个不同关键词K1至K10，各恰好一次，使用顺序依次K1至K10，无首尾空格','当前搜索历史恰为上述10条，无其他本人历史；其他账号U2另有关键词Foreign，不属于U1历史；搜索服务正常，无并发搜索或历史修改'],['进入本人搜索页','查看全部搜索历史词及顺序'],'搜索历史从新到旧完整列出K10、K9、K8、K7、K6、K5、K4、K3、K2、K1');
 if(r.规则标识==='BR-D7C7B221E9841B'){
  const base=['普通用户U1本人已登录，账号正常，原开播提醒列表为空；H1(ID1002，主播甲)已认证、有效公会及平台和公会直播权限均开启','H1本次成功开始普通房S1，标题新直播甲，当前持续直播中；本次开播通知处理已完成；期间没有其他开播事件、关注、权限或提醒配置变更'];
  add('系统权限已开启仍生成站内开播提醒','验证手机系统授权时本人满足关注及提醒条件可收到本次站内记录',['U1在H1本次开播时已关注H1且开播提醒开启；当前设备系统通知权限已开启',...base],['进入本人消息中心','点击开播提醒入口','查看本人当前开播记录标题集合'],'本人当前开播记录标题集合仅为新直播甲',['live-notifications.html','message-center.html']);
  add('未关注且关闭提醒不生成站内记录','验证关注与提醒两个条件都不满足时不产生本次站内记录',['U1在H1本次开播时未关注H1且开播提醒关闭；当前设备系统通知权限已开启',...base],['进入本人消息中心','点击开播提醒入口','查看本人当前开播记录标题集合'],'本人当前开播记录标题集合为空',['live-notifications.html','message-center.html']);
 }
 if(r.规则标识==='BR-97C18C2425575B'){
  const pages=['live-notifications.html','host-home.html','live-room-host.html','live-end-host.html'];
  const pre=['普通用户U1本人正常登录且仍关注H1(ID1002，主播甲)，开播提醒开启；双方无拉黑、封禁、踢出或其他准入限制；服务正常','U1已打开本人开播提醒列表，其中唯一N1为H1的S1通知，标题本场甲；打开列表时S1仍直播中且通知显示直播中','外部配合主播H1主动结束S1成功；结束状态已生效，H1未再开始其他场次；U1保持已打开的提醒列表，不先重新进入列表'];
  add('提醒列表打开后场次结束按点击时状态跳转','验证列表已打开后场次结束，点击旧记录仍按当前场次状态处理',pre,['点击标题本场甲的H1开播提醒N1','查看当前页面及主播ID'],'当前页面为H1(ID1002)的主播主页',pages);
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-search-capacity-and-notification-time-results.mjs`)));
