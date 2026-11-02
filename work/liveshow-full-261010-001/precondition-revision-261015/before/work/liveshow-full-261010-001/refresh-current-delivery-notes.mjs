import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',out='outputs/Luma Live-case',archive='archive/Luma-Live/20261013-previous-delivery-notes',version=process.argv[2]||'050',deliveryDate=process.argv[3]||'261013';
const read=async p=>JSON.parse(await fs.readFile(p)),batch=await read(family+'/batch.json'),ends=[['user','用户App'],['guild','公会App'],['admin','管理后台']],data=[];
for(const [slug,name]of ends){
 const task=`${family}/${slug}`,cases=await read(`${task}/final-testcases.json`),verification=await read(`${task}/delivery-verification.json`),file=version==='final'?batch.端任务.find(e=>e.端名===name).工作簿.split('/').at(-1):`阶段性-${name}-全部模块-${deliveryDate}-${version}.xlsx`;
 assert.equal(verification.状态,'通过');assert.equal(fingerprint(await fs.readFile(`${out}/${file}`)),verification.工作簿SHA256);assert.equal(fingerprint(await fs.readFile(`${task}/candidate-testcases.json`)),verification.候选SHA256);
 data.push({slug,name,cases:cases.测试用例,questions:cases.需求待确认||[],file,library:await read(`${task}/test-scenario-library.json`)});
}
await fs.mkdir(archive,{recursive:true});const archiveLog=[];
for(const file of ['本轮交付说明.md','三端流程索引.md','测试准备说明.md']){
 const from=`${out}/${file}`,to=`${archive}/${file}`;
 try{await fs.access(to);}catch{const bytes=await fs.readFile(from);await fs.writeFile(to,bytes);assert.equal(fingerprint(await fs.readFile(to)),fingerprint(bytes));archiveLog.push({原路径:from,归档路径:to,SHA256:fingerprint(bytes),时间:new Date().toISOString()});}
}
if(archiveLog.length)await fs.writeFile(`${archive}/archive-manifest.json`,JSON.stringify({说明:'移出固定交付目录中的历史说明与过期编号，恢复时放入独立目录；不参与业务规则生成',归档:archiveLog},null,2)+'\n');
const questionIds=new Set(data.flatMap(d=>d.questions.map(q=>q.问题编号)));
const notes=['# Luma Live 当前交付说明','','本轮重新生成，范围为三端全部模块。用户已确认按当前已设计用例定稿、保留未覆盖清单并结束本轮；当前文件为这一范围的最终版，未声明全部需求完整覆盖。旧工作簿及过期说明已清理或归档，历史用例没有作为本轮业务输入。','','| 端 | 文件 | 功能测试用例 | 本端待确认 |','| --- | --- | ---: | ---: |',...data.map(d=>`| ${d.name} | [${d.file}](${d.file}) | ${d.cases.length} | ${d.questions.length} |`),'',`跨端待确认按问题编号去重，共 ${questionIds.size} 个。每个工作簿包含产品决策概览、功能测试用例、需求待确认、候选与待拆分、覆盖定位、跨端流程六个工作表；正式用例子集全部标记“未测”（未执行）。`,'','本轮业务输入仅为当前 MainBasis《统一需求文档.md》和《需求待确认清单.md》。已完成当前导出的 JSON 与 Excel 全表回读一致性、候选视图一致性、文件哈希及公式错误检查；这些检查不证明线上功能正确，也不代表需求全部覆盖。','','全文未覆盖分支、待拆分条款和待补状态转换保留于各工作簿“候选与待拆分”及本轮覆盖清单，不混入正式用例或业务待确认。当前正式交付按用户确认的“允许部分交付”范围校验。当前受控批次为 `work/liveshow-full-261010-001/batch.json`。','','阅读修订：冻结首行和前四列，默认收起流程编号、备注及说明，原用例描述保留于备注；首页可跳转模块和覆盖条款，跨端流程内可跳转关联用例。跨端跳转需三份工作簿保存在同一目录。此修订未增加覆盖范围。联调定位见[三端流程索引](三端流程索引.md)，执行准备见[测试准备说明](测试准备说明.md)。'];
await fs.writeFile(`${out}/本轮交付说明.md`,notes.join('\n')+'\n');
const states=await read(`${family}/reviewed-state-transitions.json`),lines=['# 当前三端状态转换与用例索引','','以下编号来自本轮已导出的用例，不沿用历史编号。索引用于定位独立场景，不表示所有路径已覆盖或整条流程已验证；不同前置状态、分支和样本不能串成同一次执行。',''];
for(const t of states.状态转换){
 const expected=[...new Set([t.操作端,...t.观察端])];if(expected.length<2)continue;
 lines.push(`## ${t.共同业务对象}：${t.触发动作}`,'',`转换标识：${t.状态转换标识}。${t.来源状态} → ${t.目标状态}；执行角色：${t.执行角色}；操作端：${t.操作端}。`,'','| 端 | 本轮用例编号 | 单条观察目标 |','| --- | --- | --- |');
 for(const endName of expected){const d=data.find(d=>d.name===endName);if(!d){lines.push('| '+endName+' | 关联证据端 | 不作为本轮三端正式用例入口 |');continue;}const rules=new Set(d.library.场景.filter(s=>s.状态转换标识===t.状态转换标识).map(s=>s.正式规则标识)),cases=d.cases.filter(c=>c.备注.some(n=>n.startsWith('规则：')&&rules.has(n.slice(3))));if(!cases.length)lines.push(`| ${endName} | 本版未覆盖本端投影 | 保留未覆盖清单 |`);else for(const c of cases)lines.push(`| ${endName} | ${c.用例编号} | ${c.验证用例子项.replaceAll('|',' / ')} |`);}
 lines.push('');
}
await fs.writeFile(`${out}/三端流程索引.md`,lines.join('\n')+'\n');
const preparation=['# 当前用例执行准备','','全部用例尚未执行。先按具体用例准备角色、对象 ID、状态、金额和时间，再执行该条步骤；本说明不新增业务规则。','','- 使用独立测试环境与测试账号；同一昵称不能代替用户 ID、主播 ID、公会 ID、场次 ID、申请 ID 或订单 ID。','- 每条金额用例单独准备指定余额与流水，排除其他收支；真实金币与运营虚拟金币分开。','- 日期场景采用用例指定的统一业务时钟与时区。样本日期是测试数据，不把本机时区或未确认的周期定义当作业务要求。','- 图片和文本使用用例前置条件登记的本轮实际素材。图片素材只用于可解码、类型、预览与附件场景，不能证明认证材料通过真实审核。','- 外部配合按用例登记的角色、端、动作与时点执行；本条执行角色只操作自己的端。故障注入、回调和开奖结果必须按具体用例准备可控测试服务。','- 涉及随机开奖结果时使用本条明确指定的确定性测试样本，不能以反复随机抽取代替预期结果验证。','- 表格“测试结果”默认为“未测”；只在实际执行后填写结果与测试人员，失败时记录实际结果、对象 ID 和证据位置。','','素材目录：',...data.map(d=>'- `'+family+'/'+d.slug+'/test-fixtures/`'),'','需求待确认与候选项不属于已确认正式预期。本版已按用户确认范围定稿，未覆盖项保留；工作簿及流程索引不证明全部需求完整覆盖。'];
await fs.writeFile(`${out}/测试准备说明.md`,preparation.join('\n')+'\n');
console.log(JSON.stringify({更新说明:3,历史说明归档:archiveLog.length,导出版本:version,独立问题:questionIds.size}));
