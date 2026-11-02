import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fingerprint, readUnits, seedTransfer } from '../../../scripts/requirement-traceability.mjs';
const dir=import.meta.dirname,root=path.resolve(dir,'../../..');
const file='liveshow-proto/context/03-管理后台-项目需求清单.md';
const old='[当前批注原文] 2. 直播已结束时强制关播不可选，警告仅发送主播通知；封禁账号立即下线并禁止登录。';
const replacement='[系统概要优先] 2. 直播场次结束后，对应直播举报工单自动作废，不能继续按该工单提交警告、关播或关闭直播权限。账号举报是独立业务对象；依据有效账号举报封禁账号时，立即下线并禁止登录。\n来源冲突原文（只作反证，不作为当前预期）：'+old.slice('[当前批注原文] '.length);
const location=path.join(root,file),before=await fs.readFile(location,'utf8');
assert.equal(before.split(old).length,2,'举报详情冲突未唯一命中');
const after=before.replace(old,replacement);
await fs.writeFile(path.join(dir,path.basename(file)+'.before-report-detail-review.md'),before,{flag:'wx'});
await fs.writeFile(location,after);
const evidence={schemaVersion:'1.0',来源:'liveshow-proto/context/系统概要 .md:304',关联批注:'admin-report-detail.html / 业务 / 第2项',
  冲突:'详情页批注在结束后继续允许警告，与概要工单自动作废冲突；先前只修了列表页，详情对应分支仍有遗漏',
  处理:'概要覆盖直播举报结束后的处理；账号举报对象独立保留，不将直播工单失效扩大为所有账号处置失效',
  路径:file,修改前SHA256:fingerprint(before),修改后SHA256:fingerprint(after),修改前原文:old,修改后原文:replacement};
await fs.writeFile(path.join(dir,'report-detail-source-review.json'),JSON.stringify(evidence,null,2)+'\n',{flag:'wx'});
await fs.appendFile(path.join(root,'需求清单变更日志.md'),`\n## RSL-0058｜2026-10-12｜闭合直播举报列表与详情的概要覆盖\n\n- 当前概要3.4.1规定直播结束后举报工单自动作废；当前详情批注仍允许结束后警告，属于同对象同规则冲突。账号举报封禁分支独立保留。\n- 文件：${file}\n- 修改前SHA-256：${evidence.修改前SHA256}\n- 修改后SHA-256：${evidence.修改后SHA256}\n- 修改前原文：${old}\n- 修改后原文：${replacement.replaceAll('\n','；')}\n- 完整备份与回退：work/liveshow-full-261010-001/basis-v4/${path.basename(file)}.before-report-detail-review.md；恢复后重新核对两段传递与用例输入。\n`);
const units=JSON.parse(await fs.readFile(path.join(dir,'context-units.json'),'utf8'));
const files=[...new Set(units.目标.map(x=>x.路径))];
units.目标=await readUnits(root,await Promise.all(files.map(async p=>({路径:p,'SHA-256':fingerprint(await fs.readFile(path.join(root,p)))}))));
await fs.writeFile(path.join(dir,'context-units.json'),JSON.stringify(units,null,2)+'\n');
await fs.writeFile(path.join(dir,'context-transfer.json'),JSON.stringify(seedTransfer(units.来源,units.目标),null,2)+'\n');
console.log(JSON.stringify({日志:'RSL-0058',修正:evidence.处理}));
