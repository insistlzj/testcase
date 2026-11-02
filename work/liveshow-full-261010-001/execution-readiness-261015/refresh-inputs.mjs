import fs from 'node:fs/promises';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
const f='work/liveshow-full-261010-001',dir=f+'/execution-readiness-261015';
const scripts=['scripts/execution-preparation.mjs','scripts/execution-preparation.test.mjs',f+'/current-record-preparation.mjs',dir+'/revise-designs.mjs',dir+'/isolate-unprepared.mjs',dir+'/refresh-inputs.mjs',dir+'/build-overlay.mjs',dir+'/publish.py',dir+'/prepare-publication.mjs',dir+'/extract-native.py'];
for(const slug of ['user','guild','admin']){
 const file=f+'/'+slug+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(file));
 for(const p of scripts){try{await fs.access(p);}catch{continue;}if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'执行工具',内容类型:'当前执行准备检查及交付工具，不是业务规则来源',允许定义业务规则:false});}
 const native=dir+'/'+slug+'-native.json';
 if(!m.输入文件.some(e=>e.路径===native))m.输入文件.push({路径:native,角色:'样式参照',内容类型:'当前工作簿布局及排期参考，不作为业务规则或用例正文输入',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));
 await fs.writeFile(file,JSON.stringify(m,null,2)+'\n');
}
