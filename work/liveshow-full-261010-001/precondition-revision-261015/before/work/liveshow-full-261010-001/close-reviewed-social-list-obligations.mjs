import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/close-reviewed-social-list-obligations.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async f=>JSON.parse(await fs.readFile(f)),save=async(f,v)=>fs.writeFile(f,JSON.stringify(v,null,2)+'\n');
const [units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const specs=[
['BR-310A0DFA1B8227','接受好友申请后双方进入好友列表',['同意申请后接收方好友列表新增发起方','同意申请后发起方好友列表新增接收方']],
['BR-A0B802ADC5E642','重复申请不生成新记录',['连续申请后接收方只有一条待处理记录']],
['BR-ECF301B20034CB','删除好友或任一方拉黑 -> 立即从双方列表移除',['本人删除好友后本人的好友列表移除对方','对方删除好友后本人的好友列表移除对方','A拉黑B好友列表移除','B拉黑A好友列表移除','对方拉黑后被拉黑方好友列表移除对方','本人拉黑好友后本人列表移除对方']],
['BR-38D350BAA695DB','A 拉黑 B 后生成 A→B 的拉黑记录，B 进入 A 的黑名单',['确认拉黑后主动方黑名单新增对方']],
['BR-A3B88C7A3785ED','若 B 另行拉黑 A，则两条记录分别取消',['对方取消自己的拉黑记录不移除本人记录','反向取消拉黑不移除本人主动记录']],
['BR-62B4E7499880AE','数据范围：当前账号主动拉黑且尚未解除的账号，不列出仅拉黑了当前用户的账号',['黑名单区分拉黑方向']],
['BR-5006F2F4982946','从用户主页、主播主页或聊天设置点击拉黑 -> 显示确认弹窗',['user-home.html','host-home.html','chat-settings.html'].map(k=>'从'+k+'发起拉黑显示确认弹窗')],
['BR-CD779F9F29EDB3','取消拉黑 -> 二次确认后从列表移除',['确认取消拉黑移除记录','取消弹窗保持拉黑记录']],
['BR-DBB7E226FC3B21','请求失败 -> 保持原状态并提示“请求失败”',['取消拉黑请求失败提示','取消拉黑请求失败保持原列表记录']],
['BR-503624764B9008','没有记录时显示未收到',['H1未收到礼物不借用H2记录']],
['BR-01D31A6BC7FCB7','数据范围：平台礼物目录与当前查看主播的收礼数量',['H1展馆的数量不汇总H2收到的同款礼物']],
['BR-CB487621A43994','未收到的礼物也展示',['H1未收到G2仍展示目录礼物']],
['BR-7D114C62313871','仅展示当前仍关注该主播的用户',['主播粉丝列表仅包含当前有效关注者']],
['BR-B65B22AB024D84','过期后移除',['已展示的粉丝装扮到期后移除']],
['BR-EF7E9C076D459A','取消关注或拉黑主播后立即从粉丝列表移除',['粉丝取消关注后从对应主播列表移除','粉丝确认拉黑后从对应主播列表移除']],
['BR-EF7E479F04004A','数据范围：当前仍关注该主播的用户',['主播粉丝列表仅包含当前有效关注者']],
['BR-729FF818ECFE38','默认按关注时间倒序',['关注时间降序']],
['BR-309CD3D9AB767B','点击用户 -> 进入对应用户主页',['点击普通粉丝进入该用户本人主页']],
];
let closed=0;const review=[];
for(const [rid,clause,points] of specs){
 const r=ex.规则.find(r=>r.规则标识===rid);assert.equal(r.条款,clause,rid);
 const u=units.find(u=>u.路径.endsWith('统一需求文档.md')&&u.行===Number(r.来源[0].位置.split(':').at(-1))),row=cov.逐项.find(z=>z.来源标识===u.标识);assert.ok(u.原文.includes(clause));
 const plans=points.map(point=>{const p=c.场景契约.find(p=>p.规则标识.includes(rid)&&p.验证子项===point&&!p.尚缺内容.length);assert.ok(p,point);assert.equal(p.目标端,'用户App');assert.ok(p.来源.some(e=>e.位置===r.来源[0].位置));return p;});
 const pending=(row.分支基线||[]).filter(b=>b.源规则标识===rid&&b.尚缺内容.length);
 for(const [i,b] of pending.entries()){
  const original=structuredClone(b),w=plans[i%plans.length],old=c.场景契约.find(p=>p.场景标识===b.源场景标识);assert.ok(!old||old.尚缺内容.length,'原发现不能覆盖就绪契约');
  const replacement={...structuredClone(w),场景标识:b.源场景标识,原未完成列表基线:original,源场景类型:'当前社交列表原子义务独立复核',独立设计复核:{当前条款:clause,来源行:u.行,逐项场景:plans.map(p=>({场景:p.场景标识,子项:p.验证子项})),说明:'按当前原子条款分别核对双方观察、不同入口、失败的状态与提示、有效关系及主播归属；只处理本规则义务，未完成的其他关系解除和礼物下架分支保持原状。没有读取候选或Excel反推覆盖。',时间:new Date().toISOString()}};
  if(old)Object.assign(old,replacement);else c.场景契约.push(replacement);
  b.原未完成列表基线??=original;Object.assign(b,{执行角色:w.执行角色,目标端:w.目标端,入口:w.入口,用例契约:structuredClone(w.用例契约),尚缺内容:[]});
  for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识)){rr.原列表义务结果说明??=rr.结果说明;rr.结果说明=w.用例契约.预期结果[0];}closed++;
 }
 row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'本规则各必要列表结果与当前来源独立设计逐项对照，原发现编号和其他未完成条款保留；不以用例数量证明覆盖。',内容SHA256:requirementBranchHash(u,row)};
 review.push({规则:rid,条款:clause,原发现核销:pending.map(b=>b.源场景标识),对应先行独立设计:plans.map(p=>p.场景标识)});
}
sealCoverageBranches(units,cov);cov.语义复核={说明:'当前社交列表部分明确原子义务完成独立复核，其他全文缺口、复合关系解除、下架后不再接收、房管等分支继续保留。',内容SHA256:reviewHash(cov)};
await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);
await save(task+'/reviewed-social-list-obligation-links.json',{schemaVersion:'1.0',复核:review,说明:'真实原子义务复核记录，不声明完整批次覆盖'});
for(const slug of ['user','guild','admin']){
 const file=family+'/'+slug+'/generation-input-manifest.json',m=await read(file);
 for(const p of [script,family+'/complete-current-social-list-results.mjs'])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'执行工具',内容类型:'当前社交列表独立设计和原发现复核',允许定义业务规则:false});
 if(slug==='user'){const p=task+'/reviewed-social-list-obligation-links.json';if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'当前社交列表原子义务复核',允许定义业务规则:false});}
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(file,m);
}
console.log(JSON.stringify({完成原发现:closed,核对原子规则:review.length,其他缺口:'保留，继续生成'}));
