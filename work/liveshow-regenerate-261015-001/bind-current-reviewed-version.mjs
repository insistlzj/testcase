import fs from'node:fs/promises';import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const family='work/liveshow-regenerate-261015-001',basis='work/liveshow-proto-mainbasis/latest.json',hash=fingerprint(await fs.readFile(basis)),v=JSON.parse(await fs.readFile(basis)),states=JSON.parse(await fs.readFile(family+'/reviewed-state-transitions.json')),draft=JSON.parse(await fs.readFile(family+'/shared-state-discovery.json'));
const shared={schemaVersion:'1.0',状态转换:states.状态转换,待补转换:draft.待补转换,说明:'已明确转换来自当前逐条来源契约；原发现待补项保留，不声明跨端流程完整闭环'};
for(const slug of ['user','guild','admin']){
 const dir=family+'/'+slug,m=JSON.parse(await fs.readFile(dir+'/generation-input-manifest.json')),contracts=JSON.parse(await fs.readFile(dir+'/independent-source-contracts.json'));
 m.MainBasis需求更新任务目录=v.需求更新任务目录;m.MainBasis基线={'路径':basis,'SHA-256':hash};
 await fs.writeFile(dir+'/state-transition-baseline.json',JSON.stringify(shared,null,2)+'\n');
 const semantic={schemaVersion:'1.0',MainBasis版本:v.文档,语义设计:contracts.场景契约.filter(p=>p.执行准备设计).map(p=>({场景标识:p.场景标识,规则标识:p.规则标识,来源:p.来源,目标端:p.目标端,执行角色:p.执行角色,用例描述:p.场景,验证用例子项:p.验证子项,...(p.字段设计复核?{字段设计复核:p.字段设计复核}:{}),前置条件:p.用例契约.前置条件,操作步骤:p.用例契约.操作步骤,单一预期:p.用例契约.预期结果,测试数据:p.用例契约.备注,观察位置:p.入口,观察方法:p.用例契约.操作步骤.at(-1),执行准备设计:p.执行准备设计,尚缺内容:p.尚缺内容,说明:p.说明})),说明:'逐场景人工语义设计与必要性判断；不是业务来源，未完成项继续设计'};
 await fs.writeFile(dir+'/semantic-scenario-designs.json',JSON.stringify(semantic,null,2)+'\n');
 for(const tool of [family+'/reviewed-current-design.mjs','scripts/execution-preparation.mjs','scripts/calculation.mjs'])if(!m.输入文件.some(e=>e.路径===tool))m.输入文件.push({路径:tool,角色:'执行工具',内容类型:'本轮设计执行工具',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(dir+'/generation-input-manifest.json',JSON.stringify(m,null,2)+'\n');
}
console.log(JSON.stringify({基线:v.需求更新任务目录,业务文档:v.文档,状态转换:shared.状态转换.length}));
