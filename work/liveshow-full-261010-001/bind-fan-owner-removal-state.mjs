import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/bind-fan-owner-removal-state.mjs`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const contracts=await read(`${family}/user/independent-source-contracts.json`),extraction=await read(`${family}/user/source-rule-extraction.json`),states=await read(`${family}/reviewed-state-transitions.json`);
const source=extraction.规则.find(r=>r.页面[0]==='fan-club.html'&&r.条款==='移除成员后团籍和群籍同步解除');
if(!source)throw new Error('当前需求缺少移除成员团籍群籍同步解除依据');
const transition={共同业务对象:'粉丝团F1中U2成员资格',来源状态:'U2的F1团籍与群籍均有效',触发动作:'所属主播H1二次确认移除U2',执行角色:'粉丝团所属主播H1本人',操作端:'用户App',目标状态:'U2的F1团籍与群籍均解除',观察端:['用户App']};
const id=`ST-${fingerprint(transition).slice(0,16).toUpperCase()}`;
const plans=contracts.场景契约.filter(p=>['确认移除U2后成员数减一','确认移除U2后成员列表排除U2'].includes(p.验证子项)&&!p.尚缺内容.length);
if(plans.length!==2)throw new Error('移除U2的两条先行独立设计未齐');
for(const p of plans){p.状态转换=transition;p.入口证据=[...(p.入口证据||[]),...source.来源.filter(e=>!(p.入口证据||[]).some(x=>x.位置===e.位置))];}
const old=states.状态转换.find(t=>t.状态转换标识===id);
if(old){old.关联场景=[...new Set([...old.关联场景,...plans.map(p=>p.场景标识)])];}else states.状态转换.push({...transition,状态转换标识:id,证据:source.来源,关联场景:plans.map(p=>p.场景标识)});
await save(`${family}/user/independent-source-contracts.json`,contracts);await save(`${family}/reviewed-state-transitions.json`,states);
for(const end of ['user','guild','admin']){const p=`${family}/${end}/generation-input-manifest.json`,manifest=await read(p);if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前成员移除状态转换与已有独立设计绑定',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,manifest);}
console.log(JSON.stringify({状态转换:id,已绑定场景:plans.length,说明:'仅确认当前来源明确的移除转换，不声明退出和重入生命周期全部闭环'}));
