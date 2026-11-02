import fs from'node:fs/promises';import{refineContracts}from'./refine-source-contracts.mjs';import{fingerprint}from'../../scripts/requirement-traceability.mjs';const b='work/liveshow-regenerate-261015-001',d=b+'/guild',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n'),semantic=await read(d+'/semantic-scenario-designs.json'),seen=new Set(semantic.语义设计.map(p=>p.场景标识)),index=await read(d+'/mainbasis-page-index.json'),rules=(await read(d+'/source-rule-extraction.json')).规则,states=await read(b+'/reviewed-state-transitions.json');
console.log(await refineContracts('guild',p=>{
 if(seen.has(p.场景标识)||!['guild-switch.html','guild-member-list.html','guild-notifications.html','guild-notification-detail.html','guild-profile.html'].includes(p.页面[0]))return;
 if(p.页面[0]==='guild-notification-detail.html'){
  p.用例契约.操作步骤=['进入通知消息列表','点击已记录的目标系统公告',p.用例契约.操作步骤.at(-1)];
  for(const e of rules.find(r=>r.规则标识==='BR-CA7283CED79472').来源)if(!p.入口证据.some(x=>x.位置===e.位置))p.入口证据.push(e);
 }
 if(p.场景==='验证系统公告列表摘要对应收到的通知')p.尚缺内容=['继续复核摘要的独立数据来源及组成：当前字段规则给出对象、结果或数量，但不能把被测列表回抄值当预期；尚未形成可独立核对的具体摘要契约，不进入正式用例'];
 if(p.页面[0]==='guild-profile.html'){
  p.用例契约.前置条件=['公会长已登录并选择当前可管理公会，已记录该公会实际ID','公会长有资料编辑权限，已记录当前不同的旧名称；目标新名称为公会资料测试甲，其他已保存资料保持合法',...(p.场景.includes('在会主播关系集合')?['已记录当前公会在会主播实际ID集合，测试期间无入会、退会或移除']:[])];
  if(p.场景==='验证保存公会名称更新当前公会资料')p.用例契约.操作步骤=['进入公会资料','输入公会名称公会资料测试甲','点击保存资料','返回公会首页','点击公会资料','查看公会名称'];
  if(p.场景.includes('在会主播关系集合')){p.页面=['guild-member-list.html'];p.入口=index.页面[p.页面[0]].file;}
  const transition={共同业务对象:'当前公会资料名称',来源状态:'已保存的不同旧名称',触发动作:'公会长保存名称为公会资料测试甲',执行角色:'公会长',操作端:'公会App',目标状态:'已保存名称公会资料测试甲',观察端:['公会App']},id='ST-'+fingerprint(transition).slice(0,16).toUpperCase();p.状态转换=transition;p.状态转换标识=id;p.投影类型='触发动作';p.投影依据={触发操作步骤:['点击保存资料'],结果观察端:['公会App']};let row=states.状态转换.find(s=>s.状态转换标识===id);if(!row){row={...transition,状态转换标识:id,证据:[],关联场景:[]};states.状态转换.push(row);}row.关联场景=[...new Set([...row.关联场景,p.场景标识])];for(const e of rules.find(r=>r.规则标识==='BR-E037215AEE5DE3').来源)if(!row.证据.some(x=>fingerprint(x)===fingerprint(e)))row.证据.push(e);
 }
 return'逐条复核当前公会身份、主播关系和公告字段。通知详情从真实列表点击目标公告进入，不先打开默认详情；摘要的独立输入来源尚未复核，局部保留待设计。公会名称保存通过重新进入资料页观察持久值；不变的主播关系在主播列表实际观察并按该页归属，保存前先记录实际公会ID、不同旧名及必要关系集合。状态只描述已确认的本端保存结果，不扩展到未定义的跨端同步时点。';
}));await save(b+'/reviewed-state-transitions.json',states);
for(const e of ['user','guild','admin']){const dir=b+'/'+e,s=await read(dir+'/state-transition-baseline.json');s.状态转换=states.状态转换;await save(dir+'/state-transition-baseline.json',s);const m=await read(dir+'/generation-input-manifest.json');for(const script of [b+'/refine-source-contracts.mjs',...(e==='guild'?[b+'/review-directory-notices-wave.mjs']:[])])if(!m.输入文件.some(x=>x.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮源契约修正及观察位置同步工具',允许定义业务规则:false});for(const x of m.输入文件)x['SHA-256']=fingerprint(await fs.readFile(x.路径));await save(dir+'/generation-input-manifest.json',m);}
