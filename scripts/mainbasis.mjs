import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { readUnits, textUnits, seedTransfer, validateTransfer, seedCoverage, seedMainBasisCoverage, sealCoverageBranches } from './requirement-traceability.mjs';
import {expectedDirectory, updatePrototypeDirectory, moduleSection, readModuleDirectory} from './prototype-directory.mjs';

const hash = value => crypto.createHash('sha256').update(value).digest('hex');
const digest = value => hash(JSON.stringify(value));
const mainBasisReviewHash = review => {
  const { 内容SHA256, ...content } = review;
  return digest(content);
};
const excerptLine = (text, excerpt) => {
  const offset = text.indexOf(excerpt);
  return offset < 0 ? 0 : text.slice(0, offset).split(/\r?\n/).length;
};
const read = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const check = (ok, message) => { if (!ok) throw new Error(message); };
const relative = value => typeof value === 'string' && value && !path.isAbsolute(value)
  && value === path.posix.normalize(value) && !value.startsWith('../') && value !== '..' && value !== '.';
const governance = ['AGENTS.md', 'Cem Kaner.txt', '全局证据扫描指令.md', '原型与需求清单同步指令.md', '流程追溯文件说明.md', 'scripts/mainbasis.mjs', 'scripts/requirement-traceability.mjs'];
const businessUpstream = (files, config) => {
  const processFiles = new Set([...governance, `${config.project}/AGENTS.md`]);
  if (config.policy.原型目录结构) processFiles.add('scripts/prototype-directory.mjs');
  return files.filter(file => !processFiles.has(file.路径));
};

export async function mainBasisConfig(root, project) {
  check(relative(project), '项目必须使用仓库内相对路径');
  let policy;
  try { policy = await read(path.join(root, project, '需求来源策略.json')); }
  catch (error) { if (error.code === 'ENOENT') return null; throw error; }
  const config = policy.MainBasis;
  if (!config) return null;
  check(config.生成前更新 === true, 'MainBasis 必须在生成前更新');
  for (const key of ['正式需求', '风险清单']) check(relative(config[key]) && config[key].startsWith('MainBasis/'), `MainBasis.${key}路径非法`);
  check(config.正式需求 !== config.风险清单, '正式需求和风险清单不得相同');
  check(policy.来源策略 === 'prototype-primary' && policy.生成前同步 === true, 'MainBasis 上游同步必须保持 prototype-primary');
  check(Array.isArray(policy.派生需求清单) && policy.派生需求清单.length > 0, '缺少派生需求清单');
  check(policy.派生需求清单.every(file => relative(file) && file.startsWith('context/')), '派生需求只能位于 context/');
  if (policy.原型目录结构) {
    const directory=policy.原型目录结构;
    check(relative(directory.入口) && directory.入口 === `${policy.原型目录}/index.html`, '原型目录入口必须是本项目 prototype 查看器');
    check(relative(directory.输出) && policy.派生需求清单.includes(directory.输出), '原型目录文件必须登记到派生写入白名单');
  }
  return { ...config, policy, project, baseline: `work/${project.replaceAll('/', '-')}-mainbasis/latest.json` };
}

async function fileRecord(root, file) {
  const stat = await fs.lstat(path.join(root, file));
  check(stat.isFile() && !stat.isSymbolicLink(), `只接受普通文件：${file}`);
  return { 路径: file, 'SHA-256': hash(await fs.readFile(path.join(root, file))) };
}

async function snapshot(root, config) {
  const files = [];
  async function visit(directory) {
    for (const entry of await fs.readdir(path.join(root, directory), { withFileTypes: true })) {
      if (['.git', '.DS_Store'].includes(entry.name)) continue;
      const file = `${directory}/${entry.name}`;
      if (file === `${config.project}/MainBasis`) continue;
      check(!entry.isSymbolicLink(), `上游存在未展开的符号链接：${file}`);
      if (entry.isDirectory()) await visit(file);
      else files.push(await fileRecord(root, file));
    }
  }
  await visit(config.project);
  for (const file of governance) files.push(await fileRecord(root, file));
  if (config.policy.原型目录结构) files.push(await fileRecord(root,'scripts/prototype-directory.mjs'));
  files.sort((a, b) => a.路径 < b.路径 ? -1 : a.路径 > b.路径 ? 1 : 0);
  return files;
}

