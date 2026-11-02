import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const notes=new Map([
 [555,'[当前批注原文] | 系统授权弹窗 | 模拟手机系统通知授权，按钮“不允许、允许”。 |'],
 [592,'[当前批注原文] 3. 进房演示固定为：Ayu 显示拉黑或踢出拦截，Intan 显示门票拦截；每次点击 Lala 时，密码房拦截和非粉丝团成员拦截交替显示；其他直播卡片直接进入。'],
 [961,'[当前批注原文] 3. 原型以 Toast 代替前往观看或分享的业务动作，仅模拟当前页领取状态；不实际发币、不持久化。'],
 [8068,'[当前批注原文] 2. 原型每次重新进入页面时，权限已锁定和正常视角交替展示。'],
 [8521,'[当前批注原文] 5. 原型每次重新进入页面时，锁定和未锁定视角交替展示。']
]);
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[units,cov,contracts,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));let n=0;
 for(const [line,text] of notes){const unit=units.find(x=>!x.风险&&x.行===line);if(unit?.原文!==text)throw Error('实现说明原文变化须重新复核：'+line);const row=cov.逐项.find(x=>x.来源标识===unit.标识);if(row.状态==='不适用'&&!row.原型模拟说明复核)continue;
  if(row.分支.some(x=>x.状态==='已设计'))throw Error('已有正式路径需先隔离，不能直接排除：'+line);
  const reason='本条全文明确只描述原型模拟机制，没有独立业务验收规则。不得将固定演示人名、交替拦截、模拟系统授权、不实际发币或刷新交替展示锁定写成业务预期；同页真实的通知授权、进房校验、金币入账、任务进度及权限规则仍分别保留设计和覆盖。';
  row.原型模拟说明复核??={原状态:row.状态,保留原分支标识:row.分支.map(x=>x.标识),依据:'EVID-01：Mock示例和当前模拟实现不能单独定义业务规则',来源去向:'关联实现说明，非正式业务用例；对应真实业务规则继续处理'};row.状态='不适用';row.说明=reason;row.不适用依据={来源片段:unit.原文,原因:reason};n++;
  for(const id of row.分支基线?.map(x=>x.源场景标识)||[]){const p=contracts.场景契约.find(x=>x.场景标识===id);if(p){p.实现说明复核={原始缺口:p.尚缺内容,处理:reason};}}
  if(row.分支.length){Object.assign(row.原型模拟说明复核,{原分支:row.分支,原分支基线:row.分支基线,原结果基线:row.结果基线,原锁定SHA256:row.分支基线锁定SHA256,原分支复核:row.分支基线复核});row.分支=[];delete row.分支基线;delete row.结果基线;delete row.分支基线锁定SHA256;delete row.分支基线复核;}
 }
 await save(`${task}/requirement-coverage.json`,cov);await save(`${task}/independent-source-contracts.json`,contracts);
 const script=`${family}/classify-pure-prototype-simulation-notes.mjs`;if(!manifest.输入文件.some(x=>x.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'三条纯原型模拟说明的业务来源边界复核',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,实现说明归档:n,删除原始证据:0,新增需求待确认:0}));
}
