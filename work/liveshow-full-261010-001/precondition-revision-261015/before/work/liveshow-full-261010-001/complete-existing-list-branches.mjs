import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
// Each entry explicitly pairs the original independently discovered obligation
// with a subsequently authored source contract. No candidate rows are read.
const pairs=new Map([
 ['SC-268DC65E14A66D','关注区同时限制关注与直播'],['SC-FBB1A45E2791F4','关注区同时限制关注与直播'],
 ['SC-D317644428A226','好友搜索不混入关注账号'],['SC-9BD46965A78106','系统通知只含当前接收账号'],
 ['SC-9C9BE2CF6E32E6','关系时间默认倒序'],['SC-3ECD6386B340DC','关系时间默认倒序'],['SC-1FAF278593949C','关系时间默认倒序'],
 ['SC-D83837DB7BA8FD','在会列表仅当前公会有效主播'],['SC-2A8EF11D0A1087','退会列表仅当前公会历史主播'],
 ['SC-1457D34994D698','公会详情不混入他会主播'],['SC-C402A599601A3C','已退公会不展示历史关系'],
]);
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[contracts,coverage,units,manifest]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),records=[];
 for(const [id,point]of pairs){const p=contracts.场景契约.find(p=>p.场景标识===id);if(!p||!p.尚缺内容.length)continue;
  const witness=contracts.场景契约.find(w=>!w.尚缺内容.length&&w.验证子项===point&&w.规则标识.some(r=>p.规则标识.includes(r)));
  if(!witness)continue;
  const old={场景标识:p.场景标识,规则标识:p.规则标识,来源:p.来源};Object.assign(p,witness,old,{尚缺内容:[],源场景类型:'原始列表分支逐条语义复核',说明:'当前原始条款已明确筛选对象、条件与结果，本条复用先行独立来源契约，未从候选用例回填'});
  for(const row of coverage.逐项){let change=false;for(const b of row.分支基线||[])if(b.源场景标识===id){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});change=true;}if(change)touched.add(row.来源标识);}
  records.push({原分支场景:id,独立契约场景:witness.场景标识,复核说明:'逐条核对原始列表筛选或排序义务，选择同源规则的先行独立契约，不新增重复用例'});
 }
 for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'逐条回读原始来源和先行独立列表契约，补齐原发现分支的数据及操作路径，其余缺口保留',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
 const record=`${task}/source-only-branch-completion.json`,prior=await read(record);prior.复核.push(...records);await save(record,prior);
 const script=`${family}/complete-existing-list-branches.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'原始列表分支逐条复核工具',允许定义业务规则:false});
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:end,补齐原始独立分支:records.length}));
}
