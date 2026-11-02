import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {reviewHash} from '../../scripts/requirement-traceability.mjs';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';

const root='work/liveshow-full-261008-001';
const formal=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8');
const directory=readModuleDirectory(formal);
const preview=JSON.parse(await fs.readFile(`${root}/mainbasis-discovery-preview.json`,'utf8'));
const pages=new Map(preview.页面.map(p=>[`${p.file}::${p.role}`,p]));
const scenes=new Map(preview.场景库.场景.map(s=>[s.场景标识,s]));
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
for(const end of ['user','guild','admin']){
 const dir=`${root}/${end}`,coveragePath=`${dir}/requirement-coverage.json`;
 const coverage=JSON.parse(await fs.readFile(coveragePath,'utf8'));
 for(const row of coverage.逐项){
  for(const branch of row.分支||[]){
   const scene=scenes.get(branch.场景标识);
   let page=scene?pages.get(scene.页面[0]):null;
   if(!page&&branch.入口)page=directory.页面.find(p=>p.页面路径===branch.入口);
   if(!page)continue;
   branch.功能模块=page.module||page.功能模块;
   branch.功能结构=`${page.name||page.页面名称}（${scene?.角色||branch.执行角色||page.role||branch.视角||'未映射'}视角）`;
   delete branch.入口;
   delete branch.执行角色;
   delete branch.目标端;
   delete branch.用例契约;
  }
  const modules=[...new Set((row.分支||[]).map(x=>x.功能模块).filter(Boolean))];
  const structures=[...new Set((row.分支||[]).map(x=>x.功能结构).filter(Boolean))];
  if(modules.length===1)row.功能模块=modules[0];
  if(structures.length===1)row.功能结构=structures[0];
 }
 coverage.语义复核.内容SHA256=reviewHash(coverage);
 const text=JSON.stringify(coverage,null,2)+'\n';await fs.writeFile(coveragePath,text);
 const manifestPath=`${dir}/generation-input-manifest.json`,manifest=JSON.parse(await fs.readFile(manifestPath,'utf8'));
 manifest.输入文件.find(x=>x.路径===coveragePath)['SHA-256']=hash(text);
 await fs.writeFile(manifestPath,JSON.stringify(manifest,null,2)+'\n');
}
