import fs from 'node:fs/promises';
import {collectScopeEvidence} from '../../scripts/liveshow-scope-evidence.mjs';
import {extractSourceRules,hash} from '../../scripts/evidence-discovery.mjs';
import {discoverScopeScenarios,buildStateTransitionBaseline} from '../../scripts/scope-scenario-design.mjs';
const base='work/liveshow-three-ends-261016-001', models=[];
for(const [slug,end] of [['user','用户App'],['guild','公会App'],['admin','管理后台']]){
 const evidence=await collectScopeEvidence(process.cwd(),end),documents=evidence.documents.filter(d=>d.kind!=='derived-requirement');
 const rules=extractSourceRules(documents,evidence.pages),library=discoverScopeScenarios(rules,evidence.pages);
 const model={endName:end,catalog:rules,library,pages:evidence.pages};models.push(model);
 const out=base+'/basis/current-'+slug;await fs.mkdir(out,{recursive:true});
 for(const [name,value] of Object.entries({'page-entry-map':evidence.pages,'source-documents':documents,'source-rule-extraction':rules,'source-scenario-discovery':library,'page-elements':evidence.elements,'dependency-analysis':evidence.dependencies}))await fs.writeFile(out+'/'+name+'.json',JSON.stringify(value,null,2)+'\n');
 const role=Object.fromEntries(Object.entries(evidence.pages).map(([key,p])=>[key,{角色:p.role,原型页面:p.file,模块:p.module}]));
 console.log(JSON.stringify({端:end,已读依赖文件:evidence.texts.size,批注页面:Object.keys(evidence.pages).length,规则:rules.规则.length,场景:library.场景.length,尚待建模:library.待建模条款.length,控件:evidence.elements.length}));
}
const states=buildStateTransitionBaseline(models);await fs.writeFile(base+'/basis/shared-state-draft.json',JSON.stringify(states,null,2)+'\n');
console.log(JSON.stringify({共享状态转换草稿:states.状态转换?.length,说明:'只从当前来源独立建立草稿，未作正式场景覆盖和语义审批'}));
