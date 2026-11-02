import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/bind-reviewed-password-validation-original-branches.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs=[
 ['BR-491EC9EAE95525','联系方式脱敏展示',['设置密码手机号隐藏完整值','设置密码邮箱隐藏完整值'],[['SC-70AACB85D24BA9','设置密码手机号隐藏完整值']]],
 ['BR-0495790ADAED4D','设置成功后，已绑定手机号和邮箱均可使用该密码登录',['设置后手机号使用新密码成功','设置后邮箱使用新密码成功'],[['SC-F4279DBDF3CD2C','设置后手机号使用新密码成功']]],
 ['BR-FBA96FAD2133AC','倒计时结束后可重新获取',['手机号验证码六十秒后可再获取','邮箱验证码六十秒后可再获取'],[['SC-DB43C6343A91AF','手机号验证码六十秒后可再获取']]],
 ['BR-7A2CC98359C28C','两次密码不一致 -> 不提交并提示',['确认密码不一致禁提交','设置手机号两次密码不一致显示提示','设置邮箱两次密码不一致显示提示'],[['SC-8AC6F0BF2A95D5','确认密码不一致禁提交'],['SC-2E973597DD68C5','设置手机号两次密码不一致显示提示']]],
 ['BR-557E44D64135AF','当前密码验证失败时不修改密码',['当前密码错误后原手机号密码仍可登录'],[['SC-746DDD6E1D42FC','当前密码错误后原手机号密码仍可登录']]],
 ['BR-B35DD263911BE7','修改成功后新密码立即生效，旧密码不可再用于登录',['修改后手机号使用新密码成功','修改后手机号旧密码不能登录','修改后邮箱使用新密码成功','修改后邮箱旧密码不能登录'],[['SC-613F7DCCE01923','修改后手机号使用新密码成功']]],
 ['BR-DF856E29C2A84A','联系方式脱敏展示',['忘记密码手机号隐藏完整联系方式','忘记密码邮箱隐藏完整联系方式'],[['SC-35E5BF9F73C652','忘记密码手机号隐藏完整联系方式']]],
 ['BR-794CAA9F961B31','倒计时结束后可重新获取',['重置手机号验证码六十秒后允许再获取','重置邮箱验证码六十秒后允许再获取'],[['SC-8E8D3C6CDDFC7D','重置手机号验证码六十秒后允许再获取']]],
 ['BR-8842F5D198F985','两次密码不一致 -> 不提交并提示',['重置手机号两次密码不一致显示提示','重置邮箱两次密码不一致显示提示','重置手机号两次密码不一致后原密码仍可登录','重置邮箱两次密码不一致后原密码仍可登录'],[['SC-1CE311A65DCA71','重置手机号两次密码不一致后原密码仍可登录'],['SC-505B2A2240BFCF','重置手机号两次密码不一致显示提示']]],
 ['BR-76E8B33B1EAA92','重置成功后新密码立即生效，旧密码不可再用于登录',['重置后手机号使用新密码成功','重置后手机号旧密码不能登录','重置后邮箱使用新密码成功','重置后邮箱旧密码不能登录'],[['SC-B4994BC3FF3810','重置后手机号使用新密码成功']]]
];
const kinds=['错误','失效','已使用'];
specs.push(['BR-063D902675D47C','验证码错误、失效或已使用时不设置密码，并保留当前输入',kinds.flatMap(k=>[`${k}验证码不设置密码`,`设置验证码${k}保留输入`,...['手机号','邮箱'].flatMap(ch=>['验证码','确认密码'].map(f=>`设置${ch}验证码${k}保留${f}`)),`设置邮箱验证码${k}保留新密码`,`设置邮箱验证码${k}后密码仍未设置`]),[['SC-06B87F983C6B19','错误验证码不设置密码'],['SC-E9AC4DECB264FF','失效验证码不设置密码'],['SC-A40C47EFEEEEB7','已使用验证码不设置密码']]]);
specs.push(['BR-7940F648BE546F','验证码错误、失效或已使用时不重置密码，并保留当前输入',kinds.flatMap(k=>[`重置验证码${k}保留输入`,...['手机号','邮箱'].flatMap(ch=>[`重置${ch}验证码${k}后原密码仍可登录`,...['验证码','确认新密码'].map(f=>`重置${ch}验证码${k}保留${f}`)]),`重置邮箱验证码${k}保留新密码`]),[['SC-C5C29E0340B0D3','重置手机号验证码错误后原密码仍可登录'],['SC-4C849FF9CDF219','重置手机号验证码失效后原密码仍可登录'],['SC-F21F34FA495E87','重置手机号验证码已使用后原密码仍可登录']]]);
const [rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),records=[];
for(const [rid,text,required,mappings]of specs){
 const r=rules.规则.find(r=>r.规则标识===rid);assert.equal(r.条款,text);const all=required.map(point=>c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&p.规则标识.includes(rid)));assert(all.every(Boolean),`${rid}: ${required.filter((x,i)=>!all[i]).join('、')}`);
 for(const [id,point]of mappings){const p=c.场景契约.find(p=>p.场景标识===id),w=all.find(p=>p.验证子项===point);assert(p&&w);if(!p.尚缺内容.length)continue;assert.deepEqual(p.规则标识,[rid]);const original=structuredClone(p);
  Object.assign(p,structuredClone(w),{场景标识:id,规则标识:[rid],源场景类型:'密码原占位分支对应条件与结果复核',说明:'错误、失效及已使用验证码分别绑定自身的确定结果；手机号和邮箱、保留的输入字段及新旧密码登录各自保留独立覆盖，不把提示用例作为密码未修改的证明'});
  for(const row of v.逐项){const ids=[];for(const b of row.分支基线||[])if(b.源场景标识===id){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});ids.push(b.标识);touched.add(row.来源标识);}for(const rr of row.结果基线||[])if(rr.分支标识.some(b=>ids.includes(b)))rr.结果说明=p.用例契约.预期结果[0];}
  records.push({原分支场景:id,原始发现:original,当前条款:text,对应单结果:point,独立契约场景:[w.场景标识],条款全部义务复核:all.map(p=>({场景:p.场景标识,验证子项:p.验证子项})),复核说明:'先核对全部指定独立路径，再逐一保留原条件和结果去向；未读取候选或Excel反填'});
 }
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'密码校验逐条件及可观察结果独立复核，需重新绑定渲染',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/source-only-branch-completion.json`,prior=await read(report);await save(report,{...prior,复核:[...prior.复核,...records]});if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'密码校验逐原分支独立复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({补齐原始密码分支:records.length}));
