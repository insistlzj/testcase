import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/admin',script=base+'/author-host-daily-events.mjs',folder=d+'/test-data/host-daily-events';
const file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw),proof=(line,证明内容)=>({路径:file,SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
assert(lines[20744].includes('有效连麦'));assert(lines[2026].includes('连接有效'));assert(lines[16469].includes('独立记录'));assert(lines[15867].includes('不区分举报'));
const check=await runGeneratorPreflight(process.cwd()),rows=[];
const add=(rule,description,point,pre,metric,count,{day='D',method='cohost'}={})=>rows.push({rule,description,point,pre,metric,count,day,method,result:`${metric}=当日符合本条口径的${metric==='违规主播人数'?'主播':'场次'}ID去重数=${count}${metric==='违规主播人数'?'人':'场'}`});
const pair='H1、H2为不同的正常主播，各自在普通房持续直播，实际场次L1、L2不同；两者无拉黑或其他连麦，已通过正常邀请和接受建立有效连接，实际主播ID、场次ID及双方在播且连接有效的起止时间已独立记录';
add('BR-4CFA4775E165F2','验证一组双方连麦分别计入两条直播场次','连麦统计的场次对象',[pair,'本条连麦及两场直播均完整位于D日，D日无其他连麦'],'连麦场次',2);
add('BR-648B717553FBE4','验证同一组直播反复连麦不重复计场次','同场多次连线去重',[pair,'双方在D日正常结束一次连麦后，保持原L1、L2继续直播，再正常邀请接受建立第二次有效连接；两次连接均完整位于D日，实际记录已保存，无其他连麦'],'连麦场次',2);
for(const day of ['D','D+1'])add('BR-17A48A47C22E82',`验证仅前日连麦的跨日直播在${day}的场次归属`,'连麦与直播日期分离',[pair,'L1、L2均从D日23:00持续至D+1日01:00；有效连麦仅发生在D日23:10至23:20，正常断开后两场继续直播，次日没有连麦；实际区间独立记录，无其他连麦'],'连麦场次',day==='D'?2:0,{day});
for(const day of ['D','D+1'])add('BR-595AB77E046E53',`验证跨零点有效连接计入${day}的双方场次`,'连麦跨日逐日归属',[pair,'L1、L2均从D日23:00持续至D+1日01:00；有效连接区间为D日23:50至D+1日00:10，两天都有正的有效连接时长；实际区间独立记录，无其他连麦'],'连麦场次',2,{day});
add('BR-4CFA4775E165F2','验证只发邀请但未连接不增加连麦统计','待处理邀请与有效连接区分',['H1、H2在D日正常普通房直播，各自实际L1、L2已独立记录；H1仅正常发送一次邀请，H2未接受，双方从未建立连接；两场直播结束前没有其他邀请或连麦','D日无任何其他有效连麦，独立保留邀请未接受及双方未连接的准备记录'],'连麦场次',0);

const reported='所有工单均由不同普通测试账号在目标直播中通过正常举报提交，实际工单ID、被举报主播ID、场次ID、提交时间均从提交及后台正常记录独立匹配；要计入的工单已由用户在举报时选择当前启用违规类型，后台在对应工单详情选择警告并填写原因后确认，已在主播违规记录中独立核对已确认且未作废，不用统计报表自身作预期来源';
add('BR-DB79D298C8C9F3','验证同日多条已确认记录按违规主播去重','违规人数按账号计数',[reported,'D日有且仅有已确认R1、R2对应H1的L1、L2，已确认R3对应H2的L3；另有H3的R4保持待处理且从未形成确认违规，所有提交均在D日；D日无其他违规'],'违规主播人数',2,{method:'report'});
add('BR-4CAAF4912DA5D4','验证同场多工单只计一条违规场次','违规场次按场次标识去重',[reported,'D日已确认的R1、R2均关联同一实际L1，R3关联不同实际L2；另有L3的R4仍待处理且未形成确认违规；所有提交均在D日，D日无其他违规'],'违规场次',2,{method:'report'});
const late=[reported,'H1仅有一场L从D日23:00持续至D+1日01:00；仅有R于D日23:30提交，D+1日00:20正常警告确认；D、D+1两天无其他违规；实际提交、确认和场次区间均独立记录，查询在确认后进行'];
add('BR-23767C08F029B4','验证次日确认的用户举报回填提交日人数','举报提交日的违规人数',late,'违规主播人数',1,{method:'report'});
add('BR-F3CFC16EBC6BE3','验证跨日直播不在确认日自动增加违规人数','跨日直播的违规人数排重',late,'违规主播人数',0,{day:'D+1',method:'report'});
add('BR-2241CC4B1E825F','验证次日确认的直播举报回填提交日场次','举报提交日的违规场次',late,'违规场次',1,{method:'report'});
add('BR-6BC3174266300F','验证仅前日举报不在跨日直播次日重复计场','跨日直播的违规场次排重',late,'违规场次',0,{day:'D+1',method:'report'});
const both=[reported,'H1仅有一场L从D日23:00持续至D+1日01:00；不同普通账号分别在D日23:30、D+1日00:10正常提交独立工单R1、R2，两单均在D+1日00:30后分别警告确认；两天无其他违规，实际提交与确认时间均独立记录'];
for(const day of ['D','D+1']){
 add('BR-5FD049E5C3F617',`验证同主播两天各有确认举报时计入${day}`,'两日各有违规的人数归属',both,'违规主播人数',1,{day,method:'report'});
 add('BR-4CAAF4912DA5D4',`验证同场两天各有确认举报时计入${day}`,'两日各有违规的场次归属',both,'违规场次',1,{day,method:'report'});
}
add('BR-C8A700733DD5CB','验证无直播关联的账号违规不增加违规场次','账号记录与直播场次隔离',[reported.replace('所有工单均由不同普通测试账号在目标直播中通过正常举报提交','本条直播工单R1由普通测试账号在目标直播中正常举报，账号工单R2由另一普通账号在H2公开主页正常举报'),'D日仅R1为关联L1的已确认直播举报；另有对正常主播H2公开账号提交的账号举报R2，提交于D日并经正常封禁账号确认，R2未关联任何直播场次；实际对象、记录及无场次关联均已从正常账号举报详情独立核对，无其他违规'],'违规场次',1,{method:'report'});
assert.equal(rows.length,18);assert.equal(rows.filter(r=>r.method==='cohost').length,7);assert.equal(new Set(['L1','L1','L2']).size,2);assert.equal(new Set(['H1','H1','H2']).size,2);
const fixture=folder+'/dataset-template.json',readme=folder+'/README.md';await fs.mkdir(folder,{recursive:true});
const dataset={性质:'虚构测试数据设计，全部未执行；每组在独立环境日期准备，不将所有组混入同一天',实际业务时区:null,实际日期D:null,场景:rows.map((r,i)=>({数据标识:`HOST-EVENT-${String(i+1).padStart(2,'0')}`,场景:r.description,查询日:r.day,准备要求:r.pre,独立预期:r.result,实际账号与场次映射:[],实际连麦区间:[],实际工单映射:[],实际提交与确认时间:[],实际准备记录:[],实际结果:null,测试结果:'未测'}))};
const instructions='# 主播每日连麦和违规统计准备\n\n这18组为独立测试数据设计，尚未创建连麦、举报或处置记录。每组独立准备，先记录环境业务时区和实际自然日D。不要更改生产时间、直接写数据库或把报表当前值作为期望。\n\n连麦使用两名正常主播的普通房，通过正常邀请和接受建立连接。双方同时在播且连接有效才作为有效区间；分别记录两个实际直播场次ID，不能把一组双方连麦当成一个直播场次。仅邀请未接受不计有效连接。跨日只取本业务日实际有效区间。\n\n举报由正常测试账号在直播中提交，通过实际对象、提交记录和后台工单匹配。违规确认通过正常警告及处置原因完成，并独立核对主播违规记录。两张工单分别审结；警告不中断直播。跨日测试按实际自然日运行，确认后再查询提交日及次日。账号举报无关联场次的排除组独立运行。\n\n本批不设计机审告警注入、未给出入口的作废操作或“不处置等于不成立”。这些来源分支仍待后续复核。本批统计查询只观察一个指标、一天，不声称整页或所有来源已覆盖。模板内实际ID、时间及结果均留空，执行时填副本，不覆盖本轮基线。\n';
for(const [p,content]of [[fixture,JSON.stringify(dataset,null,2)+'\n'],[readme,instructions]]){try{assert.equal(await fs.readFile(p,'utf8'),content,'不覆盖不同数据或实际执行记录');}catch(error){if(error.code!=='ENOENT')throw error;await fs.writeFile(p,content);}}
const review='只按当前MainBasis的逐日去重及归日规则设计正常可准备场景：有效连麦由双方在播且连接有效证明，每组连接绑定双方两个实际场次ID，不把人数、连接次数和场次数混用。违规统计从正常用户举报、分别审结并警告确认得到独立记录，排除待处理，按提交日回填而不是审核日。跨日直播本身不制造次日违规，有两日各自记录才两日分别计。各组独立准备，无实际业务执行；未设计的作废、机审和人工巡查时间来源继续保留缺口，不以本批样例代替整页语义覆盖。';
console.log(await publishSourceContracts(d,(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{
 const p=currentDesign(r,index.页面['admin-host-statistics.html'],{description:row.description,point:row.point,pre:['平台管理员已登录并具有主播活跃汇总查询权限',...row.pre],steps:['进入报表中心','点击主播活跃汇总（每日）',`选择查询起始日期为${row.day}`,`选择查询结束日期为${row.day}`,'点击查询',`查看${row.day}明细的${row.metric}`],result:row.result,data:[`D为按环境业务时区记录的实际自然日；本条准备见${readme}及${fixture}中“${row.description}”；每组独立准备，查询期间无额外业务变化，实际记录未填入`],role:'平台管理员',priority:'P2',priorityReason:'逐日汇总应按实际场次、有效事件和来源时间归属，不能重复或跨日污染',type:'逻辑校验',proof:[proof(2027,'双方在播且连接有效为连麦中'),proof(10110,'仅普通房固定两位主播'),proof(10352,'正常接受后建立连麦'),proof(20745,'有效连麦按场次逐日去重'),proof(20749,'违规主播去重及举报提交日归属'),proof(20753,'违规场次归日及无直播账号记录排除'),proof(16470,'各工单独立审结'),proof(15868,'确认处置写入主播违规记录'),proof(20757,'查询更新每日明细')],review});p.页面=['admin-host-statistics.html'];p.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(JSON.stringify(dataset,null,2)+'\n')),位置:row.description,用途:'本条虚构数据设计与空执行记录，禁止定义业务规则'}];selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;
}),script));
console.log(await refineContracts('admin',()=>undefined));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const p of [fixture,readme])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'本轮逐日连麦及违规正常准备设计，全部未测',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
await assertGeneratorPreflightCurrent(process.cwd(),check);
