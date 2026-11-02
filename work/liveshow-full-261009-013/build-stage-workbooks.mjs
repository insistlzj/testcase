import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { Workbook, SpreadsheetFile } from '@oai/artifact-tool';

const root = path.resolve(import.meta.dirname, '../..');
const task = path.dirname(new URL(import.meta.url).pathname);
const ends = [
  { slug:'user', name:'用户App', file:'阶段性-用户App-全部模块-261009-008.xlsx' },
  { slug:'guild', name:'公会App', file:'阶段性-公会App-全部模块-261009-008.xlsx' },
  { slug:'admin', name:'管理后台', file:'阶段性-管理后台-全部模块-261009-008.xlsx' },
];
const caseHeaders = ['序号','用例编号','功能模块','功能结构','用例类型','优先级','用例描述','验证用例子项','前置条件','操作步骤','预期结果','流程编号','测试结果','测试人员','备注','说明'];
const pendingHeaders = ['问题编号','需求组编号','父问题编号','追问触发条件','阻塞等级','功能模块','具体场景','问题分类','待决策问题','可选方案','测试建议','产品结论','结论补充','已知依据','影响范围','已有用例编号','确认后待补用例','负责人','期望确认时间','确认状态'];
const backlogHeaders = ['模块 / 状态','待验证场景','当前卡点','建议处理','来源定位'];
const backlogColumnWidths = [24,52,34,38,38];
const fonts = 'Arial';
const border = { preset:'all', style:'thin', color:'#CBD5E1' };
const headerFormat = { fill:'#1F2937', font:{name:fonts,size:10,bold:true,color:'#FFFFFF'}, horizontalAlignment:'center', verticalAlignment:'center', wrapText:true, borders:{preset:'all',style:'thin',color:'#FFFFFF'} };
const list = value => Array.isArray(value) ? value.map((item,index)=>`${index+1}. ${item}`).join('\n') : String(value ?? '');
const hashFile = async file => crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex');

