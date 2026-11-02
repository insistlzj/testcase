import fs from'node:fs/promises';import{fingerprint}from'../../scripts/requirement-traceability.mjs';import{refineContracts}from'./refine-source-contracts.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/admin',folder=d+'/test-data/settlement',mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));
async function files(dir){const rows=[];for(const f of await fs.readdir(dir,{withFileTypes:true})){const p=dir+'/'+f.name;rows.push(...f.isDirectory()?await files(p):[p]);}return rows;}
for(const p of [...(await files(folder)).filter(p=>!p.includes('/samples/')),base+'/complete-finance-preparation-v4.mjs'])if(!m.输入文件.some(x=>x.路径===p))m.输入文件.push({路径:p,角色:p.endsWith('.py')||p.endsWith('.mjs')?'执行工具':'本次派生产物',内容类型:p.includes('/samples/')?'本轮虚构导入准备样例，不证明环境账号存在':'本轮导入文件准备方法及结构素材',允许定义业务规则:false,'SHA-256':fingerprint(await fs.readFile(p))});
await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
const refs=await Promise.all(['执行准备说明.md','generate-fixtures.py','sample-config.json'].map(async name=>({路径:folder+'/'+name,SHA256:fingerprint(await fs.readFile(folder+'/'+name)),位置:'完整文件',用途:'按当前环境实际账号记录生成导入文件；样例不作为已存在账号或业务规则依据'})));
console.log(JSON.stringify(await refineContracts('admin',p=>{
 if(!p.尚缺内容?.some(t=>t.includes('模板的列定义')))return;
 const host=p.页面.includes('admin-settlement-record.html'),who=host?'主播':'公会',kind=host?'host':'guild';const c=p.用例契约,format=/合规XLSX文件/u.test(p.场景)?'xlsx':/合规XLS文件/u.test(p.场景)?'xls':'csv';
 const bad=p.场景.includes('一行ID无效'),retry=p.场景.includes('重新上传'),file=`${kind}-${bad||retry?'invalid-id':'valid'}.${format}`;
 const common=`已按执行准备说明从当前${who}账户余额中选取并记录两条不同真实主体的实际名称和系统ID，用生成工具生成新的本次数据目录；正常文件两笔金额分别10 USD、20 USD，文件${file}此前未导入`;
 c.前置条件=[c.前置条件[0],common];
 if(bad||retry)c.前置条件.push('错误文件第二行的主体ID已替换为执行前在同一账户余额查询中核对不存在的实际ID，其他字段保留正常文件内容');
 if(p.场景.includes('有效行也不增加余额'))c.前置条件.push('错误文件第一行有效主体的操作前账户余额为50 USD，观察期间无其他入账或余额修正');
 if(retry)c.前置条件.push(`已在${who}分成上传弹窗输入备注本月结算核对，选择本次数据目录中的${file}并确认上传，发生主体ID校验失败，当前停留在该失败弹窗`);
 c.操作步骤=c.操作步骤.map(s=>s.replaceAll('文件F1',`本次数据目录中的${file}`).replaceAll('文件F2',`本次数据目录中的${file}`).replaceAll('F2',`本次${who}错误文件`).replaceAll('H1','错误文件第一行的有效主播').replaceAll('G1','错误文件第一行的有效公会'));
 c.预期结果=c.预期结果.map(s=>s.replaceAll('文件F1',`本次${who}正常文件`).replaceAll('F2',`本次${who}错误文件`));
 c.备注=[`测试数据准备：${folder}/执行准备说明.md；本次实际输入文件为新生成目录下的${file}。已提供样例使用虚构ID，执行前必须按说明替换并核对实际账号，不得直接当作环境有效数据。`];
 if(p.计算){p.计算.公式=p.计算.公式.replaceAll('H1','第一主播').replaceAll('H2','第二主播').replaceAll('G1','第一公会').replaceAll('G2','第二公会');p.计算.数据范围=`本次正常文件中的两条${who}分成明细，金额10 USD和20 USD`;}
 p.准备引用=refs;p.尚缺内容=[];
 if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
 return'当前两份MainBasis已明确记录下载模板的实现结构与证据边界。逐条使用本端实际账户余额记录准备文件，附可执行生成工具、真实三格式样例和跨格式回读；不把虚构ID当作环境已存在。只保留该条所需的金额或失败状态，50 USD前提仅用于不增余额观察。备注长度、支持格式、整批失败和重新上传行为来自当前批注，未由演示上传或模板实现新增业务预期。';
})));
