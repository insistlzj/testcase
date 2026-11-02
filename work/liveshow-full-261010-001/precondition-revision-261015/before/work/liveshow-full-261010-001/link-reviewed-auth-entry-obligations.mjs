import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const [extraction,contracts,coverage,units,manifest]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));
let linked=0;
for(const r of extraction.规则.filter(r=>r.页面[0]==='auth-login-register.html'&&r.来源.every(e=>e.证据类型!=='当前MainBasis全文条款'))){
 let points;
 for(const provider of ['Google','Facebook','Apple ID','TikTok'])if(r.条款===`点击后唤起 ${provider==='Apple ID'?'Apple':provider} 授权`)points=[`${provider}同意协议后唤起平台授权`];
 if(r.条款==='第三方一键登录入口，仅在 iOS 展示')points=['iOS展示Apple入口','Android不展示Apple入口'];
 if(r.条款==='进入手机号密码或短信验证码登录页')points=['手机号登录入口去向'];
 if(r.条款==='进入邮箱密码或邮箱验证码登录页')points=['邮箱入口去向'];
 if(!points)continue;
 const plans=points.flatMap(point=>contracts.场景契约.filter(p=>p.验证子项===point&&!p.尚缺内容.length));
 assert.ok(points.every(point=>plans.some(p=>p.验证子项===point)),r.条款);
 for(const p of plans){assert.equal(p.目标端,'用户App');assert.ok(p.来源.some(e=>e.页面==='auth-login-register.html'));
  p.结果契约标识=`RC-${fingerprint([p.执行角色,p.目标端,p.入口,p.用例契约]).slice(0,16).toUpperCase()}`;
  if(!p.规则标识.includes(r.规则标识)){p.规则标识.push(r.规则标识);p.同义来源关联??=[];p.同义来源关联.push({规则标识:r.规则标识,直接条款:r.条款,结果契约标识:p.结果契约标识,依据:'当前登录页字段与交互的相同入口义务逐项核对，不含登录身份、会话或注册结果的其他义务'});linked++;}
  for(const e of r.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);
  for(const row of coverage.逐项)for(const result of row.结果基线||[])if(result.分支标识.some(id=>row.分支基线.some(b=>b.标识===id&&b.源场景标识===p.场景标识)))result.结果契约标识=p.结果契约标识;
 }
}
for(const row of coverage.逐项){if(!row.分支基线?.length)continue;const hash=requirementBranchHash(units.find(u=>u.标识===row.来源标识),row);if(row.分支基线复核?.内容SHA256===hash)continue;row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'回读当前登录字段与独立入口场景，建立显式同义义务关联，保留会话、注册及角色分支的缺口，未读取候选或工作簿',内容SHA256:hash};}
sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
const script=`${family}/link-reviewed-auth-entry-obligations.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'登录页字段与交互入口的显式义务关联',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
console.log(JSON.stringify({独立来源关联:linked,新增业务用例:0}));