async function documents(root, config) {
  return Promise.all([config.正式需求, config.风险清单].map(file => fileRecord(root, `${config.project}/${file}`)));
}

async function write(file, value, exclusive = false) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(value, null, 2) + '\n', { flag: exclusive ? 'wx' : 'w' });
}

function taskPath(root, task) {
  check(relative(task) && task.startsWith('work/'), '任务目录必须位于 work/，请使用新任务目录');
  return path.join(root, task);
}

export async function startMainBasis(root, project, task) {
  const config = await mainBasisConfig(root, project);
  check(config, '项目未配置 MainBasis');
  const directory=taskPath(root,task);
  try {await fs.lstat(directory); throw Object.assign(new Error('EEXIST：需求更新任务目录已存在，必须使用本批新目录'),{code:'EEXIST'});} catch(error) {if(error.code!=='ENOENT') throw error;}
  await updatePrototypeDirectory(root,project,config.policy,task);
  const baseline = { schemaVersion: '1.0', 项目目录: project, 上游: await snapshot(root, config), 文档: [] };
  baseline.同步前派生文本 = await Promise.all(config.policy.派生需求清单.map(async file => ({ 路径: `${project}/${file}`, 原文: await fs.readFile(path.join(root, project, file), 'utf8') })));
  for (const file of [config.正式需求, config.风险清单]) {
    try { baseline.文档.push(await fileRecord(root, `${project}/${file}`)); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  await write(path.join(taskPath(root, task), 'mainbasis-start.json'), baseline, true);
  return { 状态: '已固定同步前版本', 下一步: '执行全局扫描与 context 同步，再 prepare-context、逐项复核、context；读取核对后的 context 后生成 MainBasis，prepare-basis、逐项复核、seal' };
}

async function transferInputs(root, config, task) {
  const start = await read(path.join(taskPath(root, task), 'mainbasis-start.json'));
  check(start.项目目录 === config.project, 'context 核对项目不一致');
  const upstream = await snapshot(root, config);
  if (config.policy.原型目录结构) check(await fs.readFile(path.join(root,config.project,config.policy.原型目录结构.输出),'utf8') === await expectedDirectory(root,config.project,config.policy), '原型目录与当前 index.html 不一致，返回目录同步');
  const derived = new Set(config.policy.派生需求清单.map(file => `${config.project}/${file}`));
  check(digest(start.上游.filter(f => !derived.has(f.路径))) === digest(upstream.filter(f => !derived.has(f.路径))), 'context 同步期间上游变化，请重新 start');
  const scan = await read(path.join(taskPath(root, task), 'global-evidence-scan-result.json'));
  const excluded = scan.不读取内容 || [];
  check(Array.isArray(excluded) && excluded.every(row => upstream.some(f => f.路径 === row.路径)), '文件排除清单指向不存在的上游');
  check(excluded.every(row => !row.路径.startsWith(`${config.project}/context/`)), '全部 context 必须回读，不能整文件排除');
  const sources = await readUnits(root, upstream.filter(f => f.路径.startsWith(`${config.project}/`) && !derived.has(f.路径)), excluded);
  check(start.同步前派生文本?.length === derived.size, '缺少同步前派生文本，无法核对删除项');
  for (const before of start.同步前派生文本) {
    check(derived.has(before.路径) && hash(before.原文) === start.上游.find(f => f.路径 === before.路径)?.['SHA-256'], '同步前派生文本与原始哈希不符');
    sources.push(...textUnits(`同步前:${before.路径}`, before.原文));
  }
  const contextFiles = upstream.filter(f => f.路径.startsWith(`${config.project}/context/`));
  return { upstream, sources, contextFiles, targets: await readUnits(root, contextFiles) };
}

export async function prepareContext(root, project, task) {
  const config = await mainBasisConfig(root, project); check(config, '项目未配置 MainBasis');
  const inputs = await transferInputs(root, config, task);
  await write(path.join(taskPath(root, task), 'context-transfer.json'), seedTransfer(inputs.sources, inputs.targets), true);
  await write(path.join(taskPath(root, task), 'context-units.json'), { 来源: inputs.sources, 目标: inputs.targets }, true);
  return { 状态: '已建立全量 context 对照草稿，所有来源初始为未处理' };
}

export async function reviewContext(root, project, task) {
  const config = await mainBasisConfig(root, project); check(config, '项目未配置 MainBasis');
  const inputs = await transferInputs(root, config, task);
  const reportFile = `${task}/context-transfer.json`, report = await read(path.join(root, reportFile));
  validateTransfer(inputs.sources, inputs.targets, report);
  const checkpoint = { schemaVersion: '1.0', 项目目录: project, 上游: inputs.upstream, context: inputs.contextFiles,
    逐项核对: await fileRecord(root, reportFile), 时间: new Date().toISOString() };
  await write(path.join(taskPath(root, task), 'context-checkpoint.json'), checkpoint, true);
  return { 状态: 'context 已从磁盘完整回读并完成逐项对照；下一步从这些文件生成 MainBasis' };
}

async function checkedContext(root, project, task) {
  const checkpoint = await read(path.join(taskPath(root, task), 'context-checkpoint.json'));
  const config = await mainBasisConfig(root, project);
  check(checkpoint.项目目录 === project && digest(checkpoint.上游) === digest(await snapshot(root, config)), 'context 核对之后输入变化，须重新核对');
  check(digest(checkpoint.逐项核对) === digest(await fileRecord(root, `${task}/context-transfer.json`)), 'context 逐项核对记录已变化');
  return checkpoint;
}

export async function prepareBasis(root, project, task) {
  const checkpoint = await checkedContext(root, project, task), config = await mainBasisConfig(root, project);
  for (const name of ['mainbasis-transfer.json','mainbasis-units.json']) {
    try {await fs.lstat(path.join(taskPath(root,task),name)); throw new Error('对照草稿已存在，禁止覆盖');} catch(error) {if(error.code!=='ENOENT') throw error;}
  }
  if (config.policy.原型目录结构) {
    const section=moduleSection(await fs.readFile(path.join(root,project,config.policy.原型目录结构.输出),'utf8'));
    const file=path.join(root,project,config.正式需求);
    const stat=await fs.lstat(file); check(stat.isFile() && !stat.isSymbolicLink(), '正式需求必须是普通文件');
    const before=await fs.readFile(file,'utf8');
    const old=before.includes('<!-- prototype-modules:') ? moduleSection(before) : null;
    const after=old===null ? before.trimEnd()+'\n\n'+section+'\n' : before.replace(old,section);
    await write(path.join(taskPath(root,task),'mainbasis-module-sync.json'),{路径:`${project}/${config.正式需求}`,修改前SHA256:hash(before),修改后SHA256:hash(after),修改前区块:old,修改后区块:section},true);
    if (before!==after) {
      check(await fs.readFile(file,'utf8') === before, '目录传递期间正式需求被修改，禁止覆盖');
      const temporary=`${file}.modules.tmp`;
      await fs.writeFile(temporary,after,{flag:'wx'});
      try {await fs.rename(temporary,file);} finally {await fs.rm(temporary,{force:true});}
    }
  }
  const sources = await readUnits(root, checkpoint.context), targets = await readUnits(root, await documents(root, config));
  await write(path.join(taskPath(root, task), 'mainbasis-transfer.json'), seedTransfer(sources, targets), true);
  await write(path.join(taskPath(root, task), 'mainbasis-units.json'), { 来源: sources, 目标: targets }, true);
  return { 状态: '已从核对后的全部 context 建立 MainBasis 对照草稿' };
}

export async function prepareCoverage(root, project, task) {
  const tasks = Array.isArray(task) ? task : [task];
  check(tasks.length > 0 && new Set(tasks).size === tasks.length, '覆盖任务目录为空或重复');
  const directories = tasks.map(value => taskPath(root, value));
  // One verified source read per batch; every end still starts with unreviewed coverage.
  const { baseline } = await verifyMainBasis(root, project);
  const units = await readUnits(root, baseline.文档);
  for (const unit of units) if (unit.路径 === baseline.文档[1].路径) unit.风险 = true;
  for (const directory of directories) for (const name of ['requirement-units.json', 'requirement-coverage.json']) {
    try { await fs.lstat(path.join(directory, name)); throw new Error(`覆盖草稿已存在，禁止覆盖：${directory}/${name}`); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  for (const directory of directories) {
    const slug = path.basename(directory);
    const targetEnd = ({user:'用户App',guild:'公会App',admin:'管理后台'})[slug];
    const coverage = targetEnd ? seedMainBasisCoverage(units,targetEnd) : seedCoverage(units);
    await write(path.join(directory, 'requirement-units.json'), units, true);
    await write(path.join(directory, 'requirement-coverage.json'), coverage, true);
  }
  return { 状态: '已从两份 MainBasis 全文建立覆盖分母；结构内容和明确的跨端范围外条款保留证据并标记不适用，其余条款初始未覆盖', 任务目录: tasks, 来源单元: units.length };
}

export async function sealRequirementBranches(root, project, task) {
  const { baseline } = await verifyMainBasis(root, project);
  const units = await readUnits(root, baseline.文档);
  for (const unit of units) if (unit.路径 === baseline.文档[1].路径) unit.风险 = true;
  const file = path.join(taskPath(root, task), 'requirement-coverage.json');
  const report = await read(file);
  sealCoverageBranches(units, report);
  await write(file, report);
  return { 状态: '已锁定经人工复核的需求分支；未拆分项仍须继续处理', 锁定条款数: report.逐项.filter(row => row.分支基线锁定SHA256).length };
}

export async function sealMainBasis(root, project, task) {
  const config = await mainBasisConfig(root, project);
  check(config, '项目未配置 MainBasis');
  const directory = taskPath(root, task);
  const start = await read(path.join(directory, 'mainbasis-start.json'));
  check(start.schemaVersion === '1.0' && start.项目目录 === project, '同步前基线不属于当前项目');
  const upstream = await snapshot(root, config);
  const derived = new Set(config.policy.派生需求清单.map(file => `${project}/${file}`));
  check(digest(start.上游.filter(file => !derived.has(file.路径))) === digest(upstream.filter(file => !derived.has(file.路径))), '同步期间上游变化，请重新 start 并分析变化');
  const docs = await documents(root, config);
  const syncFile = `${task}/prototype-context-sync-result.json`;
  const sync = await read(path.join(root, syncFile));
  check(['通过', '有非阻塞待确认'].includes(sync.同步状态) && Array.isArray(sync.阻塞异常) && !sync.阻塞异常.length, '需求同步尚未完成');
  const scanFile = `${task}/global-evidence-scan-result.json`;
  const scan = await read(path.join(root, scanFile));
  check(['通过', '有非阻塞待确认'].includes(scan.扫描状态) && Array.isArray(scan.阻塞项) && !scan.阻塞项.length, '上游扫描尚未完成');
  const scanned = new Map((scan.文件清单 || []).map(file => [file.路径, file['SHA-256'] || file.SHA256]));
  for (const file of upstream.filter(file => file.路径.startsWith(`${project}/`))) check(scanned.get(file.路径) === file['SHA-256'], `扫描记录未绑定当前上游：${file.路径}`);
  const review = sync.MainBasis复核;
  check(review?.业务优先级 === '系统概要优先，原型和批注补充' && review.复核说明?.trim(), '缺少 MainBasis 语义复核和优先级记录');
  check(review.内容SHA256 === mainBasisReviewHash(review), 'MainBasis 语义复核内容哈希缺失或已失效');
  check(review.上游指纹 === digest(upstream), 'MainBasis 复核未绑定同步后的全部上游版本');
  check(Array.isArray(review.待确认问题) && Array.isArray(review.来源映射) && review.来源映射.length > 0, '缺少来源到需求/风险的映射及待确认问题清单');
  const byPath = new Map(upstream.map(file => [file.路径, file['SHA-256']]));
  const checkpoint = await checkedContext(root, project, task);
  const contextFiles = new Map(checkpoint.context.map(file => [file.路径, file]));
  const targetTexts = new Map(await Promise.all(docs.map(async file => {
    const text = await fs.readFile(path.join(root, file.路径), 'utf8');
    check(hash(text) === file['SHA-256'], 'MainBasis 映射核对期间文档变化');
    return [file.路径, text];
  })));
  let moduleHash;
  if (config.policy.原型目录结构) {
    const expected=moduleSection(await fs.readFile(path.join(root,project,config.policy.原型目录结构.输出),'utf8'));
    check(moduleSection(targetTexts.get(`${project}/${config.正式需求}`)) === expected, 'MainBasis 模块目录与回读后的 context 不一致');
    moduleHash=hash(expected);
  }
  const mappedSources = new Set(), mappedTargets = new Set(), mappingKeys = new Set();
  for (const mapping of review.来源映射) {
    const source = contextFiles.get(mapping.来源路径);
    check(source && byPath.get(mapping.来源路径) === mapping.来源SHA256 && mapping.来源位置?.trim(), 'MainBasis 来源映射必须指向当前 checkpoint 中的 context 证据');
    const sourceText = await fs.readFile(path.join(root, source.路径), 'utf8');
    check(mapping.来源原文?.trim() && Number.isSafeInteger(mapping.来源行)
      && excerptLine(sourceText, mapping.来源原文) === mapping.来源行, 'MainBasis 来源映射缺少有效原文或来源行号');
    const target = docs.find(file => file.路径 === mapping.目标路径);
    check(target && mapping.目标原文?.trim() && Number.isSafeInteger(mapping.目标行)
      && excerptLine(targetTexts.get(target.路径), mapping.目标原文) === mapping.目标行, 'MainBasis 来源映射没有实际目标原文或目标行号');
    const key = JSON.stringify([mapping.来源路径, mapping.来源行, mapping.来源原文, mapping.目标路径, mapping.目标行, mapping.目标原文]);
    check(!mappingKeys.has(key), 'MainBasis 来源映射存在重复项');
    mappingKeys.add(key);
    mappedSources.add(mapping.来源路径);
    mappedTargets.add(mapping.目标路径);
  }
  for (const source of checkpoint.context) check(mappedSources.has(source.路径), `MainBasis 语义映射遗漏 context 文件：${source.路径}`);
  for (const target of docs) check(mappedTargets.has(target.路径), `MainBasis 语义映射遗漏目标文档：${target.路径}`);
  const before = new Map([...start.上游, ...start.文档].map(file => [file.路径, file['SHA-256']]));
  const targets = [...upstream.filter(file => derived.has(file.路径)), ...docs];
  check(targets.length === derived.size + 2, '派生需求文件缺失');
  for (const target of targets) {
    const record = sync.文件核对?.find(item => item.路径 === target.路径);
    check(record?.修改前SHA256 === (before.get(target.路径) || null) && record?.修改后SHA256 === target['SHA-256'] && record?.核对说明?.trim(), `缺少真实前后核对：${target.路径}`);
    if (record.修改前SHA256 !== record.修改后SHA256) check(sync.需求清单变更日志编号?.length > 0, '需求发生修改但没有变更日志编号');
  }
  validateTransfer(await readUnits(root, checkpoint.context), await readUnits(root, docs), await read(path.join(directory, 'mainbasis-transfer.json')));
  const reportPaths=[syncFile, `${task}/mainbasis-start.json`, scanFile, `${task}/context-transfer.json`, `${task}/context-checkpoint.json`, `${task}/mainbasis-transfer.json`];
  if (config.policy.原型目录结构) reportPaths.push(`${task}/prototype-directory-sync.json`,`${task}/mainbasis-module-sync.json`);
  const reports = await Promise.all(reportPaths.map(file => fileRecord(root, file)));
  check(digest(upstream) === digest(await snapshot(root, config)) && digest(docs) === digest(await documents(root, config)), '发布期间输入发生变化');
  const baseline = { schemaVersion: '2.0', 项目目录: project, 需求更新任务目录: task, 上游: upstream, 文档: docs, 同步记录: reports, 同步时间: new Date().toISOString(), ...(moduleHash ? {模块目录SHA256:moduleHash} : {}) };
  await write(path.join(directory, 'mainbasis-baseline.json'), baseline, true);
  // Publish the pointer last: an interrupted two-document update cannot become current.
  const destination = path.join(root, config.baseline);
  const temporary = `${destination}.${crypto.randomUUID()}.tmp`;
  await write(temporary, baseline);
  await fs.rename(temporary, destination);
  return { 状态: '需求基线已发布', 基线: config.baseline, 文档: docs };
}

export async function verifyMainBasis(root, project) {
  const config = await mainBasisConfig(root, project);
  check(config, '项目未配置 MainBasis');
  let baseline;
  try { baseline = await read(path.join(root, config.baseline)); }
  catch (error) { if (error.code === 'ENOENT') throw new Error('MainBasis 缺少同步基线：须先执行首次扫描、同步和汇总，不能把现有文档直接认定为最新'); throw error; }
  check(baseline.schemaVersion === '2.0' && baseline.项目目录 === project, 'MainBasis 缺少新版全量逐项对照基线：返回 context 与 MainBasis 同步核对');
  const syncTask = baseline.需求更新任务目录;
  check(relative(syncTask) && syncTask.startsWith('work/'), 'MainBasis 基线未绑定本轮需求更新任务：必须从当前上游重新同步并封存');
  check(baseline.同步记录?.every(report => report.路径 === syncTask || report.路径.startsWith(`${syncTask}/`))
    && baseline.同步记录.some(report => report.路径 === `${syncTask}/mainbasis-start.json`), 'MainBasis 同步记录不属于其需求更新任务');
  const start = await read(path.join(root, syncTask, 'mainbasis-start.json'));
  check(start.项目目录 === project, 'MainBasis 基线绑定的需求更新任务项目不一致');
  check(digest(businessUpstream(baseline.上游, config)) === digest(businessUpstream(await snapshot(root, config), config)), '上游文件中的业务证据已变化：先同步 MainBasis，禁止复用旧用例输入');
  check(digest(baseline.文档) === digest(await documents(root, config)), 'MainBasis 文档已变化：重新核对并发布需求基线');
  check(baseline.同步记录?.length === (config.policy.原型目录结构 ? 8 : 6), 'MainBasis 缺少同步记录');
  if (config.policy.原型目录结构) check(baseline.模块目录SHA256 === hash(moduleSection(await fs.readFile(path.join(root,project,config.正式需求),'utf8'))), 'MainBasis 未绑定当前原型模块目录，返回需求同步');
  for (const report of baseline.同步记录) check(relative(report.路径) && report.路径.startsWith('work/') && digest(report) === digest(await fileRecord(root, report.路径)), '同步记录缺失或已变化');
  return { config, baseline, 基线SHA256: hash(await fs.readFile(path.join(root, config.baseline))) };
}

export async function validateMainBasisInput(root, manifest) {
  const config = await mainBasisConfig(root, manifest.项目目录);
  if (!config) return;
  const { baseline, 基线SHA256 } = await verifyMainBasis(root, manifest.项目目录);
  const generationTask = manifest.任务工作目录;
  const taskFamily = value => typeof value === 'string' ? value.split('/').slice(0, 2).join('/') : '';
  check(manifest.MainBasis需求更新任务目录 === baseline.需求更新任务目录
    && taskFamily(generationTask) === taskFamily(baseline.需求更新任务目录), '本轮用例输入未绑定同批次重新同步并回读的 MainBasis；请使用新批次完成 start 到 seal');
  const freshOnly = config.policy.用例生成模式 === '全新生成';
  if (freshOnly) {
    check(config.policy.历史比较 === false && manifest.历史策略 === '不读取不比较', '全新生成必须禁用旧用例读取和历史比较');
    check(manifest.输入文件.every(item => item.角色 !== '历史参照' && !item.路径.startsWith('archive/')), '全新生成禁止历史或归档输入');
    check(!manifest.历史用例比较结果, '全新生成不得指定历史比较结果');
  }
  check(manifest.MainBasis基线?.路径 === config.baseline && manifest.MainBasis基线?.['SHA-256'] === 基线SHA256, '输入清单未绑定当前 MainBasis 基线');
  const [formal, risk] = baseline.文档;
  const sourceEntries = manifest.输入文件.filter(item => ['当前业务证据', '风险与缺口'].includes(item.角色));
  check(sourceEntries.length === 2, '用例阶段业务输入只能是 MainBasis 两份文档');
  for (const [file, role, mayDefine] of [[formal, '当前业务证据', true], [risk, '风险与缺口', false]]) {
    const entry = sourceEntries.find(item => item.路径 === file.路径);
    check(entry?.角色 === role && entry?.允许定义业务规则 === mayDefine && entry?.['SHA-256'] === file['SHA-256'], `MainBasis 输入角色或版本不正确：${file.路径}`);
  }
  let moduleDirectory;
  if (config.policy.原型目录结构) {
    const prohibited=[config.policy.原型目录结构.入口,config.policy.原型目录结构.输出].map(file=>`${manifest.项目目录}/${file}`);
    check(!manifest.输入文件.some(entry=>prohibited.includes(entry.路径)), '用例阶段不得额外输入原型目录或 index.html，只从 MainBasis 承接模块归属');
    moduleDirectory=readModuleDirectory(await fs.readFile(path.join(root,formal.路径),'utf8'));
  }
  return { freshOnly, requiresCoverage: true, ...(moduleDirectory ? {moduleDirectory} : {}) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const [action, project, task, ...otherTasks] = process.argv.slice(2);
  const root = process.cwd();
  try {
    let result;
    if (action === 'start') result = await startMainBasis(root, project, task);
    else if (action === 'prepare-context') result = await prepareContext(root, project, task);
    else if (action === 'context') result = await reviewContext(root, project, task);
    else if (action === 'prepare-basis') result = await prepareBasis(root, project, task);
    else if (action === 'prepare-coverage') result = await prepareCoverage(root, project, [task, ...otherTasks]);
    else if (action === 'seal-branches') result = await sealRequirementBranches(root, project, task);
    else if (action === 'seal') result = await sealMainBasis(root, project, task);
    else if (action === 'verify') { const verified = await verifyMainBasis(root, project); result = { 状态: '版本一致', 基线SHA256: verified.基线SHA256, 文档: verified.baseline.文档 }; }
    else if (action === 'inspect') { const config = await mainBasisConfig(root, project); check(config, '项目未配置 MainBasis'); const upstream = await snapshot(root, config); result = { 上游指纹: digest(upstream), 上游: upstream }; }
    else throw new Error('用法：node scripts/mainbasis.mjs <verify|inspect|start|prepare-context|context|prepare-basis|seal|prepare-coverage|seal-branches> <项目相对目录> [新任务相对目录]');
    process.stdout.write(JSON.stringify(result, null, 2) + '\n');
  } catch (error) { process.stderr.write(error.message + '\n'); process.exitCode = 1; }
}
