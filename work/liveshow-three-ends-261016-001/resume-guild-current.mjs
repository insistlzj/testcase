import fs from 'node:fs/promises';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {readUnits,seedMainBasisCoverage,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const b='work/liveshow-three-ends-261016-001',d=b+'/guild',read=async p=>JSON.parse(await fs.readFile(p)),write=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const {baseline,基线SHA256}=await verifyMainBasis(process.cwd(),'liveshow-proto');
const batch=await read(b+'/batch.json'),keys=['项目目录','目标端','交付要求','端任务'],before=Object.fromEntries(keys.map(k=>[k,batch[k]]));
const after={项目目录:'liveshow-proto',目标端:['公会App'],交付要求:'完整覆盖',端任务:[{端名:'公会App',任务目录:d,模块名称:'全部模块',工作簿:'outputs/Luma Live-case/公会App-全部模块.xlsx'}]};
if(JSON.stringify(before)!==JSON.stringify(after)){batch.范围变更记录.push({时间:new Date().toISOString(),用户决定:'再帮我生成公会端测试用例，记住，要一次性覆盖完全',原范围:before,新范围:after,原因:'用户明确改为公会端全部模块完整覆盖；保留原计时和其他端产物，继续现有公会任务目录。'});Object.assign(batch,after);await write(b+'/batch.json',batch);const metrics=await read(b+'/pipeline-metrics.json');metrics.任务.交付范围=after;await write(b+'/pipeline-metrics.json',metrics);}
const oldUnits=await read(d+'/requirement-units.json'),oldCoverage=await read(d+'/requirement-coverage.json'),oldRows=new Map(oldCoverage.逐项.map(r=>[r.来源标识,r]));
const units=await readUnits(process.cwd(),baseline.文档);for(const u of units)if(u.路径===baseline.文档[1].路径)u.风险=true;
const seed=seedMainBasisCoverage(units,'公会App');seed.逐项=units.map((u,i)=>oldRows.has(u.标识)?oldRows.get(u.标识):seed.逐项[i]);seed.状态转换处理=oldCoverage.状态转换处理;seed.语义复核={说明:'当前MainBasis逐字相同来源保留本批次覆盖断点；变化来源重新设计，不读取历史用例作为规则。',内容SHA256:reviewHash(seed)};
await write(d+'/requirement-units.json',units);await write(d+'/requirement-coverage.json',seed);
const index=await read(d+'/mainbasis-page-index.json');index.MainBasisSHA256=baseline.文档[0]['SHA-256'];await write(d+'/mainbasis-page-index.json',index);
for(const n of ['semantic-scenario-designs','state-transition-baseline']){const j=await read(d+'/'+n+'.json');j.MainBasisSHA256=baseline.文档[0]['SHA-256'];await write(d+'/'+n+'.json',j)}
const manifest=await read(d+'/generation-input-manifest.json');manifest.MainBasis需求更新任务目录=baseline.需求更新任务目录;manifest.MainBasis基线['SHA-256']=基线SHA256;for(const e of manifest.输入文件)e['SHA-256']=hash(await fs.readFile(e.路径));await write(d+'/generation-input-manifest.json',manifest);
console.log({当前来源:units.length,公会目录:d,基线已核对:true});
