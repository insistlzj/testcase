import fs from 'node:fs/promises';
import {reviewHash} from '../../scripts/requirement-traceability.mjs';
import crypto from 'node:crypto';

const root='work/liveshow-full-261008-001';
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
for(const end of ['user','guild','admin']){
 const dir=`${root}/${end}`;
 const units=JSON.parse(await fs.readFile(`${dir}/requirement-units.json`,'utf8'));
 const coverage=JSON.parse(await fs.readFile(`${dir}/requirement-coverage.json`,'utf8'));
 for(let i=0;i<coverage.逐项.length;i++){
  const row=coverage.逐项[i],unit=units[i],ids=new Map();
  for(const branch of row.分支||[]){
   const old=branch.标识;
   const next=old===branch.场景标识?`${old}-${unit.标识.slice(0,8)}`:old.startsWith('GEN-')&&!old.endsWith(`-${unit.标识.slice(0,8)}`)?`${old}-${unit.标识.slice(0,8)}`:old;
   branch.标识=next;ids.set(old,next);
  }
  for(const result of row.结果基线||[]){
   result.标识=ids.get(result.标识)||result.标识;
   result.分支标识=(result.分支标识||[]).map(id=>ids.get(id)||id);
  }
 }
 coverage.语义复核.内容SHA256=reviewHash(coverage);
 const text=JSON.stringify(coverage,null,2)+'\n';await fs.writeFile(`${dir}/requirement-coverage.json`,text);
 const manifest=JSON.parse(await fs.readFile(`${dir}/generation-input-manifest.json`,'utf8'));
 manifest.输入文件.find(x=>x.路径===`${dir}/requirement-coverage.json`)['SHA-256']=hash(text);
 await fs.writeFile(`${dir}/generation-input-manifest.json`,JSON.stringify(manifest,null,2)+'\n');
}
