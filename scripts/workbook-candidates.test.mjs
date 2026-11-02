import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
import {coverageCandidateView,textUnits,seedCoverage} from './requirement-traceability.mjs';
import {candidateRows,writeCandidateSheet,verifyCandidateSheet,preparationDraftRows} from './workbook-candidates.mjs';

test('待准备设计保留完整步骤和未测事实，拒绝混入正式用例、多结果及重复编号',()=>{
  const design={场景标识:'PREP-1',验证子项:'同次重试不重复',执行角色:'公会长',目标端:'公会App',页面:'detail.html',优先级:'P1',
    前置条件:['原余额30，原操作20金币'],操作步骤:['提交20金币','查询原操作后同次重试'],预期结果:['原余额50金币'],
    外部配合:'测试准备人员延迟已受理响应',控制时点:'服务端受理后',观察要求:'按原编号核对余额',准备能力:'实际延迟和原编号查询工具',恢复要求:'解除延迟并核对原操作终态',
    环境准备状态:'待准备',可生成正式用例:false,关联来源行:[529]};
  const group={场景:'发币超时重试',可生成正式用例:false,候选设计:{子场景:[design]}},semantic={生成待准备:[group]};
  const before=JSON.stringify(semantic),rows=preparationDraftRows(semantic);
  assert.equal(rows.length,1);assert.equal(rows[0][8],'1. 提交20金币\n2. 查询原操作后同次重试');
  assert.deepEqual(rows[0].slice(15,17),['环境待准备','未测']);assert.equal(JSON.stringify(semantic),before);
  for(const mutate of [d=>{d.可生成正式用例=true},d=>{d.预期结果.push('还有另一个结果')},d=>{d.环境准备状态='已具备'},d=>{d.准备能力=''}]){
    const changed=structuredClone(semantic);mutate(changed.生成待准备[0].候选设计.子场景[0]);assert.throws(()=>preparationDraftRows(changed));
  }
  const duplicate=structuredClone(semantic);duplicate.生成待准备[0].候选设计.子场景.push(structuredClone(design));
  assert.throws(()=>preparationDraftRows(duplicate),/编号错误/);
});

function fixture() {
  const units=textUnits('demo/MainBasis/需求.md','登录成功或失败\n费用规则尚待拆分\n退款结论待确认');
  const report=seedCoverage(units);
  Object.assign(report.逐项[0],{状态:'部分覆盖',说明:'登录分支',分支:[
    {标识:'OK',状态:'已设计',说明:'成功已有用例'},
    {标识:'FAIL',状态:'未覆盖',说明:'失败数据与断言待设计'},
    {标识:'WAIT',状态:'待确认',说明:'重试次数待决定',问题编号:'Q1'},
  ],结果基线:[{标识:'R1',结果说明:'登录结果',分支标识:['OK','FAIL','WAIT']}]});
  Object.assign(report.逐项[1],{说明:'费用的适用条件和结果尚未拆分'});
  Object.assign(report.逐项[2],{状态:'待确认',说明:'退款结论待确认',问题编号:'Q2'});
  return {units,report};
}

