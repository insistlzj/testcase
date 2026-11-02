import fs from 'node:fs/promises';
import {fingerprint,reviewHash} from '../../scripts/requirement-traceability.mjs';
const b='work/liveshow-user-live-261016-001',d=b+'/basis',p='liveshow-proto';
const read=async file=>JSON.parse(await fs.readFile(file,'utf8')),save=async(file,v)=>fs.writeFile(file,JSON.stringify(v,null,2)+'\n');
const units=await read(d+'/mainbasis-units.json'),report=await read(d+'/mainbasis-transfer.json');
const targetByText=new Map();for(const u of units.目标){const key=u.原文.trim();if(!targetByText.has(key))targetByText.set(key,[]);targetByText.get(key).push(u);}
const sourceById=new Map(units.来源.map(u=>[u.标识,u]));
for(const row of report.逐项){const u=sourceById.get(row.来源标识),matches=targetByText.get(u.原文.trim());
 if(matches){row.去向='已同步';row.目标标识=matches.map(t=>t.标识);row.说明='当前context原文逐字传递；概要保留最高优先级，直播页面规则与入口单列，关联社交和通知按原文保留。';}
 else {row.去向='不适用';row.说明=u.路径.endsWith('01-用户主播App-项目需求清单.md')?'旧派生清单用于差异对照，本轮直播采用当前原型补充；其他用户模块不纳入本轮直播生成。':u.路径.endsWith('02-公会App-项目需求清单.md')||u.路径.endsWith('03-管理后台-项目需求清单.md')?'本轮用户明确只生成用户端直播，其他端清单保留原文件；相关跨端约束从当前系统概要与直播批注承接，不生成其他端用例。':'文档标题及来源元数据不独立定义业务规则。';}}
