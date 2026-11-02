import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {reviewHash} from '../../scripts/requirement-traceability.mjs';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';

const root='work/liveshow-full-261008-001',preview=JSON.parse(await fs.readFile(`${root}/mainbasis-discovery-preview.json`,'utf8'));
const pages=new Map(preview.页面.map(page=>[`${page.file}::${page.role}`,page]));
const rules=new Map(preview.规则.map(rule=>[rule.规则标识,rule]));
const directory=readModuleDirectory(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8'));
const filePages=new Map(directory.页面.map(page=>[page.页面路径,page]));
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
for(const end of ['user','guild','admin']){
 const dir=`${root}/${end}`,path=`${dir}/requirement-coverage.json`,coverage=JSON.parse(await fs.readFile(path,'utf8'));
 for(const row of coverage.逐项){
  for(const branch of row.分支||[]){
   let page,role=branch.执行角色||'';
   const scene=preview.场景库.场景.find(item=>item.场景标识===branch.场景标识);
   if(scene){role=scene.角色;page=pages.get(scene.页面[0]);}
   if(!page&&branch.标识?.startsWith('GEN-')){
    const ruleId=branch.标识.slice(4,-9),rule=rules.get(ruleId);
    if(rule)page=pages.get(rule.页面[0]);
    role=rule?.角色||role;
   }
   if(!page&&branch.入口)page=filePages.get(branch.入口);
   branch.功能模块=page?.module||page?.功能模块||'待映射';
   const pageName=page?.name||page?.页面名称;
   branch.功能结构=pageName?`${pageName}（${role||page?.role||'当前'}视角）`:'待映射';
   delete branch.入口;
  }
  const modules=[...new Set((row.分支||[]).map(branch=>branch.功能模块).filter(Boolean))];
  const structures=[...new Set((row.分支||[]).map(branch=>branch.功能结构).filter(Boolean))];
  if(modules.length===1)row.功能模块=modules[0];else if(!row.功能模块)row.功能模块='待映射';
  if(structures.length===1)row.功能结构=structures[0];else if(!row.功能结构)row.功能结构='待映射';
 }
 coverage.语义复核.内容SHA256=reviewHash(coverage);
 const text=JSON.stringify(coverage,null,2)+'\n';await fs.writeFile(path,text);
 const manifestPath=`${dir}/generation-input-manifest.json`,manifest=JSON.parse(await fs.readFile(manifestPath,'utf8'));
 manifest.输入文件.find(item=>item.路径===path)['SHA-256']=hash(text);
 await fs.writeFile(manifestPath,JSON.stringify(manifest,null,2)+'\n');
}
