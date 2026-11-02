import fs from 'node:fs/promises';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
const task='work/liveshow-full-261008-001/basis';
const targets=[['user','01-用户主播App-项目需求清单.md','49d0811e3fd0849c8f28533642919ce10433610c455e5e0bc871bf520079b602'],['guild','02-公会App-项目需求清单.md','a34f641f1315c168988b69f3f7d9858fa0b1afb6395c1cff85c170d7d152b3b2'],['admin','03-管理后台-项目需求清单.md','e613e6ced98a05b790091f42d66d913afc4e9eb1dbce8591edabd840e1f5e195']];
for(const [part,name,expected]of targets){
 const target=`liveshow-proto/context/${name}`,before=await fs.readFile(target,'utf8');
 if(fingerprint(before)!==expected)throw new Error(`拒绝覆盖非本轮派生清单：${target}`);
 const cleaned=await fs.readFile(`${task}/context-clean-draft-${part}.md`,'utf8');
 const backup=`${task}/context-before-clean-${part}.md`;
 await fs.writeFile(backup,before,{flag:'wx'});
 const temp=`${target}.rebuild.tmp`;await fs.writeFile(temp,cleaned,{flag:'wx'});await fs.rename(temp,target);
 console.log(JSON.stringify({路径:target,修改前SHA256:expected,修改后SHA256:fingerprint(cleaned),完整回退快照:backup}));
}