test('候选只读派生保留已覆盖结果的未完成兄弟分支，排除业务决定并随覆盖晋升退出',()=>{
  const {units,report}=fixture(), before=JSON.stringify(report),scope={端名:'用户App'};
  const view=coverageCandidateView(units,report,scope);
  assert.equal(view.结果候选数,1);assert.equal(view.待拆分条款数,1);
  assert.equal(view.记录[0].记录类型,'结果候选（场景待设计）');
  assert.equal(view.记录[0].功能模块,'归属待复核');assert.equal(JSON.stringify(report),before);
  assert(!JSON.stringify(view).includes('退款结论'));
  const stable=view.记录[0].记录编号;
  report.逐项[0].分支[1].状态='已设计';
  assert.equal(coverageCandidateView(units,report,scope).结果候选数,0);
  report.逐项[0].分支[1].状态='未覆盖';
  assert.equal(coverageCandidateView(units,report,scope).记录[0].记录编号,stable);
  report.逐项[0].分支[1].目标端='管理后台';
  assert.throws(()=>coverageCandidateView(units,report,scope),/端归属/);
  assert.throws(()=>coverageCandidateView([...units,{标识:'extra'}],report,scope),/来源版本/);
  report.逐项[0].分支[1].目标端='用户App';
  report.逐项[0].分支[1].场景标识='GEN-BR-UNMODELED';
  const unmodeled=coverageCandidateView(units,report,scope);
  assert.equal(unmodeled.结果候选数,0);assert.equal(unmodeled.待拆分条款数,2);
  assert.equal(unmodeled.记录.find(record=>record.记录编号!==stable).记录类型,'待拆分条款（尚未建模）');
  assert.match(unmodeled.记录.find(record=>record.记录编号!==stable).待办内容,/拆分角色、条件、动作和可观察结果/);
  report.逐项[0].分支[1].场景标识='';
  report.状态转换处理=[{状态转换标识:'T1',状态:'未覆盖',说明:'尚缺本端观察入口'},{状态转换标识:'T2',状态:'待确认',问题编号:'Q3'}];
  assert.equal(coverageCandidateView(units,report,scope,[{状态转换标识:'T1',来源状态:'待处理',触发动作:'提交',目标状态:'已处理',操作端:'用户App'}]).结果候选数,2);
});

test('候选表压缩同一来源的重复原文并保留可定位编号',()=>{
  const view={记录:[
    {记录类型:'结果候选（场景待设计）',记录编号:'CAND-1',来源位置:'a.md 第1行',需求原文:'同一条较长的来源原文'},
    {记录类型:'结果候选（场景待设计）',记录编号:'CAND-2',来源位置:'a.md 第1行',需求原文:'同一条较长的来源原文'},
  ]};
  const rows=candidateRows(view);
  assert.equal(rows[0][5],'同一条较长的来源原文');
  assert.equal(rows[1][5],'同一来源原文，见 CAND-1');
});

test('第四表真实导出回读、空候选不造行、旧三表可读、删改和额外候选拒绝',async()=>{
  const temp=await fs.mkdtemp(path.join(os.tmpdir(),'candidate-workbook-'));
  const {units,report}=fixture(),view=coverageCandidateView(units,report,{端名:'用户App'});
  const create=()=>{
    const wb=Workbook.create();wb.worksheets.add('产品决策概览');
    wb.worksheets.add('功能测试用例').getRange('B1:B3').values=[['用例编号'],['C1'],['C2']];
    wb.worksheets.add('需求待确认').getRange('A1:A2').values=[['问题编号'],['Q1']];
    return wb;
  };
  try {
    const legacy=create();assert.equal(await verifyCandidateSheet(legacy,view,2,1,{allowLegacy:true}),false);
    await assert.rejects(verifyCandidateSheet(legacy,view,2,1),/工作表结构/);
    for(const [i,v]of [view,{...view,记录:[],结果候选数:0,待拆分条款数:0},undefined].entries()){
      const wb=create();writeCandidateSheet(wb,v,2,1);
      const file=path.join(temp,`${i}.xlsx`),xlsx=await SpreadsheetFile.exportXlsx(wb);await xlsx.save(file);
      const saved=await SpreadsheetFile.importXlsx(await fs.readFile(file));
      assert.equal(await verifyCandidateSheet(saved,v,2,1),true);
      if(v?.记录.length){
        const sheet=saved.worksheets.getItem('候选与待拆分');
        sheet.getRange('G2').values=[['伪造结果']];
        await assert.rejects(verifyCandidateSheet(saved,v,2,1),/当前覆盖记录/);
        sheet.getRange('G2').values=[[v.记录[0].待办内容]];
        sheet.getRange('B4').values=[['额外候选']];
        await assert.rejects(verifyCandidateSheet(saved,v,2,1),/额外记录/);
      }
    }
  } finally {await fs.rm(temp,{recursive:true,force:true});}
});
