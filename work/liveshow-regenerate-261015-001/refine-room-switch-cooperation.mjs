import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/refine-room-switch-cooperation.mjs';
console.log(await refineContracts('user',p=>{
 if(!p.状态转换?.共同业务对象.startsWith('平台预置')||!p.外部配合?.length)return;
 const action=p.外部配合[0].动作;
 p.用例契约.前置条件=p.用例契约.前置条件.map(s=>s.includes('目标预置房型以名称唯一识别')?`${p.状态转换.共同业务对象}初始为${p.状态转换.来源状态}；${action}须在本端第1步之前完成并确认成功，其他状态不变`:s);
 return p.说明+' 外部准备表述复核：前置直接写明配合管理员的完整动作、唯一预置房型及完成时点，与同一状态转换一致。';
}));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮房型跨端投影的外部准备动作明确化',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
