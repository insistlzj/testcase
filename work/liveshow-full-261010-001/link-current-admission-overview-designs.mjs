import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
// Business authority is MainBasis line 107. The current independent library
// supplies reviewed designs only; candidate JSON and exported books are not read.
const specs={user:['入会KTP正反图片完成可提交','入会SIM正反图片完成可提交','缺少姓名禁止提交','缺少电话禁止提交','缺少本人照片禁止提交','缺少证件正面照片禁止提交','缺少证件反面照片禁止提交','入会提交转公会初审','仅初审通过公会关系仍申请中','仅初审通过仍进入申请成为主播','终审通过公会关系变为已加入','终审通过获得主播中心入口'],guild:['公会初审通过转平台终审','入会证件正面分别查看','入会证件反面分别查看','入会待初审定位公会审核阶段','入会待终审定位平台审核阶段'],admin:['终审通过获得主播身份','终审通过加入申请公会','终审仅待审核可处理','后台历史申请公会初审结果取申请快照']};
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,library=JSON.parse(await fs.readFile(`${task}/independent-source-contracts.json`));
 const designs=specs[end].map(name=>library.场景契约.find(p=>p.验证子项===name&&!p.尚缺内容.length));
 if(designs.some(p=>!p))throw new Error(`${end}缺少本轮已先行设计的入会路径`);
 function author(r){
  if(!r.来源.some(e=>Number(e.位置.split(':').at(-1))===107))return [];
  return designs.filter(p=>!library.场景契约.some(existing=>existing.规则标识.includes(r.规则标识)&&existing.验证子项===p.验证子项&&!existing.尚缺内容.length)).map(p=>({执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,页面:p.页面,验证子项:p.验证子项,场景:p.场景,用例类型:p.用例类型,用例契约:structuredClone(p.用例契约),入口证据:[...p.来源,...(p.入口证据||[])],...(p.外部配合?{外部配合:structuredClone(p.外部配合)}:{}),...(p.状态转换?{状态转换:structuredClone(p.状态转换)}:{})}));
 }
 console.log(JSON.stringify({端:end,覆盖性质:'仅本端入会职责及可观察结果；不核销其他详细条款或声称三端状态闭环',...await publishSourceContracts(task,author,`${family}/link-current-admission-overview-designs.mjs`)}));
}
