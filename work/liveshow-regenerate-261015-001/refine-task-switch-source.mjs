import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/);
const state=kind=>({共同业务对象:`平台固定${kind}任务配置开关`,来源状态:'开启',触发动作:`平台管理员通过任务列表开关关闭${kind}`,执行角色:'平台管理员',操作端:'管理后台',目标状态:'关闭',观察端:['管理后台','用户App']});
const kinds=['每日签到','观看直播','送出礼物','分享直播间'];
console.log(await refineContracts('admin',p=>{
 if(!p.页面.includes('admin-task-config.html')||!p.说明.includes('名称是可编辑配置'))return;
 const kind=kinds.find(k=>p.场景.includes(k)),before=JSON.stringify(p.用例契约.前置条件);
 if(p.验证子项==='固定任务的新建限制'||p.验证子项==='固定任务的删除限制')p.用例契约.前置条件=p.用例契约.前置条件.slice(0,1);
 else if(kind)p.用例契约.前置条件[1]=`准备阶段打开${kind}任务编辑页，按只读用户动作识别任务类型，独立记录其只读ID及当前中文名称；记录后未修改，该名称可唯一识别列表对应行；准备结束返回任务配置`;
 if(before!==JSON.stringify(p.用例契约.前置条件))return '准备仅记录本条目标任务，查看新建和删除入口不依赖四个任务的ID，不要求无关任务配置或用户奖励状态。编辑跳转仍与操作前独立记录ID核对，名称可变不作固定文案。';
}));
const ids={'SC-6C644BE785517F':'每日签到','SC-5FFAA993E78E65':'观看直播','SC-D708831C6B3B5C':'送出礼物','SC-2C1823171C5590':'分享直播间','SC-6382C8678229FB':'每日签到'};
console.log(await refineContracts('user',p=>{
 const kind=ids[p.场景标识];if(!kind)return;
 const s=state(kind),e={路径:file,SHA256:fingerprint(raw),位置:'MainBasis统一需求文档.md:18798',原文:lines[18797],证明内容:'平台管理员从任务列表切换状态，关闭后用户端保留签到区域或隐藏其他任务'};
 p.用例契约.前置条件=['普通用户U1已登录，当前语言为中文',`${kind}任务初始开启；平台管理员通过任务列表开关关闭${kind}须在本端第1步之前完成并确认成功，随后不再修改任务状态；本条仅观察关闭结果，不要求先完成或领取奖励`];
 p.状态转换=s;p.状态转换标识='ST-'+fingerprint(s).slice(0,16).toUpperCase();p.投影类型='结果观察';p.投影依据={共同对象准备:s.共同业务对象,本端观察步骤:p.用例契约.操作步骤.at(-1),结果观察端:['用户App']};
 p.入口证据??=[];if(!p.入口证据.some(x=>x.位置===e.位置))p.入口证据.push(e);
 p.外部配合=[{角色:'平台管理员',端:'管理后台',动作:s.触发动作,时点:'本端第1步之前关闭成功后再进入充值福利',共同对象:s.共同业务对象,证据:[p.来源.length+p.入口证据.findIndex(x=>x.位置===e.位置)]}];
 return '同一固定任务配置的后台关闭与用户端观察绑定，保留原场景编号和单一预期，不新增重复用例。状态立即生效，名称和奖励的次日配置不参与本条；关闭可见性和点击提示不需要先完成任务。中文仅用于明确本条原文提示的语言条件。';
}));
const rootPath=base+'/reviewed-state-transitions.json',root=JSON.parse(await fs.readFile(rootPath));for(const [id,kind]of Object.entries(ids)){const st=root.状态转换.find(s=>s.状态转换标识==='ST-'+fingerprint(state(kind)).slice(0,16).toUpperCase());if(!st)throw Error('缺少独立开关转换');st.关联场景=[...new Set([...st.关联场景,id])];}await fs.writeFile(rootPath,JSON.stringify(root,null,2)+'\n');
for(const end of ['user','guild','admin']){const d=base+'/'+end,p=d+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(p));s.状态转换=root.状态转换;await fs.writeFile(p,JSON.stringify(s,null,2)+'\n');const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(end!=='guild'&&!m.输入文件.some(e=>e.路径===base+'/refine-task-switch-source.mjs'))m.输入文件.push({路径:base+'/refine-task-switch-source.mjs',角色:'执行工具',内容类型:'本轮逐条业务契约修正工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
