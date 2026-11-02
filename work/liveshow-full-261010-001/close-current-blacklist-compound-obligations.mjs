import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/close-current-blacklist-compound-obligations.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async f=>JSON.parse(await fs.readFile(f)),save=async(f,v)=>fs.writeFile(f,JSON.stringify(v,null,2)+'\n');
const [units,cov,c,ex,states]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)).concat([read(family+'/reviewed-state-transitions.json')]));
const groupPoints=['H1','H2'].flatMap(t=>['H1','H2'].flatMap(o=>['粉丝团','房管'].map(k=>t+'确认拉黑后'+o+k+'关系解除').concat(t+'确认拉黑后'+o+'消息中心移除对方群会话')));
const cancelPoints=['user-home.html','host-home.html','chat-settings.html'].flatMap(k=>['主动方','对方'].flatMap(o=>(k==='user-home.html'?['关注','好友']:['关注','好友','粉丝团','房管']).map(v=>k+'取消确认后'+o+v+'关系保留')).concat(['发起方','接收方'].map(v=>k+'申请'+v+'取消拉黑后原申请仍待处理')));
const get=(rid,point)=>{const p=c.场景契约.find(p=>p.规则标识.includes(rid)&&p.验证子项===point&&!p.尚缺内容.length&&!p.原未完成关系基线);assert.ok(p,point);return p;};
const groupPlans=groupPoints.map(p=>get('BR-300128D3632439',p)),cancelPlans=cancelPoints.map(p=>get('BR-E9D9F05F367F35',p)),relationPlans=c.场景契约.filter(p=>p.规则标识.includes('BR-49C1BD0E5EAB18')&&!p.尚缺内容.length&&!p.原未完成关系基线);
assert.equal(relationPlans.length,8);assert.equal(groupPlans.length,12);assert.equal(cancelPlans.length,26);
const specs=[{rid:'BR-300128D3632439',clause:'双方加入对方粉丝团的关系和已有房管关系同步解除，粉丝团即对应粉丝群',plans:groupPlans},{rid:'BR-E9D9F05F367F35',clause:'确认后执行并同步解除相关关系，取消不改变状态',plans:[...cancelPlans,...relationPlans,...groupPlans]}];
let linked=0,closed=0;
for(const spec of specs){
 const r=ex.规则.find(r=>r.规则标识===spec.rid);assert.equal(r.条款,spec.clause);
 const u=units.find(u=>!u.风险&&u.行===Number(r.来源[0].位置.split(':').at(-1))),row=cov.逐项.find(z=>z.来源标识===u.标识);assert.ok(u.原文.includes(spec.clause));
 for(const p of spec.plans){
  assert.ok(p.来源.every(e=>e.SHA256===r.来源[0].SHA256));
  if(!p.规则标识.includes(spec.rid))p.规则标识.push(spec.rid);
  for(const e of r.来源)if(!p.来源.some(s=>fingerprint(s)===fingerprint(e)))p.来源.push(structuredClone(e));
  const bid='RB-'+fingerprint([u.标识,spec.rid,p.场景标识]).slice(0,16).toUpperCase();
  if(!row.分支基线.some(b=>b.标识===bid)){
   row.分支基线.push({标识:bid,来源片段:spec.clause,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:structuredClone(p.用例契约),尚缺内容:[],源场景标识:p.场景标识,源规则标识:spec.rid});
   row.结果基线.push({标识:'RR-'+fingerprint([u.标识,p.场景标识]).slice(0,16).toUpperCase(),来源片段:spec.clause,结果说明:p.用例契约.预期结果[0],分支标识:[bid]});row.分支.push({标识:bid,来源片段:spec.clause,状态:'未覆盖',说明:'已独立设计的当前关系结果绑定到复合来源义务'});linked++;
  }
 }
 for(const b of row.分支基线.filter(b=>b.源规则标识===spec.rid&&b.尚缺内容.length)){
  const original=structuredClone(b),w=spec.plans[0],old=c.场景契约.find(p=>p.场景标识===b.源场景标识);assert.ok(old?.尚缺内容.length);
  Object.assign(old,{...structuredClone(w),场景标识:b.源场景标识,原未完成关系基线:original,独立设计复核:{当前条款:spec.clause,逐结果场景:spec.plans.map(p=>({场景:p.场景标识,子项:p.验证子项})),说明:'确认后的双向关系和三种入口取消的双方关系、待处理申请分别绑定当前独立设计；有效团籍卡片与消息中心群会话分别观察。未把卡片变化替代全部历史消息规则，也未读取导出用例作为依据。'}});
  b.原未完成关系基线??=original;Object.assign(b,{执行角色:w.执行角色,目标端:w.目标端,入口:w.入口,用例契约:structuredClone(w.用例契约),尚缺内容:[]});
  for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识)){rr.原关系义务结果说明??=rr.结果说明;rr.结果说明=w.用例契约.预期结果[0];}closed++;
 }
 row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}
 row.分支基线复核={说明:'当前复合义务逐结果设计复核，未删除原发现或其原文；其他规则和全文缺口保持',内容SHA256:requirementBranchHash(u,row)};
}
const definitions=[
 {共同业务对象:'用户双方关注关系',来源状态:'双方关注有效且无拉黑',触发动作:'任一方本人确认拉黑对方',执行角色:'用户',操作端:'用户App',目标状态:'双方关注解除',观察端:['用户App']},
 {共同业务对象:'双方加入对方粉丝团的团籍和群籍',来源状态:'双方加入对方粉丝团的团籍群籍均有效',触发动作:'任一方主播本人确认拉黑对方',执行角色:'主播',操作端:'用户App',目标状态:'双方加入对方粉丝团的团籍群籍均解除',观察端:['用户App']},
 {共同业务对象:'双方主播之间的房管授权',来源状态:'双方分别为对方有效房管',触发动作:'任一方主播本人确认拉黑对方',执行角色:'主播',操作端:'用户App',目标状态:'双方原房管授权均解除',观察端:['用户App']}
];
for(const [i,def] of definitions.entries()){
 const plans=i===0?relationPlans.filter(p=>p.验证子项.includes('关注列表')):groupPlans.filter(p=>i===1?/粉丝团关系解除|群会话/u.test(p.验证子项):p.验证子项.includes('房管关系解除'));
 const id='ST-'+fingerprint(def).slice(0,16).toUpperCase();let t=states.状态转换.find(t=>t.状态转换标识===id);
 if(!t){t={...def,状态转换标识:id,证据:plans.flatMap(p=>p.来源),关联场景:[]};states.状态转换.push(t);}
 for(const p of plans){const action=p.用例契约.操作步骤.includes('点击确认拉黑');p.状态转换=structuredClone(def);p.状态转换标识=id;p.投影类型=action?'触发动作':'结果观察';p.投影依据={触发操作步骤:action?['点击确认拉黑']:[],结果观察端:['用户App'],说明:'双方结果由各自实际列表或有效群会话观察；触发者本人确认，其他账号操作列为外部配合。'};t.关联场景=[...new Set([...t.关联场景,p.场景标识])];}
}
sealCoverageBranches(units,cov);cov.语义复核={说明:'明确关系复合义务逐结果完成，其余源规则的未覆盖保留',内容SHA256:reviewHash(cov)};
await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);await save(family+'/reviewed-state-transitions.json',states);
for(const slug of ['user','guild','admin']){
 const local=family+'/'+slug+'/state-transition-baseline.json',b=await read(local);b.状态转换=structuredClone(states.状态转换);await save(local,b);
 const file=family+'/'+slug+'/generation-input-manifest.json',m=await read(file);
 for(const p of [script,family+'/complete-current-blacklist-group-and-pending-access.mjs'])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'执行工具',内容类型:'当前拉黑关系复合义务和状态逐项复核',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(file,m);
}
console.log(JSON.stringify({新增当前来源关联:linked,完成原发现:closed,逐结果复核:specs.map(s=>({规则:s.rid,场景:s.plans.length})),新增状态基线:definitions.length,其余缺口:'保留继续生成'}));
