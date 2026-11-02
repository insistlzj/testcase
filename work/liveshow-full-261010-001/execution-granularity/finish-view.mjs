import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
import {buildExecutionScenarios,executionRows,executionResultFormulas,executionScenarioMap,executionHeaders} from '../../../scripts/execution-scenarios.mjs';
const d='work/liveshow-full-261010-001/',folder=d+'execution-granularity/';
for(const slug of ['user','guild','admin']){
 const cases=JSON.parse(await fs.readFile(d+slug+'/final-testcases.json')).测试用例,s=buildExecutionScenarios(cases),rows=executionRows(s);
 const expected={scenarios:s,headers:executionHeaders,rows,formulas:executionResultFormulas(cases,s),map:[...executionScenarioMap(s)],review:{执行场景数:s.length,验证点数:cases.length,多检查点场景数:s.filter(x=>x.检查点.length>1).length,最大检查点数:Math.max(...s.map(x=>x.检查点.length)),归组SHA256:crypto.createHash('sha256').update(JSON.stringify(s)).digest('hex'),差异数:0}};
 await fs.writeFile(folder+slug+'-expected.json',JSON.stringify(expected));
 // Author the corrected display cells through the artifact API, then merge
 // this small overlay into the already verified workbook package.
 const w=Workbook.create(),sheet=w.worksheets.add('执行场景');sheet.getRange(`F1:F${s.length+1}`).values=[[executionHeaders[5]],...rows.map(r=>[r[5]])];
 await(await SpreadsheetFile.exportXlsx(w)).save(folder+slug+'-view-overlay.xlsx');
 console.log(slug+' 只读场景查看步骤已补齐');
}
