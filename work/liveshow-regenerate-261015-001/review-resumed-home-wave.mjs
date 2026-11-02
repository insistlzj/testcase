import fs from'node:fs/promises';import{refineContracts}from'./refine-source-contracts.mjs';import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const b='work/liveshow-regenerate-261015-001',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const semantic=await read(b+'/guild/semantic-scenario-designs.json'),seen=new Set(semantic.语义设计.map(p=>p.场景标识));
console.log(await refineContracts('guild',p=>{
 if(seen.has(p.场景标识)||!['guild-home.html','guild-settings.html'].includes(p.页面[0]))return;
 p.入口证据=(p.入口证据||[]).filter(e=>p.来源.some(s=>s.位置===e.位置&&s.原文===e.原文)||e.证据类型==='MainBasis页面映射');
 if(p.页面[0]==='guild-settings.html')p.用例契约.前置条件[0]='当前公会长账号已登录，账号设置入口可访问';
 if(p.场景==='验证首页账号设置归属当前登录公会长')p.用例契约.操作步骤=['进入公会首页','点击账号设置','查看公会长名称'];
 if(p.场景==='验证今日概况入口携带当前业务日期')p.用例契约.操作步骤=['进入公会首页','点击查看今日概况','查看详情日期'];
 return'逐条核对首页与账号设置的当前条款和实际入口。首页当前公会身份、角标待办集合、金币与USD分成分别判断；账号设置只要求当前账号登录，不要求管理启用公会。页面跳转只核对明确去向，不代表会话存储清除或密码变更成功。';
}));
for(const e of ['user','guild','admin']){const p=b+'/'+e+'/state-transition-baseline.json',s=await read(p),root=await read(b+'/reviewed-state-transitions.json');s.状态转换=root.状态转换;await save(p,s);const mp=b+'/'+e+'/generation-input-manifest.json',m=await read(mp);for(const a of m.输入文件)a['SHA-256']=fingerprint(await fs.readFile(a.路径));await save(mp,m);}
console.log(await refineContracts('admin',()=>undefined));
