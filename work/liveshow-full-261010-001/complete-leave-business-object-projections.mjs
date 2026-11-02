import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const registry=await read(`${family}/reviewed-state-transitions.json`),all={};
for(const end of ['user','guild','admin'])all[end]=await read(`${family}/${end}/independent-source-contracts.json`);
const groups=[
 {对象:'主播公会关系',来源:'在会',动作:'公会通过退会申请',目标:'已退出',视角:['用户App','公会App'],points:{user:['通过退会后我的公会显示已退出'],guild:['退会通过解除公会关系']}},
 {对象:'主播公会关系',来源:'在会',动作:'公会确认移除主播',目标:'已退出',视角:['用户App','公会App'],points:{user:['移除主播后我的公会显示已退出'],guild:['移除主播后公会关系']}},
 {对象:'主播认证身份',来源:'已认证主播',动作:'公会通过退会申请',目标:'无主播身份',视角:['用户App'],points:{user:['通过退会后开播进入申请页']}},
 {对象:'主播认证身份',来源:'已认证主播',动作:'公会确认移除主播',目标:'无主播身份',视角:['用户App'],points:{user:['移除主播后开播进入申请页']}},
 {对象:'退会申请单',来源:'待公会审核',动作:'公会确认移除主播',目标:'已失效',视角:['公会App'],points:{guild:['移除主播使退会申请失效']}}
];let added=0;
for(const g of groups){
 const fields={共同业务对象:g.对象,来源状态:g.来源,触发动作:g.动作,执行角色:'公会长',操作端:'公会App',目标状态:g.目标,观察端:g.视角},id=`ST-${fingerprint(fields).slice(0,16).toUpperCase()}`,scenes=[];
 for(const [end,points]of Object.entries(g.points))for(const point of points){const scene=all[end].场景契约.find(s=>s.验证子项===point&&!s.尚缺内容.length);if(!scene)throw Error('当前来源独立结果缺失：'+point);scene.状态转换=fields;scenes.push(scene);}
 let state=registry.状态转换.find(s=>s.状态转换标识===id);
 if(!state){state={...fields,状态转换标识:id,证据:[],关联场景:[]};registry.状态转换.push(state);added++;}
 state.关联场景=[...new Set([...state.关联场景,...scenes.map(s=>s.场景标识)])];
 for(const e of scenes.flatMap(s=>[...s.来源,...(s.入口证据||[])]))if(!state.证据.some(x=>fingerprint(x)===fingerprint(e)))state.证据.push(e);
 state.复核说明='按当前MainBasis明确的在会/认证/待审核前态及公会处理动作建立独立业务对象；用户端只投影本人关系或身份入口，公会端投影历史列表或申请状态。尚未覆盖的在播结束、粉丝团解散和权限失效不因此视为已完成。';
}
await save(`${family}/reviewed-state-transitions.json`,registry);
for(const end of ['user','guild','admin']){
 await save(`${family}/${end}/independent-source-contracts.json`,all[end]);
 const path=`${family}/${end}/generation-input-manifest.json`,manifest=await read(path),script=`${family}/complete-leave-business-object-projections.mjs`;
 if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前退会移除业务对象与跨端观察投影',允许定义业务规则:false});
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,manifest);
}
console.log(JSON.stringify({新增状态:added,共同状态总数:registry.状态转换.length}));
