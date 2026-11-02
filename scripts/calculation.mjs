// A calculation is a small data expression, never executable source code.
export function evaluateCalculation(node, variables) {
  if (node && Object.hasOwn(node, "变量")) {
    if (!Object.hasOwn(variables, node.变量) || !Number.isFinite(variables[node.变量])) throw new Error(`缺少数值变量：${node.变量}`);
    return variables[node.变量];
  }
  if (!node || !Array.isArray(node.参数) || node.参数.length < 2) throw new Error("计算表达式必须有运算及至少两个参数");
  const values = node.参数.map((item) => evaluateCalculation(item, variables));
  let value;
  switch (node.运算) {
    case "+": value = values.reduce((sum, item) => sum + item, 0); break;
    case "*": value = values.reduce((product, item) => product * item, 1); break;
    case "min": value = Math.min(...values); break;
    case "max": value = Math.max(...values); break;
    case "ceil":
    case "round": {
      const [amount, places] = values;
      if (values.length !== 2 || amount < 0 || !Number.isInteger(places) || places < 0 || places > 6) throw new Error("四舍五入仅支持非负统计值和 0 至 6 位精度；金额规则须另行明确");
      value = Number(new Intl.NumberFormat('en-US', { useGrouping: false, maximumFractionDigits: places, roundingMode: node.运算 === 'ceil' ? 'ceil' : 'halfExpand' }).format(amount));
      break;
    }
    case "-": value = values.slice(1).reduce((result, item) => result - item, values[0]); break;
    case "/":
      if (values.slice(1).includes(0)) throw new Error("零分母必须单独设计有依据的处理分支");
      value = values.slice(1).reduce((result, item) => result / item, values[0]);
      break;
    default: throw new Error(`不支持的运算：${node.运算}`);
  }
  if (!Number.isFinite(value)) throw new Error("计算结果不是有限数值");
  return value;
}


export function calculationSpecIssues(calculation) {
  const issues = [], variables = {};
  for (const field of ['公式','数据范围','结果单位']) if (!String(calculation?.[field] || '').trim()) issues.push(`计算缺少${field}`);
  if (!Array.isArray(calculation?.变量) || !calculation.变量.length) issues.push('计算缺少业务变量');
  for (const variable of calculation?.变量 || []) {
    if (!variable.名称 || !variable.业务含义 || !variable.单位 || !Number.isFinite(variable.数值)) issues.push('计算变量缺少业务含义、单位或有限数值');
    if (Object.hasOwn(variables, variable.名称)) issues.push('计算变量名称重复');
    variables[variable.名称] = variable.数值;
  }
  try {
    const actual = evaluateCalculation(calculation?.表达式, variables);
    if (!Number.isFinite(calculation.最终值) || Math.abs(actual-calculation.最终值)>1e-9*Math.max(1,Math.abs(actual))) issues.push('公式独立复算与最终值不一致');
  } catch (error) { issues.push(error.message); }
  return issues;
}

// A deliberately small arithmetic grammar; other operations require the
// existing named-variable expression tree. Never execute formula source text.
function literalExpression(source) {
  const tokens = source.match(/\d+(?:\.\d+)?|[()+*/-]/gu) || [];
  if (tokens.join('') !== source.replace(/\s/gu,'')) throw new Error('算式包含不支持的符号');
  let index = 0;
  const atom = () => {
    if (tokens[index] === '-') {index++; return -atom();}
    if (tokens[index] === '(') {index++; const n=add();if(tokens[index++]!==')')throw new Error('算式括号不完整');return n;}
    const token=tokens[index++];if(!/^\d+(?:\.\d+)?$/u.test(token || ''))throw new Error('算式缺少数值');return Number(token);
  };
  const multiply = () => {let n=atom();while(['*','/'].includes(tokens[index])){const op=tokens[index++],v=atom();if(op==='/'&&v===0)throw new Error('零分母必须明确设计');n=op==='*'?n*v:n/v;}return n;};
  const add = () => {let n=multiply();while(['+','-'].includes(tokens[index])){const op=tokens[index++],v=multiply();n=op==='+'?n+v:n-v;}return n;};
  const value=add();if(index!==tokens.length||!Number.isFinite(value))throw new Error('算式无法复算');return value;
}

export function calculationIssues(testcase) {
  const result = String(testcase.预期结果?.[0] || '');
  const proofs = (testcase.备注 || []).filter(n=>String(n).startsWith('计算依据：'));
  if (!proofs.length && !/(?:\d\s*[+×÷*/-]\s*\d\s*=|代入|合计结果|计算结果)/u.test(result)) return [];
  const setup = [...(testcase.前置条件 || []),...(testcase.操作步骤 || []),...(testcase.备注 || []).filter(n=>/^测试数据：/u.test(String(n)))].join(' ');
  // IDs and dates have no measurement unit and cannot establish operands.
  const samples=[...setup.matchAll(/(?<![\w.])(-?\d+(?:\.\d+)?)\s*(虚拟金币|真实金币|金币|钻石|USD|IDR|人民币|元|%|分钟|小时|秒|毫秒|件|个|人|天|条|场|次)(?![A-Za-z])/gu)];
  const values=samples.map(m=>Number(m[1]));
  const issues=[];
  if (proofs.length) {
    if(proofs.length!==1)return ['计算依据必须唯一'];
    let calculation;try{calculation=JSON.parse(proofs[0].slice('计算依据：'.length));}catch{return ['计算依据不是合法结构化数据'];}
    issues.push(...calculationSpecIssues(calculation));
    for(const variable of calculation?.变量 || []) {
      const unit=String(variable.单位 || '').split('/')[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      const matches=[...setup.matchAll(new RegExp('(?<![\\w.])(-?\\d+(?:\\.\\d+)?)\\s*'+unit,'gu'))];
      if(!unit||!matches.some(m=>Number(m[1])===variable.数值))issues.push(`具体测试数据缺少变量${variable.名称}的数值及单位`);
    }
    const displayed=[...result.matchAll(/[=＝]\s*(-?\d+(?:\.\d+)?)/gu)].at(-1)?.[1];
    if(displayed===undefined||Number(displayed)!==calculation.最终值)issues.push('预期最终值与计算依据不一致');
    return issues;
  }
  if(values.length<2)issues.push('逻辑校验缺少具体测试数据（须带业务单位），账号编号不能作为计算变量');
  const equation=result.replaceAll('×','*').replaceAll('÷','/').match(/([-\d.()\s+*/]+)[=＝]\s*(-?\d+(?:\.\d+)?)/u);
  if(!equation||!/[+*/-]/u.test(equation[1].trim().slice(1)))return [...issues,'计算缺少可独立复算的算式，复杂运算须提供计算依据'];
  for(const raw of equation[1].match(/\d+(?:\.\d+)?/gu)||[])if(!values.includes(Number(raw)))issues.push(`具体测试数据缺少算式输入${raw}`);
  try{const actual=literalExpression(equation[1]);if(Math.abs(actual-Number(equation[2]))>1e-9*Math.max(1,Math.abs(actual)))issues.push('公式独立复算与预期最终值不一致');}catch(error){issues.push(error.message);}
  return [...new Set(issues)];
}
