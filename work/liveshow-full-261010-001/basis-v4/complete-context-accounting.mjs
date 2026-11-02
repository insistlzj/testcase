import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fingerprint, reviewHash, validateTransfer } from '../../../scripts/requirement-traceability.mjs';

const dir=import.meta.dirname,root=path.resolve(dir,'../../..');
const units=JSON.parse(await fs.readFile(path.join(dir,'context-units.json'),'utf8'));
const report=JSON.parse(await fs.readFile(path.join(dir,'context-transfer.json'),'utf8'));
const audit=JSON.parse(await fs.readFile(path.join(dir,'current-source-audit.json'),'utf8'));
const targets=units.目标;
const targetByText=new Map();
for(const u of targets){if(!targetByText.has(u.原文))targetByText.set(u.原文,[]);targetByText.get(u.原文).push(u);}
const recordById=new Map(report.逐项.map(x=>[x.来源标识,x]));
const bodyOfFile=(file,predicate)=>targets.filter(u=>u.路径.endsWith(file)&&predicate(u));
const exclusions=[];
const roleRecords=[];
const files=[...new Set(units.来源.map(u=>u.路径).filter(p=>!p.startsWith('同步前:')))];
for(const file of files){
  const fileUnits=units.来源.filter(u=>u.路径===file);
  const sourceText=await fs.readFile(path.join(root,file));
  let role,reason;
  if(/\.(html|js)$/iu.test(file)){
    role=file.includes('/annotations/')?'批注业务原文与JavaScript承载结构':file.includes('/assets/')?'共享原型实现与演示数据':'原型页面、入口和校对状态承载';
    reason='当前文件用于证明原型入口和实现/演示状态。结构化批注业务原文及已解析交互控件分别映射；其余HTML/JS承载源码不单独升级为确认业务规则，也不复制示例账号、轮换校对状态、样式和程序语法为需求。代码年龄拦截另由Q-006保留；概要/批注冲突保留反证。实现行为是否正确仍需正式用例执行，此处不作运行通过声明。';
  }else if(file.includes('REQ-001')){
    role='已确认资料修改专项需求';reason='当前原始资料修改需求的已确认结论与资料编辑页批注同义：头像/昵称检测通过才生效，不通过不生效；其他资料直接保存。不增加人工审核。';
  }else if(file.includes('REQ-002')){
    role='SKU专项确认及未确认方案';reason='当前确认三方比例和礼物SKU绑定，保留当前后台业务补充；配置页入口、线下比例关系、门票适用性和幸运分账基数分别隔离，未确认方案不能成为确定规则。';
  }else if(file.endsWith('Luma Live-原型说明.md')){
    role='原型说明、页面定位与跨页面口径';reason='当前说明的日期、小数、脱敏、灰度及礼物共用字段已传递。页面概览只作定位，示例数量不是上限；PK旧命名由当前按钮aria-label明确映射为双主播连麦，不扩展对战规则。语言采用更高优先级概要，字段/交互按当前结构化批注逐项承接；纯视觉/页面实现规范不独立定义功能验收。';
  }else if(/2026-09\/用户APP原型排查|用户APP原型分析报告|批注.*清单|公会APP-批注校对清单/u.test(file)){
    role='原型历史分析及校对过程记录';reason='文件记录较早原型的分析/校对过程，不是本轮独立规则来源。全新模式不沿用历史计数、问题或提案；相应现有功能从当前概要、全部当前批注和当前查看器独立建立。';
  }else if(file.endsWith('项目说明.md')){
    role='项目身份与证据入口说明';reason='用于识别三端Luma Live项目、输入引用和目录。摘要中的旧结算申请/审批建议与当前概要冲突，由当前概要线下核算、上传结果覆盖，不新增资金责任或审批层；不以旧页数和说明摘要建立完整覆盖。';
  }else{
    role='治理、视觉或结构来源';reason='治理配置、开发结构和纯视觉规范不独立定义本轮业务功能预期；当前系统概要原文单独逐行保留。';
  }
  roleRecords.push({路径:file,SHA256:fingerprint(sourceText),来源角色:role,结论:reason,非空单元:fileUnits.length});
  for(const u of fileUnits){
    const row=recordById.get(u.标识);if(row.去向!=='未处理')continue;
    if(role==='已确认资料修改专项需求'){
      // Anchor to the actual business clause, not the page heading.
      const hits=targets.filter(t=>t.路径.includes('/01-')&&t.原文.includes('头像或昵称修改后保存须进行合规校验'));
      assert.ok(hits.length===1,'资料修改专项未唯一传递');
      Object.assign(row,{去向:'已同步',说明:reason,目标标识:hits.map(t=>t.标识)});
    }else if(role==='SKU专项确认及未确认方案'){
      const hits=targets.filter(t=>t.路径.includes('/03-')&&(/^- 创建分成规则|^- 保存后生效|^- 每个礼物 SKU|\[Q-00[2578]\]/u.test(t.原文)));
      assert.ok(hits.length>=7,'SKU专项缺少确认与问题分离');
      Object.assign(row,{去向:/门票|分账基数|再按绑定规则分成/u.test(u.原文)?'待确认':'已同步',说明:reason,目标标识:hits.map(t=>t.标识)});
    }else if(role==='原型说明、页面定位与跨页面口径'&&/dd\/mm\/yyyy|日期使用日\/月\/年|小数输入|缺少明确字段名|默认不脱敏|上架审核期|共用礼物 ID/u.test(u.原文)){
      const hits=targets.filter(t=>/dd\/mm\/yyyy|按日\/月\/年|小数输入|没有明确字段名|默认不脱敏|上架审核期|共用礼物 ID/u.test(t.原文)&&!/^来源/u.test(t.原文));
      Object.assign(row,{去向:'已同步',说明:reason,目标标识:hits.map(t=>t.标识)});
    }else{
      Object.assign(row,{去向:'不适用',说明:`${role}：${reason}`,目标标识:[]});
    }
  }
}
for(const u of units.来源.filter(x=>x.路径.startsWith('同步前:'))){
  const row=recordById.get(u.标识);if(row.去向!=='未处理')continue;
  const file=u.路径.slice('同步前:'.length);
  const body=u.原文.replace(/^\[[^\]]+\]\s*/u,'');
  const hits=targets.filter(t=>t.路径===file&&(t.原文.includes(body)||(/^来源/u.test(t.原文)&&t.原文===u.原文)));
  assert.ok(hits.length,`派生同步删除/覆盖项没有回退与去向：${u.路径}:${u.行}`);
  Object.assign(row,{去向:'已替代',说明:'本轮当前来源复核修订了派生状态/口径；完整原文已保存在同步前快照及RSL-0057/0058回退备份。原文仅作反证或实现差异，不沿用为当前预期。',目标标识:hits.map(t=>t.标识)});
}
const reached=new Set(report.逐项.flatMap(x=>x.目标标识));
for(const u of targets.filter(x=>!reached.has(x.标识))){
  assert.ok(/^#|^来源|^模块|^本页|^系统概要|^\|.*--/u.test(u.原文),'未关联业务目标不得用结构排除：'+u.路径+':'+u.行);
  exclusions.push({标识:u.标识,说明:'当前派生文档标题、来源定位或目录结构，不独立定义业务规则'});
}
report.目标排除=exclusions;
report.语义复核={说明:'完成来源资格、正文传递与局部冲突复核：系统概要全部保留；2774条当前批注逐项传递、2428个控件保留定位；礼物返还率和举报详情按概要覆盖，粉丝数降为实现缺口；专项确认与方案分离。源码承载、Mock示例和旧校对记录不独立定义业务预期，具体场景及状态闭环仍在后续规则/设计阶段核对。本记录不是用例覆盖或执行通过声明。',内容SHA256:reviewHash(report)};
const result=validateTransfer(units.来源,targets,report);
await fs.writeFile(path.join(dir,'context-transfer.json'),JSON.stringify(report,null,2)+'\n');
await fs.writeFile(path.join(dir,'current-source-role-review.json'),JSON.stringify({schemaVersion:'1.0',逐文件:roleRecords,说明:'保留实际源码和依赖读取的角色边界；不从示例值编造需求'},null,2)+'\n');
console.log(JSON.stringify({...result,未处理:report.逐项.filter(x=>x.去向==='未处理').length},null,2));
