import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const registry=await read(`${family}/reviewed-state-transitions.json`),contracts=await read(`${family}/user/independent-source-contracts.json`);let added=0;
const specs=[
 ['仅初审通过公会关系仍申请中','主播公会关系','未入会','公会初审通过','未入会','公会长','公会App'],
 ['仅初审通过仍进入申请成为主播','主播认证身份','无主播身份','公会初审通过','无主播身份','公会长','公会App'],
 ['终审通过公会关系变为已加入','主播公会关系','未入会','平台终审通过','在会','平台管理员','管理后台'],
 ['终审通过获得主播中心入口','主播认证身份','无主播身份','平台终审通过','已认证主播','平台管理员','管理后台']
];
for(const [point,object,from,action,target,actor,end]of specs){
 const scenes=contracts.场景契约.filter(s=>s.验证子项===point&&!s.尚缺内容.length);if(!scenes.length)throw Error('当前独立结果不存在：'+point);
 const fields={共同业务对象:object,来源状态:from,触发动作:action,执行角色:actor,操作端:end,目标状态:target,观察端:['用户App']},id=`ST-${fingerprint(fields).slice(0,16).toUpperCase()}`;
 for(const s of scenes)s.状态转换=fields;
 if(!registry.状态转换.some(x=>x.状态转换标识===id)){registry.状态转换.push({...fields,状态转换标识:id,证据:scenes.flatMap(s=>[...s.来源,...s.入口证据]),关联场景:scenes.map(s=>s.场景标识),复核说明:'申请单推进、关系生效与主播身份分对象。公会初审通过不等于入会或身份生效；用户本人观察公会卡片及开始直播入口，审批端动作使用当前MainBasis详情规则；其他端尚未投影的结果不据此核销。'});added++;}
}
await save(`${family}/reviewed-state-transitions.json`,registry);await save(`${family}/user/independent-source-contracts.json`,contracts);
for(const end of ['user','guild','admin']){const path=`${family}/${end}/generation-input-manifest.json`,manifest=await read(path),script=`${family}/complete-application-business-object-projections.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前入会关系和主播身份的独立业务对象投影',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,manifest);}
console.log(JSON.stringify({新增状态:added,共同状态总数:registry.状态转换.length}));
