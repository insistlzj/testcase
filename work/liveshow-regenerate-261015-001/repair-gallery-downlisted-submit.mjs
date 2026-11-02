import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const check=await runGeneratorPreflight(process.cwd()),base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/repair-gallery-downlisted-submit.mjs',id='SC-E8525BEBB92992';
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [contracts,extraction,index,discovery]=await Promise.all(['independent-source-contracts.json','source-rule-extraction.json','mainbasis-page-index.json','source-scenario-discovery.json'].map(read));
const old=contracts.场景契约.find(p=>p.场景标识===id),rule=extraction.规则.find(r=>r.规则标识===old.规则标识[0]);assert(old&&rule);
const file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw),proof=(line,证明内容)=>({路径:file,SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
assert(lines[6225].includes('重新校验礼物仍上架'));assert(lines[16926].includes('下架'));assert(lines[9119].includes('进入主页'));
const rootPath=base+'/reviewed-state-transitions.json',root=JSON.parse(await fs.readFile(rootPath)),state=root.状态转换.find(s=>s.共同业务对象==='平台普通礼物G上架状态');assert(state);
const st=Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,state[k]]));assert.equal(state.状态转换标识,'ST-'+fingerprint(st).slice(0,16).toUpperCase());
const review='原来源明确下架后不再接收；在已有历史保留测试之外，增加普通用户已选G之后的新增赠送尝试，再观察同一H1图库计数保持2。正常后台在选礼后确认下架，余额充足、直播持续、未过期且只赠一件，排除其他拒绝原因。允许客户端在下架刷新时直接阻止操作，不编造下架提示、按钮样式、隐藏方式或绕过客户端请求；仅记录正常界面实际拦截，随后观察历史数量。此用例证明正常用户路径不新增接收，不冒充服务端绕过测试。旧成功两件从正常业务结果独立记录，不抄图库值作期望。未实际执行赠礼、下架或查询。';
const p=currentDesign(rule,index.页面['host-gift-gallery.html'],{
 description:'验证已选礼物下架后尝试赠送不会增加主播收礼',point:'下架后新增接收阻断',
 pre:['普通用户U1已登录，可正常观看主播H1当前直播；H1实际账号ID已独立记录，直播在本条期间持续',
 '普通礼物G初始上架且未过期，无启用的数量规则，仅可赠送一件；已独立记录实际礼物ID、中文名称和当前单价P，U1真实金币B不少于P；当前用户语言为中文',
 'H1已收到普通账号正常成功赠送G两件，实际成功记录及同一G的ID已独立记录；期间除本条外无新增赠送、撤销、价格或数量配置变化',
 `${st.触发动作}由有权限的准备人员在本端第3步完成后、第4步开始前，通过普通礼物列表正常下架并确认成功；不删除G或更改其他赠送资格`],
 steps:['进入H1当前直播间','点击打开礼物面板','选择已记录的普通礼物G','尝试提交当前G赠送（若正常界面已不可操作，记录拦截后继续查看结果，不绕过客户端）','点击进入主播主页','点击礼物展馆','查看G的收到数量'],
 result:'H1的G收到数量仍为2件',data:['每条独立准备，执行前确认仅有两件G成功记录；实际ID、B、P及后台下架完成时间在执行副本中记录；本条未执行'],role:'用户',priority:'P1',priorityReason:'下架礼物不得继续新增接收，同时应保留已成功历史',type:'业务流程',state:st,
 proof:[proof(6226,'提交时重新校验礼物上架及有效性'),proof(16927,'普通礼物通过确认下架'),proof(9120,'直播间可进入当前主播主页'),proof(3342,'主播主页礼物展馆入口')],review});
Object.assign(p,{场景标识:id,源场景类型:old.源场景类型,来源:old.来源,来源解析复核:old.来源解析复核||{原始契约:structuredClone(old),原始场景:structuredClone(discovery.场景.find(s=>s.场景标识===id)),原因:review},状态转换标识:state.状态转换标识,投影类型:'结果观察',投影依据:{共同对象准备:st.共同业务对象,本端观察步骤:'查看G的收到数量',结果观察端:['用户App']},外部配合:[{角色:'平台管理员',端:'管理后台',动作:st.触发动作,时点:'本端第3步完成后、第4步开始前完成并确认下架成功',共同对象:st.共同业务对象,证据:[rule.来源.length+1]}]});
console.log(await refineContracts('user',item=>{if(item.场景标识!==id)return;Object.assign(item,p);if(item.字段设计复核)item.字段设计复核.绑定SHA256=fingerprint({来源:item.来源,用例契约:item.用例契约,场景:item.场景,验证子项:item.验证子项});return review;},{includeUnplanned:true}));
const scene=discovery.场景.find(s=>s.场景标识===id);scene.来源解析复核??={原始条件:structuredClone(scene.条件),原始结果:scene.结果,原始参数:structuredClone(scene.参数),原因:review};scene.结果=p.用例契约.预期结果[0];await save('source-scenario-discovery.json',discovery);
const cov=await read('requirement-coverage.json'),units=await read('requirement-units.json');for(const row of cov.逐项){const bids=new Set((row.分支基线||[]).filter(b=>b.源场景标识===id).map(b=>b.标识));let changed=false;for(const rr of row.结果基线||[]){if(rr.分支标识.length!==1||!bids.has(rr.分支标识[0])||rr.结果说明===p.用例契约.预期结果[0])continue;row.分支细化记录??=[];row.分支细化记录.push({原因:review,原始结果基线:structuredClone(rr)});rr.结果说明=p.用例契约.预期结果[0];changed=true;}if(changed)row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);state.关联场景=[...new Set([...state.关联场景,id])];await fs.writeFile(rootPath,JSON.stringify(root,null,2)+'\n');
for(const end of ['user','guild','admin']){const dir=base+'/'+end,sp=dir+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=root.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=dir+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(end==='user'&&!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'下架礼物新增接收阻断来源设计',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({原场景补齐:1,删除场景:0});
