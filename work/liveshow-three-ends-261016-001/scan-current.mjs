import fs from 'node:fs/promises';
import path from 'node:path';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {readAnnotations} from '../../scripts/evidence-discovery.mjs';
import {extractPrototypeDirectory} from '../../scripts/prototype-directory.mjs';
const task='work/liveshow-three-ends-261016-001', basis=task+'/basis';
const write=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const files=[];
async function walk(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){if(['.git','.DS_Store','MainBasis'].includes(e.name))continue;const p=dir+'/'+e.name;if(e.isDirectory())await walk(p);else if(e.isFile()){const b=await fs.readFile(p),s=await fs.stat(p);files.push({路径:p,大小:b.length,修改时间:s.mtime.toISOString(),'SHA-256':fingerprint(b)});}}}
await walk('liveshow-proto');files.sort((a,b)=>a.路径<b.路径?-1:1);
const cleanup=[];
for(const layer of ['evidence-atoms','normalized-rules','cases-history','workbook']){const p='work/liveshow-proto-global-evidence-cache/layers/'+layer;const s=await fs.stat(p).catch(()=>null);if(s){const to=task+'/cache-quarantine/'+layer;await fs.mkdir(path.dirname(to),{recursive:true});await fs.rename(p,to);cleanup.push({层:layer,原路径:p,隔离路径:to,状态:'已移动，禁止读取业务内容'});}else cleanup.push({层:layer,数量:0,状态:'目录不存在，无旧层残留'});}
const index=await fs.readFile('liveshow-proto/prototype/index.html','utf8');
const directory=extractPrototypeDirectory(index,'liveshow-proto/prototype/index.html');
const annotations=[];
for(const [slug,end] of [['user','用户App'],['guild','公会App'],['admin','管理后台']]){const p=`liveshow-proto/prototype/annotations/${slug}.js`,raw=await fs.readFile(p,'utf8'),parsed=readAnnotations(raw);for(const [key,page] of Object.entries(parsed)){for(const [si,section] of (page.sections||[]).entries())for(const [ri,line] of (section.d||[]).entries())annotations.push({端名:end,页面键:key,章节:section.t,原文:line,来源路径:p,来源SHA256:fingerprint(raw),位置:`${key}/${si+1}.${ri+1}`,来源物理行:raw.slice(0,raw.indexOf(JSON.stringify(line))).split('\n').length});}}
await write(basis+'/current-annotation-units.json',{说明:'当前源字符串解码；尚未完成语义规则和覆盖核对，不是用例',条目:annotations});
await write(basis+'/current-page-directory.json',directory);
const excluded=files.filter(f=>/\.(?:woff2?|ttf|ico|svg|css)$/i.test(f.路径)||/\/tailwind\.js$/i.test(f.路径)).map(f=>({路径:f.路径,'SHA-256':f['SHA-256'],说明:'字体、图标或纯视觉样式/框架实现；本轮业务功能测试不据此定义业务预期'}));
const scan={schemaVersion:'1.0',扫描模式:'full',模式依据:'用户要求清除旧数据并全新生成三端全部模块，不读取旧用例、旧规则和旧语义缓存',扫描状态:'进行中',项目指纹:fingerprint(files),文件清单:files,缓存清理:cleanup,不读取内容:excluded,阻塞项:[],规则缺失复核:[],说明:'完成全局建档及当前批注解码；尚未完成相关页面和公共来源的语义复核，不发布缓存或语义通过状态'};
await write(basis+'/global-evidence-scan-result.json',scan);
console.log(JSON.stringify({文件数:files.length,页面数:directory.页面.length,当前批注条目数:annotations.length,按端:annotations.reduce((a,r)=>(a[r.端名]=(a[r.端名]||0)+1,a),{})}));
