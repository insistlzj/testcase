import assert from 'node:assert/strict';
import {selectPreparation,recordPreparationReview,preparationPlanFromCase} from './execution-preparation.mjs';
import test from 'node:test';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { extractSourceRules, discoverScenarios, hash, verifyCoverageClaims, bindScenarioElements, verifyCaseContract, coverageReviews, parseRule, splitClauses, effectParts } from './evidence-discovery.mjs';
import { designScenario, sourceContract, checkScenarioCase, mapCoverage } from './scenario-design.mjs';
import { collectLiveEvidence } from './liveshow-evidence.mjs';
import { discoverScopeScenarios, designScopeScenario } from './scope-scenario-design.mjs';
import { spawnSync } from 'node:child_process';
import { validateDiscovery } from './validate-discovery.mjs';
import {validateGenerationInput} from './validate-generation-input.mjs';

const pages = { 'rank.html': { name: '贡献榜', object: '本场贡献榜', role: '观众', steps: ['打开本场贡献榜'], preconditions: ['观众已登录'] },
  'invite.html': { name: '连麦邀请', object: '连麦邀请', role: '主播', steps: ['打开待处理邀请列表'], preconditions: ['主播正在直播'] },
  'fan.html': { name: '粉丝团', object: '粉丝团关系', role: '观众', steps: ['打开粉丝团'], preconditions: ['观众已加入粉丝团'] } };

test('真实批注中的路径箭头、实时与时区不是条件或状态转换；首动作不污染后文', () => {
  const rows = [
    '对应后台「登录 App → 连续登录天数」，按「连续第 n 天」配置金币奖励；连续天数以手动签到成功为准',
    '按平台业务时区计算：当日从当天 00:00 开始',
    '当前场次实时在线非运营账号用户数',
    '点击开启 -> 显示授权弹窗。当前奖励按后台配置',
  ];
  const doc={path:'project/MainBasis/需求.md',sha256:hash(rows),kind:'requirement',entries:rows.map((text,i)=>({page:'rank.html',section:'业务',text,semanticText:text,position:`第${i+1}行`}))};
  const catalog=extractSourceRules([doc],pages);
  const states=catalog.规则.filter(rule=>rule.模型.类型==='状态转换');
  assert.deepEqual(states.map(rule=>rule.条款),['点击开启 -> 显示授权弹窗']);
  assert.equal(catalog.规则.some(rule=>rule.模型.类型==='条件结果'),false);
  assert.deepEqual(splitClauses('提示「A；B。」；保留记录'),['提示「A；B。」','保留记录']);
  assert.equal(parseRule({条款:'点击申请 -> 打开确认窗 -> 生成申请',上下文:'',字段:''}).类型,'条款待建模');
});

test('因果箭头与后字句提取相同状态结果，引用提示中的箭头保持原样', () => {
  const rule=text=>({条款:text,上下文:text,字段:'申请状态',角色:'公会长',业务对象:'入会申请',页面:['review.html']});
  const models=['点击审核通过 -> 申请进入待平台审核','点击审核通过 → 申请进入待平台审核','点击审核通过后申请进入待平台审核'].map(value=>parseRule(rule(value)));
  assert.deepEqual(models[0],models[1]);assert.deepEqual(models[1],models[2]);
  const quoted=parseRule(rule('点击帮助 → 提示“按 A→B 操作”'));
  assert.deepEqual(quoted.结果,['提示“按 A→B 操作”']);
  assert.notEqual(parseRule(rule('展示头像、名称、最后一条消息和未读数')).类型,'状态转换');
  assert.notEqual(parseRule(rule('其余会话按最后消息时间倒序')).类型,'状态转换');
  assert.deepEqual(effectParts('弹窗提示“直播间存在违规，请及时调整”，关闭后继续直播'),
    ['弹窗提示“直播间存在违规，请及时调整”','关闭后继续直播']);
  assert.notEqual(parseRule(rule('封禁账号立即下线并禁止登录')).类型,'状态转换');
  assert.deepEqual(parseRule(rule('点击封禁 -> 账号立即下线')).结果,['账号立即下线']);
  const relation=parseRule(rule('A 拉黑 B 后生成 A→B 的拉黑记录'));
  assert.deepEqual(relation.触发,['A 拉黑 B ']);
  assert.deepEqual(relation.结果,['生成 A→B 的拉黑记录']);
  assert.deepEqual(parseRule(rule('直播中→已结束')).结果,['已结束']);
});

