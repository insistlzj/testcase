import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/guild`,script=`${family}/refine-guild-notification-detail-preparation.mjs`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async n=>JSON.parse(await fs.readFile(`${task}/${n}`)),save=async(n,v)=>fs.writeFile(`${task}/${n}`,JSON.stringify(v,null,2)+'\n');
const [units,coverage,catalog,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','generation-input-manifest.json'].map(read)),touched=new Set(),audit=[];
for(const p of catalog.场景契约){
 if(!p.验证子项?.startsWith('N1')&&!p.验证子项?.startsWith('进入N1')&&!p.验证子项?.startsWith('无关联记录通知'))continue;
 if(p.页面[0]!=='guild-notification-detail.html')continue;
 const before=fingerprint(p.用例契约),original=structuredClone(p.用例契约);
 p.用例契约.前置条件=p.用例契约.前置条件.map(s=>s==='J1的实际处理者为平台管理员P1，处理结果平台终审通过；另有其他申请J2和通知N2作为非目标记录'?'J1的实际处理结果平台终审通过；N1生成时保存的业务处理信息已经从本单事件核对并记录为I1，用于对照详情正文；另有其他申请J2和通知N2作为非目标记录':s);
 if(p.验证子项==='N1正文采用J1实际处理信息')p.用例契约.预期结果=['正文处理信息与N1生成时保存的业务处理信息I1一致'];
 if(p.验证子项==='N1关联记录无权限时不显示业务入口')p.用例契约.前置条件=['公会长C1当前正常登录G1且可查看通知详情；可控测试服务仅在通知N1的关联业务查询中返回申请J1无查看权限的判定，通知详情查询仍正常；无并发权限变化','G1通知N1关联已存在申请J1，N1未读；本条不通过未定义的后台权限开关准备数据'];
 if(before===fingerprint(p.用例契约))continue;
 audit.push({场景:p.场景标识,原契约:original,说明:'处理信息按实际通知内容核对，不假定必须显示管理员姓名；无权限分支通过受控关联查询准备，不编造后台配置入口'});
 for(const row of coverage.逐项){const branches=row.分支基线?.filter(b=>b.源场景标识===p.场景标识)||[];if(!branches.length)continue;for(const b of branches)b.用例契约=p.用例契约;const ids=new Set(branches.map(b=>b.标识));for(const r of row.结果基线)if(r.分支标识.some(id=>ids.has(id)))r.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'回读通知详情正文和业务入口权限条件，完善数据准备与单一观察，不将处理者字段或未定义权限配置作为产品要求',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,coverage);await save('requirement-coverage.json',coverage);await save('independent-source-contracts.json',catalog);
const report='guild-notification-detail-preparation-review.json',prior=await read(report).catch(()=>({复核:[]}));await save(report,{复核:[...prior.复核,...audit]});for(const [路径,角色]of[[script,'执行工具'],[`${task}/${report}`,'本次派生产物']])if(!manifest.输入文件.some(e=>e.路径===路径))manifest.输入文件.push({路径,角色,内容类型:'公会通知详情数据准备复核',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',manifest);console.log(JSON.stringify({准备复核:audit.length}));
