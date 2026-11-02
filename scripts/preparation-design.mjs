import {selectPreparation} from './execution-preparation.mjs';

// Profiles are explicit authored dependencies, keyed independently of titles.
// Selecting data establishes structure only; semantic review is a separate act.
export function selectPreparationProfile(plan, profile) {
 if(!profile?.标识||!Array.isArray(profile.选用)||!profile.选用.length)throw new Error('缺少明确准备设计标识或选用项');
 const selected=profile.选用.map(key=>{const row=profile.数据池[key];if(!row)throw new Error(`未知准备数据项：${key}`);return row;});
 const states=selected.filter(row=>['入口权限','状态隔离'].includes(row[1]));
 const data=selected.filter(row=>!['入口权限','状态隔离'].includes(row[1]));
 plan.准备设计标识=profile.标识;
 // Preserve unrelated trace notes and replace only data from this profile.
 const prior=plan.准备设计数据备注 || [];
 plan.用例契约.备注=(plan.用例契约.备注 || []).filter(n=>!prior.includes(n));
 plan.准备设计数据备注=data.map(row=>`测试数据：${row[0]}`);
 plan.用例契约.备注.push(...plan.准备设计数据备注);
 selectPreparation(plan,states.map(([条件,用途,必要性,关联步骤])=>{
  // Permission gates the entry. Other states require an authored step mapping.
  const links=关联步骤 || (用途==='入口权限'?[1]:null);
  if(!links)throw new Error('状态条件必须明确关联实际步骤，不能默认关联步骤1');
  return {条件,用途,必要性,关联步骤:links};
 }),{
  删去条件的影响:profile.删去条件的影响,优先级判断:profile.优先级判断});
 return plan;
}
