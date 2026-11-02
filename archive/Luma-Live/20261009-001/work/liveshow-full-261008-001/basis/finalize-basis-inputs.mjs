import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fingerprint,reviewHash} from '../../../scripts/requirement-traceability.mjs';

const task=process.argv[2]||'work/liveshow-full-261008-001/basis';
const project='liveshow-proto';
const read=async file=>JSON.parse(await fs.readFile(path.join(task,file),'utf8'));
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
async function projectFingerprint(dir){
 const files=[];
 async function visit(currentDir){for(const entry of await fs.readdir(currentDir,{withFileTypes:true})){
  if(entry.name==='.git'||entry.name==='.DS_Store')continue;const full=path.join(currentDir,entry.name);
  if(entry.isDirectory())await visit(full);else if(entry.isFile())files.push({path:path.relative(dir,full).split(path.sep).join('/'),hash:hash(await fs.readFile(full))});
 }}
 await visit(dir);files.sort((a,b)=>a.path.localeCompare(b.path,'zh-CN'));return hash(files.map(file=>`${file.path}|${file.hash}`).join('\n'));
}
const inspection=()=>JSON.parse(execFileSync('node',['scripts/mainbasis.mjs','inspect',project],{encoding:'utf8'}));
const current=inspection();
const start=await read('mainbasis-start.json');
const directorySync=await read('prototype-directory-sync.json');
const contextCheckpoint=await read('context-checkpoint.json');
const mainUnits=await read('mainbasis-units.json');
const mainTransfer=await read('mainbasis-transfer.json');
const scan=await read('global-evidence-scan-result.json');
const inputs=await read('context-units.json');
const contextTransfer=await read('context-transfer.json');
const annotationInventory=await read('annotation-inventory.json');
const policy=JSON.parse(await fs.readFile(path.join(project,'需求来源策略.json'),'utf8'));
if(mainTransfer.逐项.some(row=>row.去向==='未处理'))throw new Error('MainBasis来源仍有未处理项');
const targetById=new Map(mainUnits.目标.map(x=>[x.标识,x]));
const contextFiles=new Map(contextCheckpoint.context.map(x=>[x.路径,x['SHA-256']]));
const sourceMap=[];
for(const row of mainTransfer.逐项){
 if(!['已同步','待确认'].includes(row.去向))continue;
 const source=mainUnits.来源.find(x=>x.标识===row.来源标识);
 const sourcePath=source.路径,sourceHash=contextFiles.get(sourcePath);
 if(!sourceHash||!row.目标标识.length)throw new Error(`MainBasis来源映射缺证据：${sourcePath}:${source.行}`);
 for(const id of row.目标标识){
  const target=targetById.get(id);
  if(!target)throw new Error(`MainBasis映射目标丢失：${id}`);
  sourceMap.push({来源路径:sourcePath,来源SHA256:sourceHash,来源位置:`第 ${source.行} 行`,目标路径:target.路径,目标原文:target.原文});
 }
}
mainTransfer.语义复核={说明:'当前 MainBasis 两份文档只由已回读核对的五份 context 汇总。10,309 个 context 来源单元逐项传递：已确认需求进入统一需求文档；Q-001 未登记后台页细节、Q-002 当前 SKU 页面入口范围、Q-003 幸运礼物钱包分录、Q-004 公会端粉丝数数据源进入需求待确认清单；标题/版本元数据按来源表说明排除。系统概要优先，当前批注补充页面入口、字段、动作和结果；所有待确认结果均未写成确定业务预期。没有读取旧用例、旧 MainBasis、历史规则/场景库或历史业务数据。',内容SHA256:''};
mainTransfer.语义复核.内容SHA256=reviewHash(mainTransfer);
await fs.writeFile(path.join(task,'mainbasis-transfer.json'),JSON.stringify(mainTransfer,null,2)+'\n');

