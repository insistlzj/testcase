import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fingerprint } from '../../../scripts/requirement-traceability.mjs';
import { moduleSection } from '../../../scripts/prototype-directory.mjs';

const root=path.resolve(import.meta.dirname,'../../..'),dir=import.meta.dirname;
const checkpoint=JSON.parse(await fs.readFile(path.join(dir,'context-checkpoint.json'),'utf8'));
const readContext=async name=>{
  const file=`liveshow-proto/context/${name}`,record=checkpoint.context.find(x=>x.路径===file);
  assert.ok(record,`context未绑定：${name}`);
  const text=await fs.readFile(path.join(root,file),'utf8');
  assert.equal(fingerprint(text),record['SHA-256'],`回读后context变化：${name}`);
  return text;
};
const names=['系统概要 .md','01-用户主播App-项目需求清单.md','02-公会App-项目需求清单.md','03-管理后台-项目需求清单.md','原型页面目录结构.md'];
const texts=await Promise.all(names.map(readContext));
const [summary,user,guild,admin,directory]=texts;
function section(text,title){
  const marker=`## ${title}\n`,start=text.indexOf(marker);if(start<0)return '';
  const end=text.indexOf('\n## ',start+marker.length);
  return text.slice(start,end<0?text.length:end).trim();
}
const userRisk=section(user,'业务待确认风险'),adminRisk=section(admin,'业务待确认风险');
const entryRisk=section(admin,'入口范围待确认');
const qLines=new Map();
for(const text of [userRisk,adminRisk])for(const line of text.split('\n')){
  const id=line.match(/^- \[(Q-\d+)\]/u)?.[1];if(id){if(!qLines.has(id))qLines.set(id,[]);qLines.get(id).push(line);}
}
const luckyConflict=userRisk.split('\n').filter(line=>line.trim()&&!/^## |^- \[Q-006\]/u.test(line)).join('\n');
const questions=[
  ['Q-001','后台系统参数与审计入口',['管理后台'],'当前后台批注存在参数、参数详情、审计、审计详情规则；查看器未登记这些页面。','本期是否提供这些页面，实际入口、可执行角色及观察位置是什么？','保留全部批注；缺入口的操作分支隔离。',entryRisk],
  ['Q-002','SKU分成规则配置入口',['管理后台'],'当前专项确认三方比例、保存生效及礼物SKU各绑定一条规则；当前查看器和物理页面均缺配置页。','本期是否保留SKU分成规则配置功能，使用哪个后台入口？','已确认业务保留；不虚构配置页或操作入口。',(qLines.get('Q-002')||[]).join('\n')],
  ['Q-003','幸运礼物钱包记账',['用户App','管理后台'],'概要明确实际消耗等于礼物价值减返奖；当前礼物批注一次净额结算与余额明细两条流水表述不一致。','x1/x10/x100送出与开奖的钱包记账时点、用户可见流水笔数、每笔金额及净消耗为负时记录方式是什么？','最终净变化、主播收益独立保留；不将未确定时点或流水笔数生成确定预期。',luckyConflict+'\n'+(qLines.get('Q-003')||[]).join('\n')],
  ['Q-005','SKU配置与财务线下比例',['用户App','公会App','管理后台'],'当前SKU专项确认配置保存生效；系统概要规定具体分成比例和应结金额由财务依据报表线下确定。','后台SKU比例与财务实际采用比例是什么关系？','按当前context记录继续待确认；不自动推定实际应结金额。',(qLines.get('Q-005')||[]).join('\n')],
  ['Q-006','主播认证年龄门槛',['用户App','管理后台'],'当前用户端提交和后台审核代码拦截未满18岁；概要及当前认证批注未规定年龄门槛。','本期是否采用未满18岁不可申请或审核通过的规则？','当前context记录用户暂不确认；仅保留实现差异，不作确定验收规则。',(qLines.get('Q-006')||[]).join('\n')],
  ['Q-007','门票SKU分成适用性',['用户App','管理后台'],'当前专项目标提及门票，用户确认结论明确礼物SKU各绑定一条规则。','门票SKU是否适用该绑定分成规则？','不从方案补写门票SKU绑定预期。',(qLines.get('Q-007')||[]).join('\n')],
  ['Q-008','幸运礼物分账基数',['用户App','公会App','管理后台'],'当前专项补充方案先算幸运礼物分账基数再按绑定规则分成，未在确认结论核销；具体金额仍由财务线下核算。','幸运礼物的分账基数和SKU比例适用方式是什么？','幸运主播收益按价值乘后台比例独立确认；分账公式保持隔离。',(qLines.get('Q-008')||[]).join('\n')],
];
function body(text){
  let result=text.slice(text.indexOf('\n## ')+1);
  for(const title of ['业务待确认风险','入口范围待确认']){
    const chunk=section(result,title);if(chunk)result=result.replace(chunk,'');
  }
  return result.split('\n').filter(line=>!line.startsWith('来源冲突原文（只作反证')).join('\n').trim();
}
const formal=[
  '# 统一需求文档','## 来源版本',
  '本版从当前已回读并完成来源去向核对的五份 context 文件独立生成；不读取历史用例、规则库或旧 MainBasis 作为业务输入。原型源码仅提供当前入口、状态及实现差异佐证，不把演示数据升级为确认规则。',
  'context checkpoint：work/liveshow-full-261010-001/basis-v4/context-checkpoint.json。',
  '## 系统概要（跨端业务规则）',summary.trim(),
  '## 用户 App / 主播端需求',body(user),
  '## 公会 App 需求',body(guild),
  '## 管理后台需求',body(admin),
  moduleSection(directory),
].join('\n\n')+'\n';
let risk='# 需求待确认清单\n\n本清单从本轮checkpoint绑定的当前context重新生成；真实业务待决定与原型实现差异分开记录。缺少生成设计不写成产品待确认。\n';
for(const [id,title,ends,known,decision,handling,evidence] of questions){
  assert.ok(evidence.trim(),`${id}缺少当前context原文`);
  risk+=`\n## ${id} ${title}\n\n- 影响端：${ends.join('、')}\n- 已知依据：${known}\n- 待决策问题：${decision}\n- 当前处理：${handling}\n- 确认状态：待确认\n\n### 当前context依据\n\n${evidence}\n`;
}
risk+='\n## 原型实现差异与被覆盖原文（非产品待确认）\n\n';
const differences=[];
for(const text of [user,guild,admin])for(const line of text.split('\n'))if(/^\[原型实现缺口\]|^来源冲突原文（只作反证/u.test(line))differences.push(line);
risk+='Q-004已关闭：当前粉丝数已有明确关注人数规则，Mock周期汇总是实现缺口；不再等待产品决定，相关正式规则仍须继续生成。\n\n'+differences.join('\n\n')+'\n';
const outputs=[['统一需求文档.md',formal],['需求待确认清单.md',risk]];
const changes=[];
for(const [name,text] of outputs){
  const file=`liveshow-proto/MainBasis/${name}`,location=path.join(root,file);
  const before=await fs.readFile(location,'utf8');
  await fs.writeFile(path.join(dir,name+'.before-rebuild.md'),before,{flag:'wx'});
  await fs.writeFile(location,text);
  changes.push({路径:file,修改前SHA256:fingerprint(before),修改后SHA256:fingerprint(text),完整回退:`work/liveshow-full-261010-001/basis-v4/${name}.before-rebuild.md`});
}
await fs.writeFile(path.join(dir,'mainbasis-rebuild-record.json'),JSON.stringify({schemaVersion:'1.0',业务输入:checkpoint.context,变更:changes,待确认问题:questions.map(x=>x[0]),已核销:'Q-004'},null,2)+'\n',{flag:'wx'});
await fs.appendFile(path.join(root,'需求清单变更日志.md'),'\n## RSL-0059｜2026-10-12｜当前context回读后独立重建MainBasis\n\n- 输入仅为本轮basis-v4 checkpoint绑定的五份当前context，不使用旧MainBasis正文作为生成来源；旧正文仅完整保存用于回退。\n- 纳入概要优先覆盖的幸运返还率与直播举报详情分支；Q-004按明确规则关闭，真实Q-001/002/003/005/006/007/008分离保留。\n'+changes.map(x=>`- ${x.路径}：修改前${x.修改前SHA256}；修改后${x.修改后SHA256}；完整回退${x.完整回退}。\n`).join('')+'- 尚需执行MainBasis全文传递、来源原文映射与封存，不以写文件认定用例任务完成。\n');
console.log(JSON.stringify({输出:changes,待确认:questions.map(x=>x[0]),已关闭:'Q-004'},null,2));
