import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {calculationSpecIssues} from '../../scripts/calculation.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/admin',script=base+'/author-host-daily-statistics.mjs',folder=d+'/test-data/host-daily-statistics';
const raw=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md'),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw);
const proof=(line,证明内容)=>({路径:'liveshow-proto/MainBasis/统一需求文档.md',SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
assert(lines[20736].includes('3 小时'));
const check=await runGeneratorPreflight(process.cwd()),v=变量=>({变量}),op=(运算,...参数)=>({运算,参数});
const calc=(公式,变量,表达式,最终值,结果单位,数据范围)=>({公式,变量:变量.map(([名称,数值,业务含义,单位=结果单位])=>({名称,数值,业务含义,单位})),表达式,最终值,结果单位,数据范围,证据:[0]});
const rows=[],add=(rule,description,point,pre,result,{day='D',calculation=null,data=[]}={})=>rows.push({rule,description,point,pre,result,day,calculation,data});
add('BR-FAF9F81661D648','验证新增主播按认证通过日对账号去重','认证事件按日去重',['D日平台认证通过事件仅涉及H1、H2两名不同主播；H1经正常退会后重新入会及平台认证，在D日有两次通过事件；H3只在前一业务自然日通过，D日没有通过事件；所有实际账号ID及通过时间已独立记录'],'新增主播为2人');
add('BR-04E87269EC8607','验证同一主播多场直播不重复增加当日人数','开播主播按账号去重',['D日仅H1、H2有实际直播时长；H1正常结束并重开形成两场，H2一场；第三名具备资格的H3当日没有开播，实际主播和场次ID已独立记录'],'开播人数为2人');
add('BR-162251BC45EE9C','验证同一主播重开直播分别计入场次','场次标识去重',['D日实际开播并结束的场次仅有H1的L1、L2及H2的L3；三个实际场次ID均不同；各场都完全位于D日且有正直播时长，已独立记录，无其他场次'],'开播场次为3场');
for(const day of ['D','D+1']){
 const shared=['只有主播H1一场实际L跨业务日，D日23:00开播，D+1日01:00结束；两天均有实际直播时长，无其他主播或场次开播，实际账号ID、场次ID及业务时区起止时间已独立记录'];
 add('BR-DF8D137BEA8F7C',`验证跨日主播在${day}按当天活动计入`,'跨日主播逐日归属',shared,'开播人数为1人',{day});
 add('BR-D79F7F15FBF6A7',`验证同一跨日场次计入${day}日明细`,'跨日场次逐日归属',shared,'开播场次为1场',{day});
}
for(const count of [1,2])add('BR-8A54110033F720',`验证${count}人开播占三名有效主播的整数比例`,'开播率整数舍入',[`本条暂以D日有效主播3人、开播${count}人为公式设计数据；有效主播分母资格及独立取数来源尚需复核，不以开播许可组合推断`],`开播率=${count===1?33:67}%`,{calculation:calc('当日开播人数 / 当日有效主播人数 × 100，四舍五入至整数',[['active',count,'当日实际开播人数','人'],['eligible',3,'当日有效主播总数','人'],['percent',100,'百分数换算系数','倍'],['places',0,'保留小数位数','位']],op('round',op('*',op('/',v('active'),v('eligible')),v('percent')),v('places')),count===1?33:67,'%','只计算D日，不将多个每日比率相加'),data:['公式百分数换算使用100倍系数，按来源四舍五入保留0位小数']});
add('BR-BC29BED832864F','验证没有有效主播时开播率为零','开播率零分母',['专用测试环境在D日尚无任何已获认证的主播或主播身份，也无实际直播时长及场次；已独立确认空身份集合'],'开播率为0%');
for(const minutes of [179,180,181])add('BR-F069E03152EC8A',`验证主播当日累计${minutes}分钟的有效天资格`,'三小时达标边界',[`D日仅H1有直播，只有一场已结束且完整位于D日，独立记录的有效直播时长为${minutes}分钟；该日没有其他场次`],`有效天达标人数为${minutes<180?0:1}人`);
add('BR-F069E03152EC8A','验证同日两场时长合计满足有效天','同日跨场累计',['D日仅H1有直播；正常结束的L1与L2完全位于D日，各有90分钟实际直播时长，两场均已独立记录；没有其他场次'],'有效天达标人数为1人');
for(const day of ['D','D+1'])add('BR-FB25E5A14D075F',`验证四小时跨日直播不整段计入${day}`,'有效天按业务日拆分',['仅H1有一场跨日L，D日22:00开播、D+1日02:00结束；独立起止记录表明两天各有120分钟直播，无其他场次，两天均不足3小时'],'有效天达标人数为0人',{day});
add('BR-C3218082DD7E5D','验证三个场次按时长取中间值','奇数场次的时长中位数',['D日恰有三场已结束且完全位于当日的场次，独立记录实际时长分别30分钟、10分钟、20分钟；没有其他场次'],'开播时长中位数=20分钟',{calculation:calc('三项时长升序为10、20、30分钟，中间项为20分钟',[['middle',20,'升序后的中间场次时长','分钟']],v('middle'),20,'分钟','D日三条真实场次，不能依照未排序的记录行位置取中间项')});
add('BR-80385DF5B5929E','验证偶数场次取中间两项时长平均','偶数场次的时长中位数',['D日恰有四场已结束且完全位于当日的场次，独立记录时长为40分钟、5分钟、30分钟、10分钟；没有其他场次'],'开播时长中位数=20分钟',{calculation:calc('升序5、10、30、40分钟，中间两项(10+30)/2',[['lower',10,'中间较短一项时长','分钟'],['upper',30,'中间较长一项时长','分钟'],['items',2,'参与平均的中间项个数','项']],op('/',op('+',v('lower'),v('upper')),v('items')),20,'分钟','D日四场的中间两项时长'),data:['参与平均的中间场次共2项']});
for(const [day,a,b,result]of [['D',10,40,25],['D+1',20,40,30]])add('BR-80385DF5B5929E',`验证${day}中位数使用跨日场次当日部分`,'中位数的跨日时长归属',['跨日场次L在D日23:20开播、D+1日00:20结束，独立起止记录确认D日40分钟、D+1日20分钟；D日另有一场10分钟，D+1日另有一场40分钟，各自完全位于当天；没有其他场次'],`开播时长中位数=${result}分钟`,{day,calculation:calc('当日两场各自当天的时长之和 / 2',[['a',a,'当天较短场次时长','分钟'],['b',b,'当天较长场次时长','分钟'],['items',2,'当天场次项数','项']],op('/',op('+',v('a'),v('b')),v('items')),result,'分钟',`${day}当日片段，不重复使用跨日场次全程60分钟`),data:['当日参与平均场次为2项']});
assert.equal(rows.length,20);
for(const row of rows)if(row.calculation)assert.deepEqual(calculationSpecIssues(row.calculation),[]);
await fs.mkdir(folder,{recursive:true});
const dataset={性质:'虚构的测试数据设计，全部未执行；D是执行时独立记录的业务自然日，不是强制历史日期',实际业务时区:null,实际日期D:null,场景:rows.map((r,i)=>({数据标识:`HOST-DAY-${String(i+1).padStart(2,'0')}`,场景:r.description,设计状态:r.rule==='BR-8A54110033F720'?'生成待复核：分母资格及独立取数方法':'已设计待质量检查',查询日:r.day,原始数据设计:r.pre,补充计算数据:r.data,独立预期:r.result,计算:r.calculation,实际账号与场次映射:[],实际准备记录:[],实际结果:null,测试结果:'未测'}))};
const fixture=folder+'/dataset-template.json';try{assert.deepEqual(JSON.parse(await fs.readFile(fixture)),dataset,'不覆盖已有不同的数据或执行记录');}catch(e){if(e.code!=='ENOENT')throw e;await fs.writeFile(fixture,JSON.stringify(dataset,null,2)+'\n');}
const readme=folder+'/README.md',instructions='# 主播每日统计准备\n\n这是20组虚构数据设计，其中两组非零开播率因分母资格及独立取数方法尚待来源复核，只保留候选；其余18组继续质量检查，未创建账号、直播或认证记录。各场景独立准备，不能把20组数据同时混入同一查询日。\n\n使用获授权的专用测试环境，先独立确认业务时区和自然日D；按正常入会、审核、开播及结束流程准备，并记录实际账号ID、场次ID和服务端起止时间。实际时长以独立记录为准；不要用计时器读数或报表自身回抄值伪造精确预期。无法按本组精确准备时先记准备未完成，不将模板值当实际结果，也不直接改生产时间或篡改记录。\n\n跨日场次按业务日零点拆分；每条查询只核对本条字段。三小时边界按实际累计时长核对，中位数先升序，偶数取中间两项平均；开播率按当日人数计算并四舍五入。计算参数不表示新增业务配置。\n\n数据文件的实际日期、账号映射、准备记录及实际结果均留空，执行后再填副本。不得覆盖本轮输入基线。\n';
try{assert.equal(await fs.readFile(readme,'utf8'),instructions,'不覆盖不同准备说明');}catch(e){if(e.code!=='ENOENT')throw e;await fs.writeFile(readme,instructions);}
const review='仅按当前主播每日统计已确认公式和日期归属设计，D及D+1使用执行时实际业务日；场次、身份和通过时间须通过正常流程准备并独立记录，不伪造过去事件。每组最小数据独立运行，避免同平台其他数据混入。单条只观察一个指标及一天，跨日各天分开，原始场次仍为同一ID。三小时按当天累计而非单场达标；时长中位数由当日片段排序后复算，开播率按当日分母及整数舍入。没有增加未知有效主播资格、采样刷新容差或报表分成规则；未将模板生成或计算复算当作实际业务执行。连麦、违规及导出结果仍需独立设计，本批不冒充整页完整覆盖。';
console.log(await publishSourceContracts(d,(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{
 const p=currentDesign(r,index.页面['admin-host-statistics.html'],{description:row.description,point:row.point,pre:['平台管理员已登录并具有主播活跃汇总查询权限',...row.pre],steps:['进入报表中心','点击主播活跃汇总（每日）',`选择查询起始日期为${row.day}`,`选择查询结束日期为${row.day}`,'点击查询',`查看${row.day}明细的${row.result.split(/[=为]/u)[0]}`],result:row.result,data:['D为执行时按环境业务时区独立记录的实际自然日，D+1为次日；各组独立准备，观察期间无影响本条统计的新活动',...row.data,`准备方法见${readme}；本组原始数据见${fixture}中的“${row.description}”，实际记录尚未填入`],calculation:row.calculation,role:'平台管理员',priority:'P2',priorityReason:'每日认证、开播人数和时长需按真实日期及去重口径准确统计',type:row.calculation?'逻辑校验':'功能需求',proof:[proof(20721,'每日新增主播按认证通过日去重'),proof(20725,'每日开播主播去重'),proof(20729,'跨日场次分别计入实际活动日'),proof(20733,'开播率及零分母'),proof(20737,'三小时累计与跨日拆分'),proof(20741,'当天片段中位数及偶数平均'),proof(20757,'查询更新每日明细')],review});p.页面=['admin-host-statistics.html'];if(row.rule==='BR-8A54110033F720')p.尚缺内容=['当前MainBasis给出开播率公式，但未明确有效主播分母的资格定义和独立取数方法，继续复核，不把开播许可组合推作该分母'];p.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(JSON.stringify(dataset,null,2)+'\n')),位置:row.description,用途:'本条虚构准备数据设计和独立计算预期，禁止定义业务规则'}];selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;
}),script));
console.log(await refineContracts('admin',p=>{if(!p.准备引用?.some(e=>e.路径===fixture))return;p.尚缺内容=p.尚缺内容.filter(x=>!x.includes('执行准备设计已失效'));p.数据准备复核='素材引用在源设计中补充后，按当前准备数据、动作和观察结果重新绑定；非零开播率分母缺口继续保留';return review;}));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const p of [fixture,readme])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'本轮主播逐日统计测试数据与正常准备说明，未执行业务',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
await assertGeneratorPreflightCurrent(process.cwd(),check);
