import fs from 'node:fs/promises';
import {task,language} from './design-current.mjs';
import {validateTestcaseRecords} from '../../scripts/validate-testcase-json.mjs';
// Inspect wording without manufacturing review stamps or formal candidate files.
const results=[];
for(const end of ['user','guild','admin']){
 const catalog=JSON.parse(await fs.readFile(`${task}/${end}/business-rule-design-draft.json`,'utf8'));
 const allRows=[];
 for(const [i,r] of catalog.规则.entries()){
  const d=r.用例设计;
  const row={序号:i+1,用例编号:`DRAFT-${String(i+1).padStart(4,'0')}`,功能模块:r.功能模块,功能结构:r.功能结构,用例类型:d.用例类型,优先级:d.优先级,用例描述:d.场景,验证用例子项:d.验证子项,前置条件:r.必要条件,操作步骤:d.步骤.map(s=>s.操作),预期结果:[r.目标状态或可观察结果],流程编号:r.跨模块流程编号||'',测试结果:'未测',测试人员:'',备注:[`规则：${r.稳定规则标识}`]};
  allRows.push(row);
  const checked=validateTestcaseRecords({测试用例:[row],需求待确认:[]},language);
  const issues=checked.问题.filter(s=>!s.includes('序号')&&!s.includes('来源'));
  if(issues.length)results.push({端:end,规则:r.稳定规则标识,场景:d.场景,问题:issues,预期:r.目标状态或可观察结果});
 }
 const batch=validateTestcaseRecords({测试用例:allRows,需求待确认:[]},language);
 const duplicateIssues=batch.问题.filter(s=>/重复用例|语义重复|完全重复|预期结果冲突/.test(s));
 if(duplicateIssues.length)results.push({端:end,问题:duplicateIssues});
}
await fs.writeFile(`${task}/draft-language-issues.json`,JSON.stringify(results,null,2)+'\n');
console.log({存在问题的草稿:results.length});
console.log(results.slice(0,35));
