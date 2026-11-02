import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/guild`,script=`${family}/link-guild-login-atomic-obligations.mjs`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async n=>JSON.parse(await fs.readFile(`${task}/${n}`)),save=async(n,v)=>fs.writeFile(`${task}/${n}`,JSON.stringify(v,null,2)+'\n');
const [units,coverage,catalog,extraction,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(read)),touched=new Set(),audit=[];
const specs=[
 ['BR-3C0D8714D423D5','使用平台创建的公会长账号',['有效8位公会密码进入选择公会','有效20位公会密码进入选择公会']],
 ['BR-C13DB987B3FB68','一期仅公会长可登录公会端',['有效8位公会密码进入选择公会','运营账号禁止公会端登录']],
 ['BR-BC3E41F8EB6BA3','公会长账号仅支持单设备登录',['新设备登录使旧会话失效','D2成功登录后显示本人公会长ID']]
];
for(const [rid,text,points]of specs){const rule=extraction.规则.find(r=>r.规则标识===rid);assert.equal(rule.条款,text);const plans=catalog.场景契约.filter(p=>!p.尚缺内容.length&&points.includes(p.验证子项));assert(points.every(point=>plans.some(p=>p.验证子项===point)),rid);
 for(const p of plans){if(!p.规则标识.includes(rid))p.规则标识.push(rid);for(const e of rule.来源)if(!p.来源.some(x=>x.位置===e.位置))p.来源.push(e);
  for(const e of rule.来源){const unit=units.find(u=>u.行===Number(e.位置.split(':').at(-1))&&!u.风险),row=coverage.逐项.find(r=>r.来源标识===unit.标识),id=`RB-${fingerprint([unit.标识,rid,p.场景标识]).slice(0,16).toUpperCase()}`;if(row.分支基线.some(b=>b.标识===id))continue;
   row.分支基线.push({标识:id,来源片段:text,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rid});row.分支.push({标识:id,来源片段:text,状态:'未覆盖',说明:'当前登录账号资格、角色或单设备义务与先行独立路径关联；保留原始分支'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:text,结果说明:p.用例契约.预期结果[0],分支标识:[id]});touched.add(row.来源标识);audit.push({源规则:rid,条款:text,独立场景:p.场景标识,分支:id});
  }
 }
}
for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'回读当前公会登录资格和单设备条款，核对真实平台创建启用公会长、被排除运营身份、D2成功会话及D1原会话失效的实际契约；没有将错误提示等同于单设备结果',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,coverage);await save('requirement-coverage.json',coverage);await save('independent-source-contracts.json',catalog);
const report='guild-login-atomic-obligation-links.json',prior=await read(report).catch(()=>({复核:[]}));await save(report,{复核:[...prior.复核,...audit]});for(const [路径,角色]of[[script,'执行工具'],[`${task}/${report}`,'本次派生产物']])if(!manifest.输入文件.some(e=>e.路径===路径))manifest.输入文件.push({路径,角色,内容类型:'当前公会登录原子义务关联',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',manifest);console.log(JSON.stringify({关联分支:audit.length,新增用例:0}));