test('独立逗号因果不与前句触发条件交叉组合', () => {
  const rule = { 条款: '直播结束或被主播踢出后失效，购票写入消费明细', 上下文: '门票房购票后本场可重复进入；直播结束或被主播踢出后失效，购票写入消费明细', 字段: '', 角色: '用户', 业务对象: '门票', 页面: ['live-plaza.html'] };
  const model = parseRule(rule);
  assert.deepEqual(model.结果, ['失效']);
  assert.deepEqual(model.独立因果, [{触发:'购票',结果:'购票写入消费明细'}]);
  const catalog = {规则:[{...rule,规则标识:'BR-TICKET',模型:model,来源:[]}]};
  const scenarios = discoverScenarios(catalog, {}).场景;
  assert.deepEqual(scenarios.map(scene=>[scene.条件.触发,scene.结果]), [
    ['直播结束','失效'], ['被主播踢出','失效'], ['购票','购票写入消费明细'],
  ]);
});

test('操作对象中的展示位和句首不展示不被误拆成条件展示', () => {
  const rule = text => ({ 条款: text, 上下文: text, 字段: '搜索历史', 角色: '用户', 业务对象: '搜索', 页面: ['search.html'] });
  assert.equal(parseRule(rule('平台管理员查询客户端展示位及投放计划')).类型, '操作入口');
  assert.equal(parseRule(rule('不展示热门搜索词')).类型, '字段展示');
  assert.equal(parseRule(rule('停用公会不展示、不可选择')).类型, '条件展示');
});

test('共享点击动词的入口列表不会误变成搜索消息等新动作', () => {
  const rule = { 条款: '游客点击直播间、搜索、消息、我的或其他账号动作 -> 跳转登录页', 上下文: '', 字段: '', 角色: '用户', 业务对象: '首页' };
  assert.deepEqual(parseRule(rule).触发,
    ['游客点击直播间', '游客点击搜索', '游客点击消息', '游客点击我的', '游客点击其他账号动作']);
});
function discover(rows) {
  const document = { path: 'project/annotations.js', sha256: hash(rows), priority: 2, entries: rows.map(([page, text], i) => ({ page, text, section: '业务', position: `row ${i}` })) };
  const rules = extractSourceRules([document], pages);
  const scenarios = discoverScenarios(rules, pages);
  const byId = new Map(rules.规则.map(r => [r.规则标识, r]));
  scenarios.场景.forEach(s => designScenario(s, pages, byId));
  return { rules, scenarios: scenarios.场景 };
}

test('源规则改变名额和排序键，场景自动改变；不读取任何用例', () => {
  const rows = [['rank.html', '依次按本场贡献值、粉丝等级、财富等级从高到低排序，仍相同时按用户 ID 数字部分从小到大排序'],
    ['rank.html', '第 9 名与第 10 名贡献值相同时，继续按后续条件确定顺序']];
  const before = discover(rows), after = discover([rows[0], ['rank.html', rows[1][1].replace('9 名与第 10', '19 名与第 20')]]);
  assert.equal(before.scenarios.filter(s => s.场景类型 === '排序优先级').length, 4);
  assert.equal(before.scenarios.find(s => s.场景类型 === '排名截断同分').参数.limit, 9);
  assert.equal(after.scenarios.find(s => s.场景类型 === '排名截断同分').参数.limit, 19);
  assert.notEqual(hash(before.scenarios), hash(after.scenarios));
});

