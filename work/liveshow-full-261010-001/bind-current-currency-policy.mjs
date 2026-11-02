import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',version=await verifyMainBasis(process.cwd(),'liveshow-proto'),formal=version.baseline.文档[0];
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[units,coverage,contracts,extraction,index,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','mainbasis-page-index.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));
 const unit=units.find(u=>u.路径===formal.路径&&u.行===38),row=coverage.逐项.find(r=>r.来源标识===unit.标识);
 if(end==='guild'){
  row.状态='不适用';row.说明='当前MainBasis公会端全部字段和计算规则使用礼物金币、收益金币或虚拟金币；未登记美元支付或线下结算入口。统一美元的货币规则保留为关联证据，实际美元订单和主播/公会分成账户的观察归管理后台及用户充值范围，不把金币指标改成美元。';row.不适用依据={来源片段:unit.原文,原因:row.说明};
 }else{
  const points=end==='user'?['套餐支付金额与币种']:['原渠道全额退款金额','导入分成总金额'],selected=contracts.场景契约.filter(p=>!p.尚缺内容.length&&points.includes(p.验证子项));
  if(!selected.length)throw new Error('当前独立来源契约尚无可绑定的货币观察');
  const key=selected[0].页面[0],page=index.页面[key],id=`BR-${fingerprint([unit.标识,page.endName,'统一货币政策']).slice(0,14).toUpperCase()}`,evidence={路径:formal.路径,SHA256:formal['SHA-256'],位置:'MainBasis统一需求文档.md:38',原文:unit.原文,页面:key,证据类型:'MainBasis当前系统概要'};
  if(!extraction.规则.some(r=>r.规则标识===id))extraction.规则.push({规则标识:id,业务对象:'货币显示与结算',角色:page.role,页面:[key],字段:'币种',条款:unit.原文,上下文:unit.原文,章节:'系统概要货币政策',模型:{类型:'跨页面货币规则'},来源:[evidence],建模状态:'生成待复核',建模说明:'已对应到先行独立设计的美元字段契约；尚需核对全部端侧金额和实际结算观察，未声明完整覆盖'});
  row.分支基线??=[];row.结果基线??=[];
  for(const p of selected){
   if(!p.规则标识.includes(id))p.规则标识.push(id);if(!p.来源.some(e=>e.位置===evidence.位置))p.来源.push(evidence);
   const bid=`RB-${fingerprint([unit.标识,p.场景标识]).slice(0,16).toUpperCase()}`;if(row.分支基线.some(b=>b.标识===bid))continue;
   row.分支基线.push({标识:bid,来源片段:unit.原文,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:id});row.结果基线.push({标识:`RR-${fingerprint([bid]).slice(0,16).toUpperCase()}`,来源片段:unit.原文,结果说明:p.用例契约.预期结果[0],分支标识:[bid]});row.分支.push({标识:bid,来源片段:unit.原文,状态:'未覆盖',说明:'从当前概要及字段来源核对先行独立契约；同一观察结果复用原场景，不新增重复用例'});
  }
  const pending=`RB-${fingerprint([unit.标识,page.endName,'全量货币字段复核']).slice(0,16).toUpperCase()}`;
  if(!row.分支基线.some(b=>b.标识===pending)){row.分支基线.push({标识:pending,来源片段:unit.原文,执行角色:page.role,目标端:page.endName,入口:page.file,用例契约:{},尚缺内容:['前置条件','操作步骤','预期结果','核对该端全部金额字段、支付或实际结算币种的完整分支；不得将已覆盖字段子集等同于全局货币覆盖'],源场景标识:`SC-${pending.slice(3)}`,源规则标识:id});row.结果基线.push({标识:`RR-${fingerprint(pending).slice(0,16).toUpperCase()}`,来源片段:unit.原文,结果说明:'全局美元显示和结算剩余覆盖继续复核',分支标识:[pending]});row.分支.push({标识:pending,来源片段:unit.原文,状态:'未覆盖',说明:'剩余完整性复核未完成，非业务决定缺失'});}
  row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'从当前概要和当前字段来源独立核对并复用已先行设计的同一场景契约；不读取候选、Excel或历史结果，未完成的全局分支保留',内容SHA256:requirementBranchHash(unit,row)};
 }
 sealCoverageBranches(units,coverage);for(const[n,j]of[['requirement-coverage.json',coverage],['independent-source-contracts.json',contracts],['source-rule-extraction.json',extraction]])await save(`${task}/${n}`,j);
 const script=`${family}/bind-current-currency-policy.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前概要货币政策与先行来源契约核对',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,货币政策:row.状态,独立分支:row.分支基线?.length||0}));
}
