import fs from'node:fs/promises';import{fingerprint,requirementBranchHash,sealCoverageBranches}from'../../scripts/requirement-traceability.mjs';import{preparationHash,recordPreparationReview}from'../../scripts/execution-preparation.mjs';
const family=import.meta.dirname;
for(const slug of ['user','guild','admin']){
 const dir=family+'/'+slug,read=async n=>JSON.parse(await fs.readFile(dir+'/'+n));
 const [contracts,coverage,units]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(read));
 const changed=new Set();
 for(const p of contracts.场景契约.filter(p=>p.执行准备设计)){
  if(/字段呈现/u.test(p.验证子项)||p.用例契约.预期结果.some(x=>/默认值为(?:读取|使用)/u.test(x))){
   p.尚缺内容=['目标对象数据与实际进入路径尚待具体化；字段存在草稿不得替代可执行准备'];changed.add(p.场景标识);
  }
  if(['SC-D37886C9F27F9A','SC-EE6C9625B6F509'].includes(p.场景标识)){
   p.用例契约.备注=p.用例契约.备注.map(n=>n.replace('服务端生成时间','通知生成时间').replace('服务端时间','发生时间'));
   p.执行准备设计.契约SHA256=preparationHash(p);recordPreparationReview(p,'服务端生成时间与通知生成时间、服务端发生时间与发生时间在本页指向同一排序字段；统一同一组记录的输入名称后与同页同义规则合并，不多算用例');changed.add(p.场景标识);
  }
  if(p.页面[0]==='guild-home.html'&&p.验证子项==='幸运礼物收益不减返奖'){
   p.用例契约.操作步骤=['进入公会首页','查看当日收益'];p.用例契约.预期结果=['当日收益计算结果=10金币'];
   p.用例契约.备注[0]='测试数据：当前公会当日仅有本公会主播收到非运营账号成功送出价值1000金币的幸运礼物，赠送时已生效主播收益比例1%，返奖900金币；当日无其他收益';
   p.执行准备设计.契约SHA256=preparationHash(p);recordPreparationReview(p,'公会首页只观察当日收益，不虚构幸运礼物收益明细字段；范围限定当前公会当日，1000金币按1%形成10金币，返奖900金币不影响主播收益');changed.add(p.场景标识);
  }
 }
 for(const row of coverage.逐项){let touch=false;for(const b of row.分支基线||[]){if(!changed.has(b.源场景标识))continue;const p=contracts.场景契约.find(p=>p.场景标识===b.源场景标识);b.用例契约=p.用例契约;b.尚缺内容=p.尚缺内容;touch=true;}
  if(touch){for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;b.说明='源设计语义复核后重新绑定；不完整数据或入口仍隔离';}row.状态='未覆盖';row.分支基线复核.内容SHA256=requirementBranchHash(units.find(u=>u.标识===row.来源标识),row);}}
 sealCoverageBranches(units,coverage);
 await fs.writeFile(dir+'/independent-source-contracts.json',JSON.stringify(contracts,null,2)+'\n');await fs.writeFile(dir+'/requirement-coverage.json',JSON.stringify(coverage,null,2)+'\n');
 console.log(JSON.stringify({端:slug,语义修正:changed.size}));
}
