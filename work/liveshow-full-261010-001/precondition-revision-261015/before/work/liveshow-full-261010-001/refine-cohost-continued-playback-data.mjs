import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const [c,v,u]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(n=>read(task+'/'+n))),updated=new Map();
for(const p of c.场景契约.filter(x=>/^(H1结束后H2|H2结束后H1)原场次仍可播放$/.test(x.验证子项))){
 const other=p.验证子项.includes('后H2')?'H2':'H1';
 p.原持续播放数据??=structuredClone(p.用例契约.前置条件);
 p.用例契约.前置条件[0]=p.用例契约.前置条件[0].replace(/触发后H[12]原场次仍持续推送可区分于触发前的实时画面，不使用本地主播预览或缓存片段/,`${other}本人的摄像头持续采集并发送带连续时标的测试画面，时标可区分于触发前的片段；不预设服务端原场次状态或观众客户端的播放结果，观察不使用本地主播预览或缓存片段`);
 updated.set(p.场景标识,p);
}
assert.equal(updated.size,2);
for(const row of v.逐项){let changed=false;for(const b of row.分支基线||[]){const p=updated.get(b.源场景标识);if(p){b.用例契约=structuredClone(p.用例契约);changed=true;}}if(changed){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'仅修正新连麦结束观察的数据准备，准备发送的连续时标而不把待测播放结果写成前提；保留原标识和原始数据',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}}
sealCoverageBranches(u,v);await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',v);
for(const end of ['user','guild','admin']){const path=family+'/'+end+'/generation-input-manifest.json',m=await read(path),script=family+'/refine-cohost-continued-playback-data.mjs';if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前连麦结束播放数据前提修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({修正新契约:updated.size}));
