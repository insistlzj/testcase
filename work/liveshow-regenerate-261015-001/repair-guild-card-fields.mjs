import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const check=await runGeneratorPreflight(process.cwd()),base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/repair-guild-card-fields.mjs',file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/);
const proof=(line,证明内容)=>({路径:file,SHA256:fingerprint(raw),位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
const rows={
 'SC-4B8CBEFCF29945':{field:'名称',pre:'准备人员在后台G1详情独立记录当前正常保存的名称N0；不是从本条被测公会列表回抄',result:'G1名称等于后台独立记录的当前已保存名称N0'},
 'SC-601E642E1CCA85':{field:'公会ID',pre:'准备人员在后台G1详情独立记录系统生成的实际公会ID；不使用预设编号代替真实ID',result:'G1公会ID等于后台独立记录的实际公会ID'},
 'SC-EB30D260B64301':{field:'简介',pre:'准备人员已通过后台G1公会详情正常将简介保存为单字符G并确认保存成功；观察期间不更改简介',result:'G1简介显示G'}
};
const review='三条公会卡片字段草稿补为普通用户从我的进入公会中心、按实际ID搜索并核对指定公会的路径，保留原场景编号。G1须属于当前启用且本页配置展示范围，不用停用公会测试普通字段。名称和ID从后台详情独立记录，不回抄被测卡片；简介用单字符G避免引入省略布局断言。浏览不要求未入会或没有申请，避免为只读资料添加申请资格前置。本批不检查头像像素或美观，也不宣称其他公会关系及申请字段完成，全部未测。';
console.log(await refineContracts('user',p=>{
 const row=rows[p.场景标识];if(!row)return;
 p.字段修复历史??={原始契约:structuredClone(p.用例契约),原始缺口:structuredClone(p.尚缺内容),原因:review};
 p.场景=`验证公会中心的${row.field}对应指定公会`;p.验证子项=`公会列表的目标${row.field}映射`;p.执行角色='用户';p.目标端='用户App';p.入口='guild-management.html';p.页面=['guild-management.html'];
 p.用例契约={前置条件:['普通用户已登录；G1为当前启用且平台配置在公会中心展示的公会，已独立记录实际ID；观察期间无公会状态、展示配置或资料变更',row.pre],操作步骤:['进入我的','点击公会中心','输入G1完整实际公会ID','点击搜索',`查看G1卡片的${row.field}`],预期结果:[row.result],备注:['准备方法：由有公会查看权限的准备人员在后台公会列表进入G1详情读取当前已保存资料；简介场景另须编辑权限并正常保存，不直接修改数据存储']};
 p.入口证据=[...(p.入口证据||[]),proof(1023,'我的提供公会中心入口'),proof(2776,'列表显示当前公会资料'),proof(2780,'列表展示公会简介'),proof(2792,'展示范围和停用限制'),proof(2800,'名称或ID模糊匹配'),proof(16752,'后台系统生成公会ID'),proof(16756,'后台维护名称及简介')];
 p.优先级='P2';p.优先级依据='用户应准确识别当前浏览和申请的公会资料';p.用例类型='功能需求';p.尚缺内容=[];
 if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return review;
}));
const cp=d+'/requirement-coverage.json',cov=JSON.parse(await fs.readFile(cp)),units=JSON.parse(await fs.readFile(d+'/requirement-units.json'));
for(const row of cov.逐项){const byBranch=new Map((row.分支基线||[]).map(b=>[b.标识,b.源场景标识]));let changed=false;for(const rr of row.结果基线||[]){if(rr.分支标识.length!==1)continue;const replacement=rows[byBranch.get(rr.分支标识[0])];if(!replacement||rr.结果说明===replacement.result)continue;row.分支细化记录??=[];row.分支细化记录.push({原因:review,原始结果基线:structuredClone(rr)});rr.结果说明=replacement.result;changed=true;}if(changed)row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await fs.writeFile(cp,JSON.stringify(cov,null,2)+'\n');
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮公会列表三个原始字段场景源设计修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);