function reviewDisposition(messages, { scene = {}, module = '', caseId = '' } = {}) {
  const text = messages.map(item => String(item ?? '')).join('；');
  const role = String(scene.角色 || '执行人');
  const result = String(scene.结果 || scene.参数?.字段 || '本场景结果').replace(/\s+/gu, ' ').replace(/[。；;]+$/u, '');
  const condition = String(scene.条件?.条件 || scene.条件?.触发 || scene.参数?.condition || scene.参数?.trigger || '').replace(/[。；;，,]+$/u, '');
  const source = String(scene.证据?.[0]?.原文 || '');
  const hasMapping = /入口、数据及可观察结果映射/u.test(text);
  const mappingNote = `补明${role}从哪个${module || '功能'}页面进入、使用什么数据，以及在哪里核对结果。`;

  if (/重复|幂等/u.test(text) || /重复点击|重复提交|重试/u.test(scene.场景类型 || '')) {
    return { current:`“${result}”还没拆成首次操作和重复操作两种检查。`, next:`分别执行一次和重复点击/重试，核对${module || '本功能'}的记录或金额只按需求变化一次。` };
  }
  if (/冲突/u.test(text)) {
    const ids = [...new Set(text.match(/[A-Z]+-\d{2}-\d{4}/gu) || [])];
    return { current:`${ids.length ? `${ids.join('、')}与其他用例` : '现有描述'}对相同操作写了不同结果。`, next:'对照需求和原型确定哪个结果有依据；只有来源本身矛盾时才转需求待确认。' };
  }
  if (/外部状态或事件|外部执行角色|已成立的外部状态/u.test(text)) {
    let prep = condition ? `准备“${condition}”的测试数据` : '准备需求所说的状态';
    if (/购票/u.test(condition)) prep = '准备已购票且门票有效的测试账号';
    else if (/停用/u.test(condition)) prep = '准备已停用的测试账号';
    else if (/结束/u.test(condition)) prep = '准备已结束的测试场次';
    else if (/踢出/u.test(condition)) prep = '准备已被主播踢出本场的测试账号';
    const check = /主播账号/u.test(result) ? '再用公会内主播账号登录，核对账号仍可用' : `再由${role}在${module || '本端'}执行对应操作，核对“${result}”`;
    return { current:`还缺${prep}的方法，以及${module || '本端'}要检查的结果。`, next:`测试环境${prep}；${check}。` };
  }
  if (/公式|数值|计算/u.test(text) || scene.场景类型 === '计算公式') {
    if (/访问次数/u.test(result + source)) {
      return { current:'还缺成功进入、重复进入和失败行为的测试数据，以及卡片上应显示的次数。', next:'准备成功进房、重复进房、列表曝光和失败数据，按需求算出次数，再核对直播卡片。' };
    }
    if (/最终权限/u.test(result + source)) {
      return { current:'还缺各项开关/状态的测试组合，以及每种组合下的权限结果。', next:'分别准备公会、认证、平台和公会开关的满足/不满足数据，算出权限结果并注明查看位置。' };
    }
    return { current:`“${result}”还缺具体输入数据和算出的预期值。`, next:`给${result}列一组输入数据，按需求算出预期值，并写明在${module || '页面'}哪里核对。` };
  }
  if (/观察表达|观察对象及结果|结果未匹配/u.test(text)) {
    if (/自动聚焦/u.test(result)) return { current:'还没写明在哪个搜索框检查焦点。', next:'进入页面后检查光标是否落在搜索框，并注明页面位置。' };
    if (/重新取数/u.test(result)) return { current:'还没写明刷新后用什么数据确认已重新取数。', next:`刷新${module || '页面'}，用一组更新前后的数据确认显示值已重新加载。` };
    return { current:`还没写明在哪里检查“${result}”。`, next:`指出${module || '页面'}中的检查位置，并写明看到什么才算“${result}”。` };
  }
  if (/条件|测试数据|动作|参数|结构化设计/u.test(text)) {
    const missing = condition ? `条件“${condition}”下` : '';
    return { current:`${missing}“${result}”还缺具体测试对象/数据或可执行步骤。`, next:`补上测试对象和具体数据、${role}的操作步骤，并注明在${module || '页面'}哪里核对“${result}”。` };
  }
  if (/流程编号/u.test(text)) {
    return { current:'这条跨端场景还没连到对应的前后端步骤。', next:`补上同一流程编号，并分别写明${module || '当前端'}操作和另一端的结果检查。` };
  }
  if (/模块未映射/u.test(text)) {
    return { current:`还没确定“${result}”属于哪个功能页面。`, next:'根据来源页面标题确认模块归属，再补该页面的操作和检查位置。' };
  }
  if (/复合|指代|长句|拆分|多个结果/u.test(text) || /或.{0,12}等操作/u.test(source)) {
    return { current:'原文把多个操作/结果写在同一条，暂时无法逐项检查。', next:'按每个操作拆成单独场景；需求没说明的结果先保留为待确认，不自行补结论。' };
  }
  if (/重复|相同条件/u.test(text)) {
    return { current:`${caseId ? `${caseId}与其他记录` : '这条记录'}可能重复，或步骤与结果不一致。`, next:'对照来源和步骤确认是否同一场景；相同就只保留一条，不同就分别写清差异。' };
  }
  if (/缺少具体观察对象|可核验数据|断言/u.test(text)) {
    return { current:`“${result}”还没有可核对的数据或页面位置。`, next:`补一组测试数据、预期结果，并写明在${module || '页面'}哪里核对。` };
  }
  if (/视觉|颜色|字体|像素/u.test(text)) {
    return { current:'这条只检查视觉样式，不属于当前功能用例范围。', next:'移除视觉断言；只有本次明确要求视觉测试时再单独纳入。' };
  }
  if (hasMapping) return { current:`还没写明${role}从哪个${module || '功能'}页面进入、使用什么数据、在哪里检查“${result}”。`, next:mappingNote };
  return { current:`“${result}”还缺能直接照做的步骤或检查位置。`, next:`按来源补上具体操作和${module || '页面'}中的检查位置；需求未定义的结果不要自行补充。` };
}

