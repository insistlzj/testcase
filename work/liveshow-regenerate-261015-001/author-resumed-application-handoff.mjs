import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentDesign} from './reviewed-current-design.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',check=await runGeneratorPreflight(process.cwd()),root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json')).状态转换.find(s=>s.状态转换标识==='ST-DE59FA1E9DCFBA3F'),{状态转换标识,证据,关联场景,...state}=root;
const object='已记录真实申请A1的申请单号、申请用户ID、目标公会ID及用户原始提交时间；目标公会启用，公会长有初审权限，申请材料合法且待公会初审；平台尚未处理，期间没有其他申请或公会状态变化';
const action='配合公会长在公会App对已记录申请A1执行公会长确认初审通过',timing='本端第1步后、第2步前完成并核对公会初审通过；申请用户不再提交任何申请，平台管理员不执行终审';
function author(end){return(r,page,x,index)=>{
 let row;
 if(end==='admin'&&r.规则标识==='BR-34A1842458B9AB')row={observe:'admin-host-review.html',description:'验证公会初审通过后原申请进入平台列表',point:'初审向平台传递的申请身份',pre:['平台管理员已登录且具有主播审核查看权限',object],steps:['进入主播审核','点击全部状态','输入已记录申请用户的完整ID','输入已记录目标公会的完整ID','点击查询','查看申请单号集合'],result:'申请单号集合包含已记录的原申请A1单号'};
 if(end==='admin'&&r.规则标识==='BR-0C884C0BE843AA')row={observe:'admin-host-review.html',description:'验证公会初审通过后平台认证等待终审',point:'平台承接后的认证状态',pre:['平台管理员已登录且具有主播审核查看权限',object],steps:['进入主播审核','点击全部状态','输入已记录申请用户的完整ID','输入已记录目标公会的完整ID','点击查询','查看原申请A1的认证状态'],result:'原申请A1的认证状态为待审核'};
 if(end==='user'&&r.规则标识==='BR-520653B65AB3C1')row={observe:'guild-application-records.html',description:'验证初审通过后用户端仍显示申请中',point:'两级审核中的用户关系状态',pre:['申请用户已登录，当前账号只向目标公会提交过这一笔入会申请，没有其他加入或退出申请',object],steps:['进入我的公会','刷新我的公会列表','查看目标公会关系状态'],result:'目标公会关系状态为申请中'};
 if(end==='user'&&r.规则标识==='BR-9554E76ED349B9')row={observe:'guild-detail.html',description:'验证初审转平台审核不新增用户申请卡片',point:'自动流转与重复提交分离',pre:['申请用户已登录，当前账号只向目标公会提交过这一笔入会申请，没有其他加入或退出申请',object],steps:['进入我的公会','点击已记录的目标公会详情','查看加入申请时间轴卡片数量'],result:'加入申请时间轴卡片数量为1'};
 if(!row)return[];
 const proof=[...证据,...x.规则.filter(q=>end==='user'?['BR-29021C17A2CB82','BR-DB3B9D9B95B457','BR-E5084147914AD2'].includes(q.规则标识):['BR-34A1842458B9AB','BR-6CAA980838AFE3','BR-8ABAABA6D2C85F'].includes(q.规则标识)).flatMap(q=>q.来源)];
 const review='共同对象采用原申请A1，按实际单号、用户ID、公会ID和提交时间绑定，不能把初审通过当作获得主播身份。用户没有再次提交，公会长操作单列为外部配合，后台仅查询而不终审。用户端“申请中”不区分公会与平台阶段；本用例只验证该端关系或申请卡片，平台已承接由同对象后台场景核对，不单凭用户端文字宣称平台阶段或三端完整闭环。没有新增审核时间精确相等、审批阈值和通知规则。';
 const p=currentDesign(r,index.页面[row.observe],{description:row.description,point:row.point,pre:[...row.pre,`${action}；${timing}`],steps:row.steps,result:row.result,role:end==='admin'?'平台管理员':'用户',priority:'P1',priorityReason:'入会申请跨公会初审和平台终审的连续性',type:'业务流程',state,proof,review});
 p.页面=[row.observe];p.状态转换标识=状态转换标识;p.投影类型='结果观察';p.投影依据={共同对象准备:object,本端观察步骤:row.steps.at(-1),结果观察端:[page.endName],限制:end==='user'?'本端关系状态不区分审核阶段，须结合后台同对象场景观察承接，不单独证明目标阶段':'仅观察进入平台待审核，不代表平台通过'};p.外部配合=[{角色:'公会长',端:'公会App',动作:action,时点:timing,共同对象:'入会申请A1',证据:[r.来源.length]}];
 selectPreparation(p,p.用例契约.前置条件.map((条件,i)=>({条件,用途:i===p.用例契约.前置条件.length-1?'环境能力':'状态隔离',必要性:i===p.用例契约.前置条件.length-1?'由有权限公会长在同一申请上完成初审，并保持平台未终审及用户不重提':'绑定唯一申请、初始审核阶段及本端查看角色，避免其他申请或停用影响结果',关联步骤:[1]})),{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return[p];
};}
for(const end of ['user','admin']){console.log(end,await publishSourceContracts(base+'/'+end,author(end),base+'/author-resumed-application-handoff.mjs'));const{refineContracts}=await import('./refine-source-contracts.mjs');console.log(await refineContracts(end,()=>undefined));}
await assertGeneratorPreflightCurrent(process.cwd(),check);
const updated=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const p=base+'/'+end+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(p));s.状态转换=updated.状态转换;await fs.writeFile(p,JSON.stringify(s,null,2)+'\n');const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
