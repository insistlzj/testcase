import fs from 'node:fs/promises';
import path from 'node:path';
import { verifyMainBasis } from '../../scripts/mainbasis.mjs';
import { readUnits, seedMainBasisCoverage, fingerprint } from '../../scripts/requirement-traceability.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const task = path.dirname(new URL(import.meta.url).pathname);
const ends = [['user','用户App'],['guild','公会App'],['admin','管理后台']];
const { config, baseline, 基线SHA256 } = await verifyMainBasis(root,'liveshow-proto');
const units = await readUnits(root,baseline.文档);
for (const unit of units) if (unit.路径 === baseline.文档[1].路径) unit.风险 = true;
const counts = {};
for (const [slug,endName] of ends) {
  const directory = path.join(task,slug);
  const unitsPath = path.join(directory,'requirement-units.json');
  const coveragePath = path.join(directory,'requirement-coverage.json');
  const savedUnits = JSON.parse(await fs.readFile(unitsPath,'utf8'));
  const oldCoverage = JSON.parse(await fs.readFile(coveragePath,'utf8'));
  if (fingerprint(savedUnits)!==fingerprint(units)) throw new Error(`${endName}来源单元与当前MainBasis不一致`);
  if (oldCoverage.来源指纹!==fingerprint(units)
      || oldCoverage.逐项.some(row=>row.状态!=='未覆盖'||row.分支.length||row.说明||row.结果基线||row.分支基线)) {
    throw new Error(`${endName}覆盖草稿已有处理记录，拒绝重建`);
  }
  const backupDir=path.join(task,'unreviewed-generation','empty-coverage-seed',slug);
  await fs.mkdir(backupDir,{recursive:true});
  const backup=path.join(backupDir,'requirement-coverage.json');
  await fs.copyFile(coveragePath,backup,fs.constants.COPYFILE_EXCL);
  const report=seedMainBasisCoverage(units,endName);
  const temporary=`${coveragePath}.tmp`;
  await fs.writeFile(temporary,JSON.stringify(report,null,2)+'\n',{flag:'wx'});
  await fs.rename(temporary,coveragePath);
  const totals={};
  for(const row of report.逐项) totals[row.状态]=(totals[row.状态]||0)+1;
  counts[endName]=totals;
}
await fs.writeFile(path.join(task,'coverage-scope-initialization.json'),JSON.stringify({
  schemaVersion:'1.0',MainBasis基线:{路径:config.baseline,SHA256:基线SHA256},来源指纹:fingerprint(units),
  说明:'保留完整逐行来源分母。结构定位内容及明确属于其他端的问题按原文证据标记不适用；其他业务内容仍为未覆盖，未生成或核销业务分支。原空白覆盖草稿保存在unreviewed-generation/empty-coverage-seed。',
  三端处理统计:counts,
},null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(counts,null,2));
