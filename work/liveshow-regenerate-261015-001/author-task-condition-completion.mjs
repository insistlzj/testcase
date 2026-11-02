import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/admin',script=base+'/author-task-condition-completion.mjs',check=await runGeneratorPreflight(process.cwd());
const auth='平台管理员已登录并具有任务配置查看和编辑权限；每条测试独立恢复本条原始配置，期间无其他配置变更';
const initial='观看直播任务的实际固定ID已记录，四语名称已保存完整，状态开启；当前两条条件为10分钟、20分钟，奖励分别为10金币、20金币';
const open=task=>['进入任务配置',`点击已记录实际ID的${task}编辑`];
const reload=task=>['点击保存','点击返回任务配置',`点击已记录实际ID的${task}编辑`];
const review='本批只验证编辑表单和后台保存的配置。任务名称、条件和奖励的用户端生效时间仍按平台业务时区次日00:00，不把后台重新读取的值写成当天已影响奖励。条件空值、奖励空值、合法下限各自隔离；条件添加及删除只观察目标行或单一条件集合。有限的21行输入是本次合法样本，不据此声称证明了无限容量或定义最大上限。周期直接按明确需求观察，不从Mock推导用户动作名称和统计维度。';
const rows=[];const add=(rule,task,description,point,pre,steps,result)=>rows.push({rule,task,description,point,pre,steps,result});
for(const task of ['每日签到','观看直播','送出礼物','分享直播间'])add('BR-52AD4B36D5B1B5',task,`验证${task}使用系统规定的任务周期`,`${task}固定周期`,[`已记录${task}任务的实际固定ID`],[...open(task),'查看任务周期'],task==='每日签到'?'任务周期为无周期（持续累计）':'任务周期为每日刷新任务进度');
add('BR-742E0A36402F4A','观看直播','验证观看任务清空条件后不能覆盖原条件','任务条件必填',[initial],[...open('观看直播'),'清空第二条达成条件',...reload('观看直播'),'查看第二条达成条件'],'第二条达成条件仍为20分钟');
add('BR-99F01DC1116969','观看直播','验证任务奖励清空后不能覆盖原金币奖励','任务奖励金币必填',[initial],[...open('观看直播'),'清空第一条达成奖励',...reload('观看直播'),'查看第一条达成奖励'],'第一条达成奖励仍为10金币');
for(const value of [1,2]){
 add('BR-742E0A36402F4A','观看直播',`验证观看条件${value}分钟可保存为正整数目标`,'观看任务合法条件下限',[initial],[...open('观看直播'),`输入第一条达成条件${value}`,...reload('观看直播'),'查看第一条达成条件'],`第一条达成条件为${value}分钟`);
 add('BR-99F01DC1116969','观看直播',`验证任务奖励${value}金币可保存`,'任务奖励合法整数下限',[initial],[...open('观看直播'),`输入第一条达成奖励${value}`,...reload('观看直播'),'查看第一条达成奖励'],`第一条达成奖励为${value}金币`);
}
add('BR-952F4DACDD34CF','观看直播','验证添加条件在现有条件末尾增加一条','任务条件新增位置',[initial],[...open('观看直播'),'点击添加条件','查看新增条件所在位置'],'新增条件位于原第二条条件之后');
add('BR-1450B2C290D9B7','观看直播','验证观看任务支持连续添加二十条条件','任务条件多条添加样本',['已记录观看直播任务实际固定ID；当前只有一条条件10分钟及10金币奖励'],[...open('观看直播'),'连续点击添加条件20次','查看条件行数量'],'条件行数量为21条');
add('BR-1AA140E5427478','观看直播','验证只有一条条件时删除不能清空任务','任务保留最后一条条件',['已记录观看直播任务实际固定ID；当前只有一条条件10分钟及10金币奖励'],[...open('观看直播'),'点击唯一条件行的删除','查看条件行数量'],'条件行数量仍为1条');
add('BR-1AA140E5427478','观看直播','验证两条条件时可以删除指定第二条','任务删除指定条件',[initial],[...open('观看直播'),'点击第二条条件行的删除','查看达成条件集合'],'达成条件集合仅包含10分钟');
add('BR-1450B2C290D9B7','观看直播','验证任务保留一条合法条件仍可保存','任务单条件保存',[initial],[...open('观看直播'),'点击第二条条件行的删除',...reload('观看直播'),'查看达成条件集合'],'达成条件集合仅包含10分钟');
add('BR-5CEEAF1C5E8ECF','每日签到','验证删除签到末日后连续两天配置可以保存','签到连续天数合法缩减',['已记录每日签到任务实际固定ID，四语名称完整；已保存第1、2、3天连续条件，奖励分别10、20、30金币'],[...open('每日签到'),'点击第3天条件行的删除',...reload('每日签到'),'查看达成条件集合'],'达成条件依次为第1天、第2天');
for(const task of ['送出礼物','分享直播间'])add('BR-5CEEAF1C5E8ECF',task,`验证${task}条件乱序保存后按数值升序回显`,`${task}条件升序保存`,[`已记录${task}任务实际固定ID；四语名称完整，当前有三条合法不同条件10、20、30及对应奖励10、20、30金币`],[...open(task),'输入第一条达成条件30','输入第二条达成条件10','输入第三条达成条件20',...reload(task),'查看达成条件顺序'],'达成条件依次为10、20、30');
console.log(await publishSourceContracts(d,(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{const p=currentDesign(r,index.页面['admin-task-detail.html'],{description:row.description,point:row.point,pre:[auth,...row.pre],steps:row.steps,result:row.result,proof:x.规则.filter(q=>q.页面.includes('admin-task-config.html')||['BR-FC68C7A0042048','BR-742E0A36402F4A','BR-99F01DC1116969','BR-6D245641536E94'].includes(q.规则标识)).flatMap(q=>q.来源),priority:'P2',priorityReason:'任务条件、奖励输入与固定周期必须按需求保持有效，后台配置检查不替代用户端生效检查',type:'功能需求',review});p.页面=['admin-task-detail.html'];return p;}),script));
console.log(await refineContracts('admin',()=>undefined));await assertGeneratorPreflightCurrent(process.cwd(),check);
