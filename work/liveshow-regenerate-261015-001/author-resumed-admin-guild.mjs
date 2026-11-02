import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentDesign} from './reviewed-current-design.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',task=base+'/admin',preflight=await runGeneratorPreflight(process.cwd());
const image=base+'/admin/test-data/image-A.png';await fs.access(image);
function author(r,page,extraction,index){
 if(!['admin-guild-list.html','admin-guild-detail.html'].includes(r.页面[0]))return [];
 const rows=[],login='平台管理员已登录并具有公会资料及管理账号查看、编辑权限';
 const add=(description,point,pre,steps,result,observe=r.页面[0])=>rows.push({description,point,pre:[login,...pre],steps,result,observe});
 if(r.规则标识==='BR-F47DA633CE6463')for(const field of ['ID','名称','Logo'])add(`验证公会列表使用目标公会当前${field}`,'列表公会身份映射',[`已记录目标公会实际ID及当前${field}；当前${field}与另一公会对应值不同，列表包含这两个公会`],['进入公会列表',`查看目标公会${field}`],`目标公会${field}与已记录的当前值一致`);
 if(r.规则标识==='BR-9C9E160B3C81B2')for(const field of ['昵称','管理账号'])add(`验证公会列表的公会长${field}对应当前管理账号`,'公会与公会长账号关联',[`已记录目标公会实际ID及对应公会长当前${field}，该值与另一公会公会长不同`],['进入公会列表',`查看目标公会对应的公会长${field}`],`公会长${field}与已记录的当前对应值一致`);
 if(r.规则标识==='BR-C7E0681B82486A')add('验证公会主播数按当前有效关系去重','有效关系与历史关系计数',['目标公会当前有效关系只对应两名不同主播，另有一名已退会主播；已记录三名主播实际ID，期间无关系变更'],['进入公会列表','查看目标公会主播数'],'目标公会主播数为2人');
 if(r.规则标识==='BR-F2ABCA24F097E4')add('验证新建公会打开可编辑资料入口','公会创建路径',[],['进入公会列表','点击新建公会','查看名称输入项'],'显示可编辑的公会名称输入项','admin-guild-detail.html');
 if(r.规则标识==='BR-3C2B4E30B1F4A8')add('验证修改公会名称后保留原公会ID','资料修改与唯一身份分离',['目标公会名称不是公会资料核对甲，已记录其实际ID，其他资料保持合法'],['进入已记录ID的公会详情','点击资料编辑','输入公会名称公会资料核对甲','点击保存','重新进入该公会详情','查看公会ID'],'公会ID仍为已记录的实际ID');
 if(r.规则标识==='BR-2AD907722C98C9')add('验证公会详情主播集合只对应当前公会','主播关系隔离',['已记录目标公会当前主播实际ID集合，另有仅属于其他公会的主播；期间无关系变更'],['进入目标公会详情','点击主播列表','查看主播ID集合'],'主播ID集合与已记录的当前公会主播集合一致');
 if(r.规则标识==='BR-0011DFE9C04264'||r.规则标识==='BR-654B969591A290')for(const [guild,account]of [['启用','停用'],['停用','启用']])add(`验证公会${guild}时独立保留管理账号${account}状态`,'公会状态与账号状态分离',[`目标公会当前${guild}，对应管理账号当前${account}；已记录目标公会及账号实际ID，期间无状态操作`],['进入目标公会详情','点击管理账号','查看公会长账号状态'],`公会长账号状态为${account}`);
 if(r.规则标识==='BR-934DC498BFB9E9'){
  add('验证仅保存公会名称不修改管理账号','资料保存边界',['目标公会名称不是资料保存核对甲，已记录其公会长管理账号；其余资料合法'],['进入目标公会详情','点击资料编辑','输入公会名称资料保存核对甲','点击保存','点击管理账号','查看管理账号'],'管理账号与保存前记录一致');
  add('验证保存公会长昵称不修改公会名称','管理账号保存边界',['已记录目标公会当前名称；公会长原昵称不是管理昵称核对甲，管理账号保持不变'],['进入目标公会详情','点击管理账号','点击编辑','输入公会长昵称管理昵称核对甲','点击保存','重新进入目标公会详情','查看公会名称'],'公会名称与保存前记录一致');
 }
 const invalid={
  'BR-FC791CE60902F3':[['名称为空','清空公会名称'],['Logo为空','查看Logo选择项']],
  'BR-66B28F60DCF1A3':[['管理账号为空','清空管理账号']],
  'BR-E102012CD9AD26':[['管理账号重复','输入已记录的另一公会实际管理账号']],
  'BR-526060E95C318B':[['初始密码为空','清空初始密码'],['初始密码7位','输入初始密码Ab1234!'],['初始密码只有字母','输入初始密码Abcdefgh'],['初始密码只有数字','输入初始密码12345678'],['初始密码只有符号','输入初始密码!@#$%^&*']]
 }[r.规则标识];
 if(invalid)for(const [condition,input]of invalid){
  const pre=['创建前已记录公会列表的全部实际公会ID集合，期间没有其他公会创建或删除',`准备人员生成并记录唯一名称“公会”加14位当前UTC时间数字及未被任何管理账号使用的“G”加同一14位数字账号；已核实全局唯一性`, `准备有效PNG图像：${image}`];
  if(condition==='管理账号重复')pre.push('已记录另一公会实际管理账号及其公会ID');
  const steps=['进入公会列表','点击新建公会','输入已记录的唯一公会名称',`选择已准备的PNG作为Logo`,'输入简介创建校验数据','输入公会长昵称公会长核对甲','输入已记录的唯一管理账号','输入初始密码Ab123456!',input,'点击保存','进入公会列表','查看全部公会ID集合'];
  if(condition==='Logo为空')steps.splice(steps.findIndex(x=>x==='选择已准备的PNG作为Logo'),1);
  add(`验证新建公会${condition}时不新增公会`,'创建输入校验的业务结果',pre,steps,'公会ID集合与提交前已记录的集合一致','admin-guild-list.html');
 }
 const proof=extraction.规则.filter(x=>x.页面.some(p=>['admin-guild-list.html','admin-guild-detail.html'].includes(p))&&['BR-F2ABCA24F097E4','BR-F47DA633CE6463','BR-FC791CE60902F3','BR-66B28F60DCF1A3','BR-E102012CD9AD26','BR-526060E95C318B','BR-934DC498BFB9E9'].includes(x.规则标识)).flatMap(x=>x.来源);
 return rows.map(({observe,...row})=>{
  const p=currentDesign(r,index.页面[observe],{...row,proof,priority:'P2',priorityReason:'公会身份、账号隔离及创建数据合法性',type:'功能需求',review:`按当前条款“${r.条款}”逐条设计。无效创建只比较实际公会ID集合，不假设错误提示、停留页面或字段截断方式；Logo和全局唯一账号均有明确准备方法。简介仅作为合法控制输入，不声明业务必填。资料与管理账号分别保存，用未修改一侧的真实值作单项观察，不把公会停用等同主播失去直播权限。观察归属采用实际结果页，不以源规则所在页代替。`});
  p.页面=[observe];return p;
 });
}
const mp=task+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(x=>x.路径===image))m.输入文件.push({路径:image,角色:'本次派生产物',内容类型:'本次创建校验用有效PNG样例，禁止定义业务规则',允许定义业务规则:false,'SHA-256':fingerprint(await fs.readFile(image))});await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
console.log(await publishSourceContracts(task,author,base+'/author-resumed-admin-guild.mjs'));await assertGeneratorPreflightCurrent(process.cwd(),preflight);
// Synchronize new rows into the existing semantic-design artifact.
const {refineContracts}=await import('./refine-source-contracts.mjs');console.log(await refineContracts('admin',()=>undefined));
const sp=task+'/semantic-scenario-designs.json',s=JSON.parse(await fs.readFile(sp));s.生成前检查={...preflight,适用设计:'公会身份、独立保存和创建非法输入；未声称整批语义覆盖'};await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const latest=JSON.parse(await fs.readFile(mp));for(const x of latest.输入文件)x['SHA-256']=fingerprint(await fs.readFile(x.路径));await fs.writeFile(mp,JSON.stringify(latest,null,2)+'\n');
