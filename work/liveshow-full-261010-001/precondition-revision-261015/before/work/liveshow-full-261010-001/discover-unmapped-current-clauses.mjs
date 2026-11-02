import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',version=await verifyMainBasis(process.cwd(),'liveshow-proto'),formal=version.baseline.文档[0],text=await fs.readFile(formal.路径,'utf8');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const locations=new Map();let currentPage=null,currentSection='';
for(const [i,line]of text.split(/\r?\n/).entries()){
 const header=line.match(/^## (.+\.html) \/ /);if(header)currentPage=header[1];
 if(line.startsWith('### '))currentSection=line.slice(4);
 locations.set(i+1,{page:currentPage,section:currentSection});
}
const associated=(line,end,index)=>{
 const direct=locations.get(line)?.page;if(direct&&index.页面[direct])return direct;
 const section=locations.get(line)?.section||'';
 const choices=end==='user'?/3\\\.1|公会/u.test(section)?['guild-application-form.html']:/3\\\.2|开播/u.test(section)?['start-live-settings.html']:/3\\\.3|社交/u.test(section)?['direct-message.html']:/3\\\.4|处置/u.test(section)?['live-room-user-report.html']:/3\\\.6|收益/u.test(section)?['live-data.html']:['recharge.html','live-room.html']:end==='guild'?/3\\\.7|运营账号/u.test(section)?['guild-operation-account-detail.html']:/3\\\.2|开播/u.test(section)?['guild-host-detail.html']:/3\\\.6|收益/u.test(section)?['guild-income.html']:['guild-join-review-detail.html']: /3\\\.4|处置/u.test(section)?['admin-report-detail.html']:/3\\\.6|收益/u.test(section)?['admin-settlement-record.html']:/3\\\.7|运营账号/u.test(section)?['admin-operation-account-detail.html']:['admin-host-review-detail.html'];
 return choices.find(k=>index.页面[k])||Object.keys(index.页面)[0];
};
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[units,coverage,extraction,index,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','source-rule-extraction.json','mainbasis-page-index.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));let count=0,counter=0;
 for(const unit of units){
  const row=coverage.逐项.find(r=>r.来源标识===unit.标识),rawHolder=row.分支基线?.length&&row.分支基线.every(b=>b.尚缺内容?.includes('逐结果语义拆分未完成；当前仅保留待解析来源，不能声称完整独立场景库'));
  if(unit.路径!==formal.路径||row.状态!=='未覆盖'||(row.分支基线?.length&&!rawHolder))continue;
  if(unit.原文.startsWith('[原型实现缺口]')){row.说明='当前实现差异作为反证保留，不单独定义业务预期；对应当前批注规则继续设计，未声称已修复或动态验证。';counter++;continue;}
  const existing=extraction.规则.find(r=>r.来源.some(e=>Number(e.位置.split(':').at(-1))===unit.行));
  const key=existing?.页面[0]||associated(unit.行,end,index),page=index.页面[key],id=existing?.规则标识||`BR-${fingerprint([unit.标识,page.endName,'保留未解析当前条款']).slice(0,14).toUpperCase()}`;
  if(!existing)extraction.规则.push({规则标识:id,业务对象:page.object,角色:page.role,页面:[key],字段:'',条款:unit.原文,上下文:unit.原文,章节:locations.get(unit.行)?.section||'系统概要',模型:{类型:'当前来源尚未完成语义拆分'},来源:[{路径:formal.路径,SHA256:formal['SHA-256'],位置:`MainBasis统一需求文档.md:${unit.行}`,原文:unit.原文,页面:key,证据类型:'当前MainBasis全文条款'}],建模状态:'生成待复核',建模说明:'关联页仅用于定位模块；执行角色、实际入口和结果尚未确认映射，不得据此生成正式用例或声明完整覆盖'});
  if(row.分支.some(b=>b.状态==='已设计'))throw new Error('待解析来源不应已有正式设计绑定');
  for(const field of ['结果基线','分支基线','分支基线复核','分支基线锁定SHA256'])delete row[field];
  row.分支=[];row.关联规则=[...new Set([...(row.关联规则||[]),id])];
  row.说明='当前原文已完整保留，逐结果语义拆分和角色入口映射尚未完成。只作为待拆分条款，不建立虚假的结果基线、不计作结果候选，不作为业务待确认。';count++;
 }
 sealCoverageBranches(units,coverage);await save(`${task}/requirement-coverage.json`,coverage);await save(`${task}/source-rule-extraction.json`,extraction);
 const script=`${family}/discover-unmapped-current-clauses.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前全文遗漏条款保留及待解析登记',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,新保留待解析来源:count,实现反证:counter,新增正式用例:0}));
}
