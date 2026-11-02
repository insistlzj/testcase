import fs from 'node:fs/promises';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`;await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const [contracts,states,coverage,units,manifest]=await Promise.all([`${task}/independent-source-contracts.json`,`${family}/reviewed-state-transitions.json`,`${task}/requirement-coverage.json`,`${task}/requirement-units.json`,`${task}/generation-input-manifest.json`].map(read));let changed=0;
for(const p of contracts.场景契约){
 const low=p.验证子项?.match(/^(观看直播|送出礼物|分享直播间)低档领取后展示(.+)$/);
 const repeat=p.验证子项?.match(/^(观看直播|送出礼物|分享直播间)同日(已领取重复点击余额仅加一次|重复领奖仅一条奖励流水)$/);
 if(!low&&!repeat||p.尚缺内容.length)continue;
 const kind=(low||repeat)[1],st={共同业务对象:`U1本业务日${kind}任务当前条件`,来源状态:'当前条件已达成且未领取',触发动作:low?'本人点击当前低条件领取入口并成功领取':'本人成功领取当前条件后重复点击已领取入口',执行角色:'普通用户U1本人',操作端:'用户App',目标状态:low?'当前低条件已领取，展示下一档未达成条件':'当前条件已领取，同一实例奖励仅入账一次',观察端:['用户App']};
 const id=`ST-${fingerprint(st).slice(0,16).toUpperCase()}`;
 let target=states.状态转换.find(s=>s.状态转换标识===id);if(!target){target={...st,状态转换标识:id,证据:[],关联场景:[],复核说明:'只依据当前任务逐档展示及单实例不得重复入账原文，绑定当前用户的实际领取与余额/流水观察，不补充服务端接口或未确认时间阈值'};states.状态转换.push(target);}
 if(!target.关联场景.includes(p.场景标识))target.关联场景.push(p.场景标识);
 for(const e of p.来源)if(!target.证据.some(v=>fingerprint(v)===fingerprint(e)))target.证据.push(e);
 if(p.状态转换标识!==id){p.状态转换=st;p.状态转换标识=id;changed++;}
}
sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${family}/reviewed-state-transitions.json`,states);
const script=`${family}/bind-current-task-order-and-repeat-states.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前任务条件转换及单实例领奖状态绑定',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
console.log(JSON.stringify({绑定场景:changed,当前已审状态转换:states.状态转换.length}));
