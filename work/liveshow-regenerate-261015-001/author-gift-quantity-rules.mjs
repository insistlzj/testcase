import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-gift-quantity-rules.mjs',check=await runGeneratorPreflight(process.cwd());
const file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw),proof=(line,证明内容)=>({路径:file,SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});assert(lines[17917].includes('不自动改为 ×1 或扣币'));
const state=on=>({共同业务对象:'礼物G关联的赠送数量规则R',来源状态:on?'停用':'启用',触发动作:`平台管理员在R详情${on?'勾选':'取消勾选'}启用并保存`,执行角色:'平台管理员',操作端:'管理后台',目标状态:on?'启用':'停用',观察端:['管理后台','用户App']});
const edit=['进入购买份数配置','点击重置','输入已记录的规则R完整ID','点击查询','点击R的编辑'];
const reopen=['点击保存','进入购买份数配置','点击重置','输入已记录的规则R完整ID','点击查询','点击R的编辑'];
const a=[];
for(const input of ['0','-1','1.5','3','空值'])a.push({rule:'BR-804790D4DAF3E8',description:`验证赠送数量不接受${input==='3'?'重复的3':input}`,point:'数量输入有效性',steps:[...edit,input==='空值'?'清空新增数量输入框':`输入新增赠送数量为${input}`,'点击添加','查看当前赠送数量列表'],result:'赠送数量集合仍为[1 / 3 / 5]'});
a.push({rule:'BR-804790D4DAF3E8',description:'验证规则可保存一个有效赠送数量',point:'数量个数最小边界',steps:[...edit,'点击删除×3','点击删除×5','选择默认数量为1',...reopen,'查看已保存赠送数量列表'],result:'已保存赠送数量集合为[1]'});
for(const field of ['数量列表','默认数量选项'])a.push({rule:'BR-BF6AA555EA6217',description:`验证添加有效数量后更新${field}`,point:'数量添加与选项联动',steps:[...edit,'输入新增赠送数量为7','点击添加',`查看${field}`],result:field==='数量列表'?'赠送数量列表包含新增的7':'默认数量可选集合为[1 / 3 / 5 / 7]'});
a.push({rule:'BR-BF6AA555EA6217',description:'验证删除数量后默认选项移除该值',point:'数量删除与默认选项联动',steps:[...edit,'点击删除×3','查看默认数量可选项'],result:'默认数量可选集合为[1 / 5]'});
for(const save of [false,true])a.push({rule:save?'BR-073CCF7E77CCE3':'BR-804790D4DAF3E8',description:`验证拖动赠送数量${save?'保存后保留配置顺序':'立即更新列表顺序'}`,point:save?'数量排序持久化':'数量列表拖动排序',steps:[...edit,'拖动×5到×1之前',...(save?reopen:[]),'查看赠送数量顺序'],result:'赠送数量顺序为[5 / 1 / 3]'});
a.push({rule:'BR-3DCE218023B7A7',description:'验证从当前列表选择的默认数量保存成功',point:'合法默认数量持久化',steps:[...edit,'选择默认数量为5',...reopen,'查看默认数量'],result:'默认数量为5'});
for(const type of ['普通礼物','定制礼物','幸运礼物']){
 a.push({rule:'BR-2F94E0EE797FDD',description:`验证适用礼物可按${type}筛选`,point:'礼物类型筛选',type,steps:[...edit,`点击${type}类型页签`,'查看当前可选礼物类型'],result:`当前可选礼物均为${type}`});
 a.push({rule:'BR-2F94E0EE797FDD',description:`验证全选${type}选中本类型全部礼物`,point:'按类型全选适用礼物',type,steps:[...edit,`点击${type}类型页签`,`勾选全选${type}`,`查看该类型每个可选礼物的选中状态`],result:`当前${type}类型的全部可选礼物均选中`});
}
for(const on of [false,true])a.push({rule:'BR-2DAA3F5F155EC6',description:`验证数量规则保存为${on?'启用':'停用'}后状态保留`,point:'数量规则状态保存',on,steps:[...edit,`${on?'勾选':'取消勾选'}启用`,...reopen,'查看启用选项状态'],result:`启用选项为${on?'选中':'未选中'}`});
assert.equal(a.length,20);
const u=[
 {rule:'BR-07B507B2D153DD',description:'验证启用数量规则后新面板选中配置默认值',point:'启用规则的默认数量投影',on:true,steps:['点击打开礼物面板','选择已记录的普通礼物G','查看初始选中的赠送数量'],result:'初始选中数量为×3'},
 {rule:'BR-1C3F99CFDF93D1',description:'验证停用数量规则后新面板只支持一份',point:'停用规则后的数量回退',on:false,steps:['点击打开礼物面板','选择已记录的普通礼物G','查看可选赠送数量'],result:'可选赠送数量集合仅为[×1]'},
 {rule:'BR-1C3F99CFDF93D1',description:'验证未配置数量规则的礼物只支持一份',point:'无启用规则的数量回退',unlinked:true,steps:['点击打开礼物面板','选择已记录的普通礼物G','查看可选赠送数量'],result:'可选赠送数量集合仅为[×1]'}
];
for(const field of ['提示','数量','余额'])u.push({rule:'BR-93547AE49EC72F',description:`验证旧面板多份选择在规则停用后的${field}处理`,point:`数量规则变化后的${field}检查`,on:false,old:true,steps:['点击打开礼物面板','选择已记录的普通礼物G','选择赠送数量为×5','提交当前G赠送',field==='提示'?'查看提交结果提示':field==='数量'?'查看当前是否自动选中×1':'查看礼物面板真实金币余额'],result:field==='提示'?'提示重新选择赠送数量':field==='数量'?'当前未自动选中×1':'真实金币余额仍为提交前独立记录的B'});
assert.equal(u.length,6);
const review='1、3、5与默认3为本条测试输入，不宣称系统固定数量。数量无效输入逐一隔离，只观察添加后列表未被污染，不编造提示原文；至少1个、排序与默认选项分别核对，不通过下拉框强行设置不存在的默认值。按礼物类型筛选和全选使用实际类型及已存在礼物，不虚构未知类型。前后端共享规则R和普通礼物G；旧面板先选×5，管理员后停用并保存成功，用户才提交，不能重新打开面板把旧场景变为新面板。余额B至少5P以排除余额不足干扰，不能自动改×1或扣币；三项分别单结果观察。已完成赠送不变及历史流水尚未由本条覆盖。全部仅为未执行设计。';
for(const end of ['admin','user']){
 console.log(end,await publishSourceContracts(base+'/'+end,(r,page,x,index)=>(end==='admin'?a:u).filter(row=>row.rule===r.规则标识).map(row=>{
 const admin=end==='admin',s=typeof row.on==='boolean'?state(row.on):null,pre=admin?[
 '平台管理员已登录并具有购买份数配置查看和编辑权限',
 `规则R及其实际ID已独立记录，原数量按顺序为1、3、5，默认3，期间无并发配置变更${row.steps.includes('点击保存')?'；R关联已存在普通礼物G，G没有其他启用规则':''}${s?`；R初始${row.on?'停用':'启用'}`:''}`,
 ...(row.type?[`当前${row.type}类型至少有一件${row.point==='按类型全选适用礼物'?'尚未选中的':''}实际可选礼物，未被其他启用规则占用；本条不保存关联变更`]:[])
 ]:[
 '普通观众U1已登录并正常进入H1当前进行中的普通直播间，期间不切换场次或变更权限',
 row.unlinked?'普通礼物G当前上架且未关联任何赠送数量规则，实际礼物ID已独立记录':`普通礼物G当前上架，仅关联规则R；R数量按顺序为1、3、5，默认3，R初始${row.old?'启用':row.on?'停用':'启用'}，实际规则及礼物ID已独立记录，其他配置不变`,
 ...(row.old?['独立记录G单价P及U1实际金币B，B至少5×P；期间不改价、不充值、不消费或发生其他余额事件',`${s.触发动作}必须在U1完成本端第3步后、第4步之前完成并确认成功；U1保持旧面板和×5选择，不重新打开或改选`]:s?[`${s.触发动作}必须在本端第1步之前完成并确认成功，再打开新面板`]:[])
 ];
 const target=admin?'admin-gift-send-count-rule-detail.html':'views/live-room/gift.html';const p=currentDesign(r,index.页面[target],{description:row.description,point:row.point,pre,steps:row.steps,result:row.result,role:admin?'平台管理员':'观众',priority:s||row.point==='数量输入有效性'?'P1':'P2',priorityReason:s?'规则状态变化必须限制实际提交，不能因旧数量失效自动改变购买或误扣金币':row.point==='数量输入有效性'?'无效数量会影响礼物实际赠送与计价，应在配置阶段排除':'数量选项、排序和类型选择应准确传递当前配置',type:s?'业务流程':'功能需求',...(s?{state:s}:{}),proof:[proof(17918,'启用规则决定默认数量，停用旧选择须重选且不自动扣款'),proof(18005,'编辑数量、默认选项和保存入口'),proof(6218,'用户礼物面板默认数量及无规则仅×1'),proof(6226,'提交时使用最新规则，失效数量不能自动改成一份或扣币')],review});p.页面=[target];p.用例契约.备注.push('执行准备：work/liveshow-regenerate-261015-001/user/test-data/gift-quantities/README.md；逐场景正常准备，未执行业务操作');
 if(s){p.状态转换标识='ST-'+fingerprint(s).slice(0,16).toUpperCase();p.投影类型=admin?'触发动作':'结果观察';p.投影依据=admin?{触发操作步骤:[`${row.on?'勾选':'取消勾选'}启用`,'点击保存'],结果观察端:['管理后台']}:{共同对象准备:s.共同业务对象,本端观察步骤:row.steps.at(-1),结果观察端:['用户App']};if(!admin)p.外部配合=[{角色:'平台管理员',端:'管理后台',动作:s.触发动作,时点:row.old?'本端第3步完成后、第4步之前停用保存成功':'本端第1步之前完成状态保存',共同对象:s.共同业务对象,证据:[r.来源.length]}];}
 selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;
 }),script));console.log(await refineContracts(end,()=>undefined));
}
for(const end of ['admin','user']){const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const n of ['README.md','execution-record-template.json']){const p=base+'/user/test-data/gift-quantities/'+n;if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'本轮数量规则正常准备说明及空执行记录',允许定义业务规则:false});}await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const d=base+'/'+end,p=d+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(p));s.状态转换=root.状态转换;await fs.writeFile(p,JSON.stringify(s,null,2)+'\n');const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);
