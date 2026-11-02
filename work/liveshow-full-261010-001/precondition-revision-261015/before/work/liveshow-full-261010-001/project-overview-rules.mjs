import fs from 'node:fs/promises';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001',version=await verifyMainBasis(process.cwd(),'liveshow-proto'),formal=version.baseline.文档[0];
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const excluded=new Map([
 [21,'参与方定义：用于标识执行角色与规则归属，不单独承诺动作或可观察结果；具体业务动作在下文需求分支保留'],
 [22,'参与方定义：说明主播身份及职责；入会、认证和开播规则由后文独立分支承载，此行不另造展示用例'],
 [23,'参与方定义：说明公会长与公会端职责；具体权限与管理功能另有当前业务分支'],
 [24,'参与方定义：说明平台与线下财务职责，作为端与角色映射依据，不另造平台界面步骤'],
 [36,'应用商店发布区域规则归属发行验证；本批三端业务模块没有商店操作入口，保留规则与发布验证去向，不扩大成第三方商店测试'],
]);
for(const slug of ['user','guild','admin']){
 const task=`${family}/${slug}`,[units,coverage,contracts,extraction,index]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','mainbasis-page-index.json'].map(n=>read(`${task}/${n}`)));
 const end=index.页面[Object.keys(index.页面)[0]].endName,touched=new Set();let added=0;
 for(const [line,reason]of excluded){const unit=units.find(u=>u.路径===formal.路径&&u.行===line),row=coverage.逐项.find(r=>r.来源标识===unit.标识);if(row.状态==='未覆盖'&&!row.分支.length){row.状态='不适用';row.说明=reason;row.不适用依据={来源片段:unit.原文,原因:reason};}}
 for(const line of [28,30,32]){
  const unit=units.find(u=>u.路径===formal.路径&&u.行===line),row=coverage.逐项.find(r=>r.来源标识===unit.标识),target=line===28?'用户App':line===30?'公会App':'管理后台';
  if(target!==end&&row.状态==='未覆盖'){row.状态='不适用';row.说明=`本条明确${target}语言范围，当前端为${end}；作为公共关联证据保留，本端不重复生成其他端语言设置用例`;row.不适用依据={来源片段:unit.原文,原因:row.说明};continue;}
  if(target!==end)continue;
  const pageKey=slug==='user'?'settings.html':slug==='guild'?'guild-settings.html':'admin-dashboard.html',page=index.页面[pageKey];
  const languages=slug==='admin'?['中文']:['中文','English','Bahasa Indonesia','Bahasa Melayu'];
  const sourceId=`BR-${fingerprint([unit.标识,end,'语言政策']).slice(0,14).toUpperCase()}`;
  if(!extraction.规则.some(r=>r.规则标识===sourceId))extraction.规则.push({规则标识:sourceId,业务对象:page.object,角色:page.role,页面:[pageKey],字段:'端口语言',条款:unit.原文,上下文:unit.原文,章节:'系统概要语言政策',模型:{类型:'端侧语言设置'},来源:[{路径:formal.路径,SHA256:formal['SHA-256'],位置:`MainBasis统一需求文档.md:${line}`,原文:unit.原文,页面:pageKey,证据类型:'MainBasis当前批注'}],建模状态:'已结构化',建模说明:'当前系统概要语言规则已定位实际端侧入口，独立设计语言切换与显示结果'});
  for(const language of languages){
   const contract={前置条件:[`执行角色为${page.role}，当前账号可正常登录${end}`,slug==='admin'?'设备系统语言设为English':'当前应用语言与本次目标语言不同'],操作步骤:slug==='admin'?['进入管理后台工作台','查看侧栏用户管理入口文本']:[`进入${page.name}页面`,'点击语言入口',`选择${language}`,`查看${page.name}中的当前语言显示`],预期结果:[slug==='admin'?'用户管理入口文本为中文“用户管理”':`当前语言显示${language}`]};
   const id=`SC-${fingerprint([sourceId,language,contract]).slice(0,14).toUpperCase()}`;if(contracts.场景契约.some(s=>s.场景标识===id))continue;
   const item={场景标识:id,规则标识:[sourceId],源场景类型:'概要语言端侧投影',来源:extraction.规则.find(r=>r.规则标识===sourceId).来源,页面:[pageKey],执行角色:page.role,目标端:end,入口:page.file,用例契约:contract,验证子项:`${language}语言${slug==='admin'?'固定':'切换'}`,场景:`验证${end}按概要语言政策${slug==='admin'?'显示中文':`切换为${language}`}`,用例类型:'功能需求',尚缺内容:[],说明:'概要确定目标端语言范围；设置页当前批注及实际控件确定用户与公会端入口；后台侧栏当前控件文本提供中文观察位置'};
   contracts.场景契约.push(item);added++;
   row.分支基线??=[];row.结果基线??=[];
   const bid=`RB-${fingerprint([unit.标识,id]).slice(0,16).toUpperCase()}`;row.分支基线.push({标识:bid,来源片段:unit.原文,执行角色:item.执行角色,目标端:end,入口:item.入口,用例契约:contract,尚缺内容:[],源场景标识:id,源规则标识:sourceId});row.结果基线.push({标识:`RR-${fingerprint([id,'语言结果']).slice(0,16).toUpperCase()}`,来源片段:unit.原文,结果说明:contract.预期结果[0],分支标识:[bid]});row.分支.push({标识:bid,来源片段:unit.原文,状态:'未覆盖',说明:'概要规则已投影到当前端入口，契约先锁定后渲染'});touched.add(unit.标识);
  }
 }
 for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'系统概要优先规则结合当前MainBasis端侧入口独立设计；从来源拆分而非由候选回填，其他概要条款保持待处理',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 sealCoverageBranches(units,coverage);for(const [name,data]of [['requirement-coverage.json',coverage],['independent-source-contracts.json',contracts],['source-rule-extraction.json',extraction]])await save(`${task}/${name}`,data);
 const manifest=await read(`${task}/generation-input-manifest.json`),script=`${family}/project-overview-rules.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮概要端侧投影工具',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:end,新增概要契约:added}));
}
