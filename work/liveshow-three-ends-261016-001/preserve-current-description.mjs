import fs from 'node:fs/promises';
const base='work/liveshow-three-ends-261016-001/basis';
const source='liveshow-proto/prototype/Luma Live-原型说明.md',text=await fs.readFile(source,'utf8');
const configs=[['user','liveshow-proto/context/01-用户主播App-项目需求清单.md'],['guild','liveshow-proto/context/02-公会App-项目需求清单.md'],['admin','liveshow-proto/context/03-管理后台-项目需求清单.md']];
for(const [slug,target]of configs){const rows=text.split('\n').filter(l=>l.includes('`pages/'+slug+'/'));let addition='\n## 当前原型说明补充\n\n来源：'+source+'。逐字保留当前页面说明；与系统概要的相同规则冲突时以概要为准，其他真实规则冲突继续局部复核，不按文件日期取舍。\n\n| 页面 | 文件 | 要点 |\n| --- | --- | --- |\n'+rows.join('\n')+'\n';if(slug==='admin')addition+='\n### 管理后台通用表达\n\n'+text.split('\n').filter(l=>/^管理后台日期使用|^管理后台小数输入|^缺少明确字段名|^管理后台展示字段|^APP 上架|^普通、定制、幸运/u.test(l)).join('\n')+'\n';await fs.appendFile(target,addition);}
await fs.appendFile('需求清单变更日志.md','\nSYNC-0071 补充：逐字保留当前原型说明的三端页面表及后台通用日期、数值、脱敏和灰度规则。潜在冲突不擅自按日期选择，继续逐项核对。\n');
for(const name of ['context-units.json','context-transfer.json','context-transfer-pending.json'])await fs.rename(base+'/'+name,base+'/'+name.replace('.json','-before-description.json'));
