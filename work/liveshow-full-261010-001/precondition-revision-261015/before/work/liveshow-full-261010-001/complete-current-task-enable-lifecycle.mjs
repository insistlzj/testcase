import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-task-enable-lifecycle.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const admin=r.规则标识==='BR-253ABEA4589A5E';if(!admin&&r.规则标识!=='BR-407F73FD5B5C9C')return [];
 const proof=currentPageEvidence(['admin-task-config.html','admin-task-detail.html','welfare-center.html','live-plaza.html']);return ['每日签到','观看直播','送出礼物','分享直播间'].map(kind=>{
  const action='在后台任务配置点击'+kind+'状态开关将其开启',state={共同业务对象:kind+'固定任务启停配置',来源状态:kind+'关闭，合法名称条件奖励配置已存在',触发动作:'平台管理员A1'+action,执行角色:'平台管理员A1本人',操作端:'管理后台',目标状态:kind+'开启并立即按用户端开启规则生效',观察端:['管理后台','用户App']};
  const pre=['平台管理员A1(ID9001)本人有效登录且有任务配置权限；普通用户U1(ID1001)本人正常登录、非游客非运营账号，当前自然日尚未手动签到且没有并发领取、进度或配置变化；启停保存与客户端实时查询正常',
   '本条'+kind+'原关闭，系统固定任务ID已记录；四语名称均有效，中文为'+kind+'甲；签到条件从第1天连续至第2天，奖励10、15金币；其余三类任务唯一条件分别20分钟、2个礼物、2次分享，奖励均为10金币；本条仅开启任务，不改名、不改条件、不改奖励、不推进自然日；其他三种任务当前开启且不改动'];
  const item={执行角色:admin?'平台管理员A1本人':'普通用户U1本人',目标端:admin?'管理后台':'用户App',页面:[admin?'admin-task-config.html':'welfare-center.html'],入口:page.file,验证子项:kind+(admin?'后台实际开启后重新查询状态':'实际重新开启后同日可使用'),场景:'验证固定任务从关闭到开启的实际动作与同日可观察结果',用例类型:'业务流程',入口证据:proof,状态转换:state};
  if(admin)item.用例契约={前置条件:pre,操作步骤:['进入后台任务配置页','点击'+kind+'状态开关将其开启','刷新任务配置页','查看'+kind+'当前状态'],预期结果:[kind+'当前状态为开启']};
  else{item.用例契约={前置条件:[...pre,'外部配合：平台管理员A1'+action+'，开启请求成功且查询同步已完成；不预先准备成开启后结果，不等待次日00:00，不推定关闭前未领的旧奖励恢复'],操作步骤:['进入直播广场','点击福利入口','查看'+(kind==='每日签到'?'当前签到按钮的可用性':'当前任务列表')],预期结果:[kind==='每日签到'?'今天未签到的本人签到按钮可用':'当前任务列表展示'+kind+'甲任务']};item.外部配合=[{角色:'平台管理员A1本人',端:'管理后台',动作:action,时点:'原配置关闭时实际切换开启，用户在同一自然日读取开启后的实时业务查询',共同对象:kind+'固定任务启停配置',证据:[...r.来源,...proof].map((e,i)=>e.页面==='admin-task-config.html'&&/状态开关|data-toggle-task/.test(e.原文)?i:-1).filter(i=>i>=0)}];}
  return item;
 });
}
for(const end of ['user','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(family+'/'+end,author,script)}));
