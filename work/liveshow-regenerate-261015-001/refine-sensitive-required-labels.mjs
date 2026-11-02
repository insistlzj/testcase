import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const d='work/liveshow-regenerate-261015-001/admin',script='work/liveshow-regenerate-261015-001/refine-sensitive-required-labels.mjs';
console.log(await refineContracts('admin',p=>{
 if(!['敏感词必填资料','敏感词为空时不新增规则','替换内容为空时不新增规则','后台账号必填字段'].includes(p.验证子项))return;
 const label=p.场景.includes('缺少敏感词')?'敏感词':p.场景.includes('缺少替换内容')?'替换内容':p.场景.includes('缺少姓名')?'姓名':'后台账号';
 const point=label+'为空时不新增'+(['姓名','后台账号'].includes(label)?'账号':'规则');
 if(p.验证子项===point)return;
 p.验证子项=point;
 if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
 return p.说明+' 测试点名称明确指出本条清空的是敏感词或替换内容，保留原始来源、场景标识、操作和单一结果。';
}));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));
if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮敏感词具体字段名称修正',允许定义业务规则:false});
for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));
await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
