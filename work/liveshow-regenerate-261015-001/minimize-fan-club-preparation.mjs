import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/minimize-fan-club-preparation.mjs';
const review='逐项执行准备必要性复核：所有卡片场景需要当前有效团籍和目标身份，但只有名称和头像断言才准备对应显示值；团等级只配置团等级门槛，个人等级只配置个人门槛，两类等级隔离场景才同时配置两类。消除未观察图片及另一套等级配置前置，不改变任何业务输入、预期结果或场景稳定标识。';
console.log(await refineContracts('user',p=>{
 if(!p.页面.includes('my-fan-clubs.html')||!p.说明?.includes('四种独立指标'))return;
 const before=JSON.stringify(p.用例契约.前置条件);
 p.用例契约.前置条件=p.用例契约.前置条件.map(s=>{
  if(s.startsWith('U1当前只有目标主播H1粉丝团F1的有效团籍')){
   let next='U1当前只有目标主播H1粉丝团F1的有效团籍，已记录H1和F1实际ID';
   if(p.验证子项==='粉丝团所属主播名称')next+='；H1当前名称为主播甲';
   if(p.验证子项==='粉丝团当前名称')next+='；F1当前名称为星河团甲';
   if(p.验证子项==='粉丝团所属主播头像')next+='；H1当前头像为执行前已记录的实际测试头像A';
   return next;
  }
  if(s.startsWith('平台准备人员已通过等级配置设置粉丝团等级门槛')){
   if(p.验证子项==='两类等级配置隔离')return s;
   if(p.验证子项==='个人粉丝等级边界')return '平台准备人员已通过个人粉丝等级配置设置一级0、二级200、三级500，其他已有等级大于1000且递增；对应图片有效，配置保存后核对生效，期间没有变更';
   return '平台准备人员已通过粉丝团等级配置设置一级0、二级100、三级300，其他已有等级大于1000且递增；对应图片有效，配置保存后核对生效，期间没有变更';
  }
  return s;
 });
 if(before===JSON.stringify(p.用例契约.前置条件))return;
 if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
 return p.说明+' '+review;
}));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮粉丝团卡片设计前置必要性复核工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
