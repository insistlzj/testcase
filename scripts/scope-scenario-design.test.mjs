import test from 'node:test';
import assert from 'node:assert/strict';
import {designScenario} from './scenario-design.mjs';
import { buildStateTransitionBaseline, discoverScopeScenarios, designScopeScenario, finalizeStateTransitionBaseline, mapScopeCoverage, projectStateTransitions, validateStateTransitionBaseline } from './scope-scenario-design.mjs';

const source = { 路径: 'liveshow-proto/prototype/annotations/admin.js', SHA256: 'a'.repeat(64), 位置: 'account.html / 字段 / 1.1', 原文: '| 账号状态 | 当前状态。 |', 页面: 'account.html' };
const pages = { 'account.html': { name: '账号详情', object: '账号详情', role: '平台管理员', module: '用户管理', file: 'liveshow-proto/prototype/pages/admin/user/account.html', steps: ['进入账号详情'], preconditions: ['平台管理员账号已登录且具备当前页面权限'] } };

test('未明确展示的字段规则不自动生成查看字段用例', () => {
  const catalog = { schemaVersion: '3.1', 规则: [{ 规则标识: 'BR-FIELD', 业务对象: '账号详情', 角色: '平台管理员', 页面: ['account.html'], 字段: '账号状态', 条款: '当前状态', 上下文: '当前状态', 章节: '字段', 来源: [source], 单元: ['SRC-1'], 模型: { 类型: '业务约束' }, 建模状态: '生成待复核' }], 证据单元: [], 来源冲突处理: [] };
  const library = discoverScopeScenarios(catalog, pages);
  assert.equal(library.场景.some(item => item.场景类型 === '字段存在'), false);
});

test('自动设计失败保留具体原因；公式、排序、边界不能静默丢失或带回旧设计', () => {
  for (const kind of ['计算公式','排序优先级','容量边界']) {
    const scene={场景标识:`SC-${kind}`,规则标识:['BR'],业务对象:'账号详情',角色:'平台管理员',页面:['account.html'],场景类型:kind,
      条件:{},结果:'明确结果',维度:['可观察结果'],参数:{},证据:[source],设计:{旧设计:true},覆盖契约:{旧契约:true}};
    assert.equal(designScopeScenario(scene,pages),null);
    assert.equal(scene.设计,undefined);assert.equal(scene.覆盖契约,undefined);
    assert.equal(scene.生成状态,'生成待复核');
    assert.ok(scene.设计处理[0].原因);
    assert.ok(scene.设计处理[0].尚缺内容.length);
    designScopeScenario(scene,pages);
    assert.equal(scene.设计处理.length,1);
  }
  const compound={场景标识:'SC-COMPOUND',规则标识:['BR'],业务对象:'申请',角色:'公会长',页面:['account.html'],场景类型:'状态转换',
    条件:{},结果:'更新申请状态，同时发放奖励',维度:['可观察结果'],参数:{trigger:'点击通过'},证据:[source]};
  assert.equal(designScopeScenario(compound,pages),null);
  assert.match(compound.设计处理[0].原因,/多个观察点/);
});

test('MainBasis批注证据进入原有交互设计器，不要求回读原型路径', () => {
  const evidence={...source,路径:'project/MainBasis/统一需求文档.md',证据类型:'MainBasis当前批注'};
  const scene={场景标识:'SC-NAV',规则标识:['BR'],业务对象:'账号详情',角色:'平台管理员',页面:['account.html'],场景类型:'状态转换',
    条件:{},结果:'进入设置页',维度:['可观察结果'],参数:{trigger:'点击设置',effect:'进入设置页'},证据:[evidence]};
  const rules=new Map([['BR',{章节:'交互',来源:[evidence],上下文:'点击设置进入设置页'}]]);
  assert.equal(designScenario(scene,pages,rules).预期结果[0],'进入设置页');
  assert.equal(scene.设计处理[0].状态,'已设计');
});

