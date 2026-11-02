import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const preflight=await runGeneratorPreflight(process.cwd());
const base='work/liveshow-regenerate-261015-001',d=base+'/guild',data=d+'/test-data/host-summary',script=base+'/make-host-statistics-data-preparable.mjs';
const files=[data+'/README.md',data+'/execution-record-template.json'],refs=await Promise.all(files.map(async 路径=>({路径,SHA256:fingerprint(await fs.readFile(路径)),位置:'完整文件',用途:'本轮正常业务准备方法与实际记录模板，不定义业务规则，不证明数据已准备'})));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const ref of refs)if(!m.输入文件.some(e=>e.路径===ref.路径))m.输入文件.push({路径:ref.路径,角色:'本次派生产物',内容类型:'本轮主播统计执行准备材料',允许定义业务规则:false,'SHA-256':ref.SHA256});await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
const changed=new Set();
await assertGeneratorPreflightCurrent(process.cwd(),preflight);
console.log(await refineContracts('guild',p=>{
 if(!p.说明?.includes('同一自然日存在入会前、关系有效期间、转出后的三段数据'))return;
 p.准备引用=refs;
 if(p.规则标识.includes('BR-DFCE86963DF01D')){
  const duration=p.验证子项.includes('时长'),fans=p.验证子项.includes('粉丝');
  p.用例契约.前置条件=[p.用例契约.前置条件[0],
   '准备人员已在本轮平台业务自然日D通过正常申请、退会和审核流程形成H1依次归属G0、G1、G2的三段关系，已记录实际ID、各段始末时间、D及其自然月；G1可查看H1历史数据，所观月份无其他本条同类事件',
   duration?'三段关系内各完成一场普通直播，独立记录原始场次ID、起止记录及时长M0、M1、M2，均大于零且互不相同；不得从被测汇总页抄取M1':fans?'六个实际ID已记录、原先未关注H1的普通测试用户在G0、G1、G2段分别完成1、2、3次关注，每人一次，无取关事件':'已有合法上架普通礼物G，已记录实际ID及当时单价P（正整数金币）；普通测试用户在G0、G1、G2段分别完成1、2、3笔各1件成功赠送，余额充足、期间不改价，无运营金币、幸运礼物、退款或其他收益'];
  p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s==='选择自定义日期范围12/10/2026至12/10/2026'?'选择自定义日期范围为已记录的业务自然日D':s.startsWith('查看2026年10月')?`查看已记录D${p.验证子项.startsWith('日')?'当日':'所在自然月行'}的${duration?'直播时长':fans?'新增粉丝':'收益'}`:s);
  p.用例契约.预期结果=[duration?'直播时长与独立记录的G1场次时长M1一致':fans?'新增粉丝为2人':'收益为2×P金币（P为执行前已记录的实际普通礼物单价）'];
  p.用例契约.备注=['执行准备：'+data+'/README.md 第2节；复制执行记录模板，先按正常业务完成准备并填入实际D、场次及礼物数据；本轮未运行业务操作'];
 }else p.用例契约.备注=[...p.用例契约.备注.filter(s=>!s.startsWith('执行准备：'+data+'/README.md')),'执行准备：'+data+'/README.md 第3节；各条使用独立测试主播，按正常业务形成真实及虚拟金币记录，不清零历史交易'];
 changed.add(p.场景标识);
 return p.说明.split(' 准备必要性复核：')[0]+' 准备必要性复核：移除固定过去日期和无必要的大量关注账号；本轮用实际D、独立场次时长M1和礼物单价P，经当前正常业务准备，六个关注账号足以区分三段关系。等级边界另给正常准备路径，不假设可直接写数据库。准备引用只提供方法及待填记录，不充当业务依据或已发生记录。';
}));
const c=JSON.parse(await fs.readFile(d+'/independent-source-contracts.json')),cov=JSON.parse(await fs.readFile(d+'/requirement-coverage.json')),units=JSON.parse(await fs.readFile(d+'/requirement-units.json')),byId=new Map(c.场景契约.map(p=>[p.场景标识,p]));
for(const row of cov.逐项){let touched=false;for(const b of row.分支基线||[])if(changed.has(b.源场景标识)){const p=byId.get(b.源场景标识);for(const result of row.结果基线.filter(r=>r.分支标识.includes(b.标识)))result.结果说明=p.用例契约.预期结果[0];touched=true;}if(touched)row.分支基线复核={说明:'当前原文不变；修正固定历史日期及数据准备方法，具体预期随实际测试输入确定，原场景标识保持',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:'仅修正10条当前主播统计设计的实际准备方法及对应结果基线，其他缺口保留',内容SHA256:reviewHash(cov)};await fs.writeFile(d+'/requirement-coverage.json',JSON.stringify(cov,null,2)+'\n');
const next=JSON.parse(await fs.readFile(mp));if(!next.输入文件.some(e=>e.路径===script))next.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮主播统计准备方法与结果基线同步修正',允许定义业务规则:false});for(const e of next.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(next,null,2)+'\n');
await assertGeneratorPreflightCurrent(process.cwd(),preflight);
