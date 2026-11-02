import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { loadTestcaseLanguageRules, validateTestcaseJson, validateTestcaseRecords, splitAtomicResults } from "./validate-testcase-json.mjs";

test('页面和角色前缀不能掩盖描述与子项机械重复，具体条件与同维度复用仍允许', async () => {
  const language = await loadTestcaseLanguageRules();
  for (const title of ['验证首页的无关注直播隐藏关注区', '验证用户首页的无关注直播隐藏关注区', '验证首页页面的无关注直播隐藏关注区']) {
    const value = {...validCase, 功能结构:'首页（用户视角）', 用例描述:title, 验证用例子项:'无关注直播隐藏关注区'};
    assert.ok(validateTestcaseRecords({测试用例:[value],需求待确认:[]},language).问题.some(x=>x.includes('重复整个用例描述')), title);
  }
  for (const title of ['验证没有已关注主播正在直播时，首页隐藏关注区', '验证有已关注主播正在直播时，首页显示关注区']) {
    const value = {...validCase, 功能结构:'首页（用户视角）', 用例描述:title, 验证用例子项:'关注区显隐'};
    assert.ok(!validateTestcaseRecords({测试用例:[value],需求待确认:[]},language).问题.some(x=>x.includes('重复整个用例描述')), title);
  }
  for (const page of ['用户列表','主播中心']) {
    const value = {...validCase, 功能结构:`${page}（平台管理员视角）`, 用例描述:`验证${page}的账号状态回显`, 验证用例子项:'账号状态回显'};
    assert.ok(validateTestcaseRecords({测试用例:[value],需求待确认:[]},language).问题.some(x=>x.includes('重复整个用例描述')), page);
  }
  for (const [title,point,structure] of [
    ['验证平台主播榜的收礼值优先于等级','收礼值优先于等级','主播榜（用户视角）'],
    ['验证余额变更记录的变更类型回显','变更类型回显','主播余额变更记录（平台管理员视角）'],
  ]) assert.ok(validateTestcaseRecords({测试用例:[{...validCase,功能结构:structure,用例描述:title,验证用例子项:point}],需求待确认:[]},language).问题.some(x=>x.includes('重复整个用例描述')));
  assert.ok(!validateTestcaseRecords({测试用例:[{...validCase,功能结构:'主播榜（用户视角）',用例描述:'验证主播榜数值相同时的ID次序',验证用例子项:'ID次序'}],需求待确认:[]},language).问题.some(x=>x.includes('重复整个用例描述')));
});

test('展示对象后面的排序和去重限制不被拆成孤立结果', () => {
  assert.deepEqual(splitAtomicResults('展示当前用户最近使用的搜索词，按最近使用倒序，去重后最多保留 10 条'),
    ['展示当前用户最近使用的搜索词，按最近使用倒序，去重后最多保留 10 条']);
  assert.deepEqual(splitAtomicResults('显示昵称，同时显示头像'), ['显示昵称', '显示头像']);
  assert.deepEqual(splitAtomicResults('展示“请文明互动，友善交流。”，同时显示新评论'),
    ['展示“请文明互动，友善交流。”', '显示新评论']);
});

test('只查看页面不能断言已进入详情或出现选择提示', async () => {
  const language = await loadTestcaseLanguageRules();
  const invalid = { ...validCase, 操作步骤: ['查看举报列表'], 预期结果: ['进入举报详情页'] };
  assert.ok(validateTestcaseRecords({ 测试用例: [invalid], 需求待确认: [] }, language).问题
    .some(issue => issue.includes('未执行触发预期结果的操作')));
  const display = { ...validCase, 操作步骤: ['查看举报列表'], 预期结果: ['列表显示待处理举报记录'] };
  assert.ok(!validateTestcaseRecords({ 测试用例: [display], 需求待确认: [] }, language).问题
    .some(issue => issue.includes('未执行触发预期结果的操作')));
  const disabled = { ...validCase, 操作步骤: ['查看提交按钮状态'], 预期结果: ['提交按钮不可用'] };
  assert.ok(!validateTestcaseRecords({ 测试用例: [disabled], 需求待确认: [] }, language).问题
    .some(issue => issue.includes('未执行触发预期结果的操作')));
  for (const result of ['按钮禁用，点击提示“暂无法签到”', '进入主播申请流程', '不进入过期场次', '由详情进入对应记录']) {
    const check = validateTestcaseRecords({ 测试用例: [{ ...validCase, 操作步骤: ['查看页面'], 预期结果: [result] }], 需求待确认: [] }, language);
    assert.ok(check.问题.some(issue => issue.includes('未执行触发预期结果的操作')), result);
  }
});