test('MainBasis中的结构化批注可复用场景设计，但用例证据仍指向MainBasis', () => {
  const evidence = [{ ...{
    路径: 'liveshow-proto/MainBasis/统一需求文档.md', SHA256: 'b'.repeat(64), 位置: '第 20 行',
    原文: '点击保存 -> 页面显示保存成功', 页面: 'account.html', 证据类型: 'MainBasis当前批注',
  } }];
  const catalog = { 规则: [{ 规则标识: 'BR-MAINBASIS', 业务对象: '账号详情', 角色: '平台管理员', 页面: ['account.html'], 字段: '', 条款: evidence[0].原文,
    上下文: evidence[0].原文, 章节: '交互', 来源: evidence, 模型: { 类型: '状态转换', 触发: ['点击保存'], 结果: ['页面显示保存成功'], 显式因果: true } }] };
  const library = discoverScopeScenarios(catalog, pages);
  const testcase = designScopeScenario(library.场景[0], pages);
  assert.ok(testcase);
  assert.ok(testcase.备注.some(note => note.includes('liveshow-proto/MainBasis/统一需求文档.md')));
});

test('游客点击入口作为操作执行，不把点击放在前置条件', () => {
  const evidence = { ...source, 路径: 'project/MainBasis/统一需求文档.md', 证据类型: 'MainBasis当前批注' };
  const home = { 'home.html': { name: '首页', module: '首页与福利', role: '用户', file: 'home.html',
    preconditions: ['执行角色为用户，当前位于首页页面'], steps: [] } };
  const scene = { 场景标识: 'SC-GUEST', 规则标识: ['BR-GUEST'], 业务对象: '首页', 角色: '用户', 页面: ['home.html'],
    场景类型: '条件结果', 条件: { 条件: '游客点击直播间' }, 结果: '直接跳转登录页',
    维度: ['可观察结果'], 参数: { condition: '游客点击直播间' }, 证据: [evidence] };
  const designed = designScopeScenario(scene, home);
  assert.deepEqual(designed.操作步骤, ['点击直播间']);
  assert.ok(designed.前置条件.every(item => !item.includes('游客点击')));
  assert.ok(designed.前置条件.some(item => item.includes('游客')));
  const vague = { ...structuredClone(scene), 场景标识: 'SC-VAGUE', 条件: { 条件: '关闭' }, 参数: { condition: '关闭' }, 设计: undefined };
  assert.equal(designScopeScenario(vague, home), null);
});

test('后台查询交集需要同页两个具名筛选字段及区分数据', () => {
  const evidence = { ...source, 路径: 'project/MainBasis/统一需求文档.md', 证据类型: 'MainBasis当前批注' };
  const scene = { 场景标识:'SC-INTERSECTION',规则标识:['BR-INTERSECTION'],业务对象:'用户列表',角色:'平台管理员',
    页面:['user-list.html'],场景类型:'状态转换',条件:{触发:'查询'},结果:'条件取交集',维度:['可观察结果'],
    参数:{trigger:'查询',effect:'条件取交集'},证据:[evidence] };
  const admin = { 'user-list.html': {name:'用户列表',module:'用户管理',role:'平台管理员',file:'user-list.html',
    filterFields:[{name:'输入用户 ID',control:'input'},{name:'全部状态',control:'select'}],preconditions:['平台管理员已登录，位于用户列表'],steps:[]} };
  const designed = designScopeScenario(scene,admin);
  assert.ok(designed.前置条件.some(value => value.includes('分别只匹配其中一个条件')));
  assert.deepEqual(designed.操作步骤,['输入用户 ID','选择一个具体的状态选项','点击查询','查看用户列表查询结果']);
  assert.equal(designed.预期结果[0],'查询结果仅包含同时满足“用户 ID”和“状态”条件的记录');
  const missing = structuredClone(scene);
  missing.场景标识 = 'SC-ONE-FILTER';
  assert.equal(designScopeScenario(missing,{'user-list.html':{...admin['user-list.html'],filterFields:[{name:'输入用户 ID',control:'input'}]}}),null);
});

