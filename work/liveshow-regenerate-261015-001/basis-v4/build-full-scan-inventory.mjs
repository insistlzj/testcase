import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { expandEvidenceDependencies } from '../../../scripts/evidence-dependencies.mjs';

const root=path.resolve(import.meta.dirname,'../../..');
const task='work/liveshow-regenerate-261015-001/basis-v4';
const project='liveshow-proto';
const start=JSON.parse(await fs.readFile(path.join(root,task,'mainbasis-start.json'),'utf8'));
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
const rootGovernance=['AGENTS.md','Cem Kaner.txt','全局证据扫描指令.md','原型与需求清单同步指令.md','新项目首次接入指令.md','流程追溯文件说明.md','scripts/mainbasis.mjs','scripts/requirement-traceability.mjs','scripts/prototype-directory.mjs','scripts/evidence-dependencies.mjs'];
const roots=[];
for(const record of start.上游)roots.push(record);
for(const record of start.文档)roots.push(record);
for(const file of rootGovernance){
  const data=await fs.readFile(path.join(root,file)),stat=await fs.stat(path.join(root,file));
  roots.push({路径:file,大小:data.length,修改时间:stat.mtime.toISOString(),'SHA-256':hash(data)});
}
const inventory=roots.sort((a,b)=>a.路径.localeCompare(b.路径,'zh-CN')).map(record=>{
  const file=record.路径;
  const image=/\.(?:png|jpe?g|webp|gif)$/iu.test(file);
  const category=image?'图片素材':file.endsWith('.md')?'需求或项目说明':file.endsWith('.html')?'原型页面':file.endsWith('.js')?'原型交互或Mock':file.endsWith('.json')?'项目治理或配置':file.endsWith('.css')||file.endsWith('.svg')?'样式或图形资源':'项目执行工具';
  const role=image?'样式参照候选':file.includes('/MainBasis/')?'当前基线候选':file.startsWith('scripts/')||file==='AGENTS.md'||file==='Cem Kaner.txt'||file.endsWith('指令.md')?'治理与扫描工具':'当前证据候选';
  return {...record,文件类别:category,输入角色候选:role};
});
const projectFiles=inventory.filter(file=>file.路径.startsWith(`${project}/`));
const projectFingerprint=hash(projectFiles.sort((a,b)=>a.路径.localeCompare(b.路径,'zh-CN')).map(file=>`${file.路径.slice(project.length+1)}|${file['SHA-256']}`).join('\n'));
const excluded=inventory.filter(file=>file.路径.startsWith(`${project}/app-store-screenshots/`)).map(file=>({路径:file.路径,'SHA-256':file['SHA-256'],说明:'竞品应用商店截图，仅作视觉参考；本轮范围为业务功能测试，不从截图推导业务规则'}));
const textFiles=inventory.filter(file=>file.路径.startsWith(`${project}/`)&&!excluded.some(row=>row.路径===file.路径)&&!file.路径.includes('/MainBasis/'));
const dependencies=await expandEvidenceDependencies(path.join(root,project),textFiles.map(file=>path.join(root,file.路径)));
const scan={
  schemaVersion:'1.0',项目名称:'Luma Live',项目目录:project,扫描模式:'full',模式依据:'本轮生成发现模板准备缺口；重建当前全量文件与依赖清单，同批未变化来源逐字核对后保留传递结论，不读取历史用例',扫描状态:'进行中',项目指纹:projectFingerprint,
  项目接入基线:{状态:'沿用已配置项目身份',依据:'当前项目目录、项目说明与来源策略均对应 Luma Live；本轮不改变稳定项目标识'},
  缓存清理:{缓存目录:`work/${project}-global-evidence-cache`,旧缓存存在:false,旧缓存文件:[],清理数量:0,清理后残留失效文件:[],状态:'成功',说明:'项目级缓存目录不存在；无可复用语义层'},
  规则基线:rootGovernance,缓存层:[],项目文件数:projectFiles.length,文件清单:inventory,文件变化:[],不读取内容:excluded,
  已读取文件:[],复用证据:[],依赖关系:dependencies.依赖关系,排除引用:dependencies.排除引用,细粒度依赖索引:[],关联映射:[],规则缺失复核:[],证据缺口:[],阻塞项:[],扫描待办:['完成当前 context、系统概要、原型交互、批注和公共 Mock 的全量语义读取','完成规则缺失复核及跨端依赖闭环','同步 context 并完成 MainBasis 两段传递复核']
};
if(projectFiles.length!==start.上游.filter(file=>file.路径.startsWith(`${project}/`)).length+start.文档.length)throw new Error('项目文件清单未与 MainBasis start 快照闭合');
await fs.writeFile(path.join(root,task,'global-evidence-scan-result.json'),JSON.stringify(scan,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({扫描模式:scan.扫描模式,项目文件数:projectFiles.length,文件总数:inventory.length,排除图片:excluded.length,依赖边:dependencies.依赖关系.length,扫描状态:scan.扫描状态,项目指纹:projectFingerprint}));