test('从因果原文提取邀请失效、重复事件及清理结果，无固定场景清单', () => {
  const found = discover([
    ['invite.html', '任一方结束直播、变更为受限房型或进入连麦 -> 不再满足的邀请失效'],
    ['invite.html', '新增邀请更新当前提示，不重复叠加'],
    ['fan.html', '主动退出、被主播移出或账号拉黑 -> 团籍和群籍同时解除，粉丝等级与亲密度清零'],
  ]);
  assert.equal(found.scenarios.filter(s => s.场景类型 === '状态转换' && s.业务对象 === '连麦邀请').length, 3);
  assert.ok(found.scenarios.some(s => s.场景类型 === '重复事件'));
  assert.ok(found.scenarios.some(s => s.参数.trigger === '主动退出' && s.结果 === '亲密度清零'));
  const changed = discover([['fan.html', '主动退出 -> 积分和余额清零']]);
  assert.deepEqual(changed.scenarios.map(s => s.结果), ['积分清零', '余额清零']);
});

test('门禁拒绝仅有场景编号、缺失断言、错误条件和无依据的不适用', () => {
  const { scenarios: all } = discover([['fan.html', '主动退出 -> 粉丝等级与亲密度清零'], ['fan.html','重新加入从 0 开始，不恢复历史等级和亲密度']]);
  const scenarios=all.filter(s=>s.设计);
  const cases = scenarios.map((s, i) => ({...s.设计, 序号: i + 1, 用例编号: `LIVE-${i + 1}`}));
  const claims = mapCoverage(scenarios, cases);
  assert.deepEqual(verifyCoverageClaims(scenarios, cases, claims), []);
  const bad = structuredClone(cases); bad[1].预期结果 = ['粉丝等级显示0'];
  const forged = structuredClone(claims); forged[1].用例SHA256 = hash(bad[1]);
  assert.ok(verifyCoverageClaims(scenarios, bad, forged).some(x => x.includes('预期结果缺少')));
  forged[0].状态 = '不适用';
  assert.ok(verifyCoverageClaims(scenarios, cases, forged).some(x => x.includes('不适用没有直接依据')));
});

test('未理解的原文保留为待建模，不能因关键词未命中自动不适用', () => {
  const result = discover([['fan.html', '关系结算采用新版本口径']]);
  assert.equal(result.rules.规则[0].模型.类型, '条款待建模');
  assert.equal(result.scenarios.length,0);
  assert.equal(result.rules.规则[0].建模状态,'生成待复核');
});

test('不同输入范围自动产生边界值；不借用固定4-12提示',()=>{
  const result=discover([['fan.html','| 密码 | 必填，必须为 6-8 个数字。 |']]);
  assert.deepEqual(result.scenarios.filter(s=>s.场景类型==='输入范围').map(s=>s.参数.value),[5,6,8,9]);
  assert.ok(result.scenarios.some(s=>s.场景类型==='必填输入'));
});

test('MainBasis表格展示行按规则单元格解析，不把Markdown竖线带入正式用例',()=>{
  const text='| 观众人次 | 展示所选月份的观看统计值。 |';
  const source={path:'liveshow-proto/MainBasis/统一需求文档.md',sha256:hash(text),priority:1,kind:'requirement',entries:[{
    page:'fan.html',section:'字段',text,semanticText:text,position:'MainBasis 统一需求文档.md:7131',
  }]};
  const rules=extractSourceRules([source],pages);
  assert.equal(rules.规则[0].字段,'观众人次');
  assert.equal(rules.规则[0].条款,'展示所选月份的观看统计值');
  assert.equal(rules.规则[0].模型.类型,'字段展示');
  for(const item of rules.规则)for(const evidence of item.来源)evidence.证据类型='MainBasis当前批注';
  const library=discoverScopeScenarios(rules,pages),scene=library.场景.find(item=>item.场景类型==='字段存在');
  const testcase=designScopeScenario(scene,pages);
  assert.ok(testcase);
  assert.equal(testcase.预期结果[0],'展示所选月份的观看统计值');
  assert.equal(/\|/u.test(JSON.stringify(testcase)),false);
});

