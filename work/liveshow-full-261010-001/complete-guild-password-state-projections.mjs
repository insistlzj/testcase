import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const registry=await read(`${family}/reviewed-state-transitions.json`),contracts=await read(`${family}/guild/independent-source-contracts.json`);let added=0;
const groups=[{points:['公会密码修改成功返回设置','公会修改后的新密码可登录','公会修改后的旧密码不能登录'],action:'以正确当前密码成功提交不同且合法的新密码New1234!',target:'新密码New1234!生效，旧密码Old1234!不再可登录'},...['公会当前密码为空不更新密码','公会新密码为空不更新密码','公会确认新密码为空不更新密码','公会确认新密码不一致不更新密码'].map(point=>({points:[point],action:point.replace(/^公会/,'').replace(/不更新密码$/,'' )+'时提交修改',target:'仍使用当前有效密码Old1234!'}))];
for(const group of groups){
 const scenes=contracts.场景契约.filter(s=>group.points.includes(s.验证子项)&&s.用例契约&&!s.尚缺内容.length);if(!group.points.every(p=>scenes.some(s=>s.验证子项===p)))throw Error('密码状态缺少先行独立设计：'+group.action);
 const fields={共同业务对象:'公会长登录密码',来源状态:'当前有效密码Old1234!',触发动作:group.action,执行角色:'公会长',操作端:'公会App',目标状态:group.target,观察端:['公会App']},id=`ST-${fingerprint(fields).slice(0,16).toUpperCase()}`;
 for(const scene of scenes)scene.状态转换=fields;
 if(!registry.状态转换.some(x=>x.状态转换标识===id)){registry.状态转换.push({...fields,状态转换标识:id,证据:scenes.flatMap(s=>s.来源),关联场景:scenes.map(s=>s.场景标识),复核说明:'来源为当前MainBasis密码必填、一致及成功更新规则；通过同一公会长账号的真实密码登录观察有效凭据，不用掩码输入推定密码内容'});added++;}
}
await save(`${family}/reviewed-state-transitions.json`,registry);await save(`${family}/guild/independent-source-contracts.json`,contracts);
for(const end of ['user','guild','admin']){const p=`${family}/${end}/generation-input-manifest.json`,m=await read(p),script=`${family}/complete-guild-password-state-projections.mjs`;if(!m.输入文件.some(x=>x.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前公会长密码状态投影工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({新增状态:added,共同状态总数:registry.状态转换.length,说明:'其他原始未完成状态仍保留'}));