const validCase = {
  序号: 1,
  用例编号: "UAPP-0001",
  功能模块: "直播",
  功能结构: "双主播连麦（主播视角）",
  用例类型: "逻辑校验",
  优先级: "P1",
  用例描述: "验证主播在普通直播间发起双主播连麦",
  验证用例子项: "双主播连麦适用范围",
  前置条件: ["主播已进入普通直播间"],
  操作步骤: ["点击“双主播连麦”按钮"],
  预期结果: ["普通直播间支持双主播连麦"],
  流程编号: "",
  测试结果: "未测",
  测试人员: "",
  备注: ["规则：BR-TEST-001"],
};

test('正式JSON拒绝前置条件重复叠加和素材路径混入', async () => {
  const language=await loadTestcaseLanguageRules();
  for(const pre of [['H2的'.repeat(169)+'S2另有100金币消费'],['主播已登录','主播已登录'],['本轮图片素材实际位置：/tmp/photo.png']]) {
    const result=validateTestcaseRecords({测试用例:[{...validCase,前置条件:pre}],需求待确认:[]},language);
    assert.equal(result.状态,'失败');
    assert(result.问题.some(s=>/前置条件存在|素材路径/u.test(s)));
  }
});

async function validate(value) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "testcase-json-"));
  const file = path.join(directory, "case.json");
  try {
    await fs.writeFile(file, `${JSON.stringify(value, null, 2)}\n`);
    return await validateTestcaseJson(file);
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
}

test("AGENTS.md 机器语言规则可解析且词表无重复", async () => {
  const rules = await loadTestcaseLanguageRules();
  const verbs = Object.values(rules.actionVerbs).flat();
  assert.equal(new Set(verbs).size, verbs.length);
});

test("具体字段通过，通用占位内容失败", async () => {
  const passed = await validate({ 测试用例: [validCase], 需求待确认: [] });
  assert.equal(passed.状态, "通过");
  assert.equal((await validate({ 测试用例: [{ ...validCase, 优先级: "P4" }], 需求待确认: [] })).状态, "通过");

  const failed = await validate({
    测试用例: [{
      ...validCase,
      用例描述: "验证双主播连麦操作结果",
      验证用例子项: "双主播连麦业务规则",
      操作步骤: ["执行目标操作"],
      预期结果: ["1. 普通直播间支持双主播连麦"],
    }],
    需求待确认: [],
  });
  assert.equal(failed.状态, "失败");
  assert.ok(failed.问题.some((issue) => issue.includes("用例描述使用通用占位尾词")));
  assert.ok(failed.问题.some((issue) => issue.includes("验证用例子项使用通用占位尾词")));
  assert.ok(failed.问题.some((issue) => issue.includes("操作步骤使用通用占位内容")));
  assert.ok(failed.问题.some((issue) => issue.includes("预期结果不得包含序号")));
});

test("逐步检查动作，结果句和查看页面状态不能蒙混通过", async () => {
  const rules = await loadTestcaseLanguageRules();
  for (const steps of [["提交成功"], ["点击“双主播连麦”按钮", "业务已完成"], ["在直播记录完成“场次结束”后查看页面状态"]]) {
    const result = validateTestcaseRecords({ 测试用例: [{ ...validCase, 操作步骤: steps }], 需求待确认: [] }, rules);
    assert.equal(result.状态, "失败", steps.join("；"));
  }
});

test("字段应各司其职，不用机械缩短代替可读性", async () => {
  const rules = await loadTestcaseLanguageRules();
  const failed = {
    ...validCase,
    前置条件: ["使用主播身份进入直播结束页"],
    操作步骤: ["点击“评论”"],
    预期结果: ["检查评论入口是否显示"],
    备注: ["规则：BR-TEST-001", "说明：依据当前资料静态设计，未动态验证产品行为"],
  };
  const issues = validateTestcaseRecords({ 测试用例: [failed], 需求待确认: [] }, rules).问题;
  assert.ok(issues.some(item => item.includes("前置条件包含本次操作")));
  assert.ok(issues.some(item => item.includes("预期结果写成检查动作")));
  assert.ok(issues.some(item => item.includes("备注使用冗长固定说明")));

  const readable = {
    ...validCase,
    用例描述: "验证场次结束后的评论入口",
    验证用例子项: "评论入口",
    前置条件: ["用户", "当前场次已结束"],
    操作步骤: ["进入直播结束页"],
    预期结果: ["评论入口不显示"],
    备注: ["来源（原型页面）：live-end-viewer.html；位置：结束页", "规则：BR-TEST-001", "未动态验证"],
  };
  assert.equal(validateTestcaseRecords({ 测试用例: [readable], 需求待确认: [] }, rules).状态, "通过");
  readable.预期结果 = ["确认按钮保持禁用"];
  assert.equal(validateTestcaseRecords({ 测试用例: [readable], 需求待确认: [] }, rules).状态, "通过");
});

