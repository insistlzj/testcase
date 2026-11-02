import fs from 'node:fs/promises';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p));
const save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const states=await read(`${family}/reviewed-state-transitions.json`);
for(const end of ['user','guild']){
 const task=`${family}/${end}`;
 const [contracts,coverage,units,manifest]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));
 const touched=new Set();let changed=0;
 for(const p of contracts.场景契约){
  if(end==='user'&&['公会驳回J1后本人时间线显示驳回','公会驳回J1后本人看到本单理由','公会驳回J1后本人可重新申请'].includes(p.验证子项)){
   const before=fingerprint(p.用例契约);
   p.用例契约.前置条件=p.用例契约.前置条件.map(s=>s==='外部配合：公会驳回申请'?'外部配合：公会初审驳回':s);
   if(before!==fingerprint(p.用例契约)){
    changed++;
    for(const row of coverage.逐项){let update=false;for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.用例契约=p.用例契约;update=true;}if(update)touched.add(row.来源标识);}
   }
  }
  if(end==='user'&&p.验证子项==='全部任务采用本页配置顺序'){
   const before=fingerprint(p.用例契约);
   p.用例契约.操作步骤=['进入全部任务页面','查看任务自上而下的顺序'];
   if(before!==fingerprint(p.用例契约)){
    changed++;
    for(const row of coverage.逐项){let update=false;for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.用例契约=p.用例契约;update=true;}if(update)touched.add(row.来源标识);}
   }
  }
  if(end==='guild'&&['首次提交入会申请进入公会审核中','平台驳回后新单重新进入公会审核','平台通过本单后公会已通过列表保留J1','主播提交退会申请进入公会审核中'].includes(p.验证子项)){
   const before=fingerprint(p.用例契约);
   p.用例契约.前置条件=p.用例契约.前置条件.map(s=>s.replace('U1(ID1001，Alpha)账号正常','U1(ID1001，Alpha)为未入会的正常普通用户'));
   if(p.验证子项==='平台通过本单后公会已通过列表保留J1'){
    p.用例契约.操作步骤=['进入入会申请列表','点击已通过状态按钮','查看本次申请J1的申请卡片'];
    p.用例契约.预期结果=['已通过申请列表包含本次申请J1'];
   }
   if(p.验证子项==='主播提交退会申请进入公会审核中')p.用例契约.预期结果=['退会申请L1的申请状态显示待审核'];
   if(before!==fingerprint(p.用例契约)){
    changed++;
    for(const row of coverage.逐项){let update=false;for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.用例契约=p.用例契约;update=true;}if(update)touched.add(row.来源标识);}
   }
  }
  const device=['新设备登录使旧会话失效','D2成功登录后显示本人用户ID','D2成功登录后显示本人公会长ID'].includes(p.验证子项);
  const purchase=end==='user'&&p.验证子项==='取消装扮购买不新增持有道具';
  if((!device&&!purchase)||p.尚缺内容.length)continue;
  const state=states.状态转换.find(s=>s.状态转换标识===(purchase?'ST-B533E944AEFF6043':end==='user'?'ST-A1F4932B3056FF89':'ST-513AAE88B7882416'));
  const old=fingerprint([p.执行角色,p.用例契约,p.状态转换标识,p.外部配合]);
  p.原状态绑定前设计??=structuredClone(p.用例契约);
  p.执行角色=state.执行角色;
  if(device){
   const steps=[];for(const s of p.用例契约.操作步骤){const m=s.match(/^在设备D2输入(手机号|密码|登录账号|账号)/);if(m&&!steps.at(-1)?.startsWith(`在设备D2清空${m[1]}`))steps.push(`在设备D2清空${m[1]}输入框`);steps.push(s);}p.用例契约.操作步骤=steps;
  }
  if(device&&p.外部配合){p.原状态绑定前外部配合??=structuredClone(p.外部配合);delete p.外部配合;}
  p.状态转换=Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,state[k]]));
  p.状态转换标识=state.状态转换标识;
  if(!state.关联场景.includes(p.场景标识))state.关联场景.push(p.场景标识);
  if(old===fingerprint([p.执行角色,p.用例契约,p.状态转换标识,p.外部配合]))continue;
  changed++;
  for(const row of coverage.逐项){let update=false;for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.执行角色=p.执行角色;b.用例契约=p.用例契约;update=true;}if(update)touched.add(row.来源标识);}
 }
 for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'直接复核当前单设备、取消购买及申请观察条款；本人双设备操作不重复登记外部执行者，申请材料限定未入会普通用户，平台通过只观察已通过列表本单，未新增业务预期',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 sealCoverageBranches(units,coverage);
 await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
 const script=`${family}/bind-reviewed-device-and-purchase-paths.mjs`;
 if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前双设备登录及取消购买状态绑定',允许定义业务规则:false});
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));
 await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:end,绑定路径:changed}));
}
await save(`${family}/reviewed-state-transitions.json`,states);
