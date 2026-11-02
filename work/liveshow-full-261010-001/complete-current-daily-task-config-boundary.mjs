import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-daily-task-config-boundary.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.规则标识!=='BR-2CB57DFF2F742B')return [];
 const proof=currentPageEvidence(['admin-task-config.html','admin-task-detail.html','welfare-center.html','live-plaza.html']);const out=[];
 for(const [kind,oldGoal,newGoal,en,id,ms]of [['观看直播','10分钟','20分钟','Watch','Tonton','Tonton'],['送出礼物','1个','2个','Gift','Hadiah','Hadiah'],['分享直播间','1个','2个','Share','Bagikan','Kongsi']]){
  const oldName=kind+'甲',newName=kind+'乙';
  const action='在后台任务配置找到'+kind+'固定任务，点击编辑，将中文名称改为'+newName+'、英语名称改为'+en+' B、印尼语名称改为'+id+' B、马来语名称改为'+ms+' B，将唯一达成条件改为'+newGoal+'且唯一金币奖励改为20，保持开启并点击保存';
  const combined=[...r.来源,...proof];const ext={角色:'平台管理员A1本人',端:'管理后台',动作:action,时点:'系统自然日2026年10月14日12:00实际保存；用户观察前查询同步，不预先把新配置设为已生效',共同对象:kind+'固定任务当前生效配置与次日版本',证据:combined.map((e,i)=>e.页面==='admin-task-detail.html'&&/次日 00:00|任务名称|达成条件|达成奖励|taskName|保存/.test(e.原文)?i:-1).filter(i=>i>=0)};
  const base=['普通用户U1(ID1001)本人有效登录，当前语言中文、非游客、非运营账号；平台管理员A1(ID9001)有效登录且有任务配置编辑权限，配置保存及福利页查询服务正常',
   '本条只修改'+kind+'固定任务，使用系统固定ID已记录；该任务原开启，四语名称为'+oldName+'、'+en+' A、'+id+' A、'+ms+' A；仅一档目标'+oldGoal+'、奖励10金币；其余三个任务配置不同且不修改',
   'U1在2026年10月14日该任务进度为0且没有领取，不执行任务动作或领取；2026年10月15日此前也没有任务动作或领取；不并发改名、改条件、改奖励、启停或切换账号，未领取奖励不是已领取奖励重算',
   '测试服务可控制系统业务自然日时钟且与客户端及查询一致，已登记当前自然日规则；本条只推进当前已确认次日00:00边界，不自行指定未定义时区。外部管理员于10月14日12:00'+action];
  for(const phase of ['当日边界前','次日边界起']){
   const clock=phase==='当日边界前'?'2026年10月14日23:59:59':'2026年10月15日00:00:00',fields=phase==='当日边界前'?[['名称',oldName],['目标值',oldGoal],['金币奖励','10金币']]:[['名称',newName],['目标值',newGoal],['金币奖励','20金币']];
   for(const [field,value]of fields){const item={执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,页面:['welfare-center.html'],验证子项:kind+'修改后'+phase+field,场景:'验证任务改名改条件改奖励采用次日生效边界',用例类型:'边界值',入口证据:proof,用例契约:{前置条件:[...base,'当前系统业务时钟设置为'+clock+'，本条福利查询发生在该时点，次日分支已完成自然日任务刷新；不以浏览器缓存或后台待生效编辑值替代用户端当前配置'],操作步骤:['进入直播广场','点击福利入口','查看本条'+kind+'固定任务的'+field],预期结果:['本条任务'+field+'为'+value]},外部配合:[ext]};
    if(phase==='次日边界起')item.状态转换={共同业务对象:kind+'固定任务的生效配置',来源状态:'10月14日采用旧名称'+oldName+'、目标'+oldGoal+'、奖励10金币，新配置已保存待次日生效',触发动作:'A1于10月14日12:00保存本条新配置后到达10月15日00:00',执行角色:'平台管理员A1本人',操作端:'管理后台',目标状态:'当前采用名称'+newName+'、目标'+newGoal+'、奖励20金币的新配置',观察端:['用户App']};
    out.push(item);
   }
  }
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