test('短操作词只有同页具名控件和明确目标时才能成为导航步骤', () => {
  const evidence = { ...source, 路径: 'project/MainBasis/统一需求文档.md', 证据类型: 'MainBasis当前批注' };
  const scene = { 场景标识:'SC-REPORT-NAV',规则标识:['BR-REPORT-NAV'],业务对象:'聊天设置',角色:'用户',
    页面:['chat-settings.html'],场景类型:'状态转换',条件:{触发:'举报'},结果:'进入当前账号的举报流程',
    维度:['可观察结果'],参数:{trigger:'举报'},证据:[evidence] };
  const page = {'chat-settings.html':{name:'聊天设置',module:'消息与社交',role:'用户',file:'chat-settings.html',
    actionLabels:['举报'],preconditions:['用户已登录，位于聊天设置页面'],steps:[]}};
  assert.deepEqual(designScopeScenario(scene,page).操作步骤,['点击举报']);
  assert.equal(designScopeScenario({...structuredClone(scene),场景标识:'SC-MISSING-CONTROL'},
    {'chat-settings.html':{...page['chat-settings.html'],actionLabels:[]}}),null);
  assert.equal(designScopeScenario({...structuredClone(scene),场景标识:'SC-UNKNOWN-TARGET',结果:'详情'},page),null);
});

test('登录页的账号状态提示必须通过尝试登录触发', () => {
  const evidence = { ...source, 路径: 'project/MainBasis/统一需求文档.md', 证据类型: 'MainBasis当前批注' };
  const login = { 'login.html': { name: '公会登录', module: '登录与首页', role: '公会长', file: 'login.html',
    preconditions: ['当前未登录，位于公会登录页面'], steps: [] } };
  const scene = { 场景标识: 'SC-DISABLED', 规则标识: ['BR-LOGIN'], 业务对象: '公会登录', 角色: '公会长', 页面: ['login.html'],
    场景类型: '状态转换', 条件: {}, 结果: '提示“账号已停用”', 维度: ['异常/失败'],
    参数: { trigger: '账号已停用' }, 证据: [evidence] };
  const designed = designScopeScenario(scene, login);
  assert.ok(designed.操作步骤.some(step => step.includes('尝试登录')));
  assert.ok(designed.前置条件.some(pre => pre.includes('凭据有效')));
  assert.equal(designed.验证用例子项, '公会登录错误提示');
  const staying = structuredClone(scene);
  staying.场景标识 = 'SC-DISABLED-STAY';
  staying.结果 = '停留当前页';
  assert.equal(designScopeScenario(staying, login).验证用例子项, '公会登录页面去向');
});

test('明确展示规则保留原始展示断言及 MainBasis 来源', () => {
  const evidence = [{ 路径: 'liveshow-proto/MainBasis/统一需求文档.md', SHA256: 'c'.repeat(64), 位置: '第 21 行', 原文: '| 账号状态 | 展示当前账号状态及封禁原因。 |', 页面: 'account.html', 证据类型: 'MainBasis当前批注' }];
  const catalog = { 规则: [{ 规则标识: 'BR-MAINBASIS-FIELD', 业务对象: '账号详情', 角色: '平台管理员', 页面: ['account.html'], 字段: '账号状态', 条款: '展示当前账号状态及封禁原因',
    上下文: '展示当前账号状态及封禁原因', 来源: evidence, 模型: { 类型: '字段展示', 字段: '账号状态', 结果: '展示当前账号状态及封禁原因' } }] };
  const library = discoverScopeScenarios(catalog, pages);
  const scene = library.场景.find(item => item.场景类型 === '字段存在');
  const testcase = designScopeScenario(scene, pages);
  assert.ok(testcase);
  assert.deepEqual(testcase.预期结果, ['展示当前账号状态及封禁原因']);
  assert.ok(testcase.备注.some(note => note.includes('liveshow-proto/MainBasis/统一需求文档.md')));
});

