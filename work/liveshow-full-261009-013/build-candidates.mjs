import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { loadTestcaseLanguageRules, validateTestcaseRecords } from '../../scripts/validate-testcase-json.mjs';
import { readModuleDirectory, moduleNames } from '../../scripts/prototype-directory.mjs';

const task = path.resolve(process.argv[2] || 'work/liveshow-full-261009-013');
const discovery = JSON.parse(await fs.readFile(path.join(task, 'source-discovery-current-v3.json'), 'utf8'));
const requirement = await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md', 'utf8');
const riskDocument = await fs.readFile('liveshow-proto/MainBasis/需求待确认清单.md', 'utf8');
const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
const directory = readModuleDirectory(requirement);
const rules = await loadTestcaseLanguageRules();
const questions = [
  {端名:'管理后台',问题编号:'Q-001',需求组编号:'RQ-001',阻塞等级:'部分阻塞',功能模块:'系统配置',具体场景:'后台系统参数与审计页面范围',问题分类:'范围与入口',待决策问题:'本期是否保留系统参数、参数详情、审计记录和审计详情四个页面？若保留，请提供当前正式入口；若不保留，请确认废弃范围。',可选方案:['本期保留，并登记当前后台正式入口','本期不保留，并确认适用版本或废弃范围'],测试建议:'确认页面范围和入口后，补充对应页面及导航用例。',已知依据:['系统概要确认平台承担参数配置和审计职责；当前查看器页面树和后台导航未登记四个页面。'],影响范围:['管理后台系统参数页面','管理后台审计页面与导航'],确认后待补用例:['页面入口可达性','参数配置与审计页面功能'],负责人:'产品',期望确认时间:'本轮回归前'},
  {端名:'管理后台',问题编号:'Q-002',需求组编号:'RQ-002',阻塞等级:'部分阻塞',功能模块:'财务分成',具体场景:'已确认SKU分成规则的当前页面入口',问题分类:'范围与入口',待决策问题:'已确认的SKU分成规则配置是否仍在本期范围？若保留，请提供当前后台页面、入口及保存后的可观察结果；若移出本期，请确认适用版本。',可选方案:['本期保留，补充当前页面和入口','本期移出，确认适用版本'],测试建议:'三方比例与SKU绑定已确认规则可独立测试；配置入口相关用例待确定页面后补齐。',已知依据:['已确认创建主播、公会、平台三方比例规则；比例合计100%、单项非负、保存生效、SKU绑定数量校验。当前查看器未登记规则配置页，原页面文件不存在。'],影响范围:['管理后台商品分成配置入口'],确认后待补用例:['配置页面入口','保存及绑定结果展示'],负责人:'产品',期望确认时间:'本轮回归前'},
  {端名:'用户App',问题编号:'Q-003',需求组编号:'RQ-003',阻塞等级:'部分阻塞',功能模块:'钱包与账单',具体场景:'幸运礼物送出与开奖后的钱包流水',问题分类:'账务口径',待决策问题:'幸运礼物x1、x10、x100送出与开奖的实际钱包记账时点、用户可见流水笔数及每笔金额是什么？净消耗为负时如何记录？',可选方案:['按净消耗生成一笔记录','按送出和返奖分别生成两笔记录','确认其他记账方式并明确时点和金额'],测试建议:'确认规则后补充值、返奖、负净消耗及流水对账场景。',已知依据:['系统概要规定幸运礼物实际消耗；当前批注对结算时点和流水笔数存在冲突，现有证据不能确定采用一笔净额还是两笔分录。'],影响范围:['用户App礼物与余额明细','管理后台消费订单/报表','跨端资金一致性'],确认后待补用例:['送出与开奖记账时点','流水笔数与金额','负净消耗记录','跨端账务一致性'],负责人:'产品、财务',期望确认时间:'本轮回归前'},
  {端名:'管理后台',问题编号:'Q-003',需求组编号:'RQ-003',阻塞等级:'部分阻塞',功能模块:'订单管理',具体场景:'幸运礼物送出与开奖后的后台消费订单',问题分类:'账务口径',待决策问题:'幸运礼物x1、x10、x100送出与开奖的实际钱包记账时点、用户可见流水笔数及每笔金额是什么？净消耗为负时如何记录？',可选方案:['按净消耗生成一笔记录','按送出和返奖分别生成两笔记录','确认其他记账方式并明确时点和金额'],测试建议:'确认规则后补充订单记录与用户侧流水的一致性场景。',已知依据:['系统概要规定幸运礼物实际消耗；当前批注对结算时点和流水笔数存在冲突，现有证据不能确定采用一笔净额还是两笔分录。'],影响范围:['用户App礼物与余额明细','管理后台消费订单/报表','跨端资金一致性'],确认后待补用例:['后台订单记账时点','流水笔数与金额','负净消耗记录','跨端账务一致性'],负责人:'产品、财务',期望确认时间:'本轮回归前'},
  {端名:'公会App',问题编号:'Q-004',需求组编号:'RQ-004',阻塞等级:'不阻塞',功能模块:'主播管理',具体场景:'公会端主播详情粉丝数展示',问题分类:'统计口径',待决策问题:'公会端主播详情粉丝数是否按当前有效关注关系汇总？数据源及更新时点是什么？',可选方案:['按当前有效关注关系统计，并明确数据源和更新时间','采用其他已确认的粉丝统计口径并说明规则'],测试建议:'确认口径前不得用周期新增粉丝数替代粉丝总数。',已知依据:['当前批注将粉丝数定义为当前关注该主播的人数；同页另有待确认批注指出Mock使用周期涨粉汇总且数据来源需校正。'],影响范围:['公会App主播详情','公会App数据中心粉丝数展示'],确认后待补用例:['粉丝数统计口径','数据更新时点','详情与数据中心一致性'],负责人:'产品',期望确认时间:'本轮回归前'},
].map(item=>({端名:item.端名,问题编号:item.问题编号,需求组编号:item.需求组编号,父问题编号:'',追问触发条件:'',阻塞等级:item.阻塞等级,功能模块:item.功能模块,具体场景:item.具体场景,问题分类:item.问题分类,待决策问题:item.待决策问题,可选方案:item.可选方案,测试建议:item.测试建议,产品结论:'',结论补充:'',已知依据:item.已知依据,影响范围:item.影响范围,已有用例编号:[],确认后待补用例:item.确认后待补用例,负责人:item.负责人,期望确认时间:item.期望确认时间,确认状态:'待确认'}));
const ends = [
  ['用户App', 'user', 'USER'], ['公会App', 'guild', 'GUILD'], ['管理后台', 'admin', 'ADMIN'],
];
const allQuarantine = [];
const allCases = [];
for (const [endName, slug, prefix] of ends) {
  const modules = moduleNames(directory, endName);
  const counters = new Map();
  const cases = [];
  for (const scene of discovery.场景库.场景.filter(item => item.设计 && item.页面.some(key => discovery.页面.find(page => page.file + '::' + page.role === key)?.endName === endName))) {
    const testcase = structuredClone(scene.设计);
    const moduleName = testcase.功能模块;
    const moduleIndex = modules.indexOf(moduleName);
    if (moduleIndex < 0) {
      allQuarantine.push({端名:endName,场景标识:scene.场景标识,用例:testcase,原因:[`模块未映射：${moduleName}`]});
      continue;
    }
    const sequence = (counters.get(moduleName) || 0) + 1;
    testcase.用例编号 = `${prefix}-${String(moduleIndex + 1).padStart(2, '0')}-${String(sequence).padStart(4, '0')}`;
    testcase.序号 = 1;
    const semanticIssues=[];
    if((testcase.前置条件||[]).some(value=>/^(?:取消|解锁|解封|封禁|启用|停用|禁言|踢出|结束|通过|驳回)(?:后|完成后)?$/u.test(String(value).trim()))) {
      semanticIssues.push('前置条件把本次业务动作当成既有状态，缺少可复现的操作前状态');
    }
    if((testcase.预期结果||[]).some(value=>/^(?:按.+规则处理|保持(?:用户当前状态|原状态)(?:并给出结果反馈)?|从\s*0\s*累计，结束后固化)$/u.test(String(value).trim()))) {
      semanticIssues.push('预期结果缺少具体观察对象或可核验数据；需补充测试数据与断言后再生成');
    }
    if(semanticIssues.length) {
      allQuarantine.push({端名:endName,场景标识:scene.场景标识,用例:testcase,原因:semanticIssues});
      continue;
    }
    const check = validateTestcaseRecords({测试用例:[testcase],需求待确认:[]}, rules);
    if (check.状态 !== '通过') {
      allQuarantine.push({端名:endName,场景标识:scene.场景标识,用例:testcase,原因:check.问题});
      continue;
    }
    testcase.序号 = cases.length + 1;
    const currentPending = questions.filter(item=>item.端名===endName).map(({端名,...item})=>item);
    const batchCheck = validateTestcaseRecords({测试用例:[...cases, testcase].map((item,index)=>({...item,序号:index+1})),需求待确认:currentPending}, rules);
    if (batchCheck.状态 !== '通过') {
      allQuarantine.push({端名:endName,场景标识:scene.场景标识,用例:testcase,原因:batchCheck.问题});
      continue;
    }
    counters.set(moduleName, sequence);
    cases.push(testcase);
  }
  const pending = questions.filter(item=>item.端名===endName).map(({端名,...item})=>item);
  const candidate = {测试用例:cases,需求待确认:pending};
  const result = validateTestcaseRecords(candidate, rules);
  const record = {端名:endName,文件:`${slug}/current-testcase-candidate-v4.json`,候选用例数:cases.length,需求待确认数:pending.length,单条通过数:cases.length,
    语义重复或结果冲突数:result.问题.filter(item=>/完全重复|预期结果冲突|编号重复/u.test(item)).length,
    全集校验问题:result.问题,场景总数:discovery.统计.byEnd[endName].scenes,
    已设计场景数:discovery.统计.byEnd[endName].designed,尚未设计场景数:discovery.统计.byEnd[endName].unhandled};
  if (result.状态 !== '通过') throw new Error(`${endName}候选全集校验失败：${result.问题.slice(0, 10).join('；')}`);
  const directoryPath=path.join(task,slug);
  await fs.writeFile(path.join(directoryPath,'current-testcase-candidate-v4.json'),JSON.stringify(candidate,null,2)+'\n',{flag:'wx'});
  const belongsToEnd=scene=>scene.页面.some(key=>discovery.页面.find(page=>page.file+'::'+page.role===key)?.endName===endName);
  await fs.writeFile(path.join(directoryPath,'generation-backlog-v4.json'),JSON.stringify({场景未设计:discovery.场景库.场景.filter(scene=>!scene.设计&&belongsToEnd(scene)).map(scene=>({场景标识:scene.场景标识,规则标识:scene.规则标识,来源:scene.证据,类型:scene.场景类型,结果:scene.结果,设计处理:scene.设计处理})),设计隔离:allQuarantine.filter(item=>item.端名===endName).map(({场景标识,原因})=>({场景标识,原因})),说明:'独立需求分支核销尚未完成；本文件只反映发现器场景设计缺口和正式JSON门禁隔离，不能替代TRACE-01全文覆盖清单。'},null,2)+'\n',{flag:'wx'});
  allCases.push(record);
}
await fs.writeFile(path.join(task,'candidate-generation-report-v4.json'),JSON.stringify({说明:'全新候选，业务输入仅为当前MainBasis两份文档；不读取旧用例。已通过正式JSON结构与单条语义门禁，但尚未完成独立需求分支语义核销、完整覆盖及批次交付门禁。',MainBasis:[{路径:'liveshow-proto/MainBasis/统一需求文档.md',SHA256:discovery.来源.SHA256},{路径:'liveshow-proto/MainBasis/需求待确认清单.md',SHA256:sha256(riskDocument)}],端统计:allCases,设计但单条隔离:allQuarantine},null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({端统计:allCases.map(({端名,候选用例数,需求待确认数,场景总数,尚未设计场景数})=>({端名,候选用例数,需求待确认数,场景总数,尚未设计场景数})),单条隔离数:allQuarantine.length},null,2));
