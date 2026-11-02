import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

export const fingerprint = value => crypto.createHash('sha256').update(typeof value === 'string' || Buffer.isBuffer(value) ? value : JSON.stringify(value)).digest('hex');
const check = (ok, message) => { if (!ok) throw new Error(message); };
const nonempty = text => typeof text === 'string' && text.trim();
export function localPath(root, file) {
  check(nonempty(file) && !path.isAbsolute(file) && path.posix.normalize(file) === file && !file.startsWith('../') && file !== '..', '追溯路径必须位于当前仓库');
  return path.join(root, file);
}

// These are source-accounting units, not semantic business rules. Never count them as test coverage.
export function textUnits(file, text) {
  return text.split(/\r?\n/).flatMap((raw, index) => raw.trim() ? [{
    标识: fingerprint([file, index + 1, raw]), 路径: file, 行: index + 1, 原文: raw,
  }] : []);
}
export async function readUnits(root, files, excluded = []) {
  const units = [];
  for (const file of files) {
    const location = localPath(root, file.路径), stat = await fs.lstat(location);
    check(stat.isFile() && !stat.isSymbolicLink(), `追溯只接受普通文件：${file.路径}`);
    const data = await fs.readFile(location);
    check(fingerprint(data) === file['SHA-256'], `追溯输入已变化：${file.路径}`);
    const exclusion = excluded.find(row => row.路径 === file.路径);
    if (exclusion) {
      check(nonempty(exclusion.说明) && exclusion['SHA-256'] === file['SHA-256'], '不读取内容的文件缺少版本或排除说明');
      units.push({ 标识: fingerprint([file.路径, file['SHA-256']]), 路径: file.路径, 行: 0, 原文: '', 排除说明: exclusion.说明 });
      continue;
    }
    const text = data.toString('utf8');
    const binary = /\.(png|jpe?g|webp|gif|pdf|xlsx|docx|woff2?|ttf|mp[34])$/i.test(file.路径) || text.includes('\u0000') || !Buffer.from(text).equals(data);
    units.push(...(binary ? [{ 标识: fingerprint([file.路径, file['SHA-256']]), 路径: file.路径, 行: 0, 原文: '', 二进制: true }] : textUnits(file.路径, text)));
  }
  return units;
}
export function seedTransfer(sources, targets) {
  return { schemaVersion: '1.0', 来源指纹: fingerprint(sources), 目标指纹: fingerprint(targets),
    逐项: sources.map(unit => ({ 来源标识: unit.标识, 去向: '未处理', 说明: '', 目标标识: [] })),
    目标排除: [], 语义复核: { 说明: '', 内容SHA256: '' } };
}
export function reviewHash(report) {
  const { 语义复核, ...content } = report;
  return fingerprint(content);
}
function review(report) {
  check(nonempty(report.语义复核?.说明) && report.语义复核?.内容SHA256 === reviewHash(report), '逐项语义复核缺失或内容已变化');
}
function exactRows(rows, units, key) {
  check(Array.isArray(rows), `缺少完整逐项清单：${key}`);
  const map = new Map(rows.map(row => [row[key], row]));
  check(map.size === rows.length && map.size === units.length && units.every(unit => map.has(unit.标识)), `逐项清单不等于全部来源：${key}（有遗漏、重复或额外条目）`);
  return map;
}
export function validateTransfer(sources, targets, report) {
  check(report?.schemaVersion === '1.0' && report.来源指纹 === fingerprint(sources) && report.目标指纹 === fingerprint(targets), '需求传递未绑定全部当前来源与目标');
  const rows = exactRows(report.逐项, sources, '来源标识'), targetIds = new Set(targets.map(x => x.标识)), reached = new Set();
  for (const source of sources) {
    const row = rows.get(source.标识);
    check(['已同步', '待确认', '不适用', '已替代'].includes(row.去向) && nonempty(row.说明), `来源未完成处理：${source.路径}:${source.行}`);
    check(Array.isArray(row.目标标识) && row.目标标识.every(id => targetIds.has(id)), '来源指向不存在的目标条款');
    if (source.排除说明) check(row.去向 === '不适用' && row.目标标识.length === 0, '历史或排除文件不能生成业务映射');
    if (['已同步', '待确认'].includes(row.去向)) check(row.目标标识.length > 0, '有效规则或问题没有实际目标');
    if (source.二进制 && row.去向 !== '不适用') check(nonempty(row.视觉解读) && nonempty(row.查看范围), '业务图片或文档缺少实际查看范围与解读，哈希不能代替读取');
    row.目标标识.forEach(id => reached.add(id));
  }
  const exclusions = new Map((report.目标排除 || []).map(row => [row.标识, row]));
  check(exclusions.size === (report.目标排除 || []).length, '目标排除重复');
  for (const [id, row] of exclusions) check(targetIds.has(id) && nonempty(row.说明), '目标排除无有效定位或依据');
  for (const target of targets) check(reached.has(target.标识) || exclusions.has(target.标识), `目标条款没有上游依据或排除说明：${target.路径}:${target.行}`);
  review(report);
  return { 来源单元: sources.length, 目标单元: targets.length };
}