test('密码字段的长度、字符种类和登录结果生成可执行边界场景',()=>{
  const entries=[
    {page:'guild-login.html',section:'字段',text:'| 公会账号 | 必填；使用平台创建的公会长账号。 |',position:'row 1'},
    {page:'guild-login.html',section:'字段',text:'| 密码 | 必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种；错误时统一提示账号或密码错误。 |',position:'row 2'},
    {page:'guild-login.html',section:'交互规则',text:'登录校验通过 -> 进入「选择公会」；账号或密码错误 -> 停留当前页并提示“账号或密码错误”。',position:'row 3'},
  ].map(entry=>({...entry,semanticText:entry.text}));
  const document={path:'liveshow-proto/MainBasis/统一需求文档.md',sha256:hash(entries),priority:1,kind:'requirement',entries};
  const localPages={'guild-login.html':{name:'公会登录',object:'公会账号',role:'公会长',file:'guild-login.html',steps:[],preconditions:[]}};
  const rules=extractSourceRules([document],localPages);
  for(const rule of rules.规则)for(const evidence of rule.来源)evidence.证据类型='MainBasis当前批注';
  const password=rules.规则.find(rule=>rule.模型?.类型==='密码格式约束');
  assert.equal(password.模型.最小长度,8);assert.equal(password.模型.最大长度,20);assert.equal(password.模型.最少类型,2);
  const library=discoverScopeScenarios(rules,localPages),scenes=library.场景.filter(scene=>scene.场景类型==='密码规则测试');
  assert.equal(scenes.length,6);
  assert.equal(library.场景.some(scene=>scene.场景类型==='条件结果'&&scene.条件?.条件?.[0]==='错误'),false);
  const cases=scenes.map(scene=>designScopeScenario(scene,localPages));
  assert.ok(cases.every(item=>item?.操作步骤.at(-1)==='点击登录'));
  assert.equal(cases.filter(item=>item.用例类型==='异常用例').length,4);
  assert.ok(cases.every(item=>!JSON.stringify(item).includes('undefined')));
});

test('排序覆盖必须有区分顺序的数据和方向，篡改断言并重算哈希仍拒绝',()=>{
  const {scenarios}=discover([['rank.html','依次按贡献、粉丝等级从高到低排序，仍相同时按用户 ID 从小到大排序']]);
  const cases=scenarios.map((s,i)=>({...s.设计,用例编号:`LIVE-${i}`}));
  const claims=mapCoverage(scenarios,cases);
  assert.equal(claims.filter(c=>c.状态==='已覆盖').length,3);
  const changed=structuredClone(cases);changed[1].前置条件=['观众已登录','多人存在同分'];
  const forged=structuredClone(claims);forged[1].用例SHA256=hash(changed[1]);
  assert.ok(verifyCoverageClaims(scenarios,changed,forged).length);
  changed[0]=structuredClone(cases[0]);changed[0].预期结果=['用户B排在用户A之前'];forged[0].用例SHA256=hash(changed[0]);
  assert.ok(verifyCoverageClaims(scenarios,changed,forged).length);
});

