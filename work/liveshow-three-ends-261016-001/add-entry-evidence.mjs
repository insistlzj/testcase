import fs from 'node:fs/promises';
import {hash} from '../../scripts/evidence-discovery.mjs';
const base='work/liveshow-three-ends-261016-001/basis';
const directory=JSON.parse(await fs.readFile(base+'/current-page-directory.json'));
const targets={用户App:'liveshow-proto/context/01-用户主播App-项目需求清单.md',公会App:'liveshow-proto/context/02-公会App-项目需求清单.md',管理后台:'liveshow-proto/context/03-管理后台-项目需求清单.md'};
const changes=[];
for(const [end,slug] of [['用户App','user'],['公会App','guild'],['管理后台','admin']]){
const pages=JSON.parse(await fs.readFile(`${base}/current-${slug}/page-entry-map.json`)),elements=JSON.parse(await fs.readFile(`${base}/current-${slug}/page-elements.json`));
let addition='\n## 当前页面与入口定位\n\n来源：当前 index.html 页面登记及实际 HTML 控件。以下只保留本端入口、观察位置和实现定位；不将静态值、Mock、演示 Toast 或脚本成功提示作为后台已执行的证明。\n';
for(const row of directory.页面.filter(r=>r.端名===end)){
const views=Object.entries(pages).filter(([,p])=>p.file===row.页面路径).map(([key,p])=>({页面标识:key,页面名称:p.name,角色:p.role,父页面:p.parent,状态:p.state}));
addition+='\n### 入口证据：'+row.页面名称+'\n\n';
addition+=JSON.stringify({端名:end,模块:row.功能模块,页面名称:row.页面名称,页面路径:row.页面路径,视图:views})+'\n';
for(const el of elements.filter(x=>x.文件===row.页面路径))addition+=`- ${el.名称||el.定位}；${el.类型}；${el.文件}:${el.行号}；定位=${el.定位}\n`;
}
const file=targets[end],before=await fs.readFile(file,'utf8'),after=before+addition;await fs.writeFile(file,after);changes.push({路径:file,修改前SHA256:hash(before),修改后SHA256:hash(after),说明:'补齐当前186页的入口和控件定位；未将实现反馈提升为确定业务规则'});
}
await fs.writeFile(base+'/entry-context-sync.json',JSON.stringify(changes,null,2)+'\n');
await fs.appendFile('需求清单变更日志.md',`\nSYNC-0071 补充：当前页面与入口定位同步；依据、实际哈希及回退范围见 ${base}/entry-context-sync.json；原始修改前正文仍在 context-rebuild.json。尚未签署语义通过。\n`);
for(const name of ['context-units.json','context-transfer.json','context-transfer-pending.json'])await fs.rename(base+'/'+name,base+'/'+name.replace('.json','-before-entry.json'));
console.log(JSON.stringify(changes));
