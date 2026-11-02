import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',version=await verifyMainBasis(process.cwd(),'liveshow-proto'),formal=version.baseline.文档[0].路径;
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
for(const end of ['guild','admin']){
 const task=`${family}/${end}`,[units,coverage,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));let n=0;
 for(const unit of units.filter(u=>u.路径===formal&&[117,118].includes(u.行))){
  if(!unit.原文.includes('用户APP'))throw Error('本轮来源定位发生变化');
  const row=coverage.逐项.find(r=>r.来源标识===unit.标识);
  if(row.分支?.some(b=>b.状态==='已设计'))throw Error('不得覆盖已有本端设计，须先逐条核对');
  row.状态='不适用';row.说明='本条明确规定用户App正常/封禁账号的登录结果，正式操作及观察归用户App普通用户和主播本人路径；保留为本端账号处置或关联账号状态的证据，不能将其改写为公会App或管理后台登录规则。本端处置动作及其他结果在各自页面独立覆盖。';
  row.不适用依据={来源片段:unit.原文,原因:row.说明,观察归属:'用户App',关联用途:'账号状态的跨端业务依据，非本端登录操作'};n++;
 }
 sealCoverageBranches(units,coverage);await save(`${task}/requirement-coverage.json`,coverage);
 const script=`${family}/classify-user-app-login-evidence.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前概要用户App登录规则观察归属复核',允许定义业务规则:false});
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:end,关联证据保留并归用户App观察:n}));
}