function readableScene(scene, sourceText = '') {
  const formula = scene?.参数?.表达式;
  if (scene?.场景类型 === '计算公式' && formula) {
    const expression = String(formula)
      .replace(/非运营账号本场成功进入直播间的访问事件总数/gu, '非运营账号在本场成功进入直播间的次数')
      .replace(/\s*\/\s*/gu, '除以')
      .replace(/；/gu, '，')
      .replace(/分母为\s*0\s*时记\s*0/gu, '分母为0时记0');
    return `${scene.参数.字段 || scene.业务对象}按${expression}统计。`;
  }
  let result = String(scene?.结果 || scene?.参数?.effect || formula || '结果待整理')
    .replace(/\s*=\s*/gu, '为')
    .replace(/\s*\/\s*/gu, '除以')
    .replace(/分母为\s*0\s*时记\s*0/gu, '分母为0时记0');
  if (result === '失效' && /门票/u.test(sourceText)) result = '门票失效';
  const trigger = String(scene?.条件?.触发 || scene?.参数?.trigger || '').trim().replace(/[。；;，,]+$/u, '');
  if (trigger) return `${trigger.replace(/后$/u, '')}后，${result}。`;
  const condition = String(scene?.条件?.条件 || scene?.参数?.condition || '').trim().replace(/[。；;，,]+$/u, '');
  if (condition) {
    const sourceLabel = String(sourceText).split('|').map(value=>value.trim()).filter(Boolean)[0];
    const subject = sourceLabel || scene?.参数?.字段 || scene?.业务对象 || '结果';
    return `${subject}在${condition.replace(/\s+/gu,'')}时，${result.replace(/^记\s*/u,'记为')}。`;
  }
  const subject = String(scene?.参数?.字段 || scene?.业务对象 || '').trim();
  return `${subject ? `${subject}：` : ''}${result}。`;
}

assert.equal(readableScene({条件:{触发:'门票房购票'},结果:'本场可重复进入'}),'门票房购票后，本场可重复进入。');
assert.equal(readableScene({条件:{触发:'公会长账号被停用'},结果:'不可登录'}),'公会长账号被停用后，不可登录。');
assert.equal(readableScene({场景类型:'计算公式',参数:{字段:'访问次数',表达式:'成功进入次数'}}),'访问次数按成功进入次数统计。');
assert.equal(readableScene({条件:{触发:'直播结束'},结果:'失效'},'门票房购票后失效'),'直播结束后，门票失效。');
assert.equal(readableScene({条件:{条件:'分母为 0 '},结果:'记 0'},'| 新用户 ARPU | 分母为 0 时记 0 |'),'新用户 ARPU在分母为0时，记为0。');

if (reviewDisposition(['结果未匹配自动观察表达'], {scene:{结果:'自动聚焦搜索框'}}).next !== '进入页面后检查光标是否落在搜索框，并注明页面位置。') {
  throw new Error('观察类待办翻译检查失败');
}
if (!reviewDisposition(['外部状态或事件'], {scene:{角色:'用户',条件:{触发:'直播结束'},结果:'门票失效'},module:'直播间'}).next.includes('已结束')) {
  throw new Error('外部状态待办翻译检查失败');
}
assert.match(reviewDisposition(['公式尚未拆分'], {scene:{场景类型:'计算公式',结果:'访问次数'},module:'直播卡片'}).next,/成功进房/u);
assert.match(reviewDisposition(['预期结果缺少具体观察对象'], {scene:{结果:'不可登录'},module:'登录'}).current,/不可登录/u);

