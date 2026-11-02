import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=family+'/refine-current-blacklist-case-labels.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async f=>JSON.parse(await fs.readFile(f)),save=async(f,v)=>fs.writeFile(f,JSON.stringify(v,null,2)+'\n');
const path=family+'/user/independent-source-contracts.json',c=await read(path),changes=[];
for(const p of c.场景契约){
 if(!['确认或取消拉黑后的单一关系结果','拉黑确认或取消后的群聊与申请访问'].includes(p.场景))continue;
 const before={场景标识:p.场景标识,场景:p.场景,验证子项:p.验证子项,契约SHA256:fingerprint(p.用例契约)};
 p.场景='验证'+p.场景;
 for(const [a,b] of [['user-home.html','用户主页'],['host-home.html','主播主页'],['chat-settings.html','聊天设置']])p.验证子项=p.验证子项.replaceAll(a,b);
 if(p.验证子项.length>30)throw Error(p.验证子项);
 changes.push({...before,修改后场景:p.场景,修改后子项:p.验证子项});
}
await fs.writeFile(family+'/user/blacklist-label-refinement-261014.json',JSON.stringify({说明:'仅修正LANG-01描述前缀和子项长度，场景标识、证据、契约、业务结论均保留',修改:changes},null,2)+'\n',{flag:'wx'});
await save(path,c);
for(const slug of ['user','guild','admin']){
 const f=family+'/'+slug+'/generation-input-manifest.json',m=await read(f);
 if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前用例描述与子项长度局部修正',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(f,m);
}
console.log(JSON.stringify({局部描述修正:changes.length,业务契约改动:0}));