const reached=new Set(report.逐项.flatMap(r=>r.目标标识));report.目标排除=units.目标.filter(u=>!reached.has(u.标识)).map(u=>({标识:u.标识,说明:'本轮范围、来源区块标题或尚未完成GAP-01的阶段性风险说明；不独立定义业务预期，不将生成缺口冒充需求待确认。'}));
report.语义复核={说明:'按当前用户直播范围对照：概要完整承接作为跨端业务约束；当前直播批注按页面/视图承接，入口元数据独立于业务断言。用户旧清单与其他端清单不直接生成本轮用例；已处理概要优先、幸运礼物流水和运营账号差异。完整逐项对照只证明来源传递，不表示测试场景已设计、业务执行或覆盖完成。',内容SHA256:''};report.语义复核.内容SHA256=reviewHash(report);await save(d+'/mainbasis-transfer.json',report);
const inventory=(await read(d+'/current-upstream-inventory.json')).上游;
const scan=await read(d+'/global-evidence-scan-result.json');Object.assign(scan,{扫描状态:'有非阻塞待确认',阻塞项:[],文件清单:inventory.filter(x=>x.路径.startsWith(p+'/')),扫描范围:'用户App直播模块及跨端公共规则，其他端不生成用例',不读取内容:[],说明:'全量建档；当前直播页面及全部context重新读取，批注与概要对照见本轮context-transfer。业务待确认与生成待复核仍须在独立场景阶段进一步判定，不以扫描数量代表覆盖。'});await save(d+'/global-evidence-scan-result.json',scan);
const start=await read(d+'/mainbasis-start.json'),before=new Map([...start.上游,...start.文档].map(x=>[x.路径,x['SHA-256']]));
const policy=await read(p+'/需求来源策略.json');
const paths=[...policy.派生需求清单.map(x=>p+'/'+x),p+'/'+policy.MainBasis.正式需求,p+'/'+policy.MainBasis.风险清单];
const records=[];for(const file of paths){const previous=before.get(file)||null;records.push({路径:file,修改前SHA256:previous,修改后SHA256:fingerprint(await fs.readFile(file)),...(previous===null?{文件原先不存在:true}:{}),核对说明:'本轮当前源对照；只有用户直播派生补充和本轮MainBasis重建，其他端派生清单保持同步前原文。'});}
const mappings=[];
for(const file of [...new Set(units.来源.map(u=>u.路径))]){
 const source=units.来源.find(u=>u.路径===file && targetByText.has(u.原文.trim()));
 if(source){const target=targetByText.get(source.原文.trim())[0];mappings.push({来源路径:source.路径,来源SHA256:inventory.find(x=>x.路径===source.路径)['SHA-256'],来源位置:`第${source.行}行`,来源原文:source.原文,来源行:source.行,目标路径:target.路径,目标原文:target.原文,目标行:target.行});}
 else {
  // Out-of-scope context must still be represented in the review, without inventing target business rules.
  const source=units.来源.find(u=>u.路径===file),target=units.目标.find(u=>u.路径.endsWith('/统一需求文档.md')&&u.原文.includes('其他端仅作为关联来源'));
  mappings.push({来源路径:source.路径,来源SHA256:inventory.find(x=>x.路径===source.路径)['SHA-256'],来源位置:`第${source.行}行，本轮范围外`,来源原文:source.原文,来源行:source.行,目标路径:target.路径,目标原文:target.原文,目标行:target.行,处理:'范围外，不据此生成业务规则'});
 }
}
const source=units.来源.find(u=>u.路径.endsWith('01-用户主播App-项目需求清单.md')&&u.原文.includes('未视作本轮逐条设计完成'));
const target=units.目标.find(u=>u.路径.endsWith('需求待确认清单.md')&&u.原文.includes('生成设计未完成项'));
mappings.push({来源路径:source.路径,来源SHA256:inventory.find(x=>x.路径===source.路径)['SHA-256'],来源位置:`第${source.行}行，设计未完成与业务决定分离`,来源原文:source.原文,来源行:source.行,目标路径:target.路径,目标原文:target.原文,目标行:target.行,处理:'仅说明未复核事项不能作为已确认业务规则；不新建待决策问题'});
const review={业务优先级:'系统概要优先，原型和批注补充',复核说明:report.语义复核.说明,上游指纹:fingerprint(inventory),待确认问题:[],来源映射:mappings};review.内容SHA256=fingerprint(review);
await save(d+'/prototype-context-sync-result.json',{schemaVersion:'1.0',同步状态:'有非阻塞待确认',阻塞异常:[],文件核对:records,需求清单有修改:records.some(x=>x.修改前SHA256!==x.修改后SHA256),需求清单变更日志编号:['RSL-0069'],MainBasis复核:review});
const log=`\n\n## RSL-0069｜${new Date().toISOString()}｜更新原型后仅重建用户App直播需求基线\n\n- 用户要求：从当前更新原型全新生成；随后限定仅用户端直播模块，其他端暂不生成。恢复此前已确认的prototype-primary、MainBasis两文档、全新且不比较历史配置，未读取旧用例、旧场景或历史业务基线。\n- 本轮目录：${b}。当前原型导航重新生成，完整变更前后文本见basis/prototype-directory-sync.json；用户context新增当前直播批注和入口定位，不改其他端context原文。用户context修改前完整原文见basis/user-context-before.md，修改后见当前文件及basis/context-units.json。\n- 系统概要优先，处理幸运礼物两条流水与净额口径；房管关注条件采用当前批注。MainBasis两文档原先缺失，本轮新建；逐项采用和范围外处理见context-transfer.json及mainbasis-transfer.json，不等同用例覆盖或运行验证。\n- 回退：仅恢复本轮user-context-before.md中的用户清单；按prototype-directory-sync.json恢复目录文件（原先不存在则在确认无下游使用后移除）；配置和新MainBasis需依受控流程另存失效并重建，不复活旧用例输入。追加回退日志，不改写本记录。\n- 文件核对：${JSON.stringify(records)}\n`;
await fs.appendFile('需求清单变更日志.md',log);
console.log(JSON.stringify({来源单元:units.来源.length,目标单元:units.目标.length,本轮文件:records.length,日志:'RSL-0069'}));
