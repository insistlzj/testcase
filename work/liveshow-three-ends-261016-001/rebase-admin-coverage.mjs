import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {readUnits,seedMainBasisCoverage} from '../../scripts/requirement-traceability.mjs';

const task=process.env.ADMIN_TASK_DIR||'work/liveshow-three-ends-261016-001/admin';
const {baseline}=await verifyMainBasis(process.cwd(),'liveshow-proto');
const units=await readUnits(process.cwd(),baseline.文档);
for(const unit of units)if(unit.路径===baseline.文档[1].路径)unit.风险=true;
const write=(name,value)=>fs.writeFile(`${task}/${name}.json`,JSON.stringify(value,null,2)+'\n');
await fs.mkdir(task,{recursive:true});
await write('requirement-units',units);
await write('requirement-coverage',seedMainBasisCoverage(units,'管理后台'));
console.log(JSON.stringify({端:'管理后台',当前来源单元:units.length,MainBasis:baseline.文档.map(x=>x['SHA-256'])}));
