import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/guild',script=base+'/author-ended-session-retention.mjs',check=await runGeneratorPreflight(process.cwd());
const auth='公会长已登录并选择有直播数据查看权限的公会G1，已记录G1、主播H1和目标场次S1的实际ID';
const pre=[auth,'H1在G1有效关系内于本轮业务自然日D完成普通直播S1；普通测试用户U1在S1中成功赠送2件合法上架普通礼物G，独立记录赠送时间、实际单价P（正整数金币）及成功订单；该场无其他赠礼、运营金币、幸运礼物或退款','准备人员已正常结束S1，已记录实际结束时间；查看期间无收益调整，未从被测统计页抄取期望金额'];
const open=['进入直播记录','选择已记录的主播H1及业务自然日D','点击已记录的场次S1进入直播场次详情'];
const rows=[
 {description:'验证直播结束后仍能查看该场成功赠礼消费',point:'已结束场次的消费记录保留',steps:[...open,'按已记录的U1赠送时间与礼物G定位该笔成功赠送','点击该笔送礼记录查看送礼详情','查看消费金币'],result:'该笔成功赠送的消费金币为2×P',proof:['BR-E40755CAC5D9A3','BR-BA3D963B071073','BR-3CF099F07B304E','BR-CF4083F63E16F9']},
 {description:'验证直播结束后该场收益仍可查询',point:'已结束场次的收益记录保留',steps:[...open,'查看本场数据中心的收益'],result:'本场收益为2×P金币',proof:['BR-E40755CAC5D9A3','BR-7438C440C8FC6F','BR-B0E1AB99CB3774']}
];
const review='只设计当前公会端有明确入口的消费与收益保留：使用本轮正常开播、普通礼物成功订单和正常结束流程准备，单价P从独立成功订单记录，数量2为测试输入。消费通过送礼详情观察，收益通过当前场次数据中心观察；不把分成金额当成收益，不推断幸运礼物公式，不要求读取数据库。消息与处置记录的其他端观察路径仍留在原覆盖记录，不据这两条声称整句或跨端闭环完整。当前只生成准备方法及未测用例，未实际开播或送礼。';
console.log(await publishSourceContracts(d,(r,page,x,index)=>r.规则标识==='BR-C138066D6BDCAC'?rows.map(row=>{const p=currentDesign(r,index.页面['guild-live-gift-detail.html'],{description:row.description,point:row.point,pre,steps:row.steps,result:row.result,proof:x.规则.filter(q=>row.proof.includes(q.规则标识)).flatMap(q=>q.来源),priority:'P1',priorityReason:'直播结束不能丢失已有消费和收益记录，影响后续查询与核对',type:'功能需求',review});p.页面=['guild-live-gift-detail.html'];return p;}):[],script));
console.log(await refineContracts('guild',()=>undefined));await assertGeneratorPreflightCurrent(process.cwd(),check);
