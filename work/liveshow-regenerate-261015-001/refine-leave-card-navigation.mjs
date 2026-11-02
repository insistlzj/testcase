import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/refine-leave-card-navigation.mjs';
console.log(await refineContracts('user',p=>{
 if(!p.用例契约.操作步骤.includes('按已记录的公会G1实际ID定位卡片'))return;
 p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s==='按已记录的公会G1实际ID定位卡片'?'查看已记录的公会G1实际ID对应的卡片':s);
 return p.说明+' 以查看指定实际ID卡片表述现有列表观察，不添加无依据的搜索入口。';
}));
const mp=base+'/user/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮退会关系卡片动作表述修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
