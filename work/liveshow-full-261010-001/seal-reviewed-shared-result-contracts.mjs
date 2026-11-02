import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/seal-reviewed-shared-result-contracts.mjs`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs={user:[
 ['BR-5A6D37D0CA5719','BR-4FB8D7936B49CF',['同一账号ID','原昵称','原金币资产','原好友关系','原签名','原性别','原地区','原生日','原关注关系','原粉丝关系','原头像','原拉黑记录','原有效团籍'].map(s=>'成为主播保留'+s)],
 ['BR-305E706B6137EC','BR-67BE6AB2FC605C',[-1,-100].flatMap(n=>['普通','定制','幸运'].map(k=>`负余额${n}不能送${k}礼物`))],
 ['BR-97D310140841B7','BR-26FB0290E7F536',['四枚勋章允许佩戴第五枚','五枚勋章不再佩戴第六枚']],
 ['BR-F252DE4BCB73BA','BR-2C9A6F519BA884',['有效直播权限进入本场开播设置','中心加载后关闭权限再次校验拦截']],
 ['BR-E559DD9DE920EA','BR-2C9A6F519BA884',['关闭直播权限阻止进入开播设置']]
],guild:[
 ['BR-09A7257C210FE3','BR-3C0D8714D423D5',['有效8位公会密码进入选择公会','有效20位公会密码进入选择公会']],
 ['BR-09A7257C210FE3','BR-C13DB987B3FB68',['有效8位公会密码进入选择公会']],
 ['BR-6C6E636586C593','BR-C13DB987B3FB68',['运营账号禁止公会端登录']],
 ['BR-87757744A4EBF1','BR-BC3E41F8EB6BA3',['新设备登录使旧会话失效','D2成功登录后显示本人公会长ID']],
 ['BR-27DBEBF749BE44','BR-BB91D411667371',['N1详情业务入口打开原申请J1']]
]};
for(const end of ['user','guild']){
 const task=`${family}/${end}`,read=async n=>JSON.parse(await fs.readFile(`${task}/${n}`)),save=async(n,v)=>fs.writeFile(`${task}/${n}`,JSON.stringify(v,null,2)+'\n');
 const [units,coverage,catalog,extraction,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(read)),selected=new Map(),audit=[],touched=new Set();
 for(const [original,linked,points] of specs[end]){
  assert(extraction.规则.some(r=>r.规则标识===original));assert(extraction.规则.some(r=>r.规则标识===linked));
  for(const point of points){const plans=catalog.场景契约.filter(p=>p.验证子项===point&&!p.尚缺内容.length&&p.规则标识.includes(original)&&p.规则标识.includes(linked));assert(plans.length,`${end}:${point}`);for(const p of plans)selected.set(p.场景标识,p);}
 }
 for(const p of selected.values()){
  const key=fingerprint([p.执行角色,p.目标端,p.入口,p.用例契约]),result=`RC-${key.slice(0,16).toUpperCase()}`,branch=`BC-${key.slice(0,16).toUpperCase()}`;
  p.结果契约标识=result;p.分支契约标识=branch;
  audit.push({场景:p.场景标识,结果契约标识:result,分支契约标识:branch,关联源规则:p.规则标识,直接来源:p.来源,说明:'列入显式人工核对范围的相同执行路径与单一观察结果，逐来源保留直接条款；不以文本相似度核销其他分支'});
  for(const row of coverage.逐项){const baselines=row.分支基线?.filter(b=>b.源场景标识===p.场景标识)||[];if(!baselines.length)continue;const ids=new Set(baselines.map(b=>b.标识));for(const b of baselines){b.分支契约标识=branch;b.结果契约标识=result;}for(const b of row.分支)if(ids.has(b.标识)){b.分支契约标识=branch;b.结果契约标识=result;}for(const r of row.结果基线){if(r.结果说明!==p.用例契约.预期结果[0])continue;if(r.分支标识.every(id=>ids.has(id)))r.结果契约标识=result;}touched.add(row.来源标识);}
 }
 for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'为本轮逐项核对的同来源义务关联补齐显式单结果和分支契约标识；相同执行角色、观察入口、完整前置、步骤和单一结果才共享，其他分支不核销',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 sealCoverageBranches(units,coverage);await save('requirement-coverage.json',coverage);await save('independent-source-contracts.json',catalog);
 const report='reviewed-shared-result-contracts.json';await save(report,{本次逐项核对:audit,说明:'严格限制到本文件显式列举的已核对来源对和具体观察目标；不是完整覆盖声明'});for(const [路径,角色]of[[script,'执行工具'],[`${task}/${report}`,'本次派生产物']])if(!manifest.输入文件.some(e=>e.路径===路径))manifest.输入文件.push({路径,角色,内容类型:'已核对共享单结果及分支契约标识',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',manifest);console.log(JSON.stringify({端:end,显式共享契约:selected.size,新增用例:0}));
}
