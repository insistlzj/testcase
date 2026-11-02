import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-task-detail.html')return [];
 const out=[],base=['平台管理员A1正常登录且具有固定任务维护权限，业务时钟固定在2026年10月12日10:00，本条不会跨次日配置生效边界；无并发配置修改或任务状态修改','当前四个固定任务均开启，四语名称分别已填写中文任务甲、Task Alpha、Tugas Alpha、Tugas Beta；观看直播任务已保存两个条件10分钟奖励10金币、20分钟奖励20金币；签到已保存第1天奖励10金币、第2天奖励20金币'];
 const proofs=extraction.规则.filter(x=>x.页面[0]==='admin-task-config.html'&&/固定|任务编辑页/.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,pre,steps,result)=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证管理员编辑固定任务时${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},入口证据:proofs});
 if(r.条款==='系统固定，只读')for(const kind of ['每日签到','观看直播','送出礼物','分享直播间'])add(`${kind}固定任务ID只读`,[],[`进入${kind}任务编辑页`,'查看任务ID的编辑能力'],'任务ID不可编辑');
 if(r.条款==='每个任务由系统固定，只读')for(const kind of ['每日签到','观看直播','送出礼物','分享直播间'])for(const field of ['用户动作','统计维度'])add(`${kind}${field}不可修改`,[],[`进入${kind}任务编辑页`,`查看${field}的编辑能力`],`${field}不可编辑`);
 const invalid=(point,changes,field,result,kind='观看直播')=>add(point,[],[`进入${kind}任务编辑页`,...changes,'点击保存按钮','点击取消返回任务配置列表',`点击${kind}任务编辑入口`,`查看重新读取的${field}`],result);
 if(r.条款==='均为正整数，同一任务内不能重复'){
  for(const [label,value] of [['零',0],['负数',-1],['小数',1.5]])invalid(`任务条件${label}不保存`,[`输入第2项条件${value}`],'第2项条件','第2项条件仍为20分钟');
  invalid('任务条件空值不保存',['清空第2项条件输入框'],'第2项条件','第2项条件仍为20分钟');
  invalid('任务重复条件不保存',['输入第2项条件10'],'第2项条件','第2项条件仍为20分钟');
  invalid('任务条件最小正整数可保存',['输入第1项条件1'],'第1项条件','第1项条件为1分钟');
 }
 if(r.条款==='必须为大于 0 的整数金币'){
  for(const [label,value] of [['零',0],['负数',-1],['小数',1.5]])invalid(`任务奖励${label}不保存`,[`输入第2项奖励金币${value}`],'第2项奖励金币','第2项奖励仍为20金币');
  invalid('任务奖励空值不保存',['清空第2项奖励金币输入框'],'第2项奖励金币','第2项奖励仍为20金币');
  invalid('任务奖励一金币可保存',['输入第2项奖励金币1'],'第2项奖励金币','第2项奖励为1金币');
 }
 if(r.条款==='签到必须从第 1 天开始连续配置，其余任务保存后按条件数值升序排列'){
  invalid('签到条件必须从第一天开始',['输入第1项条件2','输入第2项条件3'],'签到天数条件','签到条件仍为第1天、第2天','每日签到');
  invalid('签到天数条件不能断档',['输入第2项条件3'],'签到天数条件','签到条件仍为第1天、第2天','每日签到');
 }
 return out;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-task-fixed-fields-and-numeric-validation.mjs`)}));
