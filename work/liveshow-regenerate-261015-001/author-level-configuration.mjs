import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/admin',script=base+'/author-level-configuration.mjs',data=d+'/test-data/levels',check=await runGeneratorPreflight(process.cwd());
const x=JSON.parse(await fs.readFile(d+'/source-rule-extraction.json')),hash=fingerprint(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md'));
const fixtures=JSON.parse(await fs.readFile(data+'/fixtures.json'));for(const [name,digest]of Object.entries(fixtures.SHA256))assert.equal(fingerprint(await fs.readFile(data+'/'+name)),digest);
const manifestPath=d+'/generation-input-manifest.json',manifest=JSON.parse(await fs.readFile(manifestPath));
for(const name of ['level-A.jpg','level-B.jpg','not-image.jpg','broken-image.jpg','fixtures.json','README.md']){const path=data+'/'+name;if(!manifest.输入文件.some(e=>e.路径===path))manifest.输入文件.push({路径:path,角色:'本次派生产物',内容类型:'本轮等级配置执行准备素材及说明，不定义业务规则',允许定义业务规则:false});}
const fixtureTool=base+'/prepare-level-fixtures.py';if(!manifest.输入文件.some(e=>e.路径===fixtureTool))manifest.输入文件.push({路径:fixtureTool,角色:'执行工具',内容类型:'本轮等级配置素材准备和解码验证工具',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(manifestPath,JSON.stringify(manifest,null,2)+'\n');
const tabs=['主播等级','财富等级','粉丝等级','粉丝团等级'],defs=['BR-1F51C58F552E41','BR-E7FDD6B4FEFBBA','BR-78ADC70C453914','BR-51DE607729DC7A'];
const review='直接从当前等级配置四个Tab、门槛递增、整组保存和图片条款设计。本轮0/100/300及修改值是可通过同一配置界面准备的测试数据，不是默认等级或产品固定门槛；不要求删除现有等级，不足三级时只新增。保存失败后重新加载读取原已保存值，不能仅凭错误提示声称原子性。保存成功后重新加载核对新值，不把原型toast当作业务已执行证明。此端仅观察配置；用户已获得等级、粉丝团团籍和运营号排除等计算结果仍需在实际观察端另行设计，未由配置界面冒充覆盖。';
const rows=[];const push=(rule,tab,description,point,steps,result,extra={})=>rows.push({rule,tab,description,point,steps,result,...extra});
for(const [i,tab]of tabs.entries()){
 const other=tabs[(i+1)%tabs.length],open=['进入等级配置',`点击${tab}`],state={共同业务对象:`${tab}配置`,来源状态:'原整组配置已保存',触发动作:`平台管理员保存${tab}的合法整组修改`,执行角色:'平台管理员',操作端:'管理后台',目标状态:'新整组配置整体生效',观察端:['管理后台']};
 push('BR-88B0CDDB42435D',tab,`验证${tab}编号从一级起连续排列`,'等级编号序列',[...open,'查看全部等级编号'],'等级编号为从1至已记录行数N的连续整数');
 push('BR-ACA4E8D38BDD08',tab,`验证${tab}等级编号不允许手工编辑`,'等级编号编辑限制',[...open,'查看各等级编号的可编辑状态'],'等级编号不可编辑');
 push('BR-AD131E206B2257',tab,`验证${tab}一级门槛保持固定零值`,'一级门槛固定值',[...open,'查看一级金币门槛'],'一级金币门槛为0');
 push('BR-AD131E206B2257',tab,`验证${tab}一级门槛不可更改`,'一级门槛编辑限制',[...open,'查看一级金币门槛可编辑状态'],'一级金币门槛不可编辑');
 push('BR-61529813B6E101',tab,`验证${tab}新增等级使用下一个系统编号`,'新增等级系统编号',[...open,'点击新增等级','查看新增行的等级编号'],'新增等级编号为已记录原行数N加1');
 push('BR-61529813B6E101',tab,`验证${tab}新增等级门槛留待输入`,'新增等级初始门槛',[...open,'点击新增等级','查看新增行金币门槛'],'新增行金币门槛为空');
 push('BR-B699219BFBEAC3',tab,`验证${tab}新增不改变${other}编号规模`,'类型之间独立编号',[...open,'点击新增等级',`点击${other}`,'查看等级行数'],`${other}行数与准备时记录的本类型行数一致`);
 push('BR-742AD3E48ED19D',tab,`验证${tab}配置不提供删除等级操作`,'等级删除入口限制',[...open,'查看等级行和页面操作区域'],'页面不提供删除等级操作');
 push('BR-C460C715E43FB1',tab,`验证${tab}采用对应类型的图片字段`,'等级图片配置种类',[...open,'查看等级图片字段名称'],`等级图片字段为${tab==='粉丝等级'?'灯牌图':'勋章图'}`);
 for(const [value,label]of [['','留空'],['0','等于上一级'],['-1','小于上一级'],['300','等于下一级'],['301','超过下一级']]){
  const edit=value?`输入二级金币门槛${value}`:'清空二级金币门槛';
  push('BR-F87F1B531D6D2B',tab,`验证${tab}二级门槛${label}时不写入配置`,'递增门槛无效边界',[...open,edit,'点击保存','刷新页面',`点击${tab}`,'查看二级金币门槛'],'二级金币门槛仍为100');
 }
 for(const value of ['1','99','101','299'])push('BR-F87F1B531D6D2B',tab,`验证${tab}二级门槛${value}合法保存`,'递增门槛合法边界',[...open,`输入二级金币门槛${value}`,'点击保存','刷新页面',`点击${tab}`,'查看二级金币门槛'],`二级金币门槛为${value}`);
 push('BR-4E18239F2E042B',tab,`验证${tab}合法整组保存包含二级修改`,'整组保存的二级结果',[...open,'输入二级金币门槛120','输入三级金币门槛400','点击保存','刷新页面',`点击${tab}`,'查看二级金币门槛'],'二级金币门槛为120',{state});
 push('BR-4E18239F2E042B',tab,`验证${tab}合法整组保存包含三级修改`,'整组保存的三级结果',[...open,'输入二级金币门槛120','输入三级金币门槛400','点击保存','刷新页面',`点击${tab}`,'查看三级金币门槛'],'三级金币门槛为400',{state});
 push('BR-9C5F7E0ECC6656',tab,`验证${tab}保存成功后停留原类型`,'保存成功的当前类型',[...open,'输入二级金币门槛120','输入三级金币门槛400','点击保存','查看当前选中的Tab'],`当前选中的Tab为${tab}`,{state});
 push('BR-4E18239F2E042B',tab,`验证${tab}整组失败不写入其他合法门槛`,'整组失败的合法数值隔离',[...open,'输入二级金币门槛120','输入三级金币门槛100','点击保存','刷新页面',`点击${tab}`,'查看二级金币门槛'],'二级金币门槛仍为100');
 push('BR-9C5F7E0ECC6656',tab,`验证${tab}校验失败保留本次输入`,'失败后的草稿输入',[...open,'输入二级金币门槛120','输入三级金币门槛100','点击保存','查看二级金币门槛输入框'],'二级金币门槛输入为120');
 push('BR-08F05C057FAC26',tab,`验证${tab}未保存门槛在切换后保留`,'切换类型的数值草稿',[...open,'输入二级金币门槛120',`点击${other}`,'输入二级金币门槛150',`点击${tab}`,'查看二级金币门槛输入框'],'二级金币门槛输入仍为120');
 push('BR-08F05C057FAC26',tab,`验证${tab}未保存图片在切换后保留`,'切换类型的图片草稿',[...open,'点击二级更换图片',`选择JPG素材${data}/level-B.jpg`,`点击${other}`,`点击${tab}`,'查看二级图片预览'],'二级图片预览为素材B',{images:true});
 push('BR-C04536396BFB48',tab,`验证${tab}等级图片可选择有效JPG`,'等级图片JPG上传',[...open,'点击二级更换图片',`选择JPG素材${data}/level-B.jpg`,'查看二级图片预览'],'二级图片预览为素材B',{images:true});
 push('BR-FA0EB0E1F19CA2',tab,`验证${tab}取消更换图片保留原素材`,'取消图片选择',[...open,'点击二级更换图片','点击文件选择器中的取消','查看二级图片预览'],'二级图片预览仍为素材A',{images:true});
 push('BR-32F4AE0A64B851',tab,`验证${tab}更换二级图片不改变本类型一级`,'图片更新的等级隔离',[...open,'点击二级更换图片',`选择JPG素材${data}/level-B.jpg`,'查看一级图片预览'],'一级图片预览仍为素材A',{images:true});
 push('BR-32F4AE0A64B851',tab,`验证${tab}更换图片不改变${other}图片`,'图片更新的类型隔离',[...open,'点击二级更换图片',`选择JPG素材${data}/level-B.jpg`,`点击${other}`,'查看二级图片预览'],`${other}二级图片预览仍为素材A`,{images:true});
 for(const [name,label]of [['not-image.jpg','非图片内容'],['broken-image.jpg','损坏JPG']]){
  push('BR-BF2F7970EB9BAE',tab,`验证${tab}选择${label}后保留有效图片`,'无效图片的原图保护',[...open,'点击二级更换图片',`选择测试文件${data}/${name}`,'查看二级图片预览'],'二级图片预览仍为素材A',{images:true});
  push('BR-BF2F7970EB9BAE',tab,`验证${tab}选择${label}后提示重新选择`,'无效图片处理提示',[...open,'点击二级更换图片',`选择测试文件${data}/${name}`,'查看提示'],'提示重新选择有效图片',{images:true});
 }
 push('BR-E6D676002F1A2E',tab,`验证${tab}新增等级缺图时整组不保存`,'等级图片必填',[...open,'点击新增等级','输入已计算并记录的新增等级门槛','点击保存','刷新页面',`点击${tab}`,'查看等级行数'],'等级行数仍为准备时记录的原行数N');
 push('BR-E6D676002F1A2E',tab,`验证${tab}缺图提示指出本次新增等级`,'缺图错误等级定位',[...open,'点击新增等级','输入已计算并记录的新增等级门槛','点击保存','查看缺图提示'],'缺图提示对应已记录原行数N加1的新增等级');
}
function preparationFor(row){
 const tab=row.tab,other=tabs[(tabs.indexOf(tab)+1)%tabs.length],point=row.point,stable='本条独立准备，期间没有其他管理员修改';
 if(['一级门槛固定值','一级门槛编辑限制','等级编号编辑限制','等级删除入口限制','等级图片配置种类'].includes(point))return [`${tab}至少存在一级已保存配置；${stable}`];
 if(point==='等级编号序列')return [`${tab}至少存在三级已保存配置，执行前记录实际行数N；${stable}`];
 if(['新增等级系统编号','新增等级初始门槛'].includes(point))return [`${tab}至少存在一级已保存配置，已记录本类型原行数N；${stable}`];
 if(point==='类型之间独立编号')return [`${tab}与${other}各有至少一级已保存配置，已分别记录两个Tab各自原行数；${stable}`];
 if(point==='切换类型的数值草稿')return [`${tab}与${other}各有至少二级已保存配置，两者二级门槛各为100；${stable}`];
 if(['等级图片必填','缺图错误等级定位'].includes(point))return [`${tab}现有全部等级门槛合法递增且均有有效图片；已记录原行数N和最高门槛，并在执行前算出新增门槛为最高门槛加1000；${stable}`];
 if(row.images){const both=point==='图片更新的类型隔离'||point==='切换类型的图片草稿';return [`${tab}${both?'与'+other:''}至少有二级配置，所观察的一级、二级原图均为已校验有效JPG素材A；已准备本轮${data}/README.md列出的A、B及对应无效JPG文件，名称与字节哈希见fixtures.json；${stable}`];}
 return [`${tab}至少存在三级已保存配置，一级0、二级100、三级300，其余已有等级按编号乘1000设置且递增，全部等级已有有效图片；执行前重新加载核对并记录本类型配置快照；${stable}`];
}
const byRule=new Map();for(const row of rows){const a=byRule.get(row.rule)||[];a.push(row);byRule.set(row.rule,a);}
console.log(await publishSourceContracts(d,(r,page,extraction,index)=>(byRule.get(r.规则标识)||[]).map(row=>{
 assert(r.来源.every(e=>e.SHA256===hash));const p=currentDesign(r,index.页面['admin-level-config.html'],{description:row.description,point:row.point,pre:[['等级编号序列','一级门槛固定值','等级图片配置种类'].includes(row.point)?'平台管理员已登录并具有等级配置查看权限':'平台管理员已登录并具有等级配置查看和保存权限',...preparationFor(row)],steps:row.steps,result:row.result,proof:extraction.规则.filter(q=>defs.includes(q.规则标识)||['BR-F87F1B531D6D2B','BR-4E18239F2E042B'].includes(q.规则标识)).flatMap(q=>q.来源),priority:'P2',priorityReason:'等级配置门槛、整组一致性与对应图片保存',type:'功能需求',review:review+'准备必要性复核：本条按编号、单类型保存、双类型草稿或图片分支分别选择前置，不强制准备其他未观察类型；本次必需数据详见本条条件。',...(row.state?{state:row.state}:{})});p.页面=['admin-level-config.html'];
 if(row.images){p.准备引用=Object.entries(fixtures.SHA256).map(([name,SHA256])=>({路径:data+'/'+name,SHA256,位置:'完整文件',用途:'本轮上传执行准备，素材字节不定义业务规则'}));recordPreparationReview(p,review+'已逐个核对本条图片准备引用的字节哈希及有效或无效解码性质，引用纳入准备契约。');}
 if(row.state){p.状态转换标识='ST-'+fingerprint(row.state).slice(0,16).toUpperCase();p.投影类型='触发动作';p.投影依据={触发操作步骤:row.steps.slice(2,5),结果观察端:['管理后台']};}return p;
}),script));console.log(await refineContracts('admin',()=>undefined));await assertGeneratorPreflightCurrent(process.cwd(),check);
const rootPath=base+'/reviewed-state-transitions.json',root=JSON.parse(await fs.readFile(rootPath));for(const [i,tab]of tabs.entries()){const s=root.状态转换.find(s=>s.共同业务对象===tab+'配置');assert(s);for(const e of x.规则.find(r=>r.规则标识===defs[i]).来源)if(!s.证据.some(v=>fingerprint(v)===fingerprint(e)))s.证据.push(e);}await fs.writeFile(rootPath,JSON.stringify(root,null,2)+'\n');
for(const end of ['user','guild','admin']){const sp=base+'/'+end+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=root.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
