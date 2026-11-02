import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';

export function assertStableDeliveryName(file) {
  if (/-\d{6}-\d{3}(?:\.xlsx)?(?:\.inspect\.ndjson|\.xlsx|\.zip|\.md)$/u.test(file)
    || /\.tmp\.xlsx/u.test(file)) throw new Error('Luma Live 交付文件必须使用固定名称，不得附加日期、递增编号或临时文件名');
}

// Only this operation's temporary directory is removed; existing deliveries survive failed checks.
export async function publishArtifact(outputPath, write, beforePublish = async () => {}, {overwrite = true} = {}) {
  await fs.mkdir(path.dirname(outputPath), {recursive:true});
  const lock = `${outputPath}.publish-lock`;
  await fs.mkdir(lock);
  let temporaryDirectory;
  try {
    temporaryDirectory = await fs.mkdtemp(path.join(path.dirname(outputPath), '.publish-'));
    const temporary = path.join(temporaryDirectory, path.basename(outputPath));
    await write(temporary);
    await beforePublish();
    if (overwrite) await fs.rename(temporary, outputPath);
    else await fs.copyFile(temporary, outputPath, fs.constants.COPYFILE_EXCL);
    // artifact-tool writes a sidecar when saving a workbook. Never leave UUID-named logs.
    try { await fs.rename(`${temporary}.inspect.ndjson`, `${outputPath}.inspect.ndjson`); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  } finally {
    if (temporaryDirectory) await fs.rm(temporaryDirectory, {recursive:true,force:true});
    await fs.rmdir(lock);
  }
}

export async function publishDeliveryFile(root, name, source) {
  if (path.basename(name) !== name || !/\.(zip|md)$/u.test(name)) throw new Error('仅接收固定名称的 ZIP 或 Markdown 说明文件');
  assertStableDeliveryName(name);
  if (name.endsWith('.zip') && !/^业务数据与准备文件-.+\.zip$/u.test(name)) throw new Error('数据包名称应为业务数据与准备文件-<范围>.zip');
  const data = await fs.readFile(source);
  const destination = path.join(root, 'outputs/Luma Live-case', name);
  await publishArtifact(destination, async temporary => {
    await fs.writeFile(temporary, data);
    if (name.endsWith('.zip')) execFileSync('python3', ['-c',
      'import sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); bad=z.testzip(); assert bad is None, "CRC error: " + str(bad)', temporary], {stdio:'pipe'});
  });
  return destination;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [name, source, ...extra] = process.argv.slice(2);
  if (!name || !source || extra.length) throw new Error('用法：node scripts/publish-delivery-artifact.mjs <固定文件名.zip或.md> <work中的已生成文件>');
  console.log(await publishDeliveryFile(path.resolve(import.meta.dirname,'..'), name, source));
}
