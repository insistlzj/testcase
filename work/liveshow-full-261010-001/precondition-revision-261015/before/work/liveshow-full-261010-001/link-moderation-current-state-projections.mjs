import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const statePath=`${family}/reviewed-state-transitions.json`,states=await read(statePath),path=`${family}/user/independent-source-contracts.json`,contracts=await read(path);
const specs=[['ST-C852133280A039F3',['本场警告通知给出调整提示','关闭警告提示返回原主播直播页','警告关闭后既有观众继续观看S1']],['ST-C62EB166B7E90715',['本场强制关播通知说明场次关闭','确认平台关播进入本人结束页']]];
let count=0;
for(const [id,points] of specs){
 const t=states.状态转换.find(t=>t.状态转换标识===id);if(!t)throw Error('当前平台处置转换不存在');
 for(const point of points){const matches=contracts.场景契约.filter(p=>p.验证子项===point&&!p.尚缺内容.length);if(!matches.length)throw Error(`当前独立观察契约缺失:${point}`);
  for(const p of matches){if(p.状态转换标识===id)continue;
   if(!p.外部配合?.some(e=>e.端==='管理后台'&&/警告|关播/.test(e.动作)))throw Error('用户观察必须包含明确的外部平台处置');
   const core=Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态'].map(k=>[k,t[k]]));
   p.状态转换={...core,观察端:['管理后台','用户App']};p.状态转换标识=id;
   p.状态投影复核={依据:'当前MainBasis用户端1914平台通知及后台9973、9978处置规则；使用已就绪的本人客户端观察路径',说明:'转换动作仍由平台管理员触发；主播关闭通知与观众接收处置后画面为用户端过程和结果观察。沿用共同场次既有稳定转换标识，不新增同一转换的角色副本'};
   t.观察端=[...new Set([...t.观察端,'用户App'])];t.关联场景=[...new Set([...t.关联场景,p.场景标识])];
   for(const e of p.来源)if(!t.证据.some(x=>fingerprint(x)===fingerprint(e)))t.证据.push(e);count++;
  }
 }
}
await save(path,contracts);await save(statePath,states);
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,m=await read(`${task}/generation-input-manifest.json`),script=`${family}/link-moderation-current-state-projections.mjs`;
 if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前直播处置跨端状态投影复核',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);
}
console.log(JSON.stringify({关联当前观察契约:count,新增业务状态转换:0}));
