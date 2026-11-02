import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {moduleSection} from '../../scripts/prototype-directory.mjs';
const dir=import.meta.dirname,family=path.relative(process.cwd(),dir),cp=JSON.parse(await fs.readFile(dir+'/basis/context-checkpoint.json','utf8'));
const texts=[];
for(const f of cp.context){const text=await fs.readFile(f.路径,'utf8');assert.equal(fingerprint(text),f['SHA-256']);texts.push([f.路径,text]);}
const formal=['# 统一需求文档','## 来源版本',`当前批次：${family}；仅从本轮回读的全部context重建，系统概要优先。原型Mock及演示状态不单独定义业务预期。`];
const counter=[];
for(const [file,text]of texts){
 if(file.endsWith('原型页面目录结构.md'))continue;
 const rows=text.split('\n');
 counter.push(...rows.filter(l=>l.startsWith('来源冲突原文')));
 formal.push('## 当前来源：'+file,rows.filter(l=>!l.startsWith('来源冲突原文')).join('\n'));
}
formal.push(moduleSection(texts.find(([p])=>p.endsWith('原型页面目录结构.md'))[1]));
const find=(pattern)=>{const matches=texts.flatMap(([file,text])=>text.split('\n').filter(l=>pattern.test(l)).map(原文=>({路径:file,原文})));assert(matches.length,'问题缺少当前context依据：'+pattern);return matches;};
const questions=[
 ['Q-001','后台系统参数与审计入口',['管理后台'],'当前批注保留系统参数及审计四个页面，但当前查看器未登记实际入口。','本期是否提供这些页面？若提供，实际入口与执行角色是什么？',/admin-system-parameter\.html|admin-system-audit\.html/u],
 ['Q-002','SKU分成规则配置入口',['管理后台'],'专项确认分成规则包含三方比例和编辑日期、保存生效、每个礼物SKU绑定一条规则；查看器缺配置入口。','本期是否保留SKU分成配置，使用哪个可执行页面？',/分成规则包含主播|礼物 SKU 各绑定/u],
 ['Q-005','SKU配置与线下财务比例的关系',['用户App','公会App','管理后台'],'概要规定财务线下确定分成比例及应结金额；专项规定SKU绑定比例并保存生效。','SKU配置比例是否约束财务实际结算？适用关系与生效边界是什么？',/分成比例和应结金额由财务|保存后立即生效/u],
 ['Q-006','主播认证年龄门槛',['用户App','管理后台'],'当前认证审核实现按18岁拦截；当前系统概要和认证批注没有明确18岁业务门槛，不能仅由代码确认为业务预期。','本期是否采用未满18岁不可申请或审核通过的规则？',/认证材料.*年龄/u],
 ['Q-007','门票SKU绑定分成规则的适用性',['用户App','管理后台'],'概要规定门票按礼物类商品参与收益和分成；专项明确已确认的绑定对象为礼物SKU，方案另提门票。','门票SKU是否必须绑定该三方分成规则？',/门票.*按礼物类商品参与|礼物 SKU 各绑定/u],
 ['Q-008','幸运礼物三方分成基数',['用户App','公会App','管理后台'],'概要明确主播收益按送出价值乘配置比例且财务线下核算；SKU方案提出再按绑定规则分成但没有明确确认计算关系。','三方分成规则作用于幸运礼物时，以哪个金额为基数，与主播收益比例如何衔接？',/幸运礼物.*主播收益|分成比例和应结金额由财务/u],
].map(([id,title,ends,known,decision,pattern])=>({id,title,ends,known,decision,evidence:find(pattern)}));
let risk='# 需求待确认清单\n\n仅保留当前来源仍缺少业务决定的事项；生成设计缺口另保留在覆盖与候选中。\n';
for(const q of questions)risk+=`\n## ${q.id} ${q.title}\n\n- 影响端：${q.ends.join('、')}\n- 已知依据：${q.known}\n- 待决策问题：${q.decision}\n- 当前处理：仅隔离直接依赖，不虚构入口或计算结果，继续其他明确规则。\n- 确认状态：待确认\n\n### 当前context依据\n\n${q.evidence.map(e=>e.原文+'\n来源：'+e.路径).join('\n\n')}\n`;
risk+='\n## 来源冲突反证及已解决事项\n\n幸运礼物钱包两条流水已由当前概要和礼物面板明确，不再作为待决定事项；粉丝数取当前有效关注人数，不以Mock实现差异转交产品。注销日期使用本会话已确认的统一格式，七日计算保留。\n\n'+counter.join('\n\n')+'\n';
await fs.mkdir('liveshow-proto/MainBasis',{recursive:true});
const changes=[];
for(const [name,text]of [['统一需求文档.md',formal.join('\n\n')+'\n'],['需求待确认清单.md',risk]]){const file='liveshow-proto/MainBasis/'+name;await fs.writeFile(file,text,{flag:'wx'});changes.push({路径:file,修改前SHA256:null,修改后SHA256:fingerprint(text)});}
await fs.writeFile(dir+'/basis/mainbasis-rebuild-record.json',JSON.stringify({业务输入:cp.context,变更:changes,待确认问题:questions.map(q=>q.id),问题:questions},null,2)+'\n');
await fs.appendFile('需求清单变更日志.md','\n## RSL-0067｜'+new Date().toISOString()+'｜全部当前context重建两份MainBasis\n\n- '+JSON.stringify({任务:family,业务输入:cp.context,变更:changes,待确认:questions.map(q=>q.id)})+'\n- 不沿用旧业务JSON或Excel；冲突反证移至风险文档，明确规则留正文。尚须全文双向传递及正式seal，不将文档生成称为用例交付完成。回退需移除本轮新建两文档并撤销本轮指针，保留此前基线快照；不得回退原型源码。\n');
console.log(JSON.stringify({文档:changes,待确认:questions.map(q=>q.id)}));
