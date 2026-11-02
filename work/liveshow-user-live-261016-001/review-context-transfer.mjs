import fs from 'node:fs/promises';
import {fingerprint,reviewHash} from '../../scripts/requirement-traceability.mjs';
const d='work/liveshow-user-live-261016-001/basis',read=async n=>JSON.parse(await fs.readFile(d+'/'+n,'utf8'));
const units=await read('context-units.json'),r=await read('context-transfer.json'),bySource=new Map(units.来源.map(u=>[u.标识,u]));
const annotations=units.来源.filter(u=>u.路径.endsWith('/prototype/annotations/user.js'));
const index=units.来源.filter(u=>u.路径.endsWith('/prototype/index.html'));
const links=new Map(r.逐项.map(v=>[v.来源标识,v]));
let linked=0;
for(const t of units.目标.filter(u=>u.路径.endsWith('/01-用户主播App-项目需求清单.md')&&u.行>224)){
 const s=annotations.find(u=>u.原文.includes(JSON.stringify(t.原文)))
  || (/^### /u.test(t.原文) ? annotations.find(u=>u.原文.includes(JSON.stringify(t.原文.slice(4)))) : null);
 let source=s;
 if(!source&&t.原文.startsWith('{"页面标识":')){
  const page=JSON.parse(t.原文);source=index.find(u=>u.原文.includes(JSON.stringify(page.页面标识)))||annotations.find(u=>u.原文.includes(JSON.stringify(page.页面标识)));
 }
 if(source){const row=links.get(source.标识);row.去向='已同步';row.说明='完整批注字符串或页面键从当前源代码解码后逐字定位；包装对象不新增业务意义。';if(!row.目标标识.includes(t.标识))row.目标标识.push(t.标识);linked++;}
}
const reached=new Set(r.逐项.flatMap(x=>x.目标标识));r.目标排除=r.目标排除.filter(x=>!reached.has(x.标识));
r.语义复核={说明:'用户直播范围复核：系统概要保留为最高业务依据；当前直播完整批注解码逐字传递，页面与视图键绑定原型索引。旧需求清单其余模块保留不扩大生成；实现代码和演示数据不独立定义业务预期。已核对普通/门票/密码准入优先级、粉丝成员限制、房管关注前提与长期授权、幸运礼物两条流水和净额口径、结束场次与连麦失效。此记录不表示本轮用例设计或运行测试完成。',内容SHA256:''};r.语义复核.内容SHA256=reviewHash(r);
await fs.writeFile(d+'/context-transfer.json',JSON.stringify(r,null,2)+'\n');
console.log({新增原文绑定:linked,结构排除:r.目标排除.length});
