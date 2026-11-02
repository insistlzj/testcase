import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const c=await read(`${family}/user/independent-source-contracts.json`),states=await read(`${family}/reviewed-state-transitions.json`);
const extracts=await Promise.all(['user','guild','admin'].map(end=>read(`${family}/${end}/source-rule-extraction.json`)));
const related=extracts.flatMap(ex=>ex.规则.filter(r=>(r.页面[0]==='guild-host-data.html'&&['每次开播创建一个新场次','场次结束后消息、消费、处置和收益记录继续保留'].includes(r.条款))||(r.页面[0]==='admin-live-management.html'&&['直播场次 ID','直播时长'].includes(r.字段))||(r.页面[0]==='live-records.html'&&r.字段==='开播/结束时间')).flatMap(r=>r.来源));
assert.ok(related.some(e=>e.页面==='guild-host-data.html'));assert.ok(related.some(e=>e.页面==='admin-live-management.html'));
let linked=0;
for(const kind of ['普通房','门票房','密码房'])for(const ending of [false,true]){
 const point=ending?`${kind}主动结束本次记录结束时间非空`:`${kind}本次场次ID不沿用S0`;
 const core={共同业务对象:`主播H1本次${kind}新直播场次`,来源状态:ending?'本次新直播场次已实际开始':'本次新直播场次尚未创建',触发动作:ending?'H1点击结束直播并确认':'H1确认有效本场配置并在已授权设备开始直播',执行角色:'主播H1本人',操作端:'用户App',目标状态:ending?'本次新直播场次记录已结束（已记录结束时间）':'本次新直播场次已实际开始',观察端:['用户App','公会App','管理后台']};
 const id=`ST-${fingerprint(core).slice(0,16).toUpperCase()}`;let st=states.状态转换.find(t=>t.状态转换标识===id);
 if(!st){st={...core,状态转换标识:id,证据:[],关联场景:[],说明:'由当前已授权实际开播、主动结束及三端场次记录规则建立；本轮先绑定主播本人记录观察。公会及后台投影尚须另行完成；记录结束时间不代替观众退出或媒体通道验证'};states.状态转换.push(st);}
 const matches=c.场景契约.filter(p=>!p.尚缺内容.length&&p.验证子项===point);assert.ok(matches.length,point);
 for(const p of matches){assert.ok(p.用例契约.操作步骤.includes('点击开始直播按钮'));assert.ok(p.用例契约.操作步骤.includes('点击结束直播确认按钮'));
  if(p.状态转换标识!==id){p.状态转换=core;p.状态转换标识=id;p.状态投影复核={依据:p.来源.map(e=>e.位置),说明:st.说明};linked++;}
  st.关联场景=[...new Set([...st.关联场景,p.场景标识])];for(const e of [...p.来源,...related])if(!st.证据.some(x=>fingerprint(x)===fingerprint(e)))st.证据.push(e);
 }
}
await save(`${family}/user/independent-source-contracts.json`,c);await save(`${family}/reviewed-state-transitions.json`,states);
for(const end of ['user','guild','admin']){const path=`${family}/${end}/generation-input-manifest.json`,m=await read(path),script=`${family}/link-current-live-creation-and-record-ending-states.mjs`;if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前开播与场次记录结束的共同对象状态投影',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({关联场景:linked,当前已建模状态转换:states.状态转换.length,其他端投影:'保留未覆盖，不声明三端闭环完成'}));
