import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const check=await runGeneratorPreflight(process.cwd()),base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/repair-user-home-fields.mjs';
const file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),image=d+'/test-data/image-A.png',imageSha=fingerprint(await fs.readFile(image));
const proof=(line,证明内容)=>({路径:file,SHA256:fingerprint(raw),位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
const rows={
 'SC-0D1C11076D4E46':{field:'头像',setup:'B已在自己的资料编辑页正常上传本条图片A并保存，头像已通过审核且生效',result:'当前查看对象头像对应B独立准备且已生效的图片A'},
 'SC-A9924BF1384A85':{field:'昵称',setup:'B已在自己的资料编辑页正常保存昵称ProfileTarget1，审核通过且生效；A昵称不同',result:'当前查看对象昵称为ProfileTarget1'},
 'SC-82CBF5DD0F8BFB':{field:'用户ID',setup:'已在B自己的我的页面独立记录系统生成的实际用户ID，不用当前被测公开主页回抄预期',result:'当前查看对象用户ID等于独立记录的B实际用户ID'},
 'SC-AEBB06539DE375':{field:'签名',setup:'B已在自己的资料编辑页正常保存签名SignatureB1并确认保存生效；A签名不同',result:'当前查看对象签名为SignatureB1'}
};
const review='原有用户主页四条字段草稿改为当前可独立准备的指定账号数据，保留SC标识和原始快照。查看者A与非主播B分开，不用A本人资料证明B主页；从首页正常按B完整ID搜索再点击结果进入用户主页。头像昵称须审核通过生效，签名正常保存，ID由B自己我的页面独立记录，不在被测页面回抄。短文本为本条输入，不是默认值。图片只核对对象对应和素材内容，不做像素视觉验收。有效装扮草稿仍需独立设计，不因四个字段完成而标记整份资料完全覆盖；全部未测。';
console.log(await refineContracts('user',p=>{
 const r=rows[p.场景标识];if(!r)return;
 p.字段修复历史??={原始契约:structuredClone(p.用例契约),原始缺口:structuredClone(p.尚缺内容),原因:review};
 p.场景=`验证查看其他账号时${r.field}对应目标资料`;p.验证子项=`公开主页的目标${r.field}隔离`;p.执行角色='用户';p.目标端='用户App';p.入口='user-home.html';p.页面=['user-home.html'];
 p.用例契约={前置条件:['用户A已登录，普通非主播账号B与A不同；已独立记录B实际用户ID，期间两者资料及主播身份不变',r.setup],操作步骤:['进入首页','点击搜索','输入B完整用户ID','点击搜索','点击B的结果行',`查看公开用户主页的${r.field}`],预期结果:[r.result],备注:r.field==='头像'?[`测试数据：图片A使用实际文件${image}`]:[]};
 p.入口证据=[...(p.入口证据||[]),proof(3153,'公开主页展示目标账号资料'),proof(5301,'头像修改审核'),proof(5305,'昵称修改审核'),proof(5309,'签名选填且最多80字符'),proof(5325,'审核通过生效及各字段分别保存')];
 if(r.field==='头像')p.准备引用=[{路径:image,SHA256:imageSha,位置:'完整文件',用途:'本条正常头像准备图片，禁止定义业务规则'}];
 p.优先级='P2';p.优先级依据='公开主页须准确展示实际查看对象资料，避免串用登录者或其他账号内容';p.用例类型='功能需求';p.尚缺内容=[];
 if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return review;
}));
const cp=d+'/requirement-coverage.json',cov=JSON.parse(await fs.readFile(cp)),units=JSON.parse(await fs.readFile(d+'/requirement-units.json'));
for(const r of cov.逐项){const ids=new Map((r.分支基线||[]).map(b=>[b.标识,b.源场景标识]));let changed=false;for(const rr of r.结果基线||[]){if(rr.分支标识.length!==1)continue;const row=rows[ids.get(rr.分支标识[0])];if(!row||rr.结果说明===row.result)continue;r.分支细化记录??=[];r.分支细化记录.push({原因:review,原始结果基线:structuredClone(rr)});rr.结果说明=row.result;changed=true;}if(changed)r.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===r.来源标识),r)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await fs.writeFile(cp,JSON.stringify(cov,null,2)+'\n');
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮公开主页四个原始场景源设计修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
await assertGeneratorPreflightCurrent(process.cwd(),check);
