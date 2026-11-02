import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-task-disable-lifecycle.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['BR-36FF0A5CCA1E0F','BR-253ABEA4589A5E'].includes(r.规则标识))return [];
 const admin=r.规则标识==='BR-253ABEA4589A5E',proof=currentPageEvidence(['admin-task-config.html','admin-task-detail.html','welfare-center.html','live-plaza.html']);
 const out=[];
 for(const kind of ['每日签到','观看直播','送出礼物','分享直播间']){
  const state={共同业务对象:kind+'固定任务启停配置',来源状态:kind+'开启',触发动作:'平台管理员A1在任务配置点击'+kind+'状态开关将其关闭',执行角色:'平台管理员A1本人',操作端:'管理后台',目标状态:kind+'关闭并立即按用户端关闭规则生效',观察端:['管理后台','用户App']};
  const base=['四个固定任务原均开启且使用有效配置；本条只改变'+kind+'状态，名称、条件、奖励均不修改；任务ID使用当前系统固定ID并已记录，不新建任务',
   '平台管理员A1(ID9001)使用有效后台会话，有任务配置权限；普通用户U1(ID1001)使用正常用户App会话，已经登录且非游客、非运营账号，原福利页四项任务均可见；当前没有账号、配置或自然日变化；配置保存、用户端查询与网络服务正常'];
  if(admin)out.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-task-config.html'],入口:page.file,验证子项:kind+'后台实际关闭后重新查询状态',场景:'验证固定任务从开启到关闭立即保存生效',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:base,操作步骤:['进入后台任务配置页','点击'+kind+'状态开关将其关闭','刷新任务配置页','查看'+kind+'当前状态'],预期结果:[kind+'当前状态为关闭']},状态转换:state});
  else{
   const action='在后台任务配置页点击'+kind+'状态开关将其关闭';
   const ext={角色:'平台管理员A1本人',端:'管理后台',动作:action,时点:'用户观察前从开启实际切换关闭，保存请求完成且客户端业务查询同步；不等待次日',共同对象:kind+'固定任务启停配置',证据:[...r.来源,...proof].map((e,i)=>e.页面==='admin-task-config.html'&&/状态开关|data-toggle-task/.test(e.原文)?i:-1).filter(i=>i>=0)};
   const pre=[...base,'用户U1原有福利页会话；外部配合：平台管理员A1'+action+'，仅改变本条任务开关；用户在同一自然日重新查询，不将预先准备关闭配置代替本次操作'];
   for(const [point,result]of kind==='每日签到'?[['关闭后本次查询仍有签到区域','当前福利页仍保留每日签到区域'],['关闭后本次查询签到按钮不可用','当前每日签到按钮不可用']]:[['关闭后本次查询任务不可见','当前任务列表不展示'+kind+'任务']])out.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:['welfare-center.html'],入口:page.file,验证子项:kind+point,场景:'验证平台实际关闭任务后用户端同日立即观察结果',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:pre,操作步骤:['进入直播广场','点击福利入口','查看'+(kind==='每日签到'?'每日签到区域及按钮':'当前福利页任务列表')],预期结果:[result]},外部配合:[ext],状态转换:state});
  }
 }
 return out;
}
for(const end of ['user','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(family+'/'+end,author,script)}));