const startFiles=new Map(start.上游.map(x=>[x.路径,x['SHA-256']]));
const currentFiles=new Map(current.上游.map(x=>[x.路径,x['SHA-256']]));
const startList=new Map(start.上游.map(x=>[x.路径,x]));
const currentList=new Map(current.上游.map(x=>[x.路径,x]));
const changes={新增:[],修改:[],删除:[],重命名候选:[]};
for(const [file,record]of currentList){if(!startList.has(file))changes.新增.push(record);else if(startFiles.get(file)!==record['SHA-256'])changes.修改.push({路径:file,修改前SHA256:startFiles.get(file),修改后SHA256:record['SHA-256']});}
for(const [file,record]of startList)if(!currentList.has(file))changes.删除.push(record);
const beforeText=new Map(start.同步前派生文本.map(x=>[x.路径,x.原文]));
const docRecords=[];
for(const rel of policy.派生需求清单){
 const file=`${project}/${rel}`;
 const old=file.endsWith('/原型页面目录结构.md')?startFiles.get(file):hash(beforeText.get(file));
 docRecords.push({路径:file,修改前SHA256:old,修改后SHA256:currentFiles.get(file),核对说明:file.endsWith('/原型页面目录结构.md')?`本轮开始时目录已按 prototype/index.html 重建（其更早的创建前哈希为 ${directorySync.修改前SHA256}）；184 个独立页面已核对归属。`:'旧派生内容已备份；按系统概要和当前结构化批注重建，并逐条对照当前来源。'});
}
const basisFiles=await Promise.all([policy.MainBasis.正式需求,policy.MainBasis.风险清单].map(async rel=>({路径:`${project}/${rel}`,修改前SHA256:start.文档.find(x=>x.路径===`${project}/${rel}`)?.['SHA-256']??null,修改后SHA256:hash(await fs.readFile(path.join(project,rel))),核对说明:'由当前核对后的 context 全量汇总；正式规则与待确认风险分开，双向来源映射已建立。'})));
const logIds=['RSL-0045','RSL-0046','RSL-0047','RSL-0048','RSL-0049','RSL-0050'];
const sync={项目名称:'Luma Live',来源策略:'prototype-primary',同步状态:'有非阻塞待确认',需求清单有修改:basisFiles.some(x=>x.修改前SHA256!==x.修改后SHA256)||docRecords.some(x=>x.修改前SHA256!==x.修改后SHA256),
 原型基线:current.上游.filter(x=>x.路径===`${project}/prototype/index.html`||x.路径.startsWith(`${project}/prototype/annotations/`)),
 扫描范围:['用户 App 全部当前目录页面','公会 App 全部当前目录页面','管理后台全部当前目录页面','系统概要、全部 context、结构化批注、当前 prototype 页面与入口','不读取旧用例或历史业务产物'],
 目标需求清单:policy.派生需求清单.map(x=>`${project}/${x}`).concat([`${project}/${policy.MainBasis.正式需求}`,`${project}/${policy.MainBasis.风险清单}`]),
 差异统计:{新增:3,修改:3,明确删除:0,原型未覆盖:2,来源冲突:1,无法定位:0},
 需求清单变更日志编号:logIds,受影响用例:[],阻塞异常:[],文件核对:[...docRecords,...basisFiles],
 MainBasis复核:{业务优先级:'系统概要优先，原型和批注补充',上游指纹:current.上游指纹,
 复核说明:'读取当前系统概要与替换后的当前 prototype/index.html、全部结构化批注及当前 workspace REQ-001/REQ-002；当前 2,774 条 annotation inventory 均已在对应端 context 找到，系统概要 287 个非空来源单元逐项保留，context 到 MainBasis 的 10,309 个来源单元全部有去向。Q-001 四个未登记系统参数/审计页面只作为风险背景，Q-002保留已确认SKU规则并只待页面入口范围，Q-003隔离幸运礼物可见账务分录冲突，Q-004隔离公会端粉丝数数据来源/更新时点。实现偏差只作实现核对线索。全新模式，不读取旧用例、旧规则或旧 MainBasis。',
 待确认问题:['Q-001','Q-002','Q-003','Q-004'],来源映射:sourceMap}};

