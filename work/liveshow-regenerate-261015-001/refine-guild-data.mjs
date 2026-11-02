import{refineContracts}from'./refine-source-contracts.mjs';
console.log(await refineContracts('guild',p=>{if(!p.说明.startsWith('已按当前条款“'))return;const before=JSON.stringify(p.用例契约);if(p.用例契约.操作步骤.includes('保留默认初始密码')){p.用例契约.操作步骤=p.用例契约.操作步骤.filter(s=>s!=='保留默认初始密码');p.用例契约.备注.push('测试数据：初始密码沿用当前默认123456//，本条不修改密码');}
if(p.规则标识.includes('BR-58E9782645E5E3')&&!p.用例契约.前置条件.includes('Ocean001为当前公会可选运营账号'))p.用例契约.前置条件.push('Ocean001为当前公会可选运营账号');
if(p.验证子项==='运营账号清空选择')p.用例契约.前置条件=p.用例契约.前置条件.map(s=>s.replace('当前公会运营账号已有多个被选中','当前公会运营账号Ocean001、Forest002均已选中'));
if(p.规则标识.includes('BR-7411644F049E8C')){p.用例契约.前置条件=p.用例契约.前置条件.map(s=>s.replace('10月10日、10月11日、11月1日','8月10日、8月11日、9月1日'));p.用例契约.预期结果=p.用例契约.预期结果.map(s=>s.replace('10月与11月','8月与9月').replace('10月10日、10月11日、11月1日','8月10日、8月11日、9月1日'));if(p.用例契约.操作步骤.includes('切换日数据')&&!p.用例契约.操作步骤.includes('选择8月10日至9月1日'))p.用例契约.操作步骤.splice(2,0,'选择8月10日至9月1日');}
if(JSON.stringify(p.用例契约)!==before)return p.说明+'；账号初始密码归入测试数据而不是无关检查步骤；账号选择明确可选对象；日数据明确日期范围，样本使用当前日期之前的月份。';}));