test('表格竖线不能被条件展示场景用作条件或断言', () => {
  const testcase=designScopeScenario({场景标识:'SC-PIPE',规则标识:['BR-PIPE'],业务对象:'直播数据',角色:'主播',页面:['account.html'],场景类型:'条件展示',
    条件:{条件:'| 观众人次 | '},结果:'| 观众人次 | 展示所选月份的观看统计值',维度:['可观察结果'],参数:{字段:'直播数据',条件:'| 观众人次 | ',行为:'展示'},证据:[source]},pages);
  assert.equal(testcase,null);
});

test('复合的独立结果和展示字段拆成独立场景，单条用例保持单结果', () => {
  const rule={规则标识:'BR-MULTI',业务对象:'账号详情',角色:'平台管理员',页面:['account.html'],字段:'账号状态',
    条款:'展示头像、昵称和账号状态',上下文:'展示头像、昵称和账号状态',章节:'字段',
    来源:[{...source,证据类型:'MainBasis当前批注'}],模型:{类型:'字段展示',字段:'账号状态',结果:'展示头像、昵称和账号状态'}};
  const library=discoverScopeScenarios({规则:[rule]},pages);
  assert.deepEqual(library.场景.map(scene=>scene.结果),['展示头像','展示昵称','展示账号状态']);
  const cases=library.场景.map(scene=>designScopeScenario(scene,pages));
  assert.ok(cases.every(testcase=>testcase?.预期结果.length===1));
  assert.deepEqual(cases.map(testcase=>testcase.验证用例子项),['头像展示','昵称展示','账号状态展示']);
  assert.deepEqual(cases.map(testcase=>testcase.用例描述),['验证账号详情头像展示','验证账号详情昵称展示','验证账号详情账号状态展示']);
});

test('无法定位目标页面或趋势维度的结果保持生成待复核', () => {
  const evidence={...source,路径:'liveshow-proto/MainBasis/统一需求文档.md',证据类型:'MainBasis当前批注'};
  for (const result of ['进入对应页面','切换趋势']) {
    const scene={场景标识:`SC-${result}`,规则标识:['BR-NAV'],业务对象:'工作台',角色:'平台管理员',页面:['account.html'],场景类型:'状态转换',
      条件:{},结果:result,维度:['可观察结果'],参数:{trigger:'点击入口'},证据:[evidence]};
    assert.equal(designScopeScenario(scene,pages),null);
    assert.equal(scene.生成状态,'生成待复核');
  }
});

test('MainBasis通知因果句式映射到可执行按钮，准确区分授权弹窗和未请求', () => {
  const evidence={...source,路径:'liveshow-proto/MainBasis/统一需求文档.md',证据类型:'MainBasis当前批注'};
  const mk=(id,trigger,effect)=>({场景标识:id,规则标识:['BR-NOTIFY'],业务对象:'通知说明',角色:'用户',页面:['account.html'],场景类型:'状态转换',
    条件:{},结果:effect,维度:['状态切换','可观察结果'],参数:{trigger,effect},证据:[evidence]});
  const rules=new Map([['BR-NOTIFY',{章节:'交互',来源:[evidence],上下文:'通知说明点击开启通知 -> 模拟系统通知授权弹窗'}]]);
  const opening=designScenario(mk('SC-OPEN','通知说明点击开启通知','模拟系统通知授权弹窗'),pages,rules);
  assert.ok(opening.操作步骤.includes('点击开启通知'));
  assert.deepEqual(opening.预期结果,['显示系统通知授权弹窗']);
  const cancel=designScenario(mk('SC-CANCEL','点击暂不开启','不请求系统权限'),pages,rules);
  assert.ok(cancel.操作步骤.includes('点击暂不开启'));
  assert.deepEqual(cancel.预期结果,['系统通知授权请求未发起']);
});

