import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/user',script=b+'/author-host-application-progress.mjs',folder=d+'/test-data/host-application-progress',fixture=folder+'/dataset-template.json',readme=folder+'/README.md',page='host-center-pending.html';
const x=JSON.parse(await fs.readFile(d+'/source-rule-extraction.json')),index=JSON.parse(await fs.readFile(d+'/mainbasis-page-index.json')),rule=id=>{const r=x.规则.find(r=>r.规则标识===id);assert(r?.页面.includes(page));return r;};
const source=rule('BR-BD5D9AC6CE279F').来源[0],bytes=await fs.readFile(source.路径),lines=bytes.toString().split(/\r?\n/);assert.equal(fingerprint(bytes),source.SHA256);
const evidence=n=>{assert(lines[n-1]&&!lines[n-1].startsWith('来源：'));return {路径:source.路径,SHA256:source.SHA256,位置:`MainBasis统一需求文档.md:${n}`,原文:lines[n-1].replace(/^\[当前批注原文\] /u,'')};};
assert(lines[3902].includes('用户无主播身份'));assert(lines[12826].includes('驳回 ->'));assert(lines[15738].includes('审核结果'));assert(lines[16783].includes('停用时'));
const entry=[evidence(3903),evidence(985)],external=[evidence(2879),evidence(12827),evidence(15739),evidence(15751),evidence(15767),evidence(16784)];
const rootPath=b+'/reviewed-state-transitions.json',rootBefore=JSON.parse(await fs.readFile(rootPath)),passed=rootBefore.状态转换.find(s=>s.状态转换标识==='ST-DE59FA1E9DCFBA3F');assert(passed&&passed.共同业务对象==='入会申请A1'&&passed.观察端.includes('用户App'));
const core=s=>Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,structuredClone(s[k])]));
const submitted={共同业务对象:'入会申请A1',来源状态:'未提交',触发动作:'用户正常提交入会申请',执行角色:'用户',操作端:'用户App',目标状态:'待公会审核',观察端:['用户App']};
const states={guild:submitted,platform:core(passed),guildRejected:{...submitted,来源状态:'待公会审核',触发动作:'公会长确认驳回入会申请',执行角色:'公会长',操作端:'公会App',目标状态:'已驳回'},platformRejected:{...submitted,来源状态:'平台审核中',触发动作:'平台管理员确认驳回主播认证申请',执行角色:'平台管理员',操作端:'管理后台',目标状态:'已驳回'},guildInvalid:{...submitted,来源状态:'待公会审核',触发动作:'平台管理员停用申请公会',执行角色:'平台管理员',操作端:'管理后台',目标状态:'已失效'},platformInvalid:{...submitted,来源状态:'平台审核中',触发动作:'平台管理员停用申请公会',执行角色:'平台管理员',操作端:'管理后台',目标状态:'已失效'}};
assert.equal('ST-'+fingerprint(states.platform).slice(0,16).toUpperCase(),passed.状态转换标识,'复用转换不改变身份或稳定标识');
const basic='执行用户U1账号正常、已登录并选择中文，当前没有主播身份；独立记录其实际用户ID，观察中不切换账号';
const application='U1已通过正常公会选择及完整资料提交创建申请A1，已独立保留实际申请单ID、提交资料及成功时间；A1是本例当前展示的申请，之后未重申或创建新单，没有其他审核、入会或身份变化；申请A1是数据别名，不是管理员账号';
const group={
 initial:[basic,'U1自正常注册至本次观察尚未提交过任何主播或入会申请，不通过清理状态、删除记录或注入界面构造未提交'],
 guild:[basic,application,'A1申请公会G1当前启用，已记录其真实ID和名称；A1正常提交后仍待公会初审，配合公会长与平台管理员均尚未审核'],
 platform:[basic,application,'公会长已在自己的公会App正常确认初审通过A1，独立保存通过记录及实际时间TG；G1持续启用，A1自动进入平台审核，U1未再次提交，平台尚未终审'],
 guildRejected:[basic,application,'公会长已在自己的公会App正常驳回A1并填写理由“初审核对驳回”，独立保存该理由及实际驳回时间TR；G1仍启用，平台未审核，U1未重新申请'],
 platformRejected:[basic,application,'公会长已正常初审通过A1并独立保存时间TG；平台管理员已在自己的后台对A1正常选择驳回并填写必填原因，独立保存终审驳回成功记录及时间TR；G1仍启用，U1未重新申请'],
 guildInvalid:[basic,application,'A1在待公会初审时，平台管理员在自己的后台正常停用G1，已独立保存成功停用及A1实际失效记录和时间TI；停用前公会和平台均未审核A1，之后未恢复G1或创建新申请'],
 platformInvalid:[basic,application,'公会长已正常确认A1初审通过并保留时间TG；A1仍待平台终审时，平台管理员在自己的后台正常停用G1，独立保留成功停用及A1实际失效记录和时间TI；终审未先行通过或驳回，之后未恢复G1或创建新申请']
};
const open=['从我的页面点击主播中心','查看当前申请成为主播的步骤页'];
const rows=[];const add=(rid,g,description,point,steps,result)=>rows.push({rule:rid,group:g,description,point,pre:group[g],steps:[...open,...steps],result,state:states[g]});
add('BR-BD5D9AC6CE279F','initial','验证未申请时按业务顺序展示成为主播流程','申请流程的步骤顺序',['查看全部申请步骤的先后顺序'],'步骤顺序为申请加入、公会审核、平台审核、成为主播');
add('BR-C2A322624F98DD','initial','验证未提交申请时提供加入入口','未提交状态的操作',['查看申请加入步骤的可执行操作'],'申请加入步骤显示去加入');
add('BR-AE67AFA227BAE5','initial','验证未申请用户从步骤页选择公会','去加入的页面去向',['点击去加入','查看当前页面'],'当前页面为公会选择页');
add('BR-FF5D348CA0E9D1','guild','验证公会初审中显示本次申请公会','初审期间的申请公会',['查看公会审核节点的公会名称'],'公会名称对应独立记录的A1申请公会G1');
add('BR-5911CBE47BC7CE','guild','验证公会初审未处理时不显示审核时间','初审审核中的时间',['查看公会审核节点下方的审核时间'],'公会审核节点不显示审核时间');
add('BR-5911CBE47BC7CE','guild','验证公会初审中平台未开始节点没有审核时间','终审未开始的时间',['查看平台审核节点下方的审核时间'],'平台审核节点不显示审核时间');
add('BR-908F4D44B47140','guild','验证公会审核中尚未进入直播权限申请','初审期间的直播权限申请状态',['查看直播权限申请进度'],'直播权限申请仍未开始');
add('BR-902C106C0618D0','guild','验证从初审进度查看当前公会申请','初审审核中的记录入口',['点击公会审核节点的审核中','查看当前公会申请记录'],'当前查看的是U1申请G1的A1公会申请记录');
add('BR-BB454355581D43','guild','验证在当前步骤展开已提交的申请资料','申请资料展开',['检查当前步骤的申请资料；若已展开先点击申请资料收起','点击申请资料','查看当前步骤内的申请资料区域'],'当前步骤内已展开A1的申请资料');
add('BR-BB454355581D43','guild','验证再次点击申请资料收起当前内容','申请资料收起',['检查当前步骤的申请资料；若未展开先点击申请资料展开','点击申请资料','查看当前步骤内的申请资料区域'],'当前步骤内已收起A1的申请资料');
add('BR-FF5D348CA0E9D1','platform','验证平台终审中仍显示本次申请公会','终审期间的申请公会',['查看平台审核期间的公会名称'],'公会名称对应独立记录的A1申请公会G1');
add('BR-0B01CB0DCDDD20','platform','验证进入终审后保留公会通过状态','终审期间的初审状态',['查看公会审核节点的状态'],'公会审核节点为已通过');
add('BR-D735B963780890','platform','验证初审正常通过后自动进入平台审核','初审通过后的终审状态',['查看平台审核节点的状态'],'平台审核节点为审核中');
add('BR-306D9CB1F7B69D','platform','验证初审通过后显示实际审核时间','初审通过的时间',['查看公会审核节点下方的通过时间'],'公会通过时间对应独立记录TG');
add('BR-5911CBE47BC7CE','platform','验证终审未处理时不显示审核时间','终审审核中的时间',['查看平台审核节点下方的审核时间'],'平台审核节点不显示审核时间');
add('BR-0B01CB0DCDDD20','platform','验证平台终审中不能重复提交当前申请','终审期间的重复提交限制',['检查当前申请步骤页是否提供可执行的再次提交操作'],'当前申请步骤页不提供可执行的重复提交操作');
add('BR-0B01CB0DCDDD20','platform','验证平台终审中尚不能从步骤页开播','终审期间的开播限制',['检查当前申请步骤页是否提供可执行的开始直播操作'],'当前申请步骤页不提供可执行的开始直播操作');
add('BR-076D83982DC4D1','guildRejected','验证初审驳回后显示该次处理状态','公会驳回状态',['查看公会审核节点的结果'],'公会审核节点为已驳回');
add('BR-076D83982DC4D1','guildRejected','验证初审驳回理由来自本次正常处理','公会驳回原因',['查看公会审核节点的驳回原因'],'驳回原因为初审核对驳回');
add('BR-306D9CB1F7B69D','guildRejected','验证初审驳回后保留实际处理时间','公会驳回时间',['查看公会审核节点下方的驳回时间'],'公会驳回时间对应独立记录TR');
add('BR-7F2852601A495B','guildRejected','验证初审驳回后提供新申请入口','公会驳回后的重新申请',['查看当前申请可执行操作'],'当前申请显示重新申请');
add('BR-AE67AFA227BAE5','guildRejected','验证初审驳回后重新选择公会','公会驳回后的选择页',['点击重新申请','查看当前页面'],'当前页面为公会选择页');
add('BR-0488A9D557A726','guildRejected','验证初审驳回后不开始平台审核','公会驳回后的终审进度',['查看平台审核节点的状态'],'平台审核节点仍未开始');
add('BR-A876AD5430722B','platformRejected','验证终审驳回后显示该次处理状态','平台驳回状态',['查看平台审核节点的结果'],'平台审核节点为已驳回');
add('BR-306D9CB1F7B69D','platformRejected','验证终审驳回后显示实际处理时间','平台驳回时间',['查看平台审核节点下方的驳回时间'],'平台驳回时间对应独立记录TR');
add('BR-7F2852601A495B','platformRejected','验证终审驳回后提供新申请入口','平台驳回后的重新申请',['查看当前申请可执行操作'],'当前申请显示重新申请');
add('BR-AE67AFA227BAE5','platformRejected','验证终审驳回后重新选择公会','平台驳回后的选择页',['点击重新申请','查看当前页面'],'当前页面为公会选择页');
add('BR-C1CC815A087432','platformRejected','验证终审驳回后仍保留原公会通过记录','终审驳回后的初审状态',['查看旧单A1公会审核节点的结果'],'旧单A1的公会审核节点仍为已通过');
add('BR-C1CC815A087432','platformRejected','验证终审驳回后仍保留原初审通过时间','终审驳回后的初审时间',['查看旧单A1公会审核节点的通过时间'],'旧单A1公会通过时间仍对应独立记录TG');
for(const [g,label,node]of[['guildInvalid','初审','公会审核'],['platformInvalid','终审','平台审核']]){
 add('BR-8C2CD8FCC95E6F',g,`验证${label}待审时公会停用使本次申请失效`,`${label}停用的申请状态`,[`查看${node}节点的结果`],`${node}节点为已失效`);
 add('BR-54064B8627F4E1',g,`验证${label}待审公会停用后在对应节点说明原因`,`${label}停用的失效原因`,[`查看${node}节点的失效提示`],`${node}节点提示申请公会已停用`);
 add('BR-54064B8627F4E1',g,`验证${label}待审公会停用后显示实际失效时间`,`${label}停用的失效时间`,[`查看${node}节点下方的失效时间`],`${node}节点失效时间对应独立记录TI`);
 add('BR-AE67AFA227BAE5',g,`验证${label}申请失效后提供重新申请入口`,`${label}失效后的重新申请`,['查看当前申请可执行操作'],'当前申请显示重新申请');
 add('BR-AE67AFA227BAE5',g,`验证${label}申请失效后可重新选择公会`,`${label}失效后的选择页`,['点击重新申请','查看当前页面'],'当前页面为公会选择页');
}
assert.equal(rows.length,39);
const criticalPoints=new Set(['初审期间的直播权限申请状态','终审期间的初审状态','初审通过后的终审状态','终审期间的重复提交限制','终审期间的开播限制','公会驳回状态','公会驳回后的终审进度','平台驳回状态','终审驳回后的初审状态','初审停用的申请状态','终审停用的申请状态']);
for(const q of rows){q.priority=criticalPoints.has(q.point)?'P1':'P2';q.priorityReason=q.priority==='P1'?'本条核对入会审核的关键状态、阶段连续性或操作拦截':'本条核对当前申请的资料、时间、提示或正常入口，不独立证明审核门禁';}
const check=await runGeneratorPreflight(process.cwd()),review='逐条按当前申请步骤页和正常入会流程区分未提交、公会初审、平台终审、初审驳回、终审驳回及两阶段公会停用失效。执行者为无主播身份的用户U1，公会长及平台管理员只在自己的正常端完成外部准备；不能把原型页面元数据的主播角色当成已认证事实。每条绑定独立实际申请A1和真实审核/停用记录，未通过开发状态参数或改时间构造状态。沿用既有入会申请对象和初审通过转换，其他转换仅增加有当前正式证据的用户结果观察，不声称别端已测试。查看、展开、收起及进入公会选择页都按单一结果拆分，进入选择页不代表已生成新申请。通过成为主播后的历史步骤入口尚未证明，独立关闭或重复处理也不由本批推定。';
const data={性质:'本轮申请成为主播的正常审核准备数据，全部未执行',状态组:Object.entries(group).map(([key,pre])=>({数据组:key,准备:pre,实际申请用户:null,实际公会:null,实际申请单ID:null,实际正常提交资料:[],实际提交记录:[],实际初审记录:[],实际终审记录:[],实际停用及失效记录:[],实际审核时间:null,实际结果:null,测试结果:'未测'})),场景:rows.map((q,i)=>({数据标识:`HOST-APPLICATION-${String(i+1).padStart(2,'0')}`,数据组:q.group,场景:q.description,独立预期:q.result,实际结果:null,测试结果:'未测'}))};
await fs.mkdir(folder,{recursive:true});const instructions='# 申请成为主播的进度数据\n\n39个场景按七组正常状态独立执行。执行人U1为无主播身份的普通用户，正常中文登录后从我的→主播中心进入申请页。不是已经成为主播的H1。A1仅代表本条入会申请单，执行前从正常成功提交及审核记录填入真实申请单ID，不与管理员账号混用。使用当前展示的这笔申请，期间不创建新单或切换账号。\n\n未提交组自正常注册后从未提交过申请。初审组通过正常公会选择及完整有效资料提交，G1启用，双方均尚未审核。终审中组由有权公会长在自己的公会App正常确认通过初审，保留记录和实际时间TG，不要求U1再提交；平台尚未终审。初审驳回组由公会长正常驳回并填写短理由初审核对驳回；终审驳回组先正常初审通过，再由平台管理员正常驳回并填写必填原因，保留实际TR。\n\n两个失效组分别从待公会初审和待平台终审准备，再由平台管理员正常停用申请公会G1；独立保存成功停用与A1实际失效记录及TI，排除先通过/驳回的竞态，不用停用公会长账号代替停用公会。初审通过、平台驳回、停用记录均由各端配合人员正常保存，U1只查看，不伪装执行别端审核。各组均无新申请、恢复公会或其他处理。时间对应同一正常记录，不规定额外格式、同步秒数或修改时钟。\n\n初审的申请资料展开/收起使用可见的正常入口，并先核对当前展开状态；不假定初始必然收起。重新申请这里只验证进入公会选择页，不把导航当成新单成功或旧单重审。终审的重复提交及开播限制只观察当前步骤页可执行入口，不声称接口或旧页面重验已执行。平台通过后普通主播中心入口会改变，当前未证明如何再查看完成后的步骤，本批不补造入口。\n\n真实身份证明、电话、账号、公会、申请单号、审核及失效时间和执行结果全部留空；正常执行时填写独立副本，不能把示例、Mock或开发页面状态参数作为业务准备。全部未测，没有真实注册、提交、审核、停用或开播。\n';
for(const[p,v]of[[fixture,JSON.stringify(data,null,2)+'\n'],[readme,instructions]]){try{assert.equal(await fs.readFile(p,'utf8'),v,'不覆盖不同准备或执行记录');}catch(e){if(e.code!=='ENOENT')throw e;await fs.writeFile(p,v);}}
const made=[];console.log(await publishSourceContracts(d,r=>rows.filter(q=>q.rule===r.规则标识).map(q=>{const p=currentDesign(r,index.页面[page],{description:q.description,point:q.point,pre:q.pre,steps:q.steps,result:q.result,data:[`正常准备见${readme}，独立七组记录及单条结果见${fixture}中的“${q.description}”`],role:'用户',priority:q.priority,priorityReason:q.priorityReason,type:q.state?'业务流程':'功能需求',state:q.state,proof:[...r.来源,...entry,...(q.state?external:[])],review});p.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(JSON.stringify(data,null,2)+'\n')),位置:q.description,用途:'本条独立正常申请准备与空执行记录，禁止定义业务规则'}];if(q.state)Object.assign(p,{状态转换标识:'ST-'+fingerprint(q.state).slice(0,16).toUpperCase(),投影类型:'结果观察',投影依据:{结果观察端:['用户App']}});selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);made.push(p);return p;}),script));console.log(await refineContracts('user',()=>undefined));
const root=JSON.parse(await fs.readFile(rootPath));for(const p of made.filter(p=>p.状态转换)){const st=root.状态转换.find(s=>s.状态转换标识===p.状态转换标识);assert(st);for(const e of p.入口证据)if(!st.证据.some(x=>fingerprint(x)===fingerprint(e)))st.证据.push(e);}await fs.writeFile(rootPath,JSON.stringify(root,null,2)+'\n');
for(const end of['user','guild','admin']){const dir=b+'/'+end,sp=dir+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=root.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=dir+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(end==='user')for(const p of[fixture,readme])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'本轮主播申请正常准备数据，未执行业务',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({新增场景:39,数据状态组:7,当前执行角色:'用户',实际业务已执行:false});
