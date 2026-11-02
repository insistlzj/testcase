import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/admin',script=base+'/author-live-types.mjs',check=await runGeneratorPreflight(process.cwd());
const login='平台管理员已登录且具有直播类型新建、编辑、查看权限';
const names={中文:'测试才艺甲',英语:'Talent Alpha',印尼语:'Bakat Alfa',马来语:'Bakat Alfa'};
const ready='当前直播类型只有T1、T2，已记录二者实际类型ID及各自四语名称；期间无其他创建、删除或修改。测试四语名称逐语言核对均不重复；中文测试才艺甲、英语Talent Alpha、印尼语Bakat Alfa、马来语Bakat Alfa；同文本出现在不同语言不构成同语言重复';
const fill=Object.entries(names).map(([lang,name])=>`输入${lang}名称${name}`);
const review='当前规则要求四语各自必填、同语言不可重复，不是跨语言禁止同名。缺少一语时其他三语和启用状态均明确，以重新加载后ID集合不变验证未创建，不臆造唯一提示文案。编辑重复名称时重新打开原类型核对保存值，而非只看弹窗仍存在。成功新建后通过列表找到测试类型，再分别打开编辑查看四语保存和状态；没有从maxlength代码推导20或40字符业务上限。类型停用和进行中/历史场次快照另需目标端场景，不由后台开关已保存冒充全覆盖。';
const rows=[];
for(const lang of Object.keys(names))rows.push({rule:'BR-FB97A9A58B09D5',description:`验证直播类型缺少${lang}名称时不新增`,point:'直播类型多语必填',pre:[ready],steps:['进入直播类型','点击新建直播类型',...fill.filter(s=>!s.startsWith(`输入${lang}名称`)),`清空${lang}名称`,'选择状态启用','点击保存','关闭新建弹窗','刷新页面','查看直播类型ID集合'],result:'直播类型ID集合与已记录的T1、T2集合一致'});
for(const lang of Object.keys(names))rows.push({rule:'BR-FB97A9A58B09D5',description:`验证直播类型${lang}名称重复时保留原配置`,point:'同语名称唯一性',pre:[ready,`T1、T2的${lang}名称不同，已记录两者原名称；其余三语原名称均各自唯一`],steps:['进入直播类型','打开T2编辑',`输入${lang}名称为已记录的T1对应名称`,'点击保存','关闭编辑弹窗','刷新页面','打开T2编辑',`查看${lang}名称`],result:`T2的${lang}名称仍为已记录原值`});
for(const [lang,name]of Object.entries(names))rows.push({rule:'BR-2BD4258019BE58',description:`验证新建直播类型完整保存${lang}名称`,point:'直播类型四语保存',pre:[ready],steps:['进入直播类型','点击新建直播类型',...fill,'选择状态启用','点击保存','刷新页面','打开中文为测试才艺甲的类型编辑',`查看${lang}名称`],result:`${lang}名称为${name}`});
for(const status of ['启用','停用'])rows.push({rule:'BR-2BD4258019BE58',description:`验证新建直播类型保存${status}状态`,point:'直播类型状态保存',pre:[ready],steps:['进入直播类型','点击新建直播类型',...fill,`选择状态${status}`,'点击保存','刷新页面','查看中文为测试才艺甲的类型状态'],result:`该直播类型状态为${status}`});
rows.push({rule:'BR-9D2C1DD3039E69',description:'验证新建直播类型系统ID不重复',point:'直播类型标识唯一性',pre:[ready],steps:['进入直播类型','点击新建直播类型',...fill,'选择状态启用','点击保存','刷新页面','查看全部直播类型ID'],'result':'全部直播类型ID无重复'});
const byRule=new Map();for(const row of rows){const a=byRule.get(row.rule)||[];a.push(row);byRule.set(row.rule,a);}
console.log(await publishSourceContracts(d,(r,page,x,index)=>(byRule.get(r.规则标识)||[]).map(row=>currentDesign(r,index.页面['admin-live-type.html'],{description:row.description,point:row.point,pre:[login,...row.pre],steps:row.steps,result:row.result,proof:x.规则.filter(q=>['BR-FB97A9A58B09D5','BR-2BD4258019BE58'].includes(q.规则标识)).flatMap(q=>q.来源),priority:'P2',priorityReason:'开播类型配置的四语完整性、同语言唯一性和保存一致性',type:'功能需求',review})),script));console.log(await refineContracts('admin',()=>undefined));await assertGeneratorPreflightCurrent(process.cwd(),check);