test('排序设计包含榜单观察动作；公式及容量处置缺口明确标成生成未完成', () => {
  const evidence={...source,路径:'liveshow-proto/MainBasis/统一需求文档.md',证据类型:'MainBasis当前批注'};
  const scene={场景标识:'SC-SORT',规则标识:['BR-SORT'],业务对象:'贡献榜',角色:'观众',页面:['account.html'],场景类型:'排序优先级',
    条件:{},结果:'desc',维度:['数据一致性'],参数:{keys:[{字段:'贡献值',方向:'desc'}],index:0},证据:[evidence]};
  const testcase=designScenario(scene,pages,new Map());
  assert.ok(testcase.操作步骤.includes('查看账号详情'));
  for(const type of ['容量边界','计算公式']) {
    const unresolved={场景标识:`SC-${type}`,规则标识:['BR-X'],业务对象:'配置',角色:'平台管理员',页面:['account.html'],场景类型:type,
      条件:{},结果:'当前数量达到上限',维度:['可观察结果'],参数:{},证据:[evidence]};
    assert.equal(designScopeScenario(unresolved,pages),null);
    assert.equal(unresolved.生成状态,'生成待复核');
    assert.match(unresolved.设计处理.at(-1).原因,/来源只确定数量上限|公式尚未拆成/u);
  }
});

test('密码格式边界用例准备账号、输入密码并提交登录', () => {
  const scene={场景标识:'SC-PASSWORD-7',规则标识:['BR-PASSWORD'],业务对象:'公会登录',角色:'公会长',页面:['account.html'],场景类型:'密码规则测试',
    条件:{},结果:'登录页提示“账号或密码错误”',维度:['输入边界','异常/失败'],参数:{场景:'短于8位',测试点:'密码最小长度',输入值:'Aa1!Bb2',通过:false,账号字段:'公会账号'},证据:[source]};
  const testcase=designScopeScenario(scene,pages);
  assert.ok(testcase);
  assert.match(testcase.前置条件.join(' '),/平台创建的公会长测试账号/u);
  assert.deepEqual(testcase.操作步骤,['输入公会账号“测试账号”','输入密码“Aa1!Bb2”','点击登录']);
  assert.equal(testcase.预期结果[0],'登录页提示“账号或密码错误”');
  assert.equal(testcase.用例类型,'异常用例');
});

test('模式切换与参数独立保存生成双向可执行场景，不生成模式字段存在场景', () => {
  const mode = { 规则标识:'BR-MODE', 业务对象:'开播设置', 角色:'主播', 页面:['beauty.html'], 字段:'模式', 条款:'| 模式 | 可切换美颜和美型，两组参数独立保存',
    来源:[{...source,路径:'liveshow-proto/MainBasis/统一需求文档.md',证据类型:'MainBasis当前批注'}], 模型:{类型:'业务约束'} };
  const project = { 规则标识:'BR-PROJECT',业务对象:'开播设置',角色:'主播',页面:['beauty.html'],字段:'项目',条款:'每个模式单选当前调整项',
    来源:[{...source,路径:'liveshow-proto/MainBasis/统一需求文档.md',证据类型:'MainBasis当前批注'}],模型:{类型:'输入约束'} };
  const strength = { 规则标识:'BR-STRENGTH',业务对象:'开播设置',角色:'主播',页面:['beauty.html'],字段:'强度',条款:'取值0-100，默认50',
    来源:[{...source,路径:'liveshow-proto/MainBasis/统一需求文档.md',证据类型:'MainBasis当前批注'}],模型:{类型:'数值区间',最小:0,最大:100} };
  const catalog={规则:[mode,project,strength]};
  const missingMode=structuredClone(mode);
  const localPages={'beauty.html':{...pages['account.html'],name:'开播设置',steps:[],preconditions:[]}};
  const library=discoverScopeScenarios(catalog,localPages);
  const scenes=library.场景.filter(item=>item.场景类型==='模式参数保持');
  assert.equal(scenes.length,2);
  assert.equal(library.场景.some(item=>item.场景类型==='字段存在'),false);
  const cases=scenes.map(scene=>designScopeScenario(scene,localPages));
  assert.ok(cases.every(item=>item?.操作步骤.some(step=>step.startsWith('拖动强度到'))));
  assert.deepEqual(cases.map(item=>item.预期结果),scenes.map(scene=>[`当前${scene.参数.targetMode}模式所选项目强度保持${scene.参数.targetValue}`]));
  assert.deepEqual(cases.map(item=>item.验证用例子项),['美颜模式参数保持','美型模式参数保持']);
  assert.ok(cases.every(item=>item.备注.some(note=>note.includes('MainBasis'))));
  assert.equal(library.待建模条款.includes('BR-MODE'),false);
  const missingDependency=discoverScopeScenarios({规则:[missingMode]},localPages);
  assert.equal(missingDependency.场景.length,0);
  assert.ok(missingDependency.待建模条款.includes('BR-MODE'));
});

