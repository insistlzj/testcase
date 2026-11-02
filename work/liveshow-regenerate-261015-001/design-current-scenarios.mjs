import fs from 'node:fs/promises';
import path from 'node:path';
import {designScenario,sourceContract,recordDesignAttempt} from '../../scripts/scenario-design.mjs';
import {designScopeScenario} from '../../scripts/scope-scenario-design.mjs';
import {loadTestcaseLanguageRules,validateTestcaseRecords} from '../../scripts/validate-testcase-json.mjs';
const dir=import.meta.dirname,language=await loadTestcaseLanguageRules();
const formal=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8'),names=new Map([...formal.matchAll(/^## (.+\.html) \/ (.+)$/gmu)].map(m=>[m[1],m[2]]));
for(const slug of ['user','guild','admin']){
 const read=n=>fs.readFile(path.join(dir,slug,n),'utf8').then(JSON.parse);
 const [index,extraction,library]=await Promise.all(['mainbasis-page-index.json','source-rule-extraction.json','source-scenario-discovery.json'].map(read));
 for(const [key,page]of Object.entries(index.页面)){page.name=names.get(key)||page.name;page.steps=[`进入${page.name}`];}
 const rules=new Map(extraction.规则.map(r=>[r.规则标识,r]));
 const issues=[];
 for(const scene of library.场景){try{designScenario(scene,index.页面,rules);if(!scene.设计)designScopeScenario(scene,index.页面);sourceContract(scene,index.页面);}catch(error){recordDesignAttempt(scene,'当前需求设计',null,error.message);}
  if(scene.设计){scene.设计.功能模块=index.页面[scene.页面[0]].module;const checked=validateTestcaseRecords({测试用例:[{...scene.设计,序号:1,用例编号:'TEMP-0001'}],需求待确认:[]},language);if(checked.状态!=='通过')issues.push({场景标识:scene.场景标识,问题:checked});}
 }
 await fs.writeFile(path.join(dir,slug,'scene-design-draft.json'),JSON.stringify({说明:'当前MainBasis设计草稿，尚未作准备必要性语义复核，不可直接用于正式交付',页面:index.页面,场景:library.场景,单条检查问题:issues},null,2)+'\n');
 console.log(JSON.stringify({端:slug,场景:library.场景.length,有设计:library.场景.filter(s=>s.设计).length,单条不通过:issues.length}));
}
