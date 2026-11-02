import fs from 'node:fs/promises';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/guild',script=base+'/author-guild-password-completion.mjs',check=await runGeneratorPreflight(process.cwd());
const review='当前密码、新密码和确认密码分别隔离校验。除目标无效字段外其余输入完整，已记录平台创建的实际公会长登录账号和当前密码。无效资料提交后主动从设置退出，再用旧密码登录，以可观察的登录结果验证密码没有更新，不编造必填或不一致的固定提示。合法边界在改密后用新密码登录验证实际凭证生效，另设一条立即返回登录页的会话观察。各密码值为本次独立测试数据，执行前分别恢复初始密码；未使用双设备登录来证明改密注销，未模拟没有依据的服务端失败。';
const pre=['平台创建的公会长C1账号已启用，至少可管理一个启用公会；已记录实际登录账号，当前已登录并选择可管理公会，当前密码为Old1234!；没有其他登录、改密、停用或权限变更'];
const state={共同业务对象:'公会长C1账号',来源状态:'旧密码有效且当前会话已登录',触发动作:'公会长确认修改为合法且不同的新密码',执行角色:'公会长',操作端:'公会App',目标状态:'新密码有效且原会话失效',观察端:['公会App']},stateId='ST-'+fingerprint(state).slice(0,16).toUpperCase();
const input=(old,password,confirmation)=>['进入修改密码页',old?`输入当前密码${old}`:'清空当前密码',password?`输入新密码${password}`:'清空新密码',confirmation?`输入确认新密码${confirmation}`:'清空确认新密码','点击确认修改'];
const rows=[];
for(const password of ['A1234567','A123456789012345678','A1234567890123456789','Abcdefg!','1234567!'])rows.push({rule:'BR-B62BC230DCB61F',file:'guild-switch.html',description:`验证合法新密码${password}修改后可登录`,point:'合法密码生效边界',steps:[...input('Old1234!',password,password),'输入已记录的实际公会长账号',`输入登录密码${password}`,'点击登录','查看当前页面'],result:'当前页面为选择公会',state,priority:'P2'});
rows.push({rule:'BR-B62BC230DCB61F',file:'guild-login.html',description:'验证成功修改密码后立即返回公会登录页',point:'改密后的当前会话失效',steps:[...input('Old1234!','New1234!','New1234!'),'查看当前页面'],result:'当前页面为公会登录页',state,priority:'P1'});
for(const [rule,label,old,password,confirmation]of [
 ['BR-003C17FF1ECC4E','当前密码为空','','New1234!','New1234!'],
 ['BR-DC2EF4E5A059EF','新密码为空','Old1234!','','New1234!'],
 ['BR-0CB2DEA4EA62FB','确认新密码为空','Old1234!','New1234!',''],
 ['BR-0CB2DEA4EA62FB','两次新密码不一致','Old1234!','New1234!','Other123!']
])rows.push({rule,file:'guild-switch.html',description:`验证${label}时旧密码保持有效`,point:'无效改密不更新凭证',steps:[...input(old,password,confirmation),'进入设置','点击退出登录','点击确认弹窗中的退出登录','输入已记录的实际公会长账号','输入登录密码Old1234!','点击登录','查看当前页面'],result:'当前页面为选择公会',priority:'P2'});
console.log(await publishSourceContracts(d,(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{
 const p=currentDesign(r,index.页面[row.file],{description:row.description,point:row.point,pre,steps:row.steps,result:row.result,proof:x.规则.filter(q=>['BR-09A7257C210FE3','BR-585FD2CE20663B','BR-DC2EF4E5A059EF','BR-B62BC230DCB61F'].includes(q.规则标识)).flatMap(q=>q.来源),priority:row.priority,priorityReason:row.priority==='P1'?'改密后必须立即使原会话失效':'密码合法边界及无效输入必须隔离验证',type:'功能需求',review,...(row.state?{state:row.state}:{})});p.页面=[row.file];if(row.state){p.状态转换标识=stateId;p.投影类型='触发动作';p.投影依据={触发操作步骤:row.steps.slice(1,5),结果观察端:['公会App']};}return p;
}),script));
console.log(await refineContracts('guild',p=>{if(!p.页面.includes('guild-password.html')||!p.用例契约?.操作步骤?.includes('点击保存'))return;p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s==='点击保存'?'点击确认修改':s);if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return '当前MainBasis实际按钮为确认修改，修正源设计中的泛称保存，保留原场景标识和密码断言。';}));
await assertGeneratorPreflightCurrent(process.cwd(),check);
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const p=base+'/'+end+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(p));s.状态转换=root.状态转换;await fs.writeFile(p,JSON.stringify(s,null,2)+'\n');const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
