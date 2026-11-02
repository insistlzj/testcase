import fs from'node:fs/promises';import{refineContracts}from'./refine-source-contracts.mjs';import{fingerprint}from'../../scripts/requirement-traceability.mjs';import{runGeneratorPreflight,assertGeneratorPreflightCurrent}from'../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',preflight=await runGeneratorPreflight(process.cwd()),a=JSON.parse(await fs.readFile(b+'/guild/independent-source-contracts.json')).场景契约,semantic=JSON.parse(await fs.readFile(b+'/guild/semantic-scenario-designs.json')),seen=new Set(semantic.语义设计.map(p=>p.场景标识)),rules=JSON.parse(await fs.readFile(b+'/guild/source-rule-extraction.json')).规则,balance=rules.find(r=>r.规则标识==='BR-FB8A85754662F4'),target=a.find(p=>p.场景==='验证创建入口打开运营账号新建表单');
console.log(await refineContracts('guild',p=>{
 if(p.场景==='验证运营账号创建入口进入新建页'){
  p.用例契约=structuredClone(target.用例契约);p.优先级=target.优先级;p.优先级依据=target.优先级依据;
  if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
  return'当前同页两个来源都只说明创建入口进入新建页；复核当前公会长、当前可管理公会及相同动作后，保留两个源契约并合并为同一执行检查点，不保留无关现存运营账号或数据别名前提。';
 }
 if(seen.has(p.场景标识)||!p.页面[0].startsWith('guild-operation-'))return;
 if(p.场景==='验证运营名称输入31字符的长度边界')p.用例契约.预期结果=['不能保存超过30字符的运营账号名称'];
 if(p.页面[0]==='guild-operation-account-detail.html'&&p.用例契约.操作步骤.includes('点击确认发放')){
  for(const e of balance.来源)if(!(p.入口证据||[]).some(x=>x.位置===e.位置))p.入口证据.push(e);
  p.优先级='P1';p.优先级依据='成功发币余额和超限拦截影响虚拟资产及额度核对';
 }
 return'已逐条复核运营账号的必要准备：查询只要求当前公会长及目标对象，发币另需公会未停用、有发币权限和已核对的当前双额度。账号平台停用、管理锁定与公会发币权限分开，余额变化以累计成功发放减成功消费的当前条款交叉证明。31字符名称仅保留不得保存超长名称这一已知约束，具体处理和观察路径尚未设计，不以原型maxlength推定必然截断。';
}));await assertGeneratorPreflightCurrent(process.cwd(),preflight);const sp=b+'/guild/semantic-scenario-designs.json',s=JSON.parse(await fs.readFile(sp));s.生成前检查={...preflight,适用设计:'本轮运营源设计语义修正与必要准备复核，未声明全部业务覆盖'};await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=b+'/guild/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
