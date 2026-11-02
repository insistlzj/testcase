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
  if (checked.状态 !== '通过') return {...reject('自动草稿未通过单条质量检查', checked.问题), 质量问题: checked.问题};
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
  const plans = library.场景.map(scene => {
    if (!scene.场景标识 || ids.has(scene.场景标识)) throw new Error('来源场景标识为空或重复');
    ids.add(scene.场景标识);
    return designSourceContract(scene, pages, rules, language);
  });
  return {schemaVersion: '1.0', 设计顺序: '只从当前来源场景及规则自动设计，不读取候选或历史用例',
    场景契约: plans, 汇总: {来源场景: plans.length, 契约草稿: plans.filter(p => p.用例契约).length,
      待补设计: plans.filter(p => !p.用例契约).length, 已语义复核: 0, 正式用例: 0}};
}
