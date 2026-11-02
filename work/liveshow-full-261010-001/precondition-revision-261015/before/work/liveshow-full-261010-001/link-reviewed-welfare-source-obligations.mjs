import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`;await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const [extraction,contracts,coverage,units,manifest]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));
const mappings=new Map([
 ['点击进入邀请好友页',['福利邀请卡片进入邀请好友']],
 ['点击进入充值页',['福利充值卡片进入充值页面']],
 ['领取成功后显示「已签到」并禁用',['签到成功显示已签到','签到成功禁止再次点击']],
 ['完成后显示领取',['观看直播','送出礼物','分享直播间'].map(k=>`${k}达成未领显示领取入口`)],
 ['每日签到无周期，其余三个任务每日刷新进度',['今日仅登录不增加签到天数',...['观看直播','送出礼物','分享直播间'].map(k=>`${k}次日进度归零`)]],
 ['连续天数以手动签到成功为准，仅登录不计为签到',['今日仅登录不增加签到天数','本日手动签到后连续天数由2增3']],
 ['签到关闭后保留签到区域并禁用按钮，其余任务关闭后立即隐藏',['关闭签到后仍保留签到业务区域','关闭签到按钮禁用',...['观看直播','送出礼物','分享直播间'].map(k=>`${k}关闭后隐藏`)]],
 ['游客可浏览并进入邀请好友页',['游客可以浏览福利页','游客福利邀请入口允许浏览']]
]);
let linked=0;
for(const r of extraction.规则.filter(r=>r.页面[0]==='welfare-center.html'&&r.来源.every(e=>e.证据类型!=='当前MainBasis全文条款'))){
 const points=mappings.get(r.条款);if(!points)continue;
 const plans=points.flatMap(point=>contracts.场景契约.filter(p=>p.验证子项===point&&!p.尚缺内容.length));
 assert.ok(points.every(point=>plans.some(p=>p.验证子项===point)),r.条款);
 for(const p of plans){assert.equal(p.目标端,'用户App');assert.ok(p.来源.some(e=>e.页面==='welfare-center.html')||(p.验证子项==='游客可以浏览福利页'&&p.页面[0]==='welfare-center.html'&&p.来源.some(e=>e.页面==='live-plaza.html'&&e.原文.includes('并可进入福利页、邀请好友页'))));assert.ok(p.入口.startsWith('liveshow-proto/prototype/pages/user/'));
  const contractId=`RC-${fingerprint([p.执行角色,p.目标端,p.入口,p.用例契约]).slice(0,16).toUpperCase()}`;p.结果契约标识=contractId;
  if(!p.规则标识.includes(r.规则标识)){p.规则标识.push(r.规则标识);p.同义来源关联??=[];p.同义来源关联.push({规则标识:r.规则标识,直接条款:r.条款,结果契约标识:contractId,依据:'逐项回读同页字段和业务条款，保留各自直接原文；本映射仅对应上述指定动作或观察结果，复合义务的其余分支继续核对'});linked++;}
  for(const e of r.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);
  for(const row of coverage.逐项)for(const result of row.结果基线||[])if(result.分支标识.some(id=>row.分支基线.some(b=>b.标识===id&&b.源场景标识===p.场景标识)))result.结果契约标识=contractId;
 }
}
for(const row of coverage.逐项){if(!row.分支基线?.length)continue;const hash=requirementBranchHash(units.find(u=>u.标识===row.来源标识),row);if(row.分支基线复核?.内容SHA256===hash)continue;row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'依据当前MainBasis逐项核对上述同义来源，关联先行独立场景的单一结果；未读取候选用例或Excel，保留所有未覆盖义务',内容SHA256:hash};}
sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
const script=`${family}/link-reviewed-welfare-source-obligations.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'同页福利条款与先行独立结果的显式语义关联',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
console.log(JSON.stringify({同页语义关联:linked,新增业务用例:0}));
