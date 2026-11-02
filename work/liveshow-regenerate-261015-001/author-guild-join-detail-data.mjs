import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/guild',script=b+'/author-guild-join-detail-data.mjs',folder=d+'/test-data/join-application-detail',fixture=folder+'/dataset-template.json',readme=folder+'/README.md';
const x=JSON.parse(await fs.readFile(d+'/source-rule-extraction.json')),index=JSON.parse(await fs.readFile(d+'/mainbasis-page-index.json'));
const r0=x.规则.find(r=>r.规则标识==='BR-58B00AC094DD17'),src=r0.来源[0],bytes=await fs.readFile(src.路径),lines=bytes.toString().split(/\r?\n/);assert.equal(fingerprint(bytes),src.SHA256);
const evidence=n=>({路径:src.路径,SHA256:src.SHA256,位置:`MainBasis统一需求文档.md:${n}`,原文:lines[n-1].replace(/^\[当前批注原文\] /u,'')});
const base='执行公会长L1已正常登录并选中有权管理的启用公会G1，具有入会申请查看权限；已独立记录实际公会ID和申请人U1实际用户ID，本条从入会申请列表按U1及原始提交记录打开目标申请A1，不用固定系统ID1001或页面Mock示例匹配';
const pending='U1已通过正常用户申请流程向G1提交本次申请A1，已独立保存本次提交材料和实际提交记录TS；公会和平台均未审核，期间不发生其他审核、账号或公会状态变化';
const guildPass='同一A1已由有权限的公会长正常确认初审通过，独立保留审核成功记录及完成时间TG；平台仍待审核，期间不重复提交或更换申请';
const approved='同一A1已正常完成公会初审及平台终审通过，独立保存两段审核成功记录及平台审核完成时间TP；U1与G1关系持续有效，已独立记录当前主播详情使用的实际主播ID，期间不退会、停用或变更关系';
const rows=[];const add=(rule,description,point,pre,steps,result,group)=>rows.push({rule,description,point,pre:[base,...pre],steps:['进入入会申请列表，按独立记录U1及A1提交时间打开目标申请详情',...steps],result,group});
for(const [label,rule] of [['本人照片','BR-0996057B4A2D5B'],['证件正面','BR-228C6A49350FDA'],['证件反面','BR-228C6A49350FDA']])add(rule,`验证申请${label}可单独打开对应材料`,`对应${label}的大图内容`,[pending,'A1通过正常上传提交三份可区分的测试材料，已保留本人照片、证件正面、证件反面的原始文件及实际上传对应关系；仅使用获准的测试材料，不以另一个申请的材料或页面占位文字作为预期'],[`点击${label}材料入口`,'查看打开的材料大图'],`大图内容对应A1提交的${label}原始文件`,'materials');
add('BR-58B00AC094DD17','验证用户提交节点显示本次真实提交时间','提交事件与节点时间对应',[pending],['查看用户提交节点时间'],'用户提交节点时间对应独立提交记录TS','submitted');
for(const outcome of ['通过','驳回']){
 const prep=outcome==='通过'?guildPass:'同一A1已由有权限公会长正常驳回，独立保存该次审核成功记录及完成时间TG；没有重新提交或更换当前申请';
 add('BR-58B00AC094DD17',`验证公会${outcome}节点使用本次完成时间`,`公会${outcome}审核时间`,[prep],['查看公会审核节点时间'],'公会审核节点时间对应独立审核完成记录TG',outcome==='通过'?'guildPassed':'guildRejected');
}
for(const outcome of ['通过','驳回']){
 const prep=outcome==='通过'?approved:'同一A1已正常公会初审通过，随后由平台正常终审驳回；已独立保存两段审核成功记录及平台审核完成时间TP，没有重新申请或再次审核';
 add('BR-58B00AC094DD17',`验证平台${outcome}节点使用本次完成时间`,`平台${outcome}审核时间`,[prep],['查看平台审核节点时间'],'平台审核节点时间对应独立审核完成记录TP',outcome==='通过'?'approved':'platformRejected');
}
for(const stage of ['公会初审','平台终审'])add('BR-C8CFC3C7199455',`验证${stage}失效旧申请保留原失效时刻`,`${stage}失效时间的事件归属`,[stage==='公会初审'?pending:guildPass,`A1处于${stage}待审核时，平台人员正常停用G1，独立保存A1实际失效事件及时间TI；随后正常恢复启用G1，L1重新登录并选中G1后查看该旧A1，保留原申请身份且不重新提交，不以恢复时间替代TI`],[`查看${stage==='公会初审'?'公会审核':'平台审核'}节点的失效时间`],`${stage==='公会初审'?'公会审核':'平台审核'}节点失效时间对应旧A1的独立失效事件TI`,stage==='公会初审'?'guildInvalid':'platformInvalid');
for(const stage of ['公会','平台'])add('BR-77E28475131B80',`验证${stage}驳回理由归属本次处理节点`,`${stage}驳回节点的理由内容`,[`A1已经${stage==='公会'?'公会正常初审驳回':'公会正常初审通过后平台正常终审驳回'}，由实际审核人员输入理由“材料信息不一致”并正常确认；独立保存本次审核记录和原始理由，期间不重新申请或修改审核记录`],[`查看${stage}审核节点的驳回理由`],`${stage}审核节点的驳回理由为材料信息不一致`,stage==='公会'?'guildRejectReason':'platformRejectReason');
add('BR-1E54FF6DD4FBAF','验证已认证申请可由主页入口进入主播详情','成为主播后的页面去向',[approved],['点击成为主播节点的查看主页','查看当前页面'],'当前页面为主播详情','approved');
add('BR-1E54FF6DD4FBAF','验证申请主页入口指向本次获批主播','申请人与目标主播身份对应',[approved],['点击成为主播节点的查看主页','查看主播详情的主播ID'],'主播详情ID为独立记录的本次申请人U1实际主播ID','approved');
assert.equal(rows.length,14);
const check=await runGeneratorPreflight(process.cwd());
const review='从当前MainBasis入会详情原文逐项设计。本端执行者仅公会长L1；用户上传、初审、终审和停用恢复为正常外部准备，保留实际申请、事件及材料独立记录。节点时间对照事件完成记录，不强设历史日期、精度、时区、接收时间或系统时钟。失效旧单必须恢复G1后再由L1进入，不让停用公会仍保持正常登录。三份材料分别核对原始文件，非颜色排版或原型占位文本；平台终审通过后仅按明确存在的查看主页进入对应主播。没有实际上传、审核、停用或登录，实际ID与结果留空。单条结果不代表整条申请生命周期覆盖。';
const data={性质:'本轮公会入会详情的正常事件和材料准备，未执行',共同条件:base,场景:rows.map((q,i)=>({数据标识:`GUILD-JOIN-DETAIL-${String(i+1).padStart(2,'0')}`,分组:q.group,场景:q.description,前置条件:q.pre,独立预期:q.result,实际L1:null,实际G1:null,实际U1:null,实际申请标识:null,实际主播ID:null,正常提交及审核记录:[],原始材料对应记录:[],独立事件时间:{TS:null,TG:null,TP:null,TI:null},实际结果:null,测试结果:'未测'}))};
const dataBytes=JSON.stringify(data,null,2)+'\n';await fs.mkdir(folder,{recursive:true});await fs.writeFile(fixture,dataBytes,{flag:'wx'});
await fs.writeFile(readme,'# 入会申请详情正常数据准备\n\n十四条均未测，公会长只执行公会端观察或导航。材料由用户正常提交且保存原始文件和对应关系；不要使用真实无授权证件，不把原型显示的材料名称当成已上传图片。当前静态原型仅能演示材料弹层，实际图片内容须在具备上传和预览的测试环境执行。\n\nTS为用户正常提交事件，TG为公会审核完成事件，TP为平台审核完成事件，TI为旧申请实际失效事件。执行时保留独立原始记录并按产品已有显示精度比对；不预设历史日期、不回填时间、不改时钟，不将停用发起时间、恢复时间或列表刷新时间冒作失效时间。\n\n初审、终审两种失效场景各自独立准备。G1停用会让公会长退出，因此必须正常恢复G1、重新登录并选中后查看同一旧申请，不重新提交新单替代。主播详情路径只使用正常终审通过且关系持续有效的申请；实际账号、申请、主播ID、事件及执行结果留空。\n',{flag:'wx'});
console.log(await publishSourceContracts(d,r=>rows.filter(q=>q.rule===r.规则标识).map(q=>{const p=currentDesign(r,index.页面[r.页面[0]],{description:q.description,point:q.point,pre:q.pre,steps:q.steps,result:q.result,data:[`本轮正常准备与独立空记录见${fixture}中“${q.description}”；边界见${readme}`],priority:'P2',priorityReason:'本条验证已确认申请材料、事件归属或正常详情导航，未执行审核状态变更',type:'功能需求',proof:[...r.来源,evidence(12445),evidence(12755),...(q.group==='approved'?[evidence(12807),evidence(12831),evidence(13403)]:[])],review});p.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(dataBytes)),位置:q.description,用途:'本轮正常申请事件和材料对应准备，禁止定义业务规则'}];selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;}),script));
console.log(await refineContracts('guild',()=>undefined));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const path of[fixture,readme])m.输入文件.push({路径:path,角色:'本次派生产物',内容类型:'本轮入会详情正常申请材料及事件准备与空执行记录',允许定义业务规则:false});for(const p of m.输入文件)p['SHA-256']=fingerprint(await fs.readFile(p.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({新增场景:14,实际执行业务:false});