function setTable(sheet, headers, rows, widths, tableName) {
  const lastRow = Math.max(2, rows.length + 1);
  const endCol = String.fromCharCode(64 + headers.length);
  sheet.getRange(`A1:${endCol}${rows.length+1}`).values = [headers,...rows];
  const used = sheet.getRange(`A1:${endCol}${lastRow}`);
  used.format = { font:{name:fonts,size:10,color:'#111827'}, verticalAlignment:'center', wrapText:true, borders:border };
  sheet.getRange(`A1:${endCol}1`).format = headerFormat;
  sheet.getRange(`A2:${endCol}${lastRow}`).format.horizontalAlignment='left';
  sheet.getRange(`A1:${endCol}${rows.length+1}`).format.borders=border;
  sheet.getRange(`A1:${endCol}1`).format.rowHeight=34;
  widths.forEach((width,index)=>sheet.getRange(`${String.fromCharCode(65+index)}1:${String.fromCharCode(65+index)}${lastRow}`).format.columnWidth=width);
  sheet.getRange(`2:${lastRow}`).format.rowHeight=36;
  const table=sheet.tables.add(`A1:${endCol}${lastRow}`,true,tableName);
  table.style='TableStyleMedium2'; table.showHeaders=true; table.showFilterButton=true; table.showBandedRows=true;
  sheet.freezePanes.freezeRows(1); sheet.showGridLines=false;
}

