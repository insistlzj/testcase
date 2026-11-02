import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-room-type-switch-projections.mjs',file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw),check=await runGeneratorPreflight(process.cwd());
assert(lines[19341].includes('不改变已开始或历史场次'));assert(lines[22497].includes('关闭时主播不能选择对应房型'));
const proofAt=(line,证明内容)=>({路径:file,SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
const state=(kind,on)=>({共同业务对象:`平台预置${kind}功能开关`,来源状态:on?'关闭':'开启',触发动作:`平台管理员通过列表开关${on?'开启':'关闭'}${kind}`,执行角色:'平台管理员',操作端:'管理后台',目标状态:on?'开启':'关闭',观察端:['管理后台','用户App']});
const trigger=(kind,on)=>`点击${kind}当前为${on?'关闭':'开启'}的状态开关`;
const adminRows=[
 {rule:'BR-72F7D7D17C1461',description:'验证预置房型不提供新增入口',point:'房型定义的新增限制',pre:[],steps:['进入直播房型','查看房型列表操作入口'],result:'房型列表不提供新增房型入口'},
 {rule:'BR-72F7D7D17C1461',description:'验证预置房型名称不能修改',point:'房型名称不可编辑',pre:[],steps:['进入直播房型','查看各预置房型名称及其操作入口'],result:'预置房型名称不提供编辑操作'},
 {rule:'BR-1EA8E2D1073B1B',description:'验证门票房价格配置入口进入档位列表',point:'门票价格管理入口归属',pre:[],steps:['进入直播房型','点击门票房的价格配置','查看当前页面'],result:'当前页面为门票价格档位列表'}
];
for(const kind of ['门票房','密码房']){
 for(const on of [false,true])for(const reload of [false,true])adminRows.push({rule:reload?'BR-7F57CA9FA55E1B':'BR-62BCBB26A5232E',description:`验证${kind}${on?'开启':'关闭'}${reload?'后刷新仍保持新状态':'后立即更新状态'}`,point:reload?'房型开关状态持久化':'房型开关即时更新',kind,on,pre:[`${kind}当前${on?'关闭':'开启'}，执行前已记录其状态；无其他管理员修改该开关`],steps:['进入直播房型',trigger(kind,on),...(reload?['刷新直播房型列表']:[]),`查看${kind}当前状态`],result:`${kind}当前状态为${on?'开启':'关闭'}`});
 adminRows.push({rule:'BR-9DFD7B2188B84F',description:`验证开启${kind}后记录本次操作管理员`,point:'房型最后操作人更新',kind,on:true,pre:[`${kind}当前关闭，最后操作人为不同于本次A1的管理员A2；两人的实际账号及页面显示名称已记录，操作期间无其他管理员变更`],steps:['进入直播房型',trigger(kind,true),`查看${kind}最后操作人`],result:'最后操作人为已记录的本次管理员A1'});
 for(const ended of [false,true])for(const field of ['直播状态','房型'])adminRows.push({rule:'BR-632560CDDE7F29',description:`验证关闭${kind}不改变${ended?'历史':'进行中'}场次的${field}`,point:`房型关闭对${ended?'历史':'当前'}场次${field}的影响`,kind,on:false,page:'admin-live-detail.html',pre:[`${kind}当前开启；管理员A1另有直播场次查看权限；已记录主播H1和其${kind}场次S1实际ID，S1${ended?'已正常结束':'当前直播中'}，场次房型为${kind}`,ended?'场次S1已记录正常结束结果，期间无记录调整或其他处置':'H1保持正常推流，期间无主动下播、断流、强制关播、封禁或直播权限变更'],steps:['进入直播房型',trigger(kind,false),'进入直播场次列表','点击重置','输入已记录的直播场次S1完整ID','点击查询','打开场次S1详情',`查看${field}`],result:field==='直播状态'?`场次S1直播状态为${ended?'已结束':'直播中'}`:`场次S1房型仍为${kind}`,proof:['BR-61C7D84B10F5A3','BR-98079EBEA43DE5','BR-1261DC1E6A3B39']});
}
assert.equal(adminRows.length,21);
const review='后台房型开关和主播个人直播权限是独立状态；不通过停用公会、封禁主播或改直播权限代替房型关闭。立即状态、刷新后持久化与最后操作人分别观察。用户端由配合管理员在进入房型选择前完成开关变化，主播只操作用户App；关闭不可选，开启后可进入对应设置视图，不将此视为新场次已成功创建。当前与历史场次的状态、房型分别通过后台重新查询同一实际场次验证；其他字段和真实播放体验尚未核验，不从选择器结果推断已有直播存活。未设定修改时间误差阈值，不虚构系统日志入口。本轮未实际切换配置或执行用例。';
for(const end of ['admin','user']){
 console.log(end,await publishSourceContracts(base+'/'+end,(r,page,x,index)=>{
  const rows=end==='admin'?adminRows.filter(row=>row.rule===r.规则标识):r.规则标识==='BR-F83BB0AEF3DBC0'?['门票房','密码房'].flatMap(kind=>[false,true].map(on=>({kind,on,description:`验证平台${on?'开启':'关闭'}${kind}后主播的房型选择`,point:'平台房型开关对新场次选择的影响',pre:[],steps:['进入开播设置','点击房型',`尝试选择${kind}`,`查看${kind}选择结果`],result:on?`当前显示${kind}设置视图`:`${kind}不可选择`}))):[];
  return rows.map(row=>{
   const admin=end==='admin',s=row.kind?state(row.kind,row.on):null,extra=row.kind&&!admin?x.规则.filter(q=>['BR-E644BEA40F2636',row.kind==='门票房'?'BR-6434ED14A156B0':'BR-DAF92187EBA685'].includes(q.规则标识)).flatMap(q=>q.来源):[];
   const pre=admin?['平台管理员A1已登录并具有直播房型配置权限，实际账号及显示名称已记录',...row.pre]:['主播H1已登录，账号正常、认证通过、当前公会关系有效且平台与公会直播权限开启，当前无进行中直播；无其他身份、权限或配置变更',`${row.kind}初始${row.on?'关闭':'开启'}，目标预置房型以名称唯一识别；配合管理员在本端第1步之前通过列表开关将其${row.on?'开启':'关闭'}并确认成功，其他状态不变`];
   const actualPage=admin?(row.page||'admin-feature-switch.html'):'start-live-settings.html';
   const p=currentDesign(r,index.页面[actualPage],{description:row.description,point:row.point,pre,steps:row.steps,result:row.result,role:admin?'平台管理员':'主播',priority:'P1',priorityReason:'平台房型开关应控制新场次的可选范围，避免错误开放或关闭，操作人需可追溯',type:s?'业务流程':'功能需求',...(s?{state:s}:{}),proof:[proofAt(19342,'关闭房型影响新场次，不修改已开始或历史场次'),proofAt(19346,'管理员通过列表开关改变房型状态'),proofAt(22498,'平台开关关闭时主播不能选择对应房型'),...extra,...x.规则.filter(q=>(row.proof||[]).includes(q.规则标识)).flatMap(q=>q.来源),...(row.page?[proofAt(15900,'直播场次查询的当前ID输入入口')]:[])],review});p.页面=[actualPage];
   if(s){p.状态转换标识='ST-'+fingerprint(s).slice(0,16).toUpperCase();p.投影类型=admin?'触发动作':'结果观察';p.投影依据=admin?{触发操作步骤:[trigger(row.kind,row.on)],结果观察端:['管理后台']}:{共同对象准备:s.共同业务对象,本端观察步骤:row.steps.at(-1),结果观察端:['用户App']};
    if(!admin)p.外部配合=[{角色:'平台管理员',端:'管理后台',动作:s.触发动作,时点:'本端第1步之前，开关变更成功后再由主播进入开播设置',共同对象:s.共同业务对象,证据:[r.来源.length+1]}];
   }
   selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;
  });
 },script));console.log(await refineContracts(end,()=>undefined));
}
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const d=base+'/'+end,path=d+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(path));s.状态转换=root.状态转换;await fs.writeFile(path,JSON.stringify(s,null,2)+'\n');const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);
