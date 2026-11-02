import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/guild',script=base+'/author-host-summary-isolation.mjs',check=await runGeneratorPreflight(process.cwd());
const auth='公会长已登录并选择有数据查看权限的公会G1，已记录G1和目标主播H1实际ID；无并发关系、数据或等级配置变更';
const open=['进入主播业绩','输入已记录的主播H1完整ID','点击H1对应记录进入主播数据'];
const rows=[];
const scope='以下时间均按平台业务时区记录；H1在2026年10月12日10:00前属于G0，10:00至12:00属于G1，12:00后属于G2，三段关系实际生效及结束时间已记录；G1可查看H1历史数据';
const scopeData={
 duration:'G0期间有一场已结束30分钟直播，G1期间有一场10:00至11:30已结束直播，G2期间有一场已结束30分钟直播；该月无其他直播',
 fans:'该日G0期间有8人关注、1人取关；G1期间有5人关注、2人取关；G2期间有20人关注、1人取关；人数来自不同实际用户的已确认事件，该月无其他关注或取关事件',
 income:'该日G0期间有成功普通礼物分成前收益200金币，G1期间100金币，G2期间300金币；无幸运礼物、运营金币、失败记录或其他该月收益'
};
const review='同一自然日存在入会前、关系有效期间、转出后的三段数据，所有非目标公会的值均为正，避免错误合并后偶然抵消。日和月各观察直播时长、净增粉丝、分成前收益，不能只凭一个收益字段声明全部数据范围已覆盖。等级场景另用从未转会的H1和当前后台主播等级门槛，分别在99、100、299、300真实收益时加入500运营金币，验证运营金币不能使等级升级；不添加无关财富等级配置，不推断幸运礼物收益。所有数据为执行前应独立准备的已确认测试记录，未实际送礼或直播。';
for(const period of ['日','月'])for(const metric of ['duration','fans','income']){
 const label={duration:'直播时长',fans:'新增粉丝',income:'收益'}[metric],view=period==='日'?['点击日数据','选择自定义日期范围12/10/2026至12/10/2026','点击确定']:['点击月数据'];
 rows.push({rule:'BR-DFCE86963DF01D',description:`验证主播${period}数据的${label}排除转入前和转出后记录`,point:`${period}${label}按公会关系隔离`,pre:[scope,scopeData[metric]],steps:[...open,...view,`查看2026年10月${period==='日'?'12日':'份'}的${label}`],result:metric==='duration'?'直播时长为1小时30分钟':metric==='fans'?'新增粉丝为3人':'收益为100金币'});
}
for(const [income,level]of [[99,1],[100,2],[299,2],[300,3]])rows.push({rule:'BR-2EDE97320F5B41',description:`验证主播累计真实收益${income}金币时运营赠礼不改变等级`,point:'主播等级排除虚拟金币的门槛边界',pre:['H1从成为主播起始终归属G1；后台主播等级已保存一级门槛0、二级100、三级300，其他已有等级大于1000且严格递增，所需等级图片有效',`H1全历史仅有普通用户成功普通礼物分成前收益${income}真实金币，另有运营账号成功普通礼物500虚拟金币；无其他收益或收益调整`],steps:[...open,'查看主播等级'],result:`主播等级为${level}级`});
console.log(await publishSourceContracts(d,(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{const metricProof=row.point.includes('粉丝')?'BR-1A8590D91C0CA9':row.point.includes('时长')?'BR-BDF0FD864B648E':row.point.includes('收益')?'BR-2B9FC4F2704AC8':null;const p=currentDesign(r,index.页面['guild-host-summary.html'],{description:row.description,point:row.point,pre:[auth,...row.pre],steps:row.steps,result:row.result,proof:x.规则.filter(q=>['BR-217D227455D8D2',metricProof].includes(q.规则标识)).flatMap(q=>q.来源),priority:'P1',priorityReason:'主播统计必须隔离公会归属和真实、虚拟金币，避免把其他公会数据及运营金币用于等级和收益',type:'功能需求',review});p.页面=['guild-host-summary.html'];return p;}),script));
console.log(await refineContracts('guild',()=>undefined));await assertGeneratorPreflightCurrent(process.cwd(),check);
