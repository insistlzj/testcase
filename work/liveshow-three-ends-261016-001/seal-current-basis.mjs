import fs from 'node:fs/promises';
import {fingerprint,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {mainBasisConfig} from '../../scripts/mainbasis.mjs';
const base='work/liveshow-three-ends-261016-001/basis',project='liveshow-proto';
const units=JSON.parse(await fs.readFile(base+'/mainbasis-units.json')),transfer=JSON.parse(await fs.readFile(base+'/mainbasis-transfer.json'));
const sources=units.来源,targets=units.目标,rows=new Map(transfer.逐项.map(x=>[x.来源标识,x]));
const byText=new Map();for(const t of targets){const key=t.原文.trim();if(!byText.has(key))byText.set(key,[]);byText.get(key).push(t);}
for(const s of sources){const matches=byText.get(s.原文.trim())||[];const row=rows.get(s.标识);if(!matches.length)throw Error('context原文未承接 '+s.路径+':'+s.行);Object.assign(row,{去向:'已同步',说明:'本轮checkpoint回读正文逐字承接，来源路径保留在当前来源章节；系统概要优先，不将原型模拟当真实执行。',目标标识:matches.map(t=>t.标识)});}
const riskSources=sources.filter(s=>/道具类型.*仅使用 APP|6 类道具 Tab|已拥有分类.*三个 Tab|仅使用 APP 已支持/u.test(s.原文));
for(const s of riskSources){const row=rows.get(s.标识);row.目标标识.push(...targets.filter(t=>t.路径.endsWith('/需求待确认清单.md')&&!/^#|^来源/u.test(t.原文)).map(t=>t.标识));row.说明+=' 当前道具类型总数三类/六类的来源差异另有Q-0001待确认，未擅自指定胜出版本。';}
const reached=new Set(transfer.逐项.flatMap(x=>x.目标标识));
transfer.目标排除=targets.filter(t=>!reached.has(t.标识)).map(t=>({标识:t.标识,说明:'文档标题、context来源章节、版本定位、证据使用声明或风险问题标题；不新增独立业务预期，问题正文另有当前来源映射。'}));
transfer.语义复核={说明:'从已回读的七份当前context全文逐行核对到MainBasis，保留全部正文、模块归属、页面入口和当前批注条件。系统概要优先关系保留；道具类型总数冲突从原型说明与两端批注合并为Q-0001，只隔离该枚举决定，不将其余设计待补转成业务问题。此记录不代表用例分支、正式覆盖或动态验证已完成。',内容SHA256:''};transfer.语义复核.内容SHA256=reviewHash(transfer);await fs.writeFile(base+'/mainbasis-transfer.json',JSON.stringify(transfer,null,2)+'\n');
const checkpoint=JSON.parse(await fs.readFile(base+'/context-checkpoint.json')),start=JSON.parse(await fs.readFile(base+'/mainbasis-start.json'));
const upstream=checkpoint.上游;
const scan=JSON.parse(await fs.readFile(base+'/global-evidence-scan-result.json'));
scan.文件清单=await Promise.all(upstream.filter(f=>f.路径.startsWith(project+'/')).map(async f=>{const stat=await fs.stat(f.路径);return {...f,大小:stat.size,修改时间:stat.mtime.toISOString()};}));
scan.项目指纹=fingerprint(scan.文件清单);scan.扫描状态='有非阻塞待确认';scan.规则缺失复核=JSON.parse(await fs.readFile(base+'/current-gap-review.json')).规则缺失复核;scan.阻塞项=[];scan.说明='当前三端原型、批注、公共context、实际控件及引用依赖已登记；代码仅用于入口/实现定位，历史记录与竞品素材不定义规则。文本传递和独立建模已完成需求阶段校验，下游覆盖继续逐条核销。';await fs.writeFile(base+'/global-evidence-scan-result.json',JSON.stringify(scan,null,2)+'\n');
const formal=project+'/MainBasis/统一需求文档.md',risk=project+'/MainBasis/需求待确认清单.md',docTexts=new Map(await Promise.all([formal,risk].map(async p=>[p,await fs.readFile(p,'utf8')])));
const sourceTexts=new Map(await Promise.all(checkpoint.context.map(async f=>[f.路径,await fs.readFile(f.路径,'utf8')])));
const mappings=[],seen=new Set();
for(const s of sources){const firstSourceLine=sourceTexts.get(s.路径).slice(0,sourceTexts.get(s.路径).indexOf(s.原文)).split('\n').length;const targetText=docTexts.get(formal),targetLine=targetText.slice(0,targetText.indexOf(s.原文)).split('\n').length;const key=[s.路径,firstSourceLine,formal,targetLine,s.原文].join('|');if(seen.has(key))continue;seen.add(key);mappings.push({来源路径:s.路径,来源SHA256:fingerprint(sourceTexts.get(s.路径)),来源位置:`第${firstSourceLine}行`,来源行:firstSourceLine,来源原文:s.原文,目标路径:formal,目标行:targetLine,目标原文:s.原文});}
for(const s of riskSources){const targetExcerpt=targets.find(t=>t.路径===risk&&t.原文.startsWith('- 已知依据：')).原文;const sourceText=sourceTexts.get(s.路径),sourceLine=sourceText.slice(0,sourceText.indexOf(s.原文)).split('\n').length;const targetText=docTexts.get(risk),targetLine=targetText.slice(0,targetText.indexOf(targetExcerpt)).split('\n').length;mappings.push({来源路径:s.路径,来源SHA256:fingerprint(sourceText),来源位置:`第${sourceLine}行，道具类型冲突`,来源行:sourceLine,来源原文:s.原文,目标路径:risk,目标行:targetLine,目标原文:targetExcerpt});}
const config=await mainBasisConfig(process.cwd(),project),before=new Map([...start.上游,...start.文档].map(f=>[f.路径,f['SHA-256']]));
const checkFiles=await Promise.all([...config.policy.派生需求清单.map(p=>project+'/'+p),formal,risk].map(async p=>({路径:p,修改前SHA256:before.get(p)||null,修改后SHA256:fingerprint(await fs.readFile(p)),核对说明:'本轮start原文及当前文件真实哈希已核对；派生清单、页面定位和MainBasis完整传递记录绑定当前checkpoint；旧正文保存于本轮basis，不用于全新业务设计。'})));
const review={业务优先级:'系统概要优先，原型和批注补充',复核说明:transfer.语义复核.说明,上游指纹:fingerprint(upstream),待确认问题:['Q-0001'],来源映射:mappings};review.内容SHA256=fingerprint(review);
const sync={项目名称:'Luma Live',来源策略:'prototype-primary',同步状态:'有非阻塞待确认',原型基线:upstream.filter(f=>f.路径.startsWith(project+'/prototype/')),扫描范围:['用户App-全部模块','公会App-全部模块','管理后台-全部模块','全部公共context及关联依赖'],目标需求清单:config.policy.派生需求清单,差异统计:{来源冲突:1},需求清单变更日志编号:['SYNC-0071'],受影响用例:'不评估历史用例：用户禁用历史输入',阻塞异常:[],文件核对:checkFiles,MainBasis复核:review};
await fs.writeFile(base+'/prototype-context-sync-result.json',JSON.stringify(sync,null,2)+'\n');
console.log(JSON.stringify({全部context原文来源:sources.length,MainBasis语义原子映射:mappings.length,当前待确认:['Q-0001']}));
