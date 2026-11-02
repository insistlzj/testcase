import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fingerprint, readUnits, seedTransfer } from '../../../scripts/requirement-traceability.mjs';

const root=path.resolve(import.meta.dirname,'../../..');
const dir=import.meta.dirname;
const user='liveshow-proto/context/01-用户主播App-项目需求清单.md';
const guild='liveshow-proto/context/02-公会App-项目需求清单.md';
const oldUser='[当前批注原文] 5. 幸运礼物每个礼物独立开奖；全部开奖结束后，按送出价值－返奖金币一次结算余额，不先扣全额。x1、x10、x100 的长期平均返还比例分别为 96%、97%、98%。';
const newUser='[系统概要优先] 5. 幸运礼物实际消耗金币 = 幸运礼物价值－返奖；礼物1、礼物2、礼物3的初始长期平均返还比例分别为96%、97%、98%，分别采用系统概要定义的单价和开奖次数。该比例对应礼物配置，不对应连续赠送数量x1、x10、x100。钱包记账时点和流水笔数仍见业务待确认风险，不据此补写。';
const oldGuild='[业务待确认] 粉丝数应取当前关注人数；当前 Mock 使用周期涨粉汇总，数据来源需校正。';
const newGuild='[原型实现缺口] 粉丝数应取当前关注人数；当前 Mock 使用周期涨粉汇总，数据来源需校正。该显示规则已由本页“粉丝数”字段批注明确，不另设业务待确认；用可控关注/取关数据验证当前人数。';
const changes=[];
for(const [file,before,after,reason] of [
  [user,oldUser,newUser+'\n来源冲突原文（只作反证，不作为当前预期）：'+oldUser.slice('[当前批注原文] '.length),'系统概要3.5.3中的概率和返还率按礼物配置区分，不按赠送数量区分；一次净额结算时点仍受Q-003隔离。'],
  [guild,oldGuild,newGuild,'“当前关注人数”是确定规则；Mock使用周期涨粉是实现差异，生成执行者应完成该规则设计，不将实现修正包装成产品决策。'],
]){
  const location=path.join(root,file);const text=await fs.readFile(location,'utf8');
  assert.equal(text.split(before).length,2,`待修正文本未唯一命中：${file}`);
  const updated=text.replace(before,after);
  await fs.writeFile(path.join(dir,path.basename(file)+'.before-conflict-review.md'),text,{flag:'wx'});
  await fs.writeFile(location,updated);
  changes.push({路径:file,修改前SHA256:fingerprint(text),修改后SHA256:fingerprint(updated),修改前原文:before,修改后原文:after,依据:reason});
}
const records={schemaVersion:'1.0',性质:'当前来源局部语义复核',完成范围:['公会App全部当前批注477条','系统概要礼物类型、概率配置与返还口径','用户端幸运礼物相应批注'],
  尚未宣称:'三端全量语义审核、完整测试覆盖或Excel完成',变更:changes,
  待确认隔离:['Q-003钱包记账时点、流水笔数','Q-005分成比例与线下核算关系','Q-006未成年主播认证门槛','Q-007门票SKU分成适用性','Q-008幸运礼物分账基数'],
  说明:'不读旧用例或旧场景；当前批注和概要相同业务对象交叉核对。公会粉丝数不再视为缺少业务决定；真实入口待确认继续保留。'};
await fs.writeFile(path.join(dir,'semantic-source-review.json'),JSON.stringify(records,null,2)+'\n',{flag:'wx'});
let log='\n## RSL-0057｜2026-10-12｜本轮重跑纠正返还率归属与粉丝数处理性质\n\n';
log+='- 任务：`work/liveshow-full-261010-001`；仅修订来源策略允许的派生需求，不改原型或系统概要。\n';
for(const row of changes)log+=`- 文件：${row.路径}\n  - 修改前SHA-256：${row.修改前SHA256}\n  - 修改后SHA-256：${row.修改后SHA256}\n  - 原文：${row.修改前原文}\n  - 新文：${row.修改后原文.replaceAll('\n','；')}\n  - 依据：${row.依据}\n  - 回退：由本轮 basis-v4/${path.basename(row.路径)}.before-conflict-review.md 恢复完整原文；重新执行两段传递与下游版本校验。\n`;
await fs.appendFile(path.join(root,'需求清单变更日志.md'),log);
// The original source denominator remains bound to start; only target files
// changed. Rebuild the unsealed draft instead of editing a published checkpoint.
const units=JSON.parse(await fs.readFile(path.join(dir,'context-units.json'),'utf8'));
const files=[...new Set(units.目标.map(x=>x.路径))];
const current=await Promise.all(files.map(async file=>({路径:file,'SHA-256':fingerprint(await fs.readFile(path.join(root,file)))})));
units.目标=await readUnits(root,current);
await fs.writeFile(path.join(dir,'context-units.json'),JSON.stringify(units,null,2)+'\n');
await fs.writeFile(path.join(dir,'context-transfer.json'),JSON.stringify(seedTransfer(units.来源,units.目标),null,2)+'\n');
console.log(JSON.stringify({修订:changes.map(x=>({路径:x.路径,依据:x.依据})),日志:'RSL-0057',目标单元:units.目标.length},null,2));
