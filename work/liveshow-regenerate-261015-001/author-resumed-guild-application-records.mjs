import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentDesign} from './reviewed-current-design.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',task=base+'/guild',check=await runGeneratorPreflight(process.cwd());
function author(r,page,x,index){
 if(!['guild-join-review.html','guild-join-review-detail.html','guild-leave-review.html','guild-leave-review-detail.html'].includes(r.页面[0]))return[];
 const rows=[],login='公会长已登录并选中当前可管理的启用公会，具有入会、退会申请查看权限，已记录公会实际ID';
 const add=(description,point,pre,steps,result,observe=r.页面[0])=>rows.push({description,point,pre:[login,...pre],steps,result,observe});
 if(r.规则标识==='BR-25F50CA9BC10A5')add('验证入会卡片对应实际申请用户ID','入会申请人与卡片关联',['当前公会有两名不同用户提交的入会申请，已分别记录实际用户ID及原始提交时间'],['进入入会申请','查看目标申请卡片的用户ID'],'目标卡片用户ID为已记录的目标申请用户实际ID');
 if(r.规则标识==='BR-97C69E2BF27089')add('验证入会列表时间取本次申请提交时间','本次申请与账号注册时间分离',['目标用户本次入会提交时间与账号注册时间不同；准备人员已从本次提交后的用户端申请记录保留提交时间'],['进入入会申请','查看目标申请提交时间'],'提交时间与已记录的本次用户提交时间一致');
 if(['BR-7F4269A09EDAF7','BR-E1D4DEF51CD4F8'].includes(r.规则标识))add('验证入会卡片进入对应申请人详情','入会列表详情对象',['当前公会有两名不同用户的入会申请，已记录目标实际用户ID和提交时间'],['进入入会申请','点击目标申请卡片','查看申请人用户ID'],'申请人用户ID为已记录的目标实际用户ID','guild-join-review-detail.html');
 if(r.规则标识==='BR-BC9DDFAEE9B1E3')for(const [stage,pre]of [['公会审核','用户刚提交，本公会未作初审'],['平台审核','本公会已初审通过并提交平台，平台尚未终审'],['成为主播','平台终审已通过，已生效的当前公会关系未变更']])add(`验证入会进度显示${stage}阶段`,'认证流程当前节点',[`目标用户只有一笔本公会申请，已记录实际用户ID和提交时间；${pre}，期间没有其他审核或公会状态变化`],['进入目标入会申请详情','查看当前流程阶段'],`当前流程阶段为${stage}`);
 if(r.规则标识==='BR-8A083A8943627D')add('验证历史已驳回入会申请不能重新审核','历史结果只读',['同一用户旧申请已由公会驳回，之后已提交一笔新的待公会审核申请，已记录不同的提交时间'],['进入入会申请','切换已驳回','按已记录旧提交时间打开旧申请','查看可执行的审核操作'],'旧申请没有可执行的通过或驳回操作','guild-join-review-detail.html');
 if(r.规则标识==='BR-5B04FBC688007C')add('验证驳回后重新申请仍须本公会审核','新旧申请结果隔离',['同一用户旧申请已驳回，已重新向本公会提交新申请，新申请尚未公会审核；已记录新旧不同提交时间'],['进入入会申请','切换审核中','查看已记录新提交时间对应的申请'],'审核中列表包含该笔新申请');
 if(r.规则标识==='BR-281056FE44EE7E')add('验证退会卡片对应实际申请主播ID','退会申请人与卡片关联',['当前公会两名不同在会主播各有一笔待退会申请，已记录实际主播ID和各自提交时间'],['进入退会申请','查看目标卡片的主播ID'],'目标卡片主播ID为已记录的目标实际主播ID');
 if(r.规则标识==='BR-6D7CE05D0ED831')add('验证退会列表使用本次退会提交时间','退会与入会时间分离',['已记录目标当前在会主播本次退会提交时间及更早的加入公会日期，准备人员从用户端本次退会记录保留提交时间'],['进入退会申请','查看目标申请提交时间'],'提交时间与已记录的本次退会提交时间一致');
 if(['BR-FE55017F5742E2','BR-B0903BBC6E966E'].includes(r.规则标识))add('验证同名主播退会卡片进入所选账号详情','退会导航身份映射',['当前公会有两名同名在会主播，各有一笔退会申请，已记录不同的实际主播ID和各自提交时间'],['进入退会申请','点击已记录目标主播ID的申请卡片','查看申请主播ID'],'申请主播ID为已记录的目标实际主播ID','guild-leave-review-detail.html');
 if(r.规则标识==='BR-37E91DA8E35200')for(const field of ['头像','名称'])add(`验证退会详情使用账号当前${field}`,'申请对象当前资料',['目标退会申请已提交，准备人员已记录该账号申请提交后的当前头像和名称，当前资料与提交时不同'],['进入目标退会申请详情',`查看申请账号${field}`],`申请账号${field}与已记录的当前资料一致`);
 if(r.规则标识==='BR-0D27E7986C96FF')add('验证退会详情显示当前一段关系生效日期','当前关系与首次加入区分',['目标主播曾退出后再次加入当前公会，已记录不同的首次加入日期及最近一段关系生效日期，当前退会申请尚未处理'],['进入目标退会申请详情','查看加入公会时间'],'加入公会时间对应已记录的最近一段关系生效日期');
 if(r.规则标识==='BR-AB00630857964F')add('验证退会详情时间对应当前这笔申请','退会申请时间映射',['目标主播曾被驳回退会后重新提交本次退会申请，已从用户端申请记录分别保留新旧不同提交时间'],['进入本次待审核退会申请详情','查看申请提交时间'],'申请提交时间与已记录的本次退会提交时间一致');
 if(r.规则标识==='BR-E81EFFC7C38E7F')add('验证退会通过后的关系显示已退出','退会终态与关系状态',['目标主播本次退会已被公会审核通过，已记录实际账号ID和申请提交时间，此后未重新入会'],['进入该笔已通过退会申请详情','查看公会关系状态'],'公会关系状态为已退出');
 return rows.map(({observe,...row})=>{
  const ids=observe.includes('join')?['BR-7983746347F243','BR-7F4269A09EDAF7','BR-BC9DDFAEE9B1E3']:['BR-FE55017F5742E2','BR-80E9B63DB6828C'];
  const proof=x.规则.filter(q=>ids.includes(q.规则标识)).flatMap(q=>q.来源);
  const p=currentDesign(r,index.页面[observe],{...row,proof,priority:'P2',priorityReason:'入退会申请对象、时间、状态与历史记录的对应关系',type:'功能需求',review:`按当前条款“${r.条款}”核对对应对象、角色与承载页面。列表点击用申请用户或主播ID及提交时间区分对象，不添加未确认的申请单号搜索入口。提交时间从用户端原始申请记录准备；入会流程节点与最终主播身份分开，不将公会初审通过当作已成为主播。新旧申请以不同提交时间区分，旧单只读不继承到新单。退会详情账号当前资料不替代认证材料快照，重新入会的日期取最近一段实际关系；没有要求停用后仍能登录查看公会页面，也不把未实现的二次确认写成已确认操作。`});p.页面=[observe];return p;
 });
}
console.log(await publishSourceContracts(task,author,base+'/author-resumed-guild-application-records.mjs'));await assertGeneratorPreflightCurrent(process.cwd(),check);const{refineContracts}=await import('./refine-source-contracts.mjs');console.log(await refineContracts('guild',()=>undefined));
const sp=task+'/semantic-scenario-designs.json',s=JSON.parse(await fs.readFile(sp));s.生成前检查={...check,适用设计:'入退会记录对象、阶段及时间只读场景，未表示全部生命周期覆盖'};await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=task+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