test('自包含发现产物：重算哈希仍拒绝伪造断言、错挂关联、无来源用例和删减条款',async()=>{
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'discovery-gate-test-'));
  const relative='work/task',directory=path.join(root,relative),project=path.join(root,'liveshow-proto');
  const read=async n=>JSON.parse(await fs.readFile(path.join(directory,n),'utf8'));
  const save=async(n,v)=>fs.writeFile(path.join(directory,n),JSON.stringify(v,null,2)+'\n');
  try{
    await fs.mkdir(path.join(project,'prototype/annotations'),{recursive:true});
    await fs.mkdir(path.join(project,'prototype/pages/user'),{recursive:true});
    await fs.mkdir(path.join(project,'context'),{recursive:true});
    await fs.mkdir(directory,{recursive:true});
    await fs.writeFile(path.join(project,'prototype/index.html'),`<script>\nconst pagePaths = {'live-room.html':'user/live-room.html'};\nconst liveReviewViews = {'live-room.html':[{file:'views/live-room/contribution-rank.html',title:'视图-贡献榜'}]};\nconst staticPageViews = {};\n</script>\n`);
    await fs.writeFile(path.join(project,'prototype/annotations/user.js'),`window.PROTO_ANNOTATIONS = {'views/live-room/contribution-rank.html':{sections:[{t:'业务',d:['依次按本场贡献值、粉丝等级从高到低排序，仍相同时按用户 ID 数字部分从小到大排序','第 9 名与第 10 名贡献值相同时，继续按后续条件确定顺序']}]}};\n`);
    await fs.writeFile(path.join(project,'prototype/pages/user/live-room.html'),'<title>直播间</title><button id="rank">贡献榜</button>\n');
    await fs.writeFile(path.join(project,'context/系统概要 .md'),'# 系统概要\n');
    const source=await collectLiveEvidence(root),rules=extractSourceRules(source.documents,source.pages),scenarioLibrary=discoverScenarios(rules,source.pages);
    const byId=new Map(rules.规则.map(r=>[r.规则标识,r]));
    scenarioLibrary.场景.forEach(s=>{designScenario(s,source.pages,byId);sourceContract(s,source.pages)});
    bindScenarioElements(scenarioLibrary.场景,source.pages,source.elements);
    const cases=scenarioLibrary.场景.filter(s=>s.设计).map((s,i)=>({...s.设计,序号:i+1,用例编号:`LIVE-${String(i+1).padStart(4,'0')}`}));
    const preparationPlans=cases.map(testcase=>{
      const scene=scenarioLibrary.场景.find(s=>testcase.备注.some(n=>n.startsWith('场景：')&&n.includes(s.场景标识)));
      const p=preparationPlanFromCase(testcase,scene);
      selectPreparation(p,testcase.前置条件.map(条件=>({条件,用途:'操作输入',必要性:`本夹具使用条件“${条件}”建立榜单的可区分排序输入，首步打开榜单后观察顺序`,关联步骤:[1]})),{删去条件的影响:'榜单相同贡献时需等级与ID对照，缺少任一排序样本将无法验证后续顺序',优先级判断:'只读贡献榜排序，不改变贡献流水或资产'});
      recordPreparationReview(p,'本测试夹具已核对条件、排序动作和断言；这些记录仅服务本夹具，不批准生产设计');
      return p;
    });
    const coverageRows=mapCoverage(scenarioLibrary.场景,cases),reviews=coverageReviews(rules.规则,scenarioLibrary.场景,coverageRows,source.elements);
    const candidatePayload={测试用例:cases,需求待确认:[]};
    const missing=coverageRows.filter(c=>c.状态==='未覆盖').map(c=>({...c,场景:scenarioLibrary.场景.find(s=>s.场景标识===c.场景标识)}));
    const artifacts={
      'independent-source-contracts.json':{场景契约:preparationPlans},
      'source-documents.json':source.documents,'page-entry-map.json':source.pages,'page-elements.json':source.elements,'implementation-review.json':source.implementation,
      'global-evidence-scan-result.json':{项目指纹:hash(source.inventory.map(f=>[f.路径,f.SHA256]).sort())},'business-rule-catalog.json':rules,'test-scenario-library.json':scenarioLibrary,
      'discovery-baseline.json':{历史输入:[],规则SHA256:hash(rules),场景SHA256:hash(scenarioLibrary)},'coverage-after.json':{记录:coverageRows},
      'coverage-dimensions.json':reviews.dimension,'page-element-coverage.json':reviews.element,
      'coverage-review-backlog.json':{条款:rules.规则.filter(r=>r.建模状态==='生成待复核'),场景:missing,元素:reviews.element.元素.filter(e=>e.状态!=='已覆盖')},
      'coverage-change-report.json':{原始条款数:rules.规则.length,待建模条款数:scenarioLibrary.待建模条款.length,场景数:scenarioLibrary.场景.length,最终用例数:cases.length,修改后已覆盖场景:coverageRows.filter(c=>c.状态==='已覆盖').length,仍未覆盖场景:missing.length,控件数:source.elements.length,有用例证明元素:reviews.element.元素.filter(e=>e.状态==='已覆盖').length},
      'current-testcase-candidate.json':candidatePayload,'final-testcase.json':candidatePayload,
    };
    for(const [name,value] of Object.entries(artifacts))await save(name,value);
    const manifest={schemaVersion:'3.1',项目名称:'fixture',任务标识:'fixture',项目目录:'liveshow-proto',任务工作目录:relative,生成策略:'source-first',历史策略:'不读取不比较',目标范围:{端名:'用户App',模块名称:'直播模块'},最终JSON:'final-testcase.json',输入文件:[]};
    for(const file of source.texts.keys())manifest.输入文件.push({路径:file,角色:'当前业务证据','SHA-256':hash(await fs.readFile(path.join(root,file))),允许定义业务规则:true});
    for(const name of Object.keys(artifacts))manifest.输入文件.push({路径:`${relative}/${name}`,角色:'本次派生产物','SHA-256':hash(await fs.readFile(path.join(directory,name))),允许定义业务规则:false});
    const rehash=async()=>{for(const e of manifest.输入文件)e['SHA-256']=hash(await fs.readFile(path.join(root,e.路径)));await save('generation-input-manifest.json',manifest);};
    await rehash();
    await validateDiscovery(directory,root);
    const prepBytes=await read('independent-source-contracts.json');
    for(const schemaVersion of ['3.0','3.1','3.2']) {
      manifest.schemaVersion=schemaVersion;await rehash();
      await validateGenerationInput(path.join(directory,'generation-input-manifest.json'),root,'pre-generate');
      const unreviewed=structuredClone(prepBytes);delete unreviewed.场景契约[0].执行准备设计.语义复核;
      await save('independent-source-contracts.json',unreviewed);await rehash();
      const pendingPrep=await validateGenerationInput(path.join(directory,'generation-input-manifest.json'),root,'pre-generate');assert(pendingPrep.执行准备隔离.some(s=>/语义复核未完成/.test(s.原因)));
      await assert.rejects(validateGenerationInput(path.join(directory,'generation-input-manifest.json'),root,'final'),/语义复核未完成/);
      await save('independent-source-contracts.json',prepBytes);
    }
    manifest.schemaVersion='3.1';await rehash();
    const library=await read('test-scenario-library.json'), coverage=await read('coverage-after.json'), candidate=await read('current-testcase-candidate.json');
    const scene=library.场景.find(s=>s.场景类型==='排序优先级'), claim=coverage.记录.find(c=>c.场景标识===scene.场景标识);
    const dimensions=await read('coverage-dimensions.json'), forgedDimensions=structuredClone(dimensions);
    const unrelated=forgedDimensions.规则.flatMap(r=>r.判断).find(d=>d.状态!=='已覆盖'&&!d.场景.length);
    unrelated.状态='已覆盖';unrelated.场景=[scene.场景标识];
    await save('coverage-dimensions.json',forgedDimensions);await rehash();
    await assert.rejects(validateDiscovery(directory,root),/维度声明与实际规则/u);
    await save('coverage-dimensions.json',dimensions);
    const elements=await read('page-element-coverage.json'), forgedElements=structuredClone(elements);
    forgedElements.元素[0].状态='已覆盖';forgedElements.元素[0].场景=[scene.场景标识];
    await save('page-element-coverage.json',forgedElements);await rehash();
    await assert.rejects(validateDiscovery(directory,root),/元素声明与具体页面/u);
    await save('page-element-coverage.json',elements);
    const report=await read('coverage-change-report.json');
    await save('coverage-change-report.json',{...report,仍未覆盖场景:report.仍未覆盖场景+1});await rehash();
    await assert.rejects(validateDiscovery(directory,root),/覆盖统计与实际证据不一致/u);
    await save('coverage-change-report.json',report);
    const extra=structuredClone(candidate);
    extra.测试用例.push({...extra.测试用例[0],序号:extra.测试用例.length+1,用例编号:'LIVE-0999',预期结果:['当前入口显示未开启']});
    await save('current-testcase-candidate.json',extra);await save(manifest.最终JSON,extra);await rehash();
    await assert.rejects(validateDiscovery(directory,root),/既无场景覆盖证明/u);
    await save('current-testcase-candidate.json',candidate);await save(manifest.最终JSON,candidate);
    const selected=candidate.测试用例.find(c=>c.用例编号===claim.用例编号);
    selected.前置条件=['主播正在直播','多名用户有并列数据'];
    coverage.记录.filter(c=>c.用例编号===selected.用例编号).forEach(c=>c.用例SHA256=hash(selected));
    await save('coverage-after.json',coverage);await save('current-testcase-candidate.json',candidate);await save(manifest.最终JSON,candidate);await rehash();
    await assert.rejects(validateDiscovery(directory,root),/前置条件缺少/u);
    const documents=await read('source-documents.json');documents[0].entries.pop();await save('source-documents.json',documents);await rehash();
    await assert.rejects(validateDiscovery(directory,root,{phase:'pre-generate'}),/原始文档条款或入口提取不完整/u);
  }finally{await fs.rm(root,{recursive:true,force:true});}
});

