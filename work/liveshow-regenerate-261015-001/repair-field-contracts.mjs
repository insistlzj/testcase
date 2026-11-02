import fs from'node:fs/promises';import{requirementBranchHash,sealCoverageBranches}from'../../scripts/requirement-traceability.mjs';import{preparationHash,selectPreparation,recordPreparationReview}from'../../scripts/execution-preparation.mjs';
const family=import.meta.dirname;
for(const slug of ['user','guild','admin']){
 const dir=family+'/'+slug,read=async n=>JSON.parse(await fs.readFile(dir+'/'+n));
 const [contracts,coverage,units,index]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','mainbasis-page-index.json'].map(read));let changed=new Set();
 for(const p of contracts.场景契约){
  if(!p.执行准备设计)continue;
  if(p.验证子项===p.用例契约.预期结果[0]){p.验证子项=p.验证子项.replace('不可编辑','只读限制');p.场景=p.场景.replace('不可编辑','只读限制');changed.add(p.场景标识);}
  const page=index.页面[p.页面[0]];
  if(['admin-host-balance-change-record.html','admin-guild-balance-change-record.html'].includes(p.页面[0])){
   page.name=page.object;
   p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s.replace('进入余额变更记录','进入'+page.object));
   p.用例契约.前置条件=p.用例契约.前置条件.map(s=>s.replace('本页目标记录R1',page.object.startsWith('主播')?'目标主播的记录R1':'目标公会的记录R1'));
   selectPreparation(p,p.用例契约.前置条件.map((条件,i)=>({条件,用途:i?'状态隔离':'入口权限',必要性:i?`只观察${page.object}中指定R1的当前类型`:'平台管理员从当前财务菜单进入',关联步骤:[1]})),{删去条件的影响:`缺少目标对象会混淆主播和公会的余额记录`,优先级判断:p.优先级依据});recordPreparationReview(p,`已核对本页${page.object}，以实际所属对象区分同名的余额记录入口和记录R1；只读展示约束保持原文，不混淆主播与公会数据。`);changed.add(p.场景标识);
  }
 }
 for(const row of coverage.逐项){let touched=false;for(const b of row.分支基线||[]){if(!changed.has(b.源场景标识))continue;const p=contracts.场景契约.find(p=>p.场景标识===b.源场景标识);b.用例契约=p.用例契约;touched=true;}
 if(touched){for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.状态='未覆盖';row.分支基线复核.内容SHA256=requirementBranchHash(units.find(u=>u.标识===row.来源标识),row);}}
 sealCoverageBranches(units,coverage);for(const[n,v]of Object.entries({'independent-source-contracts.json':contracts,'requirement-coverage.json':coverage,'mainbasis-page-index.json':index}))await fs.writeFile(dir+'/'+n,JSON.stringify(v,null,2)+'\n');console.log(slug,changed.size);
}