test('自动优先级只是待复核建议，不能用边界或封禁关键词直接定级', () => {
  const mk=(sceneType,result,dimensions=[])=>designScopeScenario({场景标识:`SC-${result}`,规则标识:['BR-X'],业务对象:'账号详情',角色:'平台管理员',页面:['account.html'],场景类型:sceneType,条件:{},结果:result,维度:dimensions,参数:{field:'账号状态'},证据:[source]},pages);
  const field=mk('字段存在','账号详情显示“账号状态”');
  const boundary=designScopeScenario({场景标识:'SC-BOUNDARY',规则标识:['BR-X'],业务对象:'账号详情',角色:'平台管理员',页面:['account.html'],场景类型:'条件结果',条件:{condition:'字段值超过最大长度'},结果:'页面提示字数超限',维度:['输入边界'],参数:{condition:'字段值超过最大长度'},证据:[source]},pages);
  const state=designScopeScenario({场景标识:'SC-STATE',规则标识:['BR-X'],业务对象:'账号详情',角色:'平台管理员',页面:['account.html'],场景类型:'条件结果',条件:{condition:'执行账号封禁后'},结果:'账号状态显示封禁',维度:['状态切换'],参数:{condition:'执行账号封禁后'},证据:[source]},pages);
  assert.equal(field.优先级,'P2');
  assert.equal(boundary.优先级,'P2');
  assert.ok(boundary.备注.some(n=>n.startsWith('优先级建议：')));
  assert.equal(state.优先级,'P2');
  assert.equal(state.优先级评估,undefined);
});

test('只有批注明确的动作和可观察结果才生成状态用例', () => {
  const catalog = { schemaVersion: '3.1', 规则: [{ 规则标识: 'BR-ACTION', 业务对象: '账号详情', 角色: '平台管理员', 页面: ['account.html'], 字段: '', 条款: '点击保存 -> 页面显示保存成功', 上下文: '点击保存 -> 页面显示保存成功', 章节: '交互', 来源: [source], 单元: ['SRC-2'], 模型: { 类型: '状态转换', 触发: ['点击保存'], 结果: ['页面显示保存成功'], 显式因果: true }, 建模状态: '已结构化' }], 证据单元: [], 来源冲突处理: [] };
  const library = discoverScopeScenarios(catalog, pages);
  const testcase = designScopeScenario(library.场景[0], pages);
  assert.ok(testcase.操作步骤.includes('点击保存'));
  assert.deepEqual(testcase.预期结果, ['页面显示保存成功']);
});