test('表格保留列含义；引用文案中的及时不变成条件；笼统业务约束不算建模完成',()=>{
  const {rules,scenarios}=discover([
    ['fan.html','标题“开启通知”；正文“开启后，你可以及时收到消息。”；按钮“开启通知”'],
    ['fan.html','| 平台开播 | 公会开播 | 结果 |'],['fan.html','| --- | --- | --- |'],['fan.html','| 关闭 | 开启 | 禁止开播 |'],
    ['fan.html','历史数据保持原有统计口径']]);
  assert.equal(scenarios.filter(s=>JSON.stringify(s.条件).includes('及时')).length,0);
  const row=rules.规则.find(r=>r.模型.类型==='决策表');
  assert.deepEqual(row.模型.列,{'平台开播':'关闭','公会开播':'开启','结果':'禁止开播'});
  assert.equal(rules.规则.find(r=>r.条款.includes('历史数据')).建模状态,'生成待复核');
});

test('合法换行结束标签不合并按钮；同名弹窗按钮不得靠页面名绑定',()=>{
  const parsed=spawnSync('python3',[path.join(import.meta.dirname,'parse-prototype-html.py')],{input:JSON.stringify({'page.html':'<button data-tab="hot">热门</button\n><button data-tab="new">新人</button><section id="a"><button>确认</button></section><section id="b"><button>确认</button></section>'}),encoding:'utf8'});
  assert.equal(parsed.status,0);const controls=JSON.parse(parsed.stdout)['page.html'];
  assert.deepEqual(controls.map(c=>c.name),['热门','新人','确认','确认']);
  const localPages={p:{file:'page.html',selectors:[]}};
  const elements=controls.map((c,i)=>({元素标识:`E${i}`,文件:'page.html',名称:c.name,定位:`#${i}`}));
  const s={页面:['p'],条件:{},结果:'关闭弹窗',参数:{trigger:'点击确认'}};
  bindScenarioElements([s],localPages,elements);assert.equal(s.元素证据.length,0);
});

