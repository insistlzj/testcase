import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const publicCheck=await runGeneratorPreflight(process.cwd());
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/repair-report-attachment-designs.mjs',f=d+'/test-data/report-attachments';
const paths={图片A:d+'/test-data/image-A.png',图片B:d+'/test-data/image-B.png',图片C:d+'/test-data/image-C.png',图片D:f+'/image-D.png',视频A:f+'/video-A.mp4',视频B:f+'/video-B.mp4',视频C:f+'/video-C.mp4'};
const rows={
 'SC-F0728DD902BE3A':{materials:['图片A','图片B','图片C'],result:'已选凭证集合为[图片A / 图片B / 图片C]'},
 'SC-3C195C3C660AFD':{materials:['图片A','视频B','图片C'],result:'已选凭证集合为[图片A / 视频B / 图片C]'},
 'SC-BF92CC5DA46908':{materials:['视频A','视频B','视频C'],result:'已选凭证集合为[视频A / 视频B / 视频C]'},
 'SC-62AD98947D60D2':{materials:['图片A','视频B','图片C','图片D'],result:'已选凭证集合为[图片A / 图片C / 图片D]'},
 'SC-417B18D5F5D07E':{materials:['图片A','视频B','图片C','图片D'],result:'已选凭证数量仍为3',steps:['尝试通过添加凭证入口上传图片D','查看已选凭证数量']}
};
const hashes=new Map();for(const p of Object.values(paths))hashes.set(p,fingerprint(await fs.readFile(p)));
const reason='仅核对已选凭证集合或合计上限，不从展示已选凭证推导固定排序，也不强制添加入口采用禁用或隐藏。三个视频已经本机真实解码，图片D实际存在；素材检查不等于App上传或业务测试已执行。保持原场景编号及其他原分支，具体输入通过当前本端文件准备。';
console.log(await refineContracts('user',p=>{const row=rows[p.场景标识];if(!row)return;
 p.附件设计复核??={原始契约:structuredClone(p.用例契约),原始准备引用:structuredClone(p.准备引用||[]),原因:reason};
 p.用例契约.预期结果=[row.result];if(row.steps)p.用例契约.操作步骤=row.steps;
 p.用例契约.备注=row.materials.map(name=>`测试数据：${name}使用已提供文件${paths[name]}`);p.用例契约.备注.push('执行准备：'+f+'/README.md；仅本轮素材及已解码视频，未实际上传或执行用例');
 p.准备引用=row.materials.map(name=>({路径:paths[name],SHA256:hashes.get(paths[name]),位置:'完整文件',用途:`${name}的本轮测试准备素材，禁止作为业务规则`}));
 if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
 return reason;
}));
const cp=d+'/requirement-coverage.json',cov=JSON.parse(await fs.readFile(cp)),units=JSON.parse(await fs.readFile(d+'/requirement-units.json'));
for(const r of cov.逐项){const byBranch=new Map((r.分支基线||[]).map(b=>[b.标识,b.源场景标识]));let changed=false;for(const result of r.结果基线||[]){if(result.分支标识.length!==1)continue;const row=rows[byBranch.get(result.分支标识[0])];if(!row||result.结果说明===row.result)continue;r.分支细化记录??=[];r.分支细化记录.push({原因:reason,原始结果基线:structuredClone(result)});result.结果说明=row.result;changed=true;}if(changed)r.分支基线复核={说明:reason,内容SHA256:requirementBranchHash(units.find(u=>u.标识===r.来源标识),r)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:'当前举报附件五条设计的数据和单一观察结果已修正，其他未完成来源仍保留，不宣称整批完成',内容SHA256:reviewHash(cov)};await assertGeneratorPreflightCurrent(process.cwd(),publicCheck);await fs.writeFile(cp,JSON.stringify(cov,null,2)+'\n');
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const p of [f+'/image-D.png',f+'/video-A.mp4',f+'/video-B.mp4',f+'/video-C.mp4',f+'/video-material-verification.json',f+'/README.md'])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'本轮举报附件实际测试素材及素材解码检查，未执行业务',允许定义业务规则:false});for(const p of [script,base+'/generate-report-videos.swift'])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'执行工具',内容类型:'本轮附件源设计修正及本机生成、解码视频素材工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');

await assertGeneratorPreflightCurrent(process.cwd(),publicCheck);