test('外部已成立状态作准备条件，目标端动作保留在步骤，跨设备结果缺观察路径时隔离', () => {
  const evidence={...source,路径:'project/MainBasis/统一需求文档.md',证据类型:'MainBasis当前批注'};
  const loginPages={'login.html':{...pages['account.html'],name:'登录页',file:'login.html',steps:[],preconditions:[]}};
  const make=(id,trigger,result)=>({场景标识:id,规则标识:['BR-LOGIN'],业务对象:'用户账号',角色:'用户',页面:['login.html'],场景类型:'状态转换',
    条件:{},结果:result,维度:['可观察结果'],参数:{trigger},证据:[evidence]});

  const blocked=make('SC-ACCOUNT-DISABLED','停用','账号不可登录');
  const blockedCase=designScopeScenario(blocked,loginPages);
  assert.ok(blockedCase);
  assert.ok(blockedCase.前置条件.some(value=>value.includes('停用状态已成立')));
  assert.ok(blockedCase.操作步骤.some(value=>value.includes('尝试登录')));

  const login=make('SC-LOGIN-SUCCESS','登录成功','进入首页');
  const loginCase=designScopeScenario(login,loginPages);
  assert.ok(loginCase);
  assert.ok(loginCase.操作步骤.some(value=>value.includes('尝试登录')));
  assert.ok(!loginCase.前置条件.some(value=>value.includes('登录成功状态已成立')));

  const crossDevice=make('SC-NEW-DEVICE','新设备登录成功','旧设备会话失效');
  assert.equal(designScopeScenario(crossDevice,loginPages),null);
  assert.match(crossDevice.设计处理[0].原因,/另一账号或设备/u);
});

test('当前角色点击动作可执行，其他角色点击和未指明对象的点击仍隔离', () => {
  const evidence={...source,路径:'project/MainBasis/统一需求文档.md',证据类型:'MainBasis当前批注'};
  const localPages={'rank.html':{...pages['account.html'],name:'主播榜',file:'rank.html',role:'用户',preconditions:['用户已登录'],steps:[]}};
  const make=(trigger,result)=>({场景标识:`SC-${trigger}`,规则标识:['BR-RANK'],业务对象:'主播榜',角色:'用户',页面:['rank.html'],场景类型:'状态转换',
    条件:{},结果:result,维度:['可观察结果'],参数:{trigger},证据:[evidence]});
  const local=designScopeScenario(make('已登录用户点击主播','进入该主播主页'),localPages);
  assert.ok(local);
  assert.ok(local.操作步骤.includes('点击主播'));
  const other=make('平台点击主播','进入该主播主页');
  assert.equal(designScopeScenario(other,localPages),null);
  const vague=make('游客点击','进入该主播主页');
  assert.equal(designScopeScenario(vague,localPages),null);
});

test('纯查看场景补齐有依据的角色和页面前置条件，未执行的状态动作不得出用例', () => {
  const evidence={...source,路径:'project/MainBasis/统一需求文档.md',证据类型:'MainBasis当前批注'};
  const viewPages={...pages,'empty-pre.html':{...pages['account.html'],preconditions:[],steps:[]}};
  const view=designScopeScenario({场景标识:'SC-VIEW-PRE',规则标识:['BR-VIEW'],业务对象:'账号详情',角色:'平台管理员',页面:['empty-pre.html'],
    场景类型:'字段默认',条件:{},结果:'账号状态默认显示正常',维度:['可观察结果'],参数:{字段:'账号状态'},证据:[evidence]},viewPages);
  assert.deepEqual(view.前置条件,['以平台管理员身份登录并进入账号详情页面']);

  const transitionScene={场景标识:'SC-STATE-ACTION-PRE',规则标识:['BR-STATE'],业务对象:'主播列表',角色:'平台管理员',页面:['account.html'],
    场景类型:'条件结果',条件:{condition:'解锁后'},结果:'主播状态恢复锁定前设置',维度:['状态切换'],参数:{condition:'解锁后'},证据:[evidence]};
  const transition=designScopeScenario(transitionScene,pages);
  assert.equal(transition,null);
  assert.match(transitionScene.设计处理[0].原因,/状态变更只出现在前置条件中/u);
});

