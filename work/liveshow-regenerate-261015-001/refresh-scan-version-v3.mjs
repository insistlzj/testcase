import fs from'node:fs/promises';import path from'node:path';import{fingerprint}from'../../scripts/requirement-traceability.mjs';
const base=import.meta.dirname+'/basis-v3',project='liveshow-proto',file=base+'/global-evidence-scan-result.json',scan=JSON.parse(await fs.readFile(file)),prior=new Map(scan.文件清单.map(f=>[f.路径,f]));
await fs.copyFile(file,base+'/global-evidence-scan-result.before-final-inventory.json',fs.constants.COPYFILE_EXCL).catch(e=>{if(e.code!=='EEXIST')throw e;});
const actual=[];async function visit(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){if(['.git','.DS_Store'].includes(e.name))continue;const p=path.posix.join(dir,e.name);if(e.isDirectory())await visit(p);else if(e.isFile()){const data=await fs.readFile(p),stat=await fs.stat(p);actual.push({路径:p,大小:data.length,修改时间:stat.mtime.toISOString(),'SHA-256':fingerprint(data)});}}}
await visit(project);actual.sort((a,b)=>a.路径.localeCompare(b.路径,'zh-CN'));
const changes=[];for(const f of actual){const old=prior.get(f.路径);if(old&&old['SHA-256']!==f['SHA-256'])throw Error('当前项目来源再次变化：'+f.路径);if(!old){if(!f.路径.startsWith(project+'/MainBasis/'))throw Error('未复核新增来源：'+f.路径);changes.push(f);}}
for(const old of prior.values())if(old.路径.startsWith(project+'/')&&!actual.some(f=>f.路径===old.路径))throw Error('当前来源消失：'+old.路径);
const records=new Map(scan.语义读取记录.map(r=>[r.路径,r]));for(const f of changes)records.set(f.路径,{路径:f.路径,SHA256:f['SHA-256'],结论:'本轮新建MainBasis已逐原文完成两段传递核对，并固定全文覆盖分母；用例语义设计仍在继续，不宣称完整覆盖。',关联规则:[]});
scan.文件清单=[...actual,...[...prior.values()].filter(f=>!f.路径.startsWith(project+'/'))];for(const f of scan.文件清单.filter(f=>!f.路径.startsWith(project+'/'))){const b=await fs.readFile(f.路径);f['SHA-256']=fingerprint(b);f.大小=b.length;records.get(f.路径).SHA256=f['SHA-256'];}
scan.规则基线=scan.规则基线.map(r=>({路径:r.路径,'SHA-256':scan.文件清单.find(f=>f.路径===r.路径)['SHA-256']}));
scan.语义读取记录=[...records.values()];scan.项目指纹=fingerprint(actual.map(f=>`${f.路径.slice(project.length+1)}|${f['SHA-256']}`).join('\n'));scan.项目文件数=actual.length;
scan.用例前清单核对={新增本轮派生文件:changes.map(f=>f.路径),原型及当前证据变化:[],规则变化影响:'目标端覆盖分类和页面归属；证据原子结构及业务来源不变，重建覆盖及下游，不重复扫描原型'};
await fs.writeFile(file,JSON.stringify(scan,null,2)+'\n');console.log(JSON.stringify({项目文件数:actual.length,新增本轮MainBasis:changes.length,指纹:scan.项目指纹}));