test("展示 RTP 配置值不需要附加无关算式，显式计算仍需数据及最终值", async () => {
  const rules = await loadTestcaseLanguageRules();
  const display = { ...validCase, 用例描述: "验证配置页回显已保存的 RTP", 验证用例子项: "RTP 配置回显", 操作步骤: ["查看“RTP”"], 预期结果: ["RTP 显示 96%"] };
  assert.equal(validateTestcaseRecords({ 测试用例: [display], 需求待确认: [] }, rules).状态, "通过");
  const missingData = { ...display, 预期结果: ["计算结果为 10 + 20 = 30 金币"] };
  assert.ok(validateTestcaseRecords({ 测试用例: [missingData], 需求待确认: [] }, rules).问题.some(item => item.includes("具体测试数据")));
  const inputInStep = { ...missingData, 前置条件: ['变更前余额为 10 金币'], 操作步骤: ['输入变更金额 20 金币', '点击“确认”'] };
  assert.equal(validateTestcaseRecords({ 测试用例: [inputInStep], 需求待确认: [] }, rules).状态, '通过');
});

test("同一子项的不同输入边界可以保留，同条件冲突必须失败", async () => {
  const rules = await loadTestcaseLanguageRules();
  const base = { ...validCase, 用例类型: "功能需求", 用例描述: "验证填写初始密码后提交账号资料", 验证用例子项: "初始密码最小长度", 操作步骤: ["输入已准备的初始密码", "点击“确认”"] };
  const short = { ...base, 前置条件: ["已准备 5 位初始密码，其他字段合法"], 预期结果: ["初始密码长度校验不通过"] };
  const boundary = { ...base, 序号: 2, 用例编号: "UAPP-0002", 前置条件: ["已准备 6 位初始密码，其他字段合法"], 预期结果: ["初始密码长度校验通过"] };
  assert.equal(validateTestcaseRecords({ 测试用例: [short, boundary], 需求待确认: [] }, rules).状态, "通过");
  boundary.前置条件 = short.前置条件;
  assert.ok(validateTestcaseRecords({ 测试用例: [short, boundary], 需求待确认: [] }, rules).问题.some((item) => item.includes("预期结果冲突")));
});

test("改子项名称不能掩盖完全重复，正负数不能被归一化成相同结果", async () => {
  const rules = await loadTestcaseLanguageRules();
  const copy = { ...validCase, 序号: 2, 用例编号: "UAPP-0002", 验证用例子项: "另一名称" };
  assert.ok(validateTestcaseRecords({ 测试用例: [validCase, copy], 需求待确认: [] }, rules).问题.some((item) => item.includes("完全重复")));
  const a = { ...validCase, 用例类型: "功能需求", 预期结果: ["余额变动为 +10 金币"] };
  const b = { ...copy, 验证用例子项: a.验证用例子项, 预期结果: ["余额变动为 -10 金币"] };
  assert.ok(validateTestcaseRecords({ 测试用例: [a, b], 需求待确认: [] }, rules).问题.some((item) => item.includes("预期结果冲突")));
});

test('输入空格不得在去重时丢失，保存值的空格差异仍属于结果冲突', async () => {
  const rules = await loadTestcaseLanguageRules();
  const a = { ...validCase, 用例描述: '验证输入主播昵称后查询', 验证用例子项: '主播昵称检索', 操作步骤: ['输入“Nadia”'], 预期结果: ['搜索结果包含 Nadia'] };
  const b = { ...a, 序号: 2, 用例编号: 'UAPP-0002', 操作步骤: ['输入“  Nadia  ”'] };
  assert.equal(validateTestcaseRecords({测试用例:[a,b],需求待确认:[]},rules).状态,'通过');
  b.操作步骤=a.操作步骤;
  a.预期结果=['昵称保存为“Nadia”'];
  b.预期结果=['昵称保存为“ Nadia ”'];
  assert.ok(validateTestcaseRecords({测试用例:[a,b],需求待确认:[]},rules).问题.some(issue=>issue.includes('预期结果冲突')));
});


test('计算原始值可放测试数据备注，来源编号不能冒充计算样本', async () => {
  const language = await loadTestcaseLanguageRules();
  const item = {...validCase, 用例描述:'验证收益记录的汇总金额', 验证用例子项:'两笔收益相加',
    前置条件:['主播已登录并有收益记录查看权限'], 操作步骤:['查看收益汇总'],
    预期结果:['收益合计结果=10+20=30金币'], 备注:['规则：BR-TEST-001','测试数据：所选范围只有两笔成功收益，分别为10金币和20金币']};
  assert.equal(validateTestcaseRecords({测试用例:[item],需求待确认:[]},language).状态,'通过');
  for (const notes of [['规则：BR-TEST-001','来源：说明第10节、第20行'], ['规则：BR-TEST-001','测试数据：见公共数据']]) {
    assert(validateTestcaseRecords({测试用例:[{...item,备注:notes}],需求待确认:[]},language).问题.some(s=>s.includes('缺少具体测试数据')));
  }
});
