import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {performance} from 'node:perf_hooks';
import {designSourceContracts} from '../../scripts/source-contract-design.mjs';
import {loadTestcaseLanguageRules} from '../../scripts/validate-testcase-json.mjs';
const output='work/generator-granularity-261015', temporary=await fs.mkdtemp(path.join(os.tmpdir(),'granularity-before-'));
try {
  await fs.cp('scripts',path.join(temporary,'scripts'),{recursive:true});
  for(const file of await fs.readdir(`${output}/before/scripts`))
    await fs.copyFile(`${output}/before/scripts/${file}`,path.join(temporary,'scripts',file));
  const before=await import(pathToFileURL(path.join(temporary,'scripts/source-contract-design.mjs')));
  const beforeGroups=await import(pathToFileURL(path.join(temporary,'scripts/execution-scenarios.mjs')));
  const language=await loadTestcaseLanguageRules();
  const results=[];
  for(const end of ['user','guild','admin']) {
    const task=`work/liveshow-regenerate-261015-001/${end}`;
    const library=JSON.parse(await fs.readFile(`${task}/source-scenario-discovery.json`));
    const pages=JSON.parse(await fs.readFile(`${task}/mainbasis-page-index.json`)).页面;
    const rules=new Map(JSON.parse(await fs.readFile(`${task}/source-rule-extraction.json`)).规则.map(r=>[r.规则标识,r]));
    const old=before.designSourceContracts(library,pages,rules,language);
    const current=designSourceContracts(library,pages,rules,language);
    assert.deepEqual(current.场景契约,old.场景契约,'无等价输入复核时，当前完整草稿内容不得改变');
    const groups=new Map();
    for(const p of old.场景契约.filter(p=>p.用例契约)) {
      const page=pages[p.页面[0]],key=JSON.stringify([p.目标端,p.执行角色,p.查看视角||p.执行角色,p.入口]);
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push({...p.用例契约,用例编号:p.场景标识,功能模块:page.module,功能结构:page.name,
        流程编号:p.流程编号,优先级:p.优先级建议,验证用例子项:p.验证子项});
    }
    const oldCount=[...groups.values()].reduce((n,g)=>n+beforeGroups.buildExecutionScenarios(g).length,0);
    const timings={修改前:[],当前:[]};
    for(let run=0;run<5;run++) for(const label of run%2?['当前','修改前']:['修改前','当前']) {
      const start=performance.now();
      (label==='修改前'?before.designSourceContracts:designSourceContracts)(library,pages,rules,language);
      timings[label].push(Number((performance.now()-start).toFixed(2)));
    }
    const median=values=>[...values].sort((a,b)=>a-b)[Math.floor(values.length/2)];
    results.push({端:end,来源场景:library.场景.length,草稿内容完全一致:true,
      修改前按相同身份隔离后归组数:oldCount,当前前移归组数:current.粒度设计.执行场景数,
      耗时毫秒:timings,中位数毫秒:Object.fromEntries(Object.entries(timings).map(([k,v])=>[k,median(v)]))});
  }
  const report={说明:'同进程交错各5次内存设计，不含读取、公共检查、输入门禁、写盘、Excel及人工语义复核；修改前实现来自本轮改动前代码快照，业务数据只读取当前来源及规则。当前来源无可自动合并的完全等价项，因此该数据只检验新增检查成本，不能证明整批提速或减少了旧Excel执行场景。',结果:results};
  await fs.writeFile(`${output}/benchmark.json`,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(results));
}finally{await fs.rm(temporary,{recursive:true,force:true});}