test('真实原型：热门/新人分离；通知归属不受虚拟页遍历顺序影响；合成契约允许等价措辞但拒绝相反断言',async()=>{
  const root=path.resolve(import.meta.dirname,'..'),e=await collectLiveEvidence(root);
  assert.equal(e.pages['views/live-room/host-profile.html'].role,'观众');
  const controls=e.elements.filter(e=>/live-plaza.html$/u.test(e.文件));
  assert.ok(controls.some(c=>c.名称==='热门'));assert.ok(controls.some(c=>c.名称==='新人'));
  assert.equal(controls.find(c=>c.定位==='#notificationLater').页面,'live-plaza.html');
  const rules=extractSourceRules(e.documents,e.pages),l=discoverScenarios(rules,e.pages),byId=new Map(rules.规则.map(r=>[r.规则标识,r]));
  l.场景.forEach(s=>{designScenario(s,e.pages,byId);sourceContract(s,e.pages)});
  bindScenarioElements(l.场景,e.pages,e.elements);
  const reordered=structuredClone(l.场景);bindScenarioElements(reordered,Object.fromEntries(Object.entries(e.pages).reverse()),e.elements);
  assert.deepEqual(reordered,l.场景);
  // Synthetic verifier inputs: no dependency on archived task output or its business design.
  for(const [expected,paraphrase] of [['显示系统通知授权弹窗','页面显示系统通知授权弹窗'],['显示新人列表','页面显示新人列表']]) {
    const contract={预期结果:[[expected]]}, candidate={预期结果:[paraphrase]};
    assert.deepEqual(verifyCaseContract(contract,candidate),[]);
    assert.ok(verifyCaseContract(contract,{预期结果:['不'+expected]}).length);
  }
  assert.ok(verifyCaseContract({预期结果:[['显示系统通知授权弹窗']]},{预期结果:['不显示系统通知授权弹窗']}).length);
});
