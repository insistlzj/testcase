import fs from 'node:fs/promises';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-leave-review-transitions.mjs',check=await runGeneratorPreflight(process.cwd());
const guildRules=JSON.parse(await fs.readFile(base+'/guild/source-rule-extraction.json')).规则;
const initial='目标用户H1为公会G1当前已认证在会主播，已有一笔待审核退会申请L1；已记录H1、G1及L1实际ID，期间无移除、其他审核、重新入会或账号状态变更';
const review='按同一笔退会申请L1的初始待审核状态分别建立通过和驳回转换，各测试独立恢复初始状态。退会审核状态与当前公会关系分别观察，不能把退出申请已驳回写成关系已驳回。通过前二次确认有当前批注明确依据，原型待补齐说明仅记录实现差异，不能据此删除需求；不臆造弹窗文案。用户端经公会中心的我的入口读取当前关系，不假定失去主播身份后仍有主播中心。仅覆盖已证明的状态及列表结果，不据此声明主播身份、直播终止或完整退会流程均已验证。';
const actions={approved:['进入退会申请列表','打开已记录实际ID的待审核申请L1','点击通过','在二次确认中确认通过退会'],rejected:['进入退会申请列表','打开已记录实际ID的待审核申请L1','点击驳回','输入驳回理由暂缓退出','点击确认驳回']};
function state(outcome){return {共同业务对象:'公会G1的主播H1退会申请L1（均记录实际ID）',来源状态:'L1待审核且H1已加入G1',触发动作:outcome==='approved'?'公会长确认通过退会申请L1':'公会长确认驳回退会申请L1',执行角色:'公会长',操作端:'公会App',目标状态:outcome==='approved'?'L1已通过且H1已退出G1':'L1已驳回且H1仍已加入G1',观察端:['公会App','用户App']};}
const rows=[
 {end:'guild',outcome:'approved',rule:'BR-3A595CF49F1311',file:'guild-leave-review-detail.html',description:'验证确认通过后退会申请进入已通过状态',point:'退会通过后的申请状态',steps:['查看申请状态'],result:'申请L1的状态为已通过'},
 {end:'guild',outcome:'approved',rule:'BR-3A595CF49F1311',file:'guild-member-list.html',description:'验证退会通过后在会列表不再包含原主播',point:'退会通过后的在会成员集合',steps:['进入主播列表','点击在会','输入已记录的主播H1完整ID','查看匹配记录'],result:'在会列表中不包含主播H1'},
 {end:'guild',outcome:'approved',rule:'BR-3A595CF49F1311',file:'guild-member-list.html',description:'验证退会通过后历史退会列表保留原主播',point:'退会通过后的历史成员归属',steps:['进入主播列表','点击已退会','输入已记录的主播H1完整ID','查看匹配记录'],result:'已退会列表中包含主播H1'},
 {end:'guild',outcome:'rejected',rule:'BR-42D833F15F4FB3',file:'guild-member-list.html',description:'验证退会驳回后主播仍属于当前在会成员',point:'退会驳回后的在会成员归属',steps:['进入主播列表','点击在会','输入已记录的主播H1完整ID','查看匹配记录'],result:'在会列表中包含主播H1'},
 {end:'guild',outcome:'rejected',rule:'BR-42D833F15F4FB3',file:'guild-leave-review-detail.html',description:'验证退会驳回后重新打开仍保留本次理由',point:'退会驳回理由持久化',steps:['返回退会申请列表','打开已记录实际ID的申请L1','查看驳回理由'],result:'驳回理由为暂缓退出'},
 ...['approved','rejected'].map(outcome=>({end:'user',outcome,rule:'BR-302126DAE4073E',file:'guild-application-records.html',description:outcome==='approved'?'验证公会通过退会后原主播仍能查看已退出关系':'验证公会驳回退会后用户端保持已加入关系',point:outcome==='approved'?'退会通过后的用户公会关系':'退会驳回后的用户公会关系',steps:['进入公会中心','点击我的','按已记录的公会G1实际ID定位卡片','查看关系状态'],result:outcome==='approved'?'公会G1卡片关系状态为已退出':'公会G1卡片关系状态为已加入'}))
];
for(const end of ['guild','user']){
 console.log(await publishSourceContracts(base+'/'+end,(r,page,x,index)=>rows.filter(row=>row.end===end&&row.rule===r.规则标识).map(row=>{
  const local=end==='guild',st=state(row.outcome),timing='本端第1步开始前，配合公会长'+st.触发动作.replace(/^公会长/,'')+'；配合完成后再执行本端操作，其余准备状态保持不变';
  const p=currentDesign(r,index.页面[row.file],{description:row.description,point:row.point,pre:[local?'公会长已登录公会App并选择G1，具有退会审核和主播列表查看权限':'H1已登录用户App，仅通过本端公会中心查看关系',initial,...(local?[]:[timing])],steps:local?[...actions[row.outcome],...row.steps]:row.steps,result:row.result,state:st,proof:x.规则.filter(q=>['BR-3A595CF49F1311','BR-42D833F15F4FB3','BR-4BA7D4A036836C','BR-7A9625BEEC5572','BR-E5084147914AD2','BR-924D7BA239E75B'].includes(q.规则标识)||q.页面.includes('guild-member-list.html')).flatMap(q=>q.来源),priority:'P1',priorityReason:'退会审核必须正确改变申请状态与当前公会关系，驳回不能解除关系',type:'业务流程',review,data:row.outcome==='approved'?['当前需求要求通过前二次确认；原型标注该交互尚未实现，本条未动态执行']:[]});
  p.页面=[row.file];p.状态转换标识='ST-'+fingerprint(st).slice(0,16).toUpperCase();p.投影类型=local?'触发动作':'结果观察';p.投影依据=local?{触发操作步骤:actions[row.outcome],结果观察端:['公会App']}:{共同对象准备:initial,本端观察步骤:row.steps.at(-1),结果观察端:['用户App']};
  if(!local){const proof=guildRules.filter(q=>q.规则标识===(row.outcome==='approved'?'BR-3A595CF49F1311':'BR-42D833F15F4FB3')).flatMap(q=>q.来源),offset=p.来源.length+p.入口证据.length;p.入口证据.push(...proof);p.外部配合=[{角色:'公会长',端:'公会App',动作:st.触发动作.replace(/^公会长/,''),时点:timing,共同对象:st.共同业务对象,证据:proof.map((e,i)=>offset+i)}];}
  selectPreparation(p,p.用例契约.前置条件.map((条件,i)=>({条件,用途:!local&&i===2?'环境能力':i===0?'入口权限':'状态隔离',必要性:i===0?'限定本端执行者和已存在的公会入口':'绑定同一笔申请及当前关系，隔离无关状态变更并明确外部配合时点',关联步骤:[1]})),{删去条件的影响:review,优先级判断:p.优先级依据});
  recordPreparationReview(p,review);return p;
 }),script));
 console.log(await refineContracts(end,()=>undefined));
}
await assertGeneratorPreflightCurrent(process.cwd(),check);
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));
for(const end of ['user','guild','admin']){const sp=base+'/'+end+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=root.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
