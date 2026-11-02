import {hash} from './evidence-discovery.mjs';
import {designScenario} from './scenario-design.mjs';
import {designScopeScenario} from './scope-scenario-design.mjs';
import {validateTestcaseRecords} from './validate-testcase-json.mjs';

// Draft authoring and semantic approval are separate. Never read rendered or
// historical cases to manufacture a source contract.
export function designSourceContract(sourceScene, pages, rules, language) {
  const scene = structuredClone(sourceScene);
  for (const key of ['设计', '覆盖契约', '语义设计', '执行准备设计', '设计处理']) delete scene[key];
  const page = pages[scene.页面?.[0]];
  const plan = {场景标识: scene.场景标识, 规则标识: scene.规则标识,
    源场景类型: scene.场景类型, 来源: scene.证据, 页面: scene.页面,
    尚缺内容: [], 可生成正式用例: false};
  const reject = (reason, missing = ['依据当前来源补齐语义设计']) => ({...plan,
    自动设计状态: '生成待复核', 尚缺内容: missing, 说明: reason,
    设计处理: scene.设计处理 || []});
  if (!page?.file || !page.endName || !scene.角色) return reject('缺少目标端、执行角色或页面入口', ['执行角色与目标端入口']);
  if (!scene.证据?.length || scene.证据.some(e => !e.路径 || !e.原文 || !/^[a-f0-9]{64}$/u.test(e.SHA256 || '')))
    return reject('来源缺少当前原文或版本哈希', ['当前证据原文和SHA256']);
  const related = scene.规则标识?.map(id => rules.get(id));
  if (!related?.length || related.some(r => !r)) return reject('场景未绑定当前规则', ['当前规则映射']);
  if (scene.证据.some(e => !related.some(r => r.来源?.some(s => s.路径 === e.路径 && s.SHA256 === e.SHA256 && s.原文 === e.原文))))
    return reject('场景证据与当前规则来源不一致', ['当前场景与规则来源映射']);
  // A shared renderer must not turn a backend ranking into a live contribution
  // board merely because both happen to have sort keys.
  const liveSorting = /排序|排名/u.test(scene.场景类型)
    && !/audience-viewers|contribution-rank/u.test(scene.页面[0]);
  try {
    if (!liveSorting) designScenario(scene, pages, rules);
    if (!scene.设计) designScopeScenario(scene, pages);
  } catch (error) { return reject(error.message); }
  const draft = scene.设计;
  if (!draft) return reject(scene.设计处理?.at(-1)?.原因 || '该类型尚无可执行设计',
    scene.设计处理?.at(-1)?.尚缺内容);
  // Field presence is a read-back observation, not the act of creating data.
  // This wording expresses the scenario independently from its noun label.
  if (scene.场景类型 === '字段存在') {
    const field = scene.参数.field;
    if (!field) return reject('缺少待观察字段', ['字段名称']);
    draft.用例描述 = `验证打开${page.name}后可查看${field}的已保存内容`;
    draft.验证用例子项 = `${field}回显`;
  }
  const checked = validateTestcaseRecords({测试用例: [{...draft, 序号: 1, 用例编号: 'AUTO-0001'}], 需求待确认: []}, language);
  if (checked.状态 !== '通过') {
    const issues = checked.问题.map(issue => issue.replaceAll('AUTO-0001', scene.场景标识));
    return {...reject('自动草稿未通过单条质量检查', issues), 质量问题: issues};
  }
  const contract = {前置条件: draft.前置条件, 操作步骤: draft.操作步骤,
    预期结果: draft.预期结果, 备注: draft.备注.filter(n => !/^优先级依据：/u.test(n))};
  const design = {...plan, 执行角色: scene.角色, 目标端: page.endName, 入口: page.file,
    场景: draft.用例描述, 验证子项: draft.验证用例子项, 用例类型: draft.用例类型,
    用例契约: contract, 优先级建议: draft.优先级,
    自动设计状态: '草稿已形成，待语义复核',
    尚缺内容: ['执行准备必要性及业务预期语义复核', '本条优先级及依据复核'],
    说明: '共用设计器已生成数据、动作和单一结果草稿；不得视为已复核或正式覆盖',
    设计处理: scene.设计处理};
  design.自动设计绑定 = {输入SHA256: hash([sourceScene, page, related]),
    契约SHA256: hash([design.执行角色, design.目标端, design.入口, design.场景, design.验证子项, contract])};
  return design;
}

export function designSourceContracts(library, pages, rules, language) {
  const ids = new Set();
  // Check the identity baseline before rendering even a representative.
  for (const scene of library.场景) {
    if (!scene.场景标识 || ids.has(scene.场景标识)) throw new Error('来源场景标识为空或重复');
    ids.add(scene.场景标识);
  }
  const representatives = selectDesignRepresentatives(library, pages);
  const checked = new Map(representatives.map(({scene}) => [scene.场景标识, designSourceContract(scene, pages, rules, language)]));
  const preflight = {说明: '代表场景在其余草稿生成前完成结构及语言检查；不代表模板或逐条业务语义已复核',
    代表场景: representatives.map(({scene, key}) => {
      const plan = checked.get(scene.场景标识);
      return {分组: key, 场景标识: scene.场景标识, 规则标识: scene.规则标识,
        来源位置: (scene.证据 || []).map(e => `${e.路径}；${e.位置 || e.页面 || ''}`),
        状态: plan.用例契约 ? '草稿结构通过，待语义复核' : plan.质量问题 ? '单条质量不通过，局部隔离' : '设计待补充',
        问题: plan.用例契约 ? [] : plan.尚缺内容};
    })};
  const plans = library.场景.map(scene => checked.get(scene.场景标识) || designSourceContract(scene, pages, rules, language));
  preflight.质量问题定位 = plans.filter(p => p.质量问题).map(p => ({场景标识: p.场景标识,
    规则标识: p.规则标识, 来源位置: p.来源.map(e => `${e.路径}；${e.位置 || e.页面 || ''}`),
    问题: p.质量问题, 处理: '修正本场景源设计及直接依赖；其他有效场景继续，不重建全部用例'}));
  return {schemaVersion: '1.0', 设计顺序: '只从当前来源场景及规则自动设计，不读取候选或历史用例',
    生成前检查: preflight, 场景契约: plans, 汇总: {来源场景: plans.length, 契约草稿: plans.filter(p => p.用例契约).length,
      待补设计: plans.filter(p => !p.用例契约).length, 已语义复核: 0, 正式用例: 0}};
}

export function selectDesignRepresentatives(library, pages) {
  const groups = new Map();
  for (const scene of library.场景) {
    const p = scene.参数 || {};
    const validity = ['有效', '无效', '范围内', '范围外'].includes(scene.结果) ? scene.结果 : '';
    const boundary = !Number.isFinite(p.value) ? '' : p.value === 0 ? '零值'
      : p.value === p.最小 ? '下界' : p.value === p.最大 || p.value === p.上限 ? '上界' : '其他取值';
    const sort = scene.场景类型 === '排序优先级' ? p.index === 0 ? '首排序键' : '次排序键' : '';
    // These keys select previews only, never infer business rules or coverage.
    const key = JSON.stringify([pages[scene.页面?.[0]]?.endName || '', scene.角色, scene.场景类型, validity, boundary, sort]);
    if (!groups.has(key)) groups.set(key, {scene, key});
  }
  return [...groups.values()];
}