for (const end of ends) {
  const directory=path.join(task,end.slug);
  const candidate=JSON.parse(await fs.readFile(path.join(directory,'current-testcase-candidate-v4.json'),'utf8'));
  const backlog=JSON.parse(await fs.readFile(path.join(directory,'generation-backlog-v4.json'),'utf8'));
  const discovery=JSON.parse(await fs.readFile(path.join(task,'source-discovery-current-v3.json'),'utf8'));
  const pageByKey=new Map(discovery.页面.map(page=>[`${page.file}::${page.role}`,page]));
  const scenes=new Map(discovery.场景库.场景.map(scene=>[scene.场景标识,scene]));
  const taskReport=JSON.parse(await fs.readFile(path.join(task,'candidate-generation-report-v4.json'),'utf8'));
  const stat=taskReport.端统计.find(item=>item.端名===end.name);
  const cases=candidate.测试用例.map(item=>caseHeaders.map(header=>{
    if(header==='说明')return '阶段性候选；MainBasis全文分支核销未完成，未动态验证。';
    return Array.isArray(item[header])?list(item[header]):item[header]??'';
  }));
  const pending=candidate.需求待确认.map(item=>pendingHeaders.map(header=>Array.isArray(item[header])?list(item[header]):item[header]??''));
  const backlogRows=[];
  for(const scene of backlog.场景未设计) {
    const sourceScene=scenes.get(scene.场景标识)||scene;
    const page=pageByKey.get(scene.来源?.[0]?.页面||'')||pageByKey.get(scene.页面?.[0]||'');
    const source=scene.来源?.[0];
    const handling=(scene.设计处理||[]).flatMap(item=>[item.原因,...(item.尚缺内容||[])]).filter(item=>item&&item!=='设计待补全');
    const disposition=reviewDisposition(handling,{scene:sourceScene,module:page?.module||'',caseId:scene.场景标识});
    backlogRows.push([`${page?.module||'归属待复核'}\n待补设计`,readableScene(sourceScene,source?.原文),disposition.current,disposition.next,`${source?.位置||''}\n${scene.场景标识} / ${(scene.规则标识||[]).join('、')}`]);
  }
  for(const item of backlog.设计隔离) {
    const scene=scenes.get(item.场景标识);
    const page=scene?.页面?.map(key=>pageByKey.get(key)).find(Boolean);
    const source=scene?.证据?.[0];
    const disposition=reviewDisposition(item.原因||[],{scene,module:item.用例?.功能模块||page?.module||'',caseId:item.用例?.用例编号||item.场景标识});
    backlogRows.push([`${item.用例?.功能模块||page?.module||'归属待复核'}\n单条隔离`,scene?readableScene(scene,source?.原文):'按来源定位回查待验证场景。',disposition.current,disposition.next,`${source?.位置||''}\n${scene?.场景标识||item.场景标识} / ${(scene?.规则标识||[]).join('、')}`]);
  }
  const workbook=Workbook.create();
  const overview=workbook.worksheets.add('产品决策概览');
  overview.getRange('A1').values=[[`${end.name}三端测试用例 - 阶段性`]];
  overview.getRange('A2').values=[['仅从当前 MainBasis 两份文件生成；历史用例未读取。分支核销未完成，本文件不是完整交付。']];
  overview.getRange('A4:B10').values=[['检查项','结果'],['正式用例候选',candidate.测试用例.length],['需求待确认',candidate.需求待确认.length],['未设计场景',backlog.场景未设计.length],['单条隔离',backlog.设计隔离.length],['JSON校验','通过（0问题）'],['MainBasis统一需求SHA-256',taskReport.MainBasis[0].SHA256]];
  overview.getRange('D4:E8').values=[['交付状态','阶段性'],['全文分支核销','未完成'],['未执行覆盖',`${discovery.统计.byEnd[end.name].unhandled} 个场景未设计，${backlog.设计隔离.length} 条隔离`],['待确认处理','仅列当前证据缺口，不编造预期'],['MainBasis风险清单SHA-256',taskReport.MainBasis[1].SHA256]];
  overview.getRange('A1:H10').format={font:{name:fonts,size:10,color:'#111827'},verticalAlignment:'center',wrapText:true};
  overview.getRange('A1').format={font:{name:fonts,size:15,bold:true,color:'#111827'},verticalAlignment:'center'};
  overview.getRange('A2').format={font:{name:fonts,size:10,bold:true,color:'#B45309'},verticalAlignment:'center'};
  overview.getRange('A4:B4').format=headerFormat;
  overview.getRange('D4:E4').format=headerFormat;
  overview.getRange('A4:B10').format.borders=border;
  overview.getRange('D4:E8').format.borders=border;
  for(const [range,width] of [['A1:A10',28],['B1:B10',42],['C1:C10',4],['D1:D10',28],['E1:E10',54],['F1:F10',4],['G1:G10',4],['H1:H10',4]])overview.getRange(range).format.columnWidth=width;
  overview.getRange('1:1').format.rowHeight=30; overview.getRange('2:2').format.rowHeight=42;
  overview.freezePanes.freezeRows(3); overview.showGridLines=false;
  const caseSheet=workbook.worksheets.add('功能测试用例');
  setTable(caseSheet,caseHeaders,cases,[7,14,14,25,12,8,32,21,36,38,42,18,10,12,45,38],'CasesTable');
  caseSheet.getRange(`E2:E${Math.max(2,cases.length+1)}`).dataValidation={rule:{type:'list',values:['功能需求','业务流程','逻辑校验','异常用例']}};
  caseSheet.getRange(`F2:F${Math.max(2,cases.length+1)}`).dataValidation={rule:{type:'list',values:['P0','P1','P2','P3','P4']}};
  caseSheet.getRange(`M2:M${Math.max(2,cases.length+1)}`).dataValidation={rule:{type:'list',values:['未测','通过','不通过','阻塞','不适用']}};
  const pendingSheet=workbook.worksheets.add('需求待确认');
  setTable(pendingSheet,pendingHeaders,pending,[12,13,13,20,12,14,30,22,44,48,38,14,24,42,36,20,34,15,21,14],'PendingTable');
  const backlogSheet=workbook.worksheets.add('生成待复核');
  setTable(backlogSheet,backlogHeaders,backlogRows,backlogColumnWidths,'BacklogTable');
  backlogRows.forEach((row,index)=>{
    const lines=Math.max(...row.map((value,column)=>String(value).split('\n').reduce((total,line)=>total+Math.max(1,Math.ceil([...line].reduce((units,char)=>units+(/[\x00-\x7F]/u.test(char)?1:2),0)/(backlogColumnWidths[column]*0.92))),0)));
    backlogSheet.getRange(`${index+2}:${index+2}`).format.rowHeight=Math.min(240,Math.max(48,10+13*lines));
  });
  const output=path.join(root,'outputs','Luma Live-case',end.file);
  await fs.mkdir(path.dirname(output),{recursive:true});
  const temporary=path.join(task,`${end.slug}-stage.xlsx`);
  let outputExists=true;
  try { await fs.lstat(output); } catch(error) { if(error.code==='ENOENT') outputExists=false; else throw error; }
  const expectedHashes = {
    [ends[0].file]:'e80fad0c9073efe70029356dde51e6baff812c4c5eead78bd0b18e53cfd27edd',
    [ends[1].file]:'16c3504fcc76963085826302d6b382dc99c11fa2992c22ef1427e187eb152ab4',
    [ends[2].file]:'931df82bdac9e04177ba03f4a0aa76c1beacd5e9fcf75ca8c84714449eba690f',
  };
  await workbook.recalculate();
  const artifact=await SpreadsheetFile.exportXlsx(workbook);
  await artifact.save(temporary);
  if(outputExists) {
    if(await hashFile(output)!==expectedHashes[end.file]) throw new Error(`${end.name} 现有 -008 文件已变化，拒绝覆盖`);
    await fs.rename(temporary,output);
  } else {
    await fs.copyFile(temporary,output,fs.constants.COPYFILE_EXCL);
    await fs.rm(temporary,{force:true});
  }
  const reopened=await SpreadsheetFile.importXlsx(await fs.readFile(output));
  const actual=reopened.worksheets.getItem('功能测试用例').getRange(`A1:P${cases.length+1}`).values;
  const normalize=matrix=>matrix.map(row=>row.map(value=>value??''));
  if(JSON.stringify(normalize(actual))!==JSON.stringify(normalize([caseHeaders,...cases])))throw new Error(`${end.name} Excel 与 JSON 内容不一致`);
  const actualPending=reopened.worksheets.getItem('需求待确认').getRange(`A1:T${pending.length+1}`).values;
  if(JSON.stringify(normalize(actualPending))!==JSON.stringify(normalize([pendingHeaders,...pending])))throw new Error(`${end.name} 需求待确认页与 JSON 不一致`);
  const actualBacklog=reopened.worksheets.getItem('生成待复核').getRange(`A1:E${backlogRows.length+1}`).values;
  if(JSON.stringify(normalize(actualBacklog))!==JSON.stringify(normalize([backlogHeaders,...backlogRows])))throw new Error(`${end.name} 生成待复核页与任务清单不一致`);
  if(backlogRows.some(row=>/观察词未命中|结果未匹配自动观察表达|设计待补全/u.test(row[2])))throw new Error(`${end.name} 生成待复核页仍暴露内部判定词`);
  const errors=await reopened.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:300},summary:'stage workbook formula error scan'});
  if(/"count"\s*:\s*[1-9]/u.test(errors.ndjson))throw new Error(`${end.name} Excel 出现公式错误`);
  const image=await reopened.render({sheetName:'产品决策概览',range:'A1:E10',scale:1,format:'png'});
  await fs.writeFile(path.join(task,`${end.slug}-overview-008.png`),new Uint8Array(await image.arrayBuffer()));
  const caseImage=await reopened.render({sheetName:'功能测试用例',range:'A1:P4',scale:1,format:'png'});
  await fs.writeFile(path.join(task,`${end.slug}-cases-008.png`),new Uint8Array(await caseImage.arrayBuffer()));
  const backlogImage=await reopened.render({sheetName:'生成待复核',range:'A1:E5',scale:1,format:'png'});
  await fs.writeFile(path.join(task,`${end.slug}-backlog-008.png`),new Uint8Array(await backlogImage.arrayBuffer()));
  console.log(JSON.stringify({端:end.name,输出:path.relative(root,output),用例:candidate.测试用例.length,待确认:candidate.需求待确认.length,待复核:backlogRows.length,SHA256:await hashFile(output)}));
}