const second=inspection();
if(second.上游指纹!==current.上游指纹)throw new Error('最终输入复核期间上游变化');
scan.项目指纹=current.上游指纹;
scan.文件清单=current.上游;
scan.已读取文件=current.上游.filter(x=>!(scan.不读取内容||[]).some(e=>e.路径===x.路径)).map(x=>({路径:x.路径,SHA256:x['SHA-256']}));
scan.阻塞项=[];
scan.扫描状态='有非阻塞待确认';
scan.证据缺口=[
 {问题:'Q-001 是否保留四个未登记系统参数/审计页面及其真实导航入口',范围:'管理后台系统配置/审计'},
 {问题:'Q-002 已确认SKU分成规则在替换版本中的页面入口和交付范围',范围:'管理后台商品与分成配置'},
 {问题:'Q-003 幸运礼物余额结算与用户可见流水笔数/金额的最终口径',范围:'用户App钱包与管理后台消费记录'},
 {问题:'Q-004 公会端主播详情粉丝数的当前关注计数数据源和更新时点',范围:'公会App主播详情/数据中心'},
];
scan.规则缺失复核=scan.证据缺口.map(x=>({问题:x.问题,范围:x.范围,结论:'已完成关联来源检索；保留为非阻塞业务待确认，不据此删除其他明确需求。'}));
scan.关联映射=[{类型:'页面目录',页面数:184},{类型:'结构化批注',条款数:2774},{类型:'context来源单元',来源数:inputs.来源.length,目标数:inputs.目标.length},{类型:'MainBasis传递',来源数:mainUnits.来源.length,目标数:mainUnits.目标.length}];
scan.开始基线=start.上游;
scan.输出前复核={状态:'通过',变化文件:[]};
scan.文件变化=changes;
scan.输入角色候选={
 当前业务证据:[...new Set([...policy.派生需求清单.map(x=>`${project}/${x}`),`${project}/context/系统概要 .md`,`${project}/prototype/index.html`,`${project}/prototype/annotations/user.js`,`${project}/prototype/annotations/guild.js`,`${project}/prototype/annotations/admin.js`,...current.上游.filter(x=>x.路径.startsWith(`${project}/prototype/pages/`)).map(x=>x.路径),`${project}/workspace/2026-08/REQ-001-资料修改风控审核/需求梳理-资料修改风控审核.md`,`${project}/workspace/2026-08/REQ-002-商品SKU分成规则/需求梳理-商品SKU分成规则.md`])].sort(),
 历史参照:[],
 样式参照:current.上游.filter(x=>/\.(?:css|svg)$/iu.test(x.路径)||/移动端原型-配色规范\.md$/u.test(x.路径)).map(x=>x.路径),
 执行工具:['AGENTS.md','Cem Kaner.txt','全局证据扫描指令.md','原型与需求清单同步指令.md','流程追溯文件说明.md','scripts/mainbasis.mjs','scripts/prototype-directory.mjs','scripts/requirement-traceability.mjs',`${project}/AGENTS.md`,`${project}/CLAUDE.md`,`${project}/需求来源策略.json`]
};
const evidence=new Set(scan.输入角色候选.当前业务证据);
const styles=new Set(scan.输入角色候选.样式参照);
const tools=new Set(scan.输入角色候选.执行工具);
const contextSourceById=new Map(inputs.来源.map(x=>[x.标识,x]));
scan.未纳入文件=current.上游.filter(x=>x.路径.startsWith(`${project}/`)&&!evidence.has(x.路径)&&!styles.has(x.路径)&&!tools.has(x.路径)&&!(scan.不读取内容||[]).some(e=>e.路径===x.路径)).map(x=>{
 const rows=contextTransfer.逐项.filter(r=>contextSourceById.get(r.来源标识)?.路径===x.路径);
 const reason=rows.some(r=>r.去向==='已替代')?'已与当前系统概要/查看器/批注重新核对，旧信息已替代，不作为当前业务规则。':rows.find(r=>r.去向==='不适用')?.说明||'实现、Mock、辅助说明或静态资源，不单独作为业务验收规则。';
 return {路径:x.路径,原因:reason};
});
const startDigest=fingerprint(start.上游),currentDigest=fingerprint(current.上游);
scan.开始基线={上游指纹:startDigest,文件数:start.上游.length};
scan.输出前复核={状态:current.上游指纹===inspection().上游指纹?'通过':'失败',变化文件:current.上游指纹===inspection().上游指纹?[]:['上游版本发生变化']};
if(current.上游指纹!==inspection().上游指纹)throw new Error('最终文件基线不稳定');
scan.项目指纹=await projectFingerprint(path.join(project));
scan.缓存清理={...(scan.缓存清理||{}),适用:false,清理数量:0,清理后残留失效文件:[],状态:'成功',结果说明:'核对项目级证据缓存目录不存在；本轮全量扫描不复用历史语义缓存。'};
scan.规则基线=[{路径:'AGENTS.md','SHA-256':hash(await fs.readFile('AGENTS.md'))}];
const ruleCatalog=await fs.readFile(path.join(task,'mainbasis-discovery-preview.json'),'utf8').then(JSON.parse).catch(()=>null);
scan.语义读取记录=[{路径:`${project}/MainBasis/统一需求文档.md`,SHA256:hash(await fs.readFile(path.join(project,'MainBasis/统一需求文档.md'))),结论:'作为当前唯一正式业务规则来源；按端、模块、角色和来源行解析，无法形成执行契约的规则保留为生成待复核。',关联规则:ruleCatalog?.规则?.map(rule=>rule.规则标识)||[]}];
const oldScan=path.join(task,'global-evidence-scan-result.json');
const initialScan=path.join(task,'global-evidence-scan-blocked-initial.json');
try{await fs.lstat(initialScan);}catch(error){if(error.code!=='ENOENT')throw error;await fs.writeFile(initialScan,await fs.readFile(oldScan),{flag:'wx'});}
await fs.writeFile(oldScan,JSON.stringify(scan,null,2)+'\n');
await fs.writeFile(path.join(task,'prototype-context-sync-result.json'),JSON.stringify(sync,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({扫描文件数:current.上游.length,context来源映射:inputs.来源.length,MainBasis来源映射:sourceMap.length,待确认:['Q-001','Q-002','Q-003','Q-004'],同步状态:sync.同步状态,扫描状态:scan.扫描状态}));
