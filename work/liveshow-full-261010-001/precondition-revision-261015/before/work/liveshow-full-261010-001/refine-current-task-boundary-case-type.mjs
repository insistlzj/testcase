import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',p=family+'/user/independent-source-contracts.json',c=JSON.parse(await fs.readFile(p));let n=0;
for(const scene of c.场景契约)if(scene.用例类型==='边界值'&&/修改后(当日边界前|次日边界起)/.test(scene.验证子项)){scene.原用例类型??=scene.用例类型;scene.用例类型='逻辑校验';scene.类型修正说明='边界值是测试设计方法，统一JSON用例类型使用逻辑校验；保留场景标识及业务契约';n++;}
assert.equal(n,18);await fs.writeFile(p,JSON.stringify(c,null,2)+'\n');
for(const end of ['user','guild','admin']){const mp=family+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp)),script=family+'/refine-current-task-boundary-case-type.mjs';if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'统一枚举中的时间边界场景类型修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}console.log(JSON.stringify({修正类型:n}));
