import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const check=await runGeneratorPreflight(process.cwd()),base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/repair-blacklist-fields.mjs';
const image=d+'/test-data/image-A.png',imgSha=fingerprint(await fs.readFile(image)),file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/);
const proof=(line,证明内容)=>({路径:file,SHA256:fingerprint(raw),位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
const rows={
 'SC-7CD30FBE727EE1':{field:'头像',description:'验证黑名单显示被拉黑账号已生效头像',point:'黑名单账号头像对应',pre:['用户A已登录，已独立记录A及不同账号B的实际ID；A尚未拉黑B，后续无资料或拉黑状态变更','B通过自己的资料编辑页正常上传本条图片A并保存，头像合规审核通过且已经生效；已独立记录B当前昵称用于列表识别'],result:'B的黑名单头像对应独立准备且已生效的图片A'},
 'SC-1D553685BEC9F8':{field:'昵称',description:'验证黑名单保留被拉黑对象当前昵称',point:'黑名单账号昵称对应',pre:['用户A已登录，已独立记录A及不同账号B的实际ID；A尚未拉黑B，后续无资料或拉黑状态变更','B通过自己的资料编辑页正常保存昵称BlackTarget1，合规审核通过且已经生效；已在拉黑前独立记录该昵称，A列表中无同名账号'],result:'B的黑名单昵称为BlackTarget1'}
};
const review='将原有两个字段草稿补为正常可准备路径，保留原场景和分支编号；头像使用真实本轮图片，先通过正常资料审核并生效，不以待审头像为预期。昵称是短于20字符的测试输入，不是业务默认值。A从B公开主页确认拉黑，再从我的进入黑名单；预期来自B独立已生效资料，不回抄被测黑名单。头像只核对对应对象及图片内容，不校验像素、裁剪或视觉美观。无实际账号修改或拉黑，全部未测。';
console.log(await refineContracts('user',p=>{
 const r=rows[p.场景标识];if(!r)return;
 p.字段修复历史??={原始契约:structuredClone(p.用例契约),原始缺口:structuredClone(p.尚缺内容),原因:review};
 p.场景=r.description;p.验证子项=r.point;p.执行角色='用户';p.目标端='用户App';p.入口='blacklist-management.html';p.页面=['blacklist-management.html'];
 p.用例契约={前置条件:r.pre,操作步骤:['进入B的公开用户主页','点击更多','点击拉黑','点击确认拉黑','进入我的','点击黑名单',`查看B的${r.field}`],预期结果:[r.result],备注:r.field==='头像'?[`测试数据：图片A使用实际文件${image}`]:[]};
 p.入口证据=[...(p.入口证据||[]),proof(2737,'公开主页提供拉黑确认入口'),proof(5301,'头像上传后须审核生效'),proof(5305,'昵称最多20字符并审核'),proof(5325,'资料审核通过后生效')];
 if(r.field==='头像')p.准备引用=[{路径:image,SHA256:imgSha,位置:'完整文件',用途:'本条正常头像准备图片，禁止作为业务规则'}];
 p.优先级='P2';p.优先级依据='拉黑对象头像与昵称需准确识别，避免对错误对象解除限制';p.用例类型='功能需求';p.尚缺内容=[];
 if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return review;
}));
const cp=d+'/requirement-coverage.json',cov=JSON.parse(await fs.readFile(cp)),units=JSON.parse(await fs.readFile(d+'/requirement-units.json'));
for(const r of cov.逐项){const branchScene=new Map((r.分支基线||[]).map(b=>[b.标识,b.源场景标识]));let changed=false;for(const rr of r.结果基线||[]){if(rr.分支标识.length!==1)continue;const row=rows[branchScene.get(rr.分支标识[0])];if(!row||rr.结果说明===row.result)continue;r.分支细化记录??=[];r.分支细化记录.push({原因:review,原始结果基线:structuredClone(rr)});rr.结果说明=row.result;changed=true;}if(changed)r.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===r.来源标识),r)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await fs.writeFile(cp,JSON.stringify(cov,null,2)+'\n');
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮黑名单两个原始场景源设计修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
await assertGeneratorPreflightCurrent(process.cwd(),check);