test('门票房展示的验证子项指向实际断言中的门票价格', () => {
  const evidence={...source,路径:'project/MainBasis/统一需求文档.md',证据类型:'MainBasis当前批注'};
  const page={name:'首页',object:'首页',role:'用户',module:'首页与福利',file:'home.html',preconditions:['用户账号已登录'],steps:[]};
  const rules=new Map([['BR-TICKET',{字段:'房型',上下文:'门票房直播卡片展示金币价格',来源:[evidence]}]]);
  const scene={场景标识:'SC-TICKET-POINT',规则标识:['BR-TICKET'],业务对象:'首页',角色:'用户',页面:['home.html'],场景类型:'条件展示',
    条件:{条件:'门票房',字段:'房型',结果:'金币价格',原文:'门票房展示金币价格'},结果:'金币价格',参数:{条件:'门票房',字段:'房型',结果:'金币价格',原文:'门票房展示金币价格'},维度:['可观察结果'],证据:[evidence]};
  const testcase=designScenario(scene,{'home.html':page},rules);
  assert.equal(testcase.验证用例子项,'门票价格展示');
  assert.match(testcase.用例描述,/门票价格展示/u);
  assert.match(testcase.预期结果[0],/门票价格/u);
});

test('三端场景先组成业务对象状态机，再投影回各端', () => {
  const evidence = end => [{ ...source, 路径: `liveshow-proto/prototype/annotations/${end}.js` }];
  const models = [
    ['用户App', 'U-SC', '普通用户', '未申请', '提交入会申请', '待公会审核', ['用户App']],
    ['公会App', 'G-SC', '公会长', '待公会审核', '通过入会申请', '待平台终审', ['公会App']],
    ['管理后台', 'A-SC', '平台管理员', '待平台终审', '通过平台终审', '已加入公会', ['管理后台']],
  ].map(([endName, id, role, from, actionName, to, observers]) => {
    const page = `${id}.html`;
    const rule = { 规则标识: `${id}-BR`, 业务对象: `${endName}入会页`, 角色: role, 页面: [page], 来源: evidence(endName),
      生命周期: { 共同业务对象: '入会申请', 来源状态: from, 触发动作: actionName, 执行角色: role, 操作端: endName, 目标状态: to, 观察端: observers } };
    const scene = { 场景标识: id, 规则标识: [rule.规则标识], 业务对象: `${endName}入会页`, 角色: role, 页面: [page], 场景类型: '状态转换',
      条件: { 触发: actionName }, 结果: to, 参数: { trigger: actionName, effect: to }, 证据: evidence(endName), 处理状态: '未覆盖' };
    const library = { schemaVersion: '3.2', 场景: [scene], 待建模条款: [] };
    const localPages = { [page]: { endName } };
    return { endName, pages: localPages, catalog: { 规则: [rule] }, library };
  });
  const baseline = buildStateTransitionBaseline(models);
  assert.deepEqual(baseline.业务流程[0].状态转换.map(item => item.步骤序号), [1, 2, 3]);
  for (const model of models) projectStateTransitions(model.library, baseline, model.endName, true);
  finalizeStateTransitionBaseline(baseline);
  assert.equal(baseline.统计.跨端闭环数, 1);
  assert.deepEqual(validateStateTransitionBaseline(baseline, models), []);
  const forged = structuredClone(baseline);
  forged.业务流程[0].状态转换[1].来源状态 = '待其他审核';
  assert.ok(validateStateTransitionBaseline(forged, models).some(issue => issue.includes('跨端闭环声明不成立')));
  models[1].library.场景[0].流程编号 = '';
  assert.ok(validateStateTransitionBaseline(baseline, models).some(issue => issue.includes('缺少公会App场景投影')));
});
