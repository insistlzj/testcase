import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {task,formalPath,riskPath,formal,risk,units,sections,directory,language} from './design-current.mjs';
import {coverageGenerationTasks,fingerprint,propagateEquivalentResultBranches,reviewHash,validateCoverage} from '../../scripts/requirement-traceability.mjs';
import {ruleDesignHash,ruleBusinessKey,casesFromCatalog,validateRuleDesign} from '../../scripts/testcase-design.mjs';
import {validateTestcaseRecords} from '../../scripts/validate-testcase-json.mjs';
import {moduleNames,moduleSection} from '../../scripts/prototype-directory.mjs';
import {reconcileResults} from './reconcile-results.mjs';
// These snapshots were reviewed against the current quoted clauses and authored data tables.
// A changed design cannot receive an old review simply by running this renderer again.
const reviewed=new Map([
 ['user','c92e01bad027619199b6f88c124c69ea36934b398fad5efa60b593030c932d9a'],
 ['guild','780884322d066b32fe9159d1ac9baa5a5872e8b61da36b8f84741e2b054f3eee'],
 ['admin','7c2cac2ee95d4b7490524b85e677c3e253474538c1764184bf8718662591b1ff']
]);
const write=async(file,data)=>fs.writeFile(file,JSON.stringify(data,null,2)+'\n');
const hash=async file=>fingerprint(await fs.readFile(file));
const states=JSON.parse(await fs.readFile(`${task}/state-transition-baseline.json`,'utf8'));
const risks=[...risk.matchAll(/^### (Q-\d+)\n- \[Q-\d+\] (.+?) 依据：(.+)\n来源：(.+)/gm)].map(m=>({id:m[1],question:m[2],basis:m[3],source:m[4]}));
assert.equal(risks.length,26);
const options={
 1:['逐项确认允许计入的榜单及虚拟金币权重','全部榜单排除虚拟金币，并修改系统概要'],
 2:['仅指退出登录','包含账号注销，并补充资格和处理结果'],
 3:['必须使用有效邮箱格式','允许非邮箱账号，并补充用户端专用登录入口或识别规则'],
 4:['固定每人10金币','采用活动配置值'],
 5:['上传后预览，再确认入账','直接确认上传，不提供预览'],
 6:['属于本期，补充正式目录和操作入口','不属于本期，废止相关页面和批注'],
 7:['本期需要SKU分成配置，补充入口及计算边界','本期只记录财务线下结果，不配置SKU分成规则'],
 8:['使用统一dd/mm/yyyy HH.mm','冷静期弹窗例外使用MM/DD HH:mm'],
 9:['与装扮勋章使用相同展示位置，明确覆盖关系','采用独立等级展示位置，逐页列明'],
 10:['随等级自动替换且不可手动佩戴','用户手动选择佩戴，补充与装扮数量限制的关系'],
 11:['整组原子保存，失败全量回滚并保留输入','允许部分保存，明确成功项和失败项处理'],
 12:['同一配置版本与请求标识只保存一次','每次提交均处理，明确重复记录和响应规则'],
 13:['版本冲突拒绝保存并要求刷新','后提交覆盖前值，并明确提示和审计要求'],
 14:['分别给出财富、主播、粉丝和团等级的礼物类型计入表','采用统一计入公式，并明确幸运返奖和虚拟金币是否排除'],
 15:['仅按有效团籍期间的有效贡献统计','按成员全部历史贡献统计，明确退团影响'],
 16:['只接受整数并明确数值上限','允许小数并明确精度、舍入和上限'],
 17:['统计到账后即时更新','按固定刷新周期更新，明确周期和展示方式'],
 18:['配置保存后客户端即时刷新','下次进入或重新登录刷新，明确触发点'],
 19:['历史记录保留发生时等级','历史记录展示当前等级'],
 20:['指定允许的格式、大小和像素范围','复用现有图片上传规格并明确是哪一套'],
 21:['使用指定默认图','隐藏该等级图片'],
 22:['旧任务实例继续按旧配置，新周期采用新配置','立即迁移旧实例，明确进度和已获奖励处理'],
 23:['密码上限20位','密码上限32位'],
 24:['删除后台默认数量字段，客户端固定×1','保留配置并修改客户端默认规则'],
 25:['要求年满18岁，补充年龄判定及校验时点','不设该额外门槛，删除原型实现拦截'],
 26:['正式确认排队、合并和丢弃参数','只规定业务可观察结果，另行定义技术实现参数']
};
const relevant={用户App:[1,2,3,4,8,9,10,14,15,16,17,18,19,20,21,22,25,26],公会App:[1,3,14,16,17,19,25],管理后台:[1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]};
const riskScenes=['运营账号虚拟赠礼后的榜单统计','运营账号设置中的注销登录操作','公会创建运营账号后在用户App登录','好友成功受邀后的金币奖励','公会分成文件上传与确认入账','目录外系统参数及审计页面的本期归属','SKU分成规则配置与线下结算边界','注销冷静期弹窗截止时间展示','等级勋章在用户端的展示入口','升级后的等级勋章替换与佩戴','等级配置整组保存失败','同一等级配置重复保存','多人同时修改同一等级配置','四类等级的累计贡献统计','粉丝退团及重新入团后的累计贡献','等级门槛和累计值数值校验','统计延迟期间的等级更新','配置变更后客户端等级刷新','等级重算后的历史记录展示','等级图片上传规格校验','等级图片缺失时的显示方式','任务实例未结束时修改配置','后台新建账号或重置密码','赠礼面板初始数量与后台配置','未满18岁用户提交主播认证','高频礼物消息的排队和丢弃'];
const moduleFor=(n,end)=>end==='用户App'?(n===2?'我的':n===3||n===8?'系统入口':n===4||n===22?'首页与福利':n===25?'公会关系':n===1||n===26?'直播':'我的'):end==='公会App'?(n===1||n===3?'运营工具':n===25?'主播管理':'数据与收益'):(n===5||n===7?'财务分成':n===6||n===23?'系统配置':n===1?'运营账号':n===24?'礼物道具':n===25?'主播管理':'运营配置');
const pageEnds=new Map();
const moduleLines=new Set(moduleSection(formal).split('\n'));
const structuralTableHeads=new Set(['|参与方|说明|','|用例名称|概要说明|','|入口|功能说明|权限判断|','|指标|计算方式|','|账号状态|说明|','|状态|说明|','|状态|身份/关系|用户/主播|公会|平台|','|状态|身份/关系|用户/主播|公会|','|平台|公会|主播最终开播权限|','|处置类型|即时后果|处置前/后直播间状态|通知|','|处置类型|即时后果|处置前/后账号状态|通知|','|类型|规则|','|类型|收益规则|']);
// These boundaries were read in the sealed source. They limit endpoint actions, not
// business validity; shared revenue, permissions and account relationships remain in scope.
const outsideGuild=[
 [21,22,'用户和主播角色定义；公会端自身职责及可观察业务在公会角色和具体页面条款逐项核对'],
 [24,24,'平台后台及线下财务职责定义，不是公会端操作；已上传结果的公会读取另行覆盖'],
 [28,28,'此行仅定义用户App语言；公会端语言由紧邻的独立条款和设置页覆盖'],
 [32,32,'管理后台语言不适用于公会App'],
 [42,66,'概要的用户及主播端操作清单；公会端无这些操作入口，相关公会可见结果仍在公会条款独立核对'],
 [82,91,'概要的平台管理端职责清单；不得转写为公会长操作，关联公会结果由公会页面及状态转换覆盖'],
 [107,112,'普通用户资料风控和用户App登录；公会长登录状态与公会有效性另行覆盖'],
 [292,318,'用户举报及平台处置操作；公会端仅查询对应违规记录，查询范围和记录字段在公会违规页独立核对'],
 [191,201,'用户直播准入及平台房型配置由用户App、管理后台验证；公会端不提供进房或房型配置入口'],
 [226,286,'用户App承担连麦、好友、私信、房管和粉丝群操作；公会侧可见的主播资料和统计在公会章节独立核对'],
 [322,332,'普通用户真实金币充值和消费账户由用户App、管理后台验证；公会运营虚拟金币在独立章节核对'],
 [353,391,'幸运礼物开奖和概率配置由用户App、管理后台验证；公会可观察的主播收益在收益规则中另行核对'],
 [395,415,'道具使用及普通用户充值退款由用户App、管理后台验证；不据此创建公会端资产操作入口'],
 [490,497,'运营账号登录用户App后的功能白名单由用户App验证；公会创建和管理权限在本端章节核对']
];
for(const section of sections)for(const unit of section.条款)pageEnds.set(unit.标识,section.端名);
async function projectFingerprint(){
 const rows=[];
 async function walk(dir){for(const item of await fs.readdir(dir,{withFileTypes:true})){if(['.git','.DS_Store'].includes(item.name))continue;const file=path.posix.join(dir,item.name);if(item.isDirectory())await walk(file);else if(item.isFile())rows.push({file:file.slice('liveshow-proto/'.length),hash:await hash(file)});}}
 await walk('liveshow-proto');rows.sort((a,b)=>a.file.localeCompare(b.file,'zh-CN'));return fingerprint(rows.map(r=>`${r.file}|${r.hash}`).join('\n'));
}
const projectHash=await projectFingerprint();
const basisPath='work/liveshow-proto-mainbasis/latest.json';
const basisHash=await hash(basisPath);
const counts=[];
for(const [dir,end] of [['user','用户App'],['guild','公会App'],['admin','管理后台']]){
 const dest=`${task}/${dir}`,draft=`${dest}/business-rule-design-draft.json`;
 assert.equal(await hash(draft),reviewed.get(dir),`${end}设计发生变化，需重新复核受影响内容`);
 const catalog=JSON.parse(await fs.readFile(draft,'utf8'));
 for(const rule of catalog.规则){
  assert.deepEqual(validateRuleDesign(rule,language,{requireReview:false}),[]);
  rule.设计复核={状态:'通过',说明:`已按当前引用逐项核对${rule.用例设计.场景}：执行角色为${rule.执行角色}，观察位置为${rule.用例设计.观察页面}，本条只验证“${rule.目标状态或可观察结果}”。参数取自本轮设计数据；未确认规则、演示交替状态与历史用例不作为预期。此结论只针对该用例，不表示来源条款或模块已完整覆盖。`,设计SHA256:ruleDesignHash(rule)};
 }
 const cases=casesFromCatalog(catalog,{moduleDirectory:directory});
 const byRule=new Map(cases.map(c=>[c.备注.find(n=>n.startsWith('规则：')).slice(3),c]));
 const questions=risks.filter(q=>relevant[end].includes(Number(q.id.slice(2)))).map(q=>{
  const n=Number(q.id.slice(2));
  return{问题编号:q.id,需求组编号:`REQ-${q.id}`,父问题编号:'',追问触发条件:'',阻塞等级:'部分阻塞',功能模块:moduleFor(n,end),具体场景:riskScenes[n-1],问题分类:[1,4,14,15,16,17].includes(n)?'计算与统计口径':[6,7].includes(n)?'需求范围':[2,3,25].includes(n)?'角色与权限':'业务规则',待决策问题:q.question,可选方案:options[n],测试建议:'先确认本题的确定性预期，再补充该分支；不阻断其他已明确规则。',产品结论:'',结论补充:'',已知依据:[`${riskPath}：${q.id}；${q.basis}`],影响范围:[`${end}／${moduleFor(n,end)}：${q.question}`],已有用例编号:[],确认后待补用例:[q.question.replace(/？$/,'的正式验证分支')],负责人:[3,11,12,13,17,18,20,21,26].includes(n)?'多方确认':'产品',期望确认时间:'正式验收前',确认状态:'待确认'};
 });
 assert(questions.every(q=>moduleNames(directory,end).includes(q.功能模块)));
 const scenes={schemaVersion:'1.0',项目名称:'Luma Live',目标范围:catalog.目标范围,来源顺序:'当前MainBasis规则设计及状态基线先建立；本文件仅固化已设计契约，不作为覆盖分母',场景:catalog.规则.map(r=>({场景标识:`SCENE-${r.稳定规则标识.slice(3)}`,执行角色:r.执行角色,目标端:end,入口:r.用例设计.观察页面路径,用例契约:{前置条件:r.必要条件,操作步骤:r.用例设计.步骤.map(s=>s.操作),预期结果:[r.目标状态或可观察结果]},状态转换标识:r.状态转换标识,流程编号:r.跨模块流程编号}))};
 const sceneMap=new Map(scenes.场景.map((s,i)=>[catalog.规则[i].稳定规则标识,s]));
 const bound=new Map();
 for(const rule of catalog.规则)for(const source of rule.证据引用){if(!bound.has(source.来源标识))bound.set(source.来源标识,[]);bound.get(source.来源标识).push(rule);}
 const questionIds=new Set(questions.map(q=>q.问题编号));
 const coverage={schemaVersion:'1.0',来源指纹:fingerprint(units),交付性质:'部分覆盖',契约模式:'场景引用',场景库SHA256:fingerprint(scenes),逐项:[],状态转换处理:[]};
 let currentQ='';
 for(const unit of units){
  if(unit.风险&&/^### Q-\d+/.test(unit.原文))currentQ=unit.原文.match(/Q-\d+/)[0];
  const qs=(unit.原文.match(/Q-\d+/g)||[currentQ]).filter(q=>questionIds.has(q));
  const rules=bound.get(unit.标识)||[];
  const row={来源标识:unit.标识,状态:'未覆盖',说明:'当前来源条款仍需逐结果核销；不把未绑定内容解释为业务缺失。',分支:[]};
  if(rules.length){
   row.状态='部分覆盖';row.说明='所列已确认观察点已设计；来源其余结果和组合尚未完成核销，保留生成缺口。';
   row.分支=rules.map(r=>({标识:`B-${fingerprint([unit.标识,r.稳定规则标识]).slice(0,20)}`,状态:'已设计',说明:r.用例设计.场景,来源片段:unit.原文,场景标识:sceneMap.get(r.稳定规则标识).场景标识,用例编号:byRule.get(r.稳定规则标识).用例编号}));
   row.分支.push({标识:`GAP-${unit.标识}`,状态:'未覆盖',说明:'该条款未完成全部结果及适用分支的独立核销；已绑定用例不能代替此检查。'});
  }else if(!unit.风险&&structuralTableHeads.has(unit.原文.replace(/^- \[SRC-[^\]]+\] \[当前需求\] /,'').replace(/\s/g,''))){row.状态='不适用';row.说明='此行仅为已逐项核对的表格列标题，不是业务记录或规则；表内各条业务正文分别保留。';}
  else if(!unit.风险&&(moduleLines.has(unit.原文)||unit.原文.includes('[实现说明（不定义业务结果）]')||unit.原文.includes('[SRC-4512d18dce0525ea]'))){row.状态='不适用';row.说明=moduleLines.has(unit.原文)?'原型目录仅用于功能模块和页面归属，不定义业务结果；实际页面规则在正文逐项核对。':'MainBasis明确排除的原型模拟或交替演示，不作为真实业务验收预期。';}
  else if(unit.风险&&qs.length){row.状态='待确认';row.问题编号=qs[0];row.说明='当前风险清单已明确记录业务问题，只隔离所述待决策分支。';}
  else if(/^\s*(?:#|来源：|模块：|入口证据：|采用依据：|状态：|影响：|<!--|-->|```)/.test(unit.原文)||/^\|[\-\s:|]+\|$/.test(unit.原文)||/^(业务优先级：|用例业务输入|静态页面、控件|以下保留来源|本清单依据|本清单不定义|共同业务规则以本目录|“入口证据”只描述|📌 原型地址：)/.test(unit.原文)){row.状态='不适用';row.说明='文档结构、来源定位、采用依据或入口索引；不独立构成业务结果。业务正文另行逐条保留。';}
  else if(unit.风险){row.状态='不适用';row.说明='此风险在对应操作端确认；不是当前端可执行的确定性预期。';}
  else if(end==='公会App'&&outsideGuild.some(([start,finish])=>unit.行>=start&&unit.行<=finish)){row.状态='不适用';row.说明=outsideGuild.find(([start,finish])=>unit.行>=start&&unit.行<=finish)[2];}
  else if(pageEnds.get(unit.标识)&&pageEnds.get(unit.标识)!==end){row.状态='不适用';row.说明=`该条款承载于${pageEnds.get(unit.标识)}，在该端保留核销；涉及本端的跨端结果仍由共享状态基线及本端覆盖记录追踪。`;}
  coverage.逐项.push(reconcileResults(unit,row,catalog,sceneMap,byRule,sections.find(s=>s.条款.includes(unit))?.页面路径));
 }
 for(const t of states.状态转换.filter(t=>t.操作端===end||t.观察端.includes(end))){
  const projected=scenes.场景.filter(s=>s.状态转换标识===t.状态转换标识);
  coverage.状态转换处理.push({状态转换标识:t.状态转换标识,状态:projected.length?'已映射':'未覆盖',说明:projected.length?'已建立下列端侧观察点；整体结果及分支核销仍以逐条记录为准，不能据此声明流程完整。':'本端转换尚缺可执行场景投影，继续补齐；不转为业务待确认。',场景标识:projected.map(s=>s.场景标识)});
 }
 propagateEquivalentResultBranches(coverage);
 const generationTasks=coverageGenerationTasks(units,coverage);
 await write(`${dest}/generation-backlog.json`,{schemaVersion:'1.0',来源指纹:coverage.来源指纹,说明:'本文件只从 requirement-coverage.json 派生，不定义业务规则；生成入口必须先读取并优先处理这些未拆结果或未绑定结果。',生成任务:generationTasks});
 coverage.语义复核={说明:'按MainBasis全部非空单元保留分母；检查已设计契约的证据、角色、结果和实际观察位置。未完成结果核销的条款明确为部分覆盖或未覆盖，不批量宣称覆盖完成。',内容SHA256:reviewHash(coverage)};
 const candidate={测试用例:cases,需求待确认:questions};
 assert.equal(validateTestcaseRecords(candidate,language).状态,'通过',JSON.stringify(validateTestcaseRecords(candidate,language).问题));
 validateCoverage(units,coverage,{phase:'final',cases,questions,library:scenes});
 await write(`${dest}/business-rule-catalog.json`,catalog);
 await write(`${dest}/independent-scenarios.json`,scenes);
 await write(`${dest}/requirement-coverage.json`,coverage);
 await write(`${dest}/state-transition-baseline.json`,states);
 await write(`${dest}/candidate.json`,candidate);
 await write(`${dest}/final.json`,candidate);
 const atoms={schemaVersion:'1.0',说明:'来源全文单位不是测试覆盖率；未核销的条款保留在全文覆盖清单。',证据原子:units.filter(u=>!u.风险&&!/^\s*(?:#|来源：|模块：|入口证据：)/.test(u.原文)).map(u=>({原子标识:u.标识,来源:u}))};
 const rows=new Map(coverage.逐项.map(r=>[r.来源标识,r]));
 const ruleByScene=new Map(catalog.规则.map(r=>[sceneMap.get(r.稳定规则标识).场景标识,r.稳定规则标识]));
 const matrix={schemaVersion:'1.0',规则处理:atoms.证据原子.map(a=>{const r=rows.get(a.原子标识),ids=[...new Set(r.分支.filter(b=>b.状态==='已设计').map(b=>ruleByScene.get(b.场景标识)))];assert(ids.every(Boolean));return{原子标识:a.原子标识,去向:ids.length?'正式用例':r.状态==='不适用'?'不适用':'未覆盖',依据:r.说明,说明:r.说明,规则标识:ids};})};
 await write(`${dest}/evidence-atom-index.json`,atoms);await write(`${dest}/coverage-matrix.json`,matrix);
 const candidateHash=await hash(`${dest}/candidate.json`);
 const dedup={schemaVersion:'1.0',候选SHA256:candidateHash,待人工复核:[],复核结果:catalog.规则.map(r=>({稳定规则标识:r.稳定规则标识,归一化业务键:ruleBusinessKey(r),状态关系:r.来源状态,关键操作:r.用例设计.步骤.map(s=>s.操作).join(' → '),可观察结果:r.目标状态或可观察结果,判定:'保留',保留或合并目标:byRule.get(r.稳定规则标识).用例编号,判定理由:`保留本角色和具体输入下的${r.用例设计.验证子项}；已检查相同预期的分组，输入边界、角色权限、渠道或实际观察页面不同的分支不机械合并。`,基础条件:r.必要条件,附加条件:[],证据:r.证据引用,候选用例追溯:[byRule.get(r.稳定规则标识).用例编号]}))};
 await write(`${dest}/semantic-dedup-review.json`,dedup);
 const scan=JSON.parse(await fs.readFile(`${task}/basis/global-evidence-scan-result.json`,'utf8'));
 scan.项目指纹=projectHash;scan.项目接入基线={状态:'已确认',说明:'沿用本轮三端项目接入和用户废弃五份失效引用的决定'};
 scan.规则基线=await Promise.all(['AGENTS.md','Cem Kaner.txt','liveshow-proto/AGENTS.md'].map(async 路径=>({路径,'SHA-256':await hash(路径)})));
 scan.规则变更影响={最早受影响层:'规则、场景与覆盖层',说明:'RCL-0064只改变MainBasis后的结果拆分、生成任务和追溯；当前证据原子与MainBasis哈希未变化，已从规则层向下重建。'};
 scan.语义读取记录=[{路径:formalPath,SHA256:fingerprint(formal),结论:'当前正式文档已作为本轮规则与场景输入；覆盖未闭合项逐条保留。',关联规则:catalog.规则.map(r=>r.稳定规则标识)}];
 scan.用例阶段输入说明='业务与风险仅使用MainBasis两份文档；上游扫描结果仅作来源版本和同步检查。';
 await write(`${dest}/global-evidence-scan-result.json`,scan);
 const sync=JSON.parse(await fs.readFile(`${task}/basis/prototype-context-sync-result.json`,'utf8'));
 const start=JSON.parse(await fs.readFile(`${task}/basis/mainbasis-start.json`,'utf8'));
 for(const record of sync.文件核对.filter(r=>r.路径.startsWith('liveshow-proto/MainBasis/')&&r.修改前SHA256===null)){
  assert(!start.文档.some(d=>d.路径===record.路径),'不得将存在的旧文件标记为新建');
  record.文件原先不存在=true;
 }
 sync.需求清单有修改=sync.文件核对.some(r=>r.修改前SHA256!==r.修改后SHA256);await write(`${dest}/prototype-context-sync-result.json`,sync);
 const manifest={schemaVersion:'1.0',项目名称:'Luma Live',任务标识:`liveshow-full-260920-001-${dir}`,项目目录:'liveshow-proto',任务工作目录:dest,目标范围:{端名:end,模块名称:'全部模块'},生成策略:'current-evidence-only',历史策略:'不读取不比较',MainBasis基线:{路径:basisPath,'SHA-256':basisHash},当前业务规则清单:`${dest}/business-rule-catalog.json`,需求覆盖清单:`${dest}/requirement-coverage.json`,独立场景库:`${dest}/independent-scenarios.json`,状态转换基线:`${dest}/state-transition-baseline.json`,当前候选用例:`${dest}/candidate.json`,最终用例JSON:`${dest}/final.json`,生成脚本:`${task}/assemble-current.mjs`,输入文件:[]};
 async function input(file,role,type){manifest.输入文件.push({路径:file,'SHA-256':await hash(file),角色:role,内容类型:type,允许定义业务规则:role==='当前业务证据'||type==='业务规则清单'});}
 await input(formalPath,'当前业务证据','正式需求');await input(riskPath,'风险与缺口','需求待确认');
 for(const [file,type]of [['business-rule-catalog.json','业务规则清单'],['independent-scenarios.json','独立场景库'],['requirement-coverage.json','需求覆盖清单'],['generation-backlog.json','生成缺口派生视图'],['state-transition-baseline.json','状态转换基线'],['candidate.json','当前候选用例'],['final.json','最终用例JSON'],['coverage-matrix.json','覆盖去向'],['evidence-atom-index.json','证据原子索引'],['semantic-dedup-review.json','语义去重'],['global-evidence-scan-result.json','扫描证明'],['prototype-context-sync-result.json','同步证明']])await input(`${dest}/${file}`,'本次派生产物',type);
 for(const file of (await fs.readdir(task)).filter(f=>f.endsWith('.mjs')&&!['read-current.mjs','coverage-progress.mjs'].includes(f)))await input(`${task}/${file}`,'执行工具','本轮执行工具');
 await write(`${dest}/generation-input-manifest.json`,manifest);
 counts.push({端:end,用例:cases.length,问题:questions.length,来源核销:generationTasks.length?'未完成':'已完成',生成任务:generationTasks.length,条款状态:Object.fromEntries([...Map.groupBy(coverage.逐项,r=>r.状态)].map(([k,v])=>[k,v.length]))});
}
console.log(JSON.stringify(counts,null,2));