export function seedCoverage(units, { independentBranches = true } = {}) {
  return { schemaVersion: '1.0', 来源指纹: fingerprint(units), 交付性质: '部分覆盖', 分支基线模式: '先拆后生成',
    ...(independentBranches ? { 分支核销版本: '1.0' } : {}),
    逐项: units.map(unit => ({ 来源标识: unit.标识, 状态: '未覆盖', 说明: '', 分支: [] })),
    状态转换处理: [],
    语义复核: { 说明: '', 内容SHA256: '' } };
}

export function seedMainBasisCoverage(units, targetEnd) {
  const report = seedCoverage(units), rows = new Map(report.逐项.map(row => [row.来源标识, row]));
  const allowedEnds = new Set(['用户App', '公会App', '管理后台']);
  check(allowedEnds.has(targetEnd), `未知 MainBasis 目标端：${targetEnd}`);
  const riskByQuestion = new Map();
  let currentQuestion = null;
  for (const unit of units.filter(item => item.路径.endsWith('/需求待确认清单.md'))) {
    const text = unit.原文.trim();
    if (/^## /u.test(text)) {
      currentQuestion = text.match(/^## (Q-\d+)/u)?.[1] || null;
      if (currentQuestion) riskByQuestion.set(currentQuestion, { ends: [], known: '', decision: '' });
    }
    const impact = text.match(/^- 影响端：(.+)$/u)?.[1];
    if (currentQuestion && impact) {
      const ends = [...allowedEnds].filter(end => impact.includes(end));
      check(ends.length > 0, `待确认问题${currentQuestion}缺少可识别的影响端`);
      riskByQuestion.get(currentQuestion).ends = ends;
    }
    if (currentQuestion && text.startsWith('- 已知依据：')) riskByQuestion.get(currentQuestion).known = text.slice('- 已知依据：'.length);
    if (currentQuestion && text.startsWith('- 待决策问题：')) riskByQuestion.get(currentQuestion).decision = text.slice('- 待决策问题：'.length);
  }
  let sectionEnd = null, riskEnds = null, riskQuestion = null, entryEvidence = false, moduleDirectory = false, previousPath = null;
  for (const [index, unit] of units.entries()) {
    const text = unit.原文.trim();
    if (unit.路径 !== previousPath) {
      sectionEnd = null; riskEnds = null; riskQuestion = null; entryEvidence = false; moduleDirectory = false;
      previousPath = unit.路径;
    }
    if (text === '<!-- prototype-modules:v1:start -->') moduleDirectory = true;
    if (unit.路径.endsWith('/统一需求文档.md')) {
      // Rebuilt MainBasis retains each context file as a source section. Reset
      // at shared sources so the last end does not capture cross-end rules.
      if (/^## 当前来源：/u.test(text)) {
        sectionEnd = /^## 当前来源：.*\/01-用户主播App-/u.test(text) ? '用户App'
          : /^## 当前来源：.*\/02-公会App-/u.test(text) ? '公会App'
          : /^## 当前来源：.*\/03-管理后台-/u.test(text) ? '管理后台' : null;
        entryEvidence = false;
      }
      if (/^## 用户 App \/ 主播端需求$/u.test(text)) { sectionEnd = '用户App'; entryEvidence = false; }
      else if (/^## 公会 App 需求$/u.test(text)) { sectionEnd = '公会App'; entryEvidence = false; }
      else if (/^## 管理后台需求$/u.test(text)) { sectionEnd = '管理后台'; entryEvidence = false; }
      else if (/^### 入口证据/u.test(text)) entryEvidence = true;
      else if (/^### /u.test(text) || /^## /u.test(text)) entryEvidence = false;
    } else if (unit.路径.endsWith('/需求待确认清单.md')) {
      const question = text.match(/^## (Q-\d+)/u)?.[1];
      if (question) { riskQuestion = question; riskEnds = riskByQuestion.get(question)?.ends || null; }
      if (/^## /u.test(text) && !question && !/^## 入口范围待确认/u.test(text)) {
        riskQuestion = null; riskEnds = null;
      }
    }

    const next = units.slice(index + 1, index + 4).map(item => item.原文.trim())
      .find(value => !/^来源[:：]/u.test(value)) || '';
    const annotationTableSeparator = /^\[当前批注原文\]\s*\|(?:\s*:?-{3,}:?\s*\|)+$/u.test(text);
    const annotationTableHeader = /^\[当前批注原文\]\s*\|/u.test(text)
      && /^\[当前批注原文\]\s*\|(?:\s*:?-{3,}:?\s*\|)+$/u.test(next);
    const tableHeader = /^\|/u.test(text) && /^\|(?:\s*:?-{3,}:?\s*\|)+$/u.test(next);
    const basisMetadata = unit.路径.endsWith('/统一需求文档.md')
      && (text.startsWith('本版从当前已回读并完成来源去向核对的')
        || /^context checkpoint[:：]/u.test(text) || /^📌 原型地址[:：]/u.test(text));
    const structural = moduleDirectory || annotationTableSeparator || annotationTableHeader || tableHeader || basisMetadata
      || /^#{1,6}\s/u.test(text) || /^来源[:：]|^- 来源[:：]/u.test(text)
      || /^模块：|^本页位置：|^系统概要文件：/u.test(text) || /^\|\s*:?-{3,}/u.test(text)
      || /^- .+；(?:button|a|input|select|textarea)；/u.test(text)
      || /^\|\s*来源文件\s*\|/u.test(text) || /^\|\s*liveshow-proto\/context\//u.test(text)
      || /^-{3,}$/u.test(text) || (entryEvidence && /^[-*]\s/u.test(text));
    const otherEnd = sectionEnd && sectionEnd !== targetEnd;
    const riskFile = unit.路径.endsWith('/需求待确认清单.md');
    const unrelatedQuestion = riskFile && riskEnds && !riskEnds.includes(targetEnd);
    if (text === '<!-- prototype-modules:v1:end -->') moduleDirectory = false;
    if (riskFile && !structural && !unrelatedQuestion && riskQuestion) {
      const proof = riskByQuestion.get(riskQuestion);
      check(proof?.ends.length && proof.known && proof.decision, `待确认问题${riskQuestion}缺少依据或待决策内容`);
      Object.assign(rows.get(unit.标识), { 状态: '待确认', 问题编号: riskQuestion,
        说明: `当前来源属于${riskQuestion}待决策范围，未作为确定业务预期。`,
        缺失复核: { 已查范围: ['当前MainBasis统一需求文档', '当前MainBasis需求待确认清单'],
          已知依据: proof.known, 缺少业务决定: proof.decision } });
      continue;
    }
    const riskContext = riskFile && !riskQuestion;
    if (!structural && !otherEnd && !unrelatedQuestion && !riskContext) continue;

    const row = rows.get(unit.标识);
    const reason = structural
      ? '当前 MainBasis 中的标题、来源定位、模块元数据、表格分隔或静态入口定位，不独立定义业务规则。'
      : riskContext
        ? '风险清单的说明或实现差异记录不独立定义确定业务规则；相应已确认规则仍在统一需求文档核对。'
        : otherEnd
        ? `当前条款位于明确标注为${sectionEnd}的章节，不属于${targetEnd}端用例范围。`
        : `当前需求待确认条目仅影响${riskEnds.join('、')}，不影响${targetEnd}端。`;
    Object.assign(row, { 状态:'不适用', 说明:reason, 不适用依据:{来源片段:unit.原文,原因:reason} });
  }
  return report;
}

// Authored from the source before design. Deliberately excludes candidate status/IDs.
export function requirementBranchHash(unit, row) {
  return fingerprint([unit, row.结果基线, row.分支基线]);
}

function validateBranchBaseline(unit, row) {
  check(Array.isArray(row.分支基线) && row.分支基线.length, '缺少从需求独立拆分的分支基线');
  const ids = new Set();
  for (const branch of row.分支基线) {
    check(nonempty(branch.标识) && !ids.has(branch.标识), '独立分支编号缺失或重复'); ids.add(branch.标识);
    check(nonempty(branch.来源片段) && unit.原文.includes(branch.来源片段), '独立分支缺少当前需求直接片段');
    const missing = branch.尚缺内容 || [];
    check(Array.isArray(missing) && missing.every(nonempty), '独立分支尚缺内容必须明确列出');
    for (const key of ['执行角色', '目标端', '入口']) check(nonempty(branch[key]) || missing.includes(key), `独立分支缺少${key}`);
    for (const key of ['前置条件', '操作步骤', '预期结果']) check(
      (Array.isArray(branch.用例契约?.[key]) && branch.用例契约[key].length && branch.用例契约[key].every(nonempty)) || missing.includes(key), `独立分支缺少${key}`);
  }
  check(row.结果基线?.length && row.结果基线.every(result => nonempty(result.来源片段)
    && unit.原文.includes(result.来源片段) && nonempty(result.结果说明) && result.分支标识?.length
    && result.分支标识.every(id => ids.has(id))), '结果基线与独立分支不一致');
  const linked = new Set(row.结果基线.flatMap(result => result.分支标识));
  check([...ids].every(id => linked.has(id)), '独立分支未归入需求结果');
  check(row.分支基线复核?.内容SHA256 === requirementBranchHash(unit, row)
    && nonempty(row.分支基线复核.说明), '需求分支语义复核缺失或失效');
}

export function sealCoverageBranches(units, report) {
  check(report.来源指纹 === fingerprint(units) && report.分支核销版本 === '1.0', '独立分支锁定须使用当前全文和核销版本');
  const rows = exactRows(report.逐项, units, '来源标识'), pending = [];
  for (const unit of units) {
    const row = rows.get(unit.标识);
    if (!row.分支基线?.length) continue; // Unsplittable sources stay visible as generation tasks.
    validateBranchBaseline(unit, row);
    const digest = requirementBranchHash(unit, row);
    if (row.分支基线锁定SHA256 === digest) continue;
    check(!row.分支.some(branch => branch.状态 === '已设计'), '必须先拆分并锁定需求分支，禁止从已有设计反推基线');
    pending.push([row, digest]);
  }
  for (const [row, digest] of pending) row.分支基线锁定SHA256 = digest;
  return report;
}

export function assertCoverageReadyForDesign(units, report) {
  check(report?.schemaVersion === '1.0' && report.分支核销版本 === '1.0'
    && report.来源指纹 === fingerprint(units), '场景生成必须绑定当前MainBasis全文和独立分支核销版本');
  const rows = exactRows(report.逐项, units, '来源标识'), missing = [], ready = [];
  for (const unit of units) {
    const row = rows.get(unit.标识);
    if (['待确认', '不适用'].includes(row.状态)) continue;
    try {
      validateBranchBaseline(unit, row);
      check(row.分支基线锁定SHA256 === requirementBranchHash(unit, row), '需求分支基线尚未锁定');
      check(row.分支基线.every(branch => {
        if (!branch.尚缺内容?.length) return true;
        const pending = row.分支.find(item => item.标识 === branch.标识);
        const proof = pending?.缺失复核;
        return pending?.状态 === '待确认' && nonempty(pending.问题编号)
          && Array.isArray(proof?.已查范围) && proof.已查范围.length > 0 && proof.已查范围.every(nonempty)
          && nonempty(proof.已知依据) && nonempty(proof.缺少业务决定);
      }), '需求分支尚缺内容未核销');
      ready.push(unit.标识);
    } catch (error) {
      missing.push({路径:unit.路径,行:unit.行,说明:error.message});
    }
  }
  if (missing.length) check(report.交付性质 === '部分覆盖', '仍有未拆分来源，禁止声明完整覆盖');
  return {来源数:units.length,可设计来源数:ready.length,待拆分来源:missing,
    状态:missing.length ? '部分来源可设计，其余保持生成缺口' : '所有适用来源均已独立拆分、语义复核并锁定'};
}

export function coverageGenerationTasks(units, report) {
  check(report?.来源指纹 === fingerprint(units), '生成任务必须绑定当前 MainBasis 全文');
  const rows = exactRows(report.逐项, units, '来源标识'), tasks = [];
  for (const unit of units) {
    const row = rows.get(unit.标识);
    if (['不适用', '待确认'].includes(row.状态)) continue;
    if (!row.结果基线?.length) {
      tasks.push({ 来源标识: unit.标识, 路径: unit.路径, 行: unit.行, 任务: '拆分结果基线', 原文: unit.原文, 说明: row.说明 });
      continue;
    }
    for (const result of row.结果基线) {
      const branches = result.分支标识.map(id => row.分支.find(branch => branch.标识 === id)).filter(Boolean);
      check(branches.length === result.分支标识.length, '生成任务引用的需求分支已丢失');
      for (const branch of branches.filter(branch => branch.状态 === '未覆盖')) tasks.push({
        来源标识: unit.标识, 结果标识: result.标识, 结果契约标识: result.结果契约标识 || result.标识,
        分支标识: branch.标识,
        路径: unit.路径, 行: unit.行, 任务: '生成或绑定用例', 原文: unit.原文,
        来源片段: result.来源片段, 结果说明: result.结果说明, 说明: branch.说明,
        ...(row.分支基线?.find(item => item.标识 === branch.标识)
          ? { 需求分支: structuredClone(row.分支基线.find(item => item.标识 === branch.标识)) } : {}),
      });
    }
  }
  return tasks;
}

// Read-only projection of validated coverage; never changes design or coverage status.
export function coverageCandidateView(units, report, scope = {}, states = []) {
  check(report.来源指纹 === fingerprint(units), '候选视图来源版本不一致');
  const rows = exactRows(report.逐项, units, '来源标识'), records = [];
  const add = (key, unit, row, branch, results = []) => {
    check(!branch.目标端 || branch.目标端 === scope.端名, '候选分支端归属与本批次冲突');
    const splitOnly = String(branch.场景标识 || '').startsWith('GEN-');
    const result = splitOnly ? '' : results.map(r => r.结果说明).join('；');
    records.push({
      记录类型: result ? branch.生成状态 === '生成待准备' ? '结果候选（环境待准备）' : '结果候选（场景待设计）' : '待拆分条款（尚未建模）',
      记录编号: `CAND-${fingerprint([scope, key]).slice(0,20).toUpperCase()}`,
      功能模块: branch.功能模块 || row.功能模块 || '归属待复核',
      功能结构: branch.功能结构 || row.功能结构 || '',
      来源类型: unit.来源类型 || '当前需求', 需求原文: unit.原文,
      待办内容: result || branch.来源片段 || '逐项拆分角色、条件、动作和可观察结果',
      当前状态: branch.生成状态 === '生成待准备' ? '生成待准备' : result ? '结果已识别，用例未通过门禁' : '尚无可执行场景',
      缺口与下一步: result
        ? branch.说明 || '检查角色/入口、测试数据、操作步骤和预期断言中的门禁失败项，修正后复核。'
        : '先完成角色、条件、动作、结果的规则拆分，再判断是否可设计正式用例。',
      来源位置: `${unit.路径}${unit.行 ? ` 第${unit.行}行` : ''}`,
      说明: branch.生成状态 === '生成待准备' ? '执行准备尚未具备，不计可执行正式用例；需按缺口说明补齐环境。' : result ? '结果线索，不是可执行用例。' : '规则拆分工作项，不是业务待确认或正式用例。',
    });
  };
  for (const unit of units) {
    const row = rows.get(unit.标识);
    if (unit.风险 || ['已覆盖','不适用','待确认'].includes(row.状态)) continue;
    if (!row.结果基线?.length) {
      add([unit.标识,'拆分'],unit,row,{});
      continue;
    }
    for (const branch of row.分支.filter(b => b.状态 === '未覆盖')) {
      const results = row.结果基线.filter(r => r.分支标识.includes(branch.标识));
      add([unit.标识,branch.标识],unit,row,branch,results);
    }
  }
  for (const projection of report.状态转换处理 || []) {
    if (projection.状态 !== '未覆盖') continue;
    const transition = states.find(t => t.状态转换标识 === projection.状态转换标识);
    check(transition, '候选转换没有当前状态基线');
    check(transition.操作端 === scope.端名 || transition.观察端?.includes(scope.端名), '候选转换不属于本端');
    add(['转换',transition.状态转换标识],{
      路径: transition.状态转换标识, 原文: `${transition.来源状态} → ${transition.触发动作} → ${transition.目标状态}`,
      来源类型: '当前状态转换基线',
    },{}, {说明:projection.说明},[{结果说明:transition.目标状态}]);
  }
  records.sort((a,b) => (a.记录类型.startsWith('结果候选') ? 0 : 1) - (b.记录类型.startsWith('结果候选') ? 0 : 1));
  check(new Set(records.map(r => r.记录编号)).size === records.length, '候选记录重复');
  return { schemaVersion:'1.0', 来源SHA256:fingerprint([units,report,scope,states]),
    记录:records, 结果候选数:records.filter(r => r.记录类型.startsWith('结果候选')).length,
    待拆分条款数:records.filter(r => r.记录类型.startsWith('待拆分条款')).length };
}

export function propagateEquivalentResultBranches(report) {
  const groups = new Map();
  for (const row of report.逐项 || []) for (const result of row.结果基线 || []) if (nonempty(result.结果契约标识)) {
    if (!groups.has(result.结果契约标识)) groups.set(result.结果契约标识, []);
    groups.get(result.结果契约标识).push({ row, result });
  }
  for (const [contractId, entries] of groups) {
    const descriptions = new Set(entries.map(({result}) => result.结果说明));
    check(descriptions.size === 1, `同义结果契约说明不一致：${contractId}`);
    const designed = entries.flatMap(({row, result}) => result.分支标识
      .map(id => row.分支.find(branch => branch.标识 === id))
      .filter(branch => branch?.状态 === '已设计'));
    if (!designed.length) continue;
    for (const {row, result} of entries) {
      const current = result.分支标识.map(id => row.分支.find(branch => branch.标识 === id)).filter(Boolean);
      let changed = false;
      for (const branch of current) {
        // Equal outcomes do not imply equal actors, conditions or actions.
        if (branch.状态 !== '未覆盖' || !nonempty(branch.分支契约标识)) continue;
        const expected = row.分支基线?.find(item => item.标识 === branch.标识);
        const match = designed.find(other => other.分支契约标识 === branch.分支契约标识 && expected
          && ['执行角色', '目标端', '入口', '用例契约'].every(key => fingerprint(other[key] ?? null) === fingerprint(expected[key] ?? null)));
        if (!match) continue;
        Object.assign(branch, structuredClone(match), { 标识: branch.标识, 来源片段: result.来源片段 });
        changed = true;
      }
      if (!changed) continue;
      const missing = row.分支.some(branch => branch.状态 !== '已设计');
      row.状态 = missing ? '部分覆盖' : '已覆盖';
      row.说明 = missing ? '明确同义结果已共享正式场景；本条仍有其他未覆盖结果。' : '本条明确结果已通过同义结果契约共享正式场景和用例追溯。';
    }
  }
  return report;
}
function coverageResolver(report, library) {
  if (report.契约模式 !== '场景引用') return branch => branch;
  check(library && report.场景库SHA256 === fingerprint(library), '场景引用未绑定当前完整场景库，须重新复核覆盖');
  const scenes = new Map((library.场景 || []).map(scene => [scene.场景标识, scene]));
  check(scenes.size === library.场景?.length, '独立场景库编号重复或结构缺失');
  return branch => {
    if (branch.状态 !== '已设计') return branch;
    const scene = scenes.get(branch.场景标识);
    check(scene, '覆盖分支引用不存在的独立场景');
    for (const key of ['执行角色', '目标端', '入口', '用例契约']) check(branch[key] === undefined, '场景引用模式不得维护重复契约字段');
    return { ...branch, 执行角色: scene.执行角色, 目标端: scene.目标端, 入口: scene.入口, 用例契约: scene.用例契约 };
  };
}

export function validateCoverage(units, report, { phase = 'pre-generate', cases = [], questions = [], library } = {}) {
  check(units.length > 0, 'MainBasis 全文为空，无法建立覆盖分母');
  check(report?.schemaVersion === '1.0' && report.来源指纹 === fingerprint(units), '覆盖分母必须绑定 MainBasis 全文，不能来自已生成场景');
  check(['完整覆盖', '部分覆盖'].includes(report.交付性质), '必须声明完整或部分覆盖');
  check(report.分支基线模式 === undefined || report.分支基线模式 === '先拆后生成', '未知分支基线模式');
  check(report.契约模式 === undefined || report.契约模式 === '场景引用', '未知覆盖契约模式');
  check(report.分支核销版本 === undefined || report.分支核销版本 === '1.0', '未知独立分支核销版本');
  const resolveBranch = coverageResolver(report, library);
  const rows = exactRows(report.逐项, units, '来源标识'), counts = {}, unfinished = [], caseMap = new Map(cases.map(c => [c.用例编号, c]));
  check(caseMap.size === cases.length, '正式用例编号重复');
  const questionIds = new Set(questions.map(q => q.问题编号)), used = new Set(), branchIds = new Set();
  const checkPending = value => {
    if (report.分支核销版本 !== '1.0') return;
    const proof = value.缺失复核;
    check(proof && Array.isArray(proof.已查范围) && proof.已查范围.length && proof.已查范围.every(nonempty)
      && nonempty(proof.已知依据) && nonempty(proof.缺少业务决定), '业务待确认缺少缺失复核；设计器不支持不能代替业务决定缺失');
  };
  for (const unit of units) {
    const row = rows.get(unit.标识);
    check(['已覆盖', '部分覆盖', '未覆盖', '待确认', '不适用'].includes(row.状态) && nonempty(row.说明), `条款未说明去向：${unit.路径}:${unit.行}`);
    counts[row.状态] = (counts[row.状态] || 0) + 1;
    check(Array.isArray(row.分支), '条款缺少分支清单');
    if (report.分支核销版本 === '1.0' && (row.分支基线?.length || row.分支.some(branch => branch.状态 === '已设计'))) {
      validateBranchBaseline(unit, row);
      check(row.分支基线锁定SHA256 === requirementBranchHash(unit, row), '需求分支基线未锁定或已变化，须返回独立拆分');
      const baselineIds = new Set(row.分支基线.map(branch => branch.标识));
      check(row.分支.length === baselineIds.size && row.分支.every(branch => baselineIds.has(branch.标识)), '需求分支被删除或出现未核对的新增分支');
    }
    if (report.分支基线模式 === '先拆后生成' && ['已覆盖', '部分覆盖'].includes(row.状态)) check(row.结果基线?.length, '已设计条款必须先建立独立结果基线');
    // An authored result inventory stays independent of the generated scene bindings.
    // This checks its preservation; it does not claim to understand natural-language requirements.
    if (row.结果基线 !== undefined) {
      check(Array.isArray(row.结果基线) && row.结果基线.length > 0, '需求结果基线不能为空');
      const resultIds = new Set();
      for (const result of row.结果基线) {
        check(nonempty(result.标识) && !resultIds.has(result.标识), '需求结果标识缺失或重复'); resultIds.add(result.标识);
        check(nonempty(result.来源片段) && unit.原文.includes(result.来源片段), '需求结果基线缺少直接来源片段');
        check(nonempty(result.结果说明) && Array.isArray(result.分支标识) && result.分支标识.length > 0, '需求结果没有覆盖或缺口去向');
        if (result.结果契约标识 !== undefined) check(nonempty(result.结果契约标识), '同义结果契约标识不能为空');
        check(result.分支标识.every(id => row.分支.some(branch => branch.标识 === id)), '需求结果引用不存在的分支，可能遗漏或被删除');
      }
    }
    if (['已覆盖', '部分覆盖'].includes(row.状态)) check(row.分支.length > 0, '已覆盖或部分覆盖条款没有分支');
    if (row.状态 === '不适用') {
      check(row.分支.length === 0, '不适用条款不能暗藏正式分支');
      if (report.分支核销版本 === '1.0') check(nonempty(row.不适用依据?.来源片段)
        && unit.原文.includes(row.不适用依据.来源片段) && nonempty(row.不适用依据.原因), '不适用缺少当前来源片段及适用性依据');
    }
    if (row.状态 === '待确认') {
      checkPending(row);
      check(nonempty(row.问题编号), '待确认缺少问题编号');
      if (phase === 'final') check(questionIds.has(row.问题编号), '待确认未进入最终问题清单');
    }
    if (['未覆盖', '待确认'].includes(row.状态)) unfinished.push({来源标识:unit.标识, 路径:unit.路径, 行:unit.行, 状态:row.状态, 说明:row.说明, ...(row.问题编号 ? {问题编号:row.问题编号} : {})});
    for (const rawBranch of row.分支) {
      const branch = resolveBranch(rawBranch);
      check(nonempty(branch.标识) && !branchIds.has(branch.标识), '分支编号缺失或重复'); branchIds.add(branch.标识);
      check(['已设计', '未覆盖', '待确认'].includes(branch.状态) && nonempty(branch.说明), '分支缺少真实状态与说明');
      if (row.状态 === '已覆盖') check(branch.状态 === '已设计', '条款已覆盖声明隐藏了未覆盖分支');
      if (branch.状态 !== '已设计') {
        unfinished.push({来源标识:unit.标识, 分支标识:branch.标识, 路径:unit.路径, 行:unit.行, 状态:branch.状态, 说明:branch.说明, ...(branch.问题编号 ? {问题编号:branch.问题编号} : {})});
        if (branch.状态 === '待确认') {
          checkPending(branch);
          check(nonempty(branch.问题编号), '分支待确认缺少问题编号');
          if (phase === 'final') check(questionIds.has(branch.问题编号), '分支问题未进入最终问题清单');
        }
        continue;
      }
      check(['已覆盖', '部分覆盖'].includes(row.状态), '未覆盖或待确认条款不能隐藏已设计的正式分支');
      check(!unit.风险, '风险清单不得作为正式分支依据');
      check(nonempty(branch.来源片段) && unit.原文.includes(branch.来源片段), '分支缺少本条需求中的直接来源片段');
      for (const key of ['执行角色', '目标端', '入口', '场景标识']) check(nonempty(branch[key]), `已设计分支缺少${key}`);
      const contract = branch.用例契约;
      check(contract && ['前置条件', '操作步骤', '预期结果'].every(key => Array.isArray(contract[key]) && contract[key].length && contract[key].every(nonempty)), '分支缺少具体条件、动作和结果契约');
      if (report.分支核销版本 === '1.0') {
        const expected = row.分支基线.find(item => item.标识 === branch.标识);
        check(!expected.尚缺内容?.length, '需求分支尚缺内容未核销，不能标为已设计');
        check(['执行角色', '目标端', '入口', '用例契约'].every(key => fingerprint(branch[key]) === fingerprint(expected[key])), '场景与独立需求分支的角色、入口、条件、动作或结果不一致');
      }
      if (phase === 'final') {
        const candidate = caseMap.get(branch.用例编号);
        check(candidate && ['前置条件', '操作步骤', '预期结果'].every(key => fingerprint(candidate[key]) === fingerprint(contract[key])), `分支没有匹配实际条件、步骤与结果的用例：${branch.标识}`);
        used.add(branch.用例编号);
      }
    }
    if (row.状态 === '部分覆盖') check(row.分支.some(b => b.状态 === '已设计') && row.分支.some(b => b.状态 !== '已设计'), '部分覆盖必须同时列明已设计与遗漏分支');
  }
  if (phase === 'final') for (const candidate of cases) check(used.has(candidate.用例编号), `正式用例不在需求覆盖清单中：${candidate.用例编号}`);
  const incomplete = (counts.部分覆盖 || 0) + (counts.未覆盖 || 0) + (counts.待确认 || 0);
  if (report.交付性质 === '完整覆盖') check(incomplete === 0, '仍有未覆盖、部分覆盖或待确认，禁止声明完整交付');
  review(report);
  return { 校验: '通过', 交付性质: report.交付性质, 条款处理统计: counts, 未完成项: unfinished, 生成任务: coverageGenerationTasks(units, report), 说明: '单元计数不是业务覆盖率；语义正确性仍需逐条复核' };
}

export async function validateCoverageInput(root, manifest, phase) {
  const entries = manifest.输入文件 || [];
  const load = async file => {
    check(file?.startsWith(`${manifest.任务工作目录}/`), '覆盖依赖必须属于本次任务目录');
    const entry = entries.find(e => e.路径 === file);
    check(entry?.角色 === '本次派生产物', '覆盖依赖未登记为本次派生产物');
    const text = await fs.readFile(localPath(root, file), 'utf8');
    check(fingerprint(text) === entry['SHA-256'], '覆盖依赖哈希失效');
    return JSON.parse(text);
  };
  const sources = entries.filter(e => ['当前业务证据', '风险与缺口'].includes(e.角色));
  const units = await readUnits(root, sources);
  const riskPaths = new Set(sources.filter(e => e.角色 === '风险与缺口').map(e => e.路径));
  for (const unit of units) if (riskPaths.has(unit.路径)) unit.风险 = true;
  const coverage = await load(manifest.需求覆盖清单);
  check(coverage.分支核销版本 === '1.0' || coverage.交付性质 !== '完整覆盖', '旧覆盖记录缺少独立分支核销，只允许阶段性校验；完整交付须先重建基线');
  if (phase === 'pre-generate') assertCoverageReadyForDesign(units, coverage);
  const library = await load(manifest.独立场景库);
  const resolveBranch = coverageResolver(coverage, library);
  const scenes = new Map((library.场景 || []).map(scene => [scene.场景标识, scene]));
  check(scenes.size === library.场景?.length, '独立场景库编号重复或结构缺失');
  const boundScenes = new Set();
  for (const row of coverage.逐项 || []) for (const rawBranch of row.分支 || []) if (rawBranch.状态 === '已设计') {
    const branch = resolveBranch(rawBranch);
    const scene = scenes.get(branch.场景标识);
    check(scene && ['执行角色', '目标端', '入口', '用例契约'].every(key => fingerprint(scene[key] ?? null) === fingerprint(branch[key] ?? null)), '覆盖分支与独立场景的角色、入口或契约不符');
    check(branch.目标端 === manifest.目标范围?.端名, '端侧覆盖分支的执行端与本次范围不符');
    boundScenes.add(branch.场景标识);
  }
  check([...scenes.keys()].every(id => boundScenes.has(id)), '独立场景未回溯到需求条款');
  const states = await load(manifest.状态转换基线);
  check(Array.isArray(states.状态转换), '缺少独立状态转换基线；无状态规则时显式为空数组');
  check(new Set(states.状态转换.map(t => t.状态转换标识)).size === states.状态转换.length, '状态转换编号重复');
  for (const transition of states.状态转换) {
    for (const key of ['状态转换标识', '共同业务对象', '来源状态', '触发动作', '执行角色', '操作端', '目标状态']) check(nonempty(transition[key]), `状态转换缺少${key}`);
    check(Array.isArray(transition.观察端) && transition.观察端.length > 0 && transition.观察端.every(nonempty), '状态转换观察端不完整');
  }
  const transitions = states.状态转换.filter(t => t.操作端 === manifest.目标范围?.端名 || (t.观察端 || []).includes(manifest.目标范围?.端名));
  const projections = exactRows(coverage.状态转换处理, transitions.map(t => ({ 标识: t.状态转换标识 })), '状态转换标识');
  for (const transition of transitions) {
    const projection = projections.get(transition.状态转换标识);
    check(['已映射', '未覆盖', '待确认'].includes(projection.状态) && nonempty(projection.说明), '状态转换缺少端侧去向');
    if (projection.状态 !== '已映射') {
      check(coverage.交付性质 === '部分覆盖', '未映射状态转换禁止声明完整覆盖');
      continue;
    }
    check(projection.场景标识?.length && projection.场景标识.every(id => scenes.get(id)?.状态转换标识 === transition.状态转换标识), '状态转换没有对应端侧场景');
  }
  const stateIds = new Set(transitions.map(t => t.状态转换标识));
  for (const scene of scenes.values()) if (scene.状态转换标识) check(stateIds.has(scene.状态转换标识), '场景引用不存在或不属于目标端的状态转换');
  const candidate = phase === 'final' ? await load(manifest.当前候选用例) : { 测试用例: [], 需求待确认: [] };
  const result = validateCoverage(units, coverage, { phase, cases: candidate.测试用例, questions: candidate.需求待确认, library });
  for (const projection of projections.values()) if (projection.状态 !== '已映射') {
    if (projection.状态 === '待确认') {
      check(nonempty(projection.问题编号), '状态转换待确认缺少问题编号');
      if (phase === 'final') check(candidate.需求待确认.some(q => q.问题编号 === projection.问题编号), '状态转换问题未进入最终问题清单');
    }
    result.未完成项.push({状态转换标识:projection.状态转换标识, 状态:projection.状态, 说明:projection.说明, ...(projection.问题编号 ? {问题编号:projection.问题编号} : {})});
  }
  // A cached backlog is optional, but any registered copy must match current coverage.
  for (const entry of entries.filter(e => e.内容类型 === '生成缺口派生视图')) {
    const backlog = await load(entry.路径);
    check(backlog.来源指纹 === coverage.来源指纹 && fingerprint(backlog.生成任务) === fingerprint(result.生成任务), '生成缺口派生视图与当前覆盖记录不一致');
  }
  result.候选视图 = coverageCandidateView(units, coverage, {...manifest.目标范围, 项目目录:manifest.项目目录}, states.状态转换);
  return result;
}
