import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',v=await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const text=await fs.readFile(v.baseline.文档[0].路径,'utf8'),lines=text.split('\n');
let section='',page='';const context=new Map();for(const [i,line] of lines.entries()){if(line.startsWith('## '))page=line;if(/^#{2,3} /.test(line))section=line;context.set(i+1,{section,page});}
const conditionalScenes=new Map([[1391,'从我的进入时展示本人的粉丝，是入口与数据归属规则'],[3543,'无主播身份时两种入口均转申请页，是身份条件与跳转规则'],[4441,'首次第三方授权成功后进入资料补全，是首次账号流程条件'],[5122,'首次登录后先说明通知用途，是通知授权的先后顺序'],[5354,'赠送礼物金币不足进入直播间快捷充值，是余额不足分支']]);
const overviewLabels=new Map([[166,'- 公会创建：'],[169,'- 公会状态：'],[176,'- 公会长账号：'],[178,'- 公会长账号状态：'],[221,'- 平台、公会对主播开播权限的管理规则：']]);
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[units,cov,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));let n=0,restored=0;
 for(const unit of units){if(unit.风险)continue;const row=cov.逐项.find(r=>r.来源标识===unit.标识);
  if(conditionalScenes.has(unit.行)){
   if(row.状态==='不适用'&&row.不适用依据?.原因?.includes('场景')){row.场景分类复核={原分类:row.不适用依据,当前依据:conditionalScenes.get(unit.行),处理:'恢复独立业务分支设计；不把条件和明确结果当作纯场景背景'};delete row.不适用依据;row.状态='未覆盖';row.说明=conditionalScenes.get(unit.行)+'；继续按当前源条款设计独立路径';restored++;}
   continue;
  }
  if(row.状态!=='未覆盖'||row.分支.length)continue;
  let reason='';const c=context.get(unit.行);
  if(overviewLabels.get(unit.行)===unit.原文)reason='本行仅为系统概要后续子条款的分类标签，没有独立状态、动作、条件或结果；作为业务对象上下文保留，其下创建、账号、状态和权限规则仍分别处理，不以标签分类核销子条款。';
  else if(unit.原文.startsWith('[原型实现缺口]'))reason='本条明确登记为原型实现缺口，描述当前模拟实现不足，不单独定义验收预期；保留为实现复核线索，同页对应当前字段、业务规则和交互条款仍逐项保留覆盖缺口。';
  else if(/^### 场景(?:描述)?$/.test(c.section)&&unit.原文.startsWith('[当前批注原文]'))reason=`本条位于${c.page}的${c.section}，用于说明执行角色、页面用途和任务上下文，没有独立结果、计算或状态承诺；保留为角色与入口映射证据，同页字段、业务及交互逐项覆盖，不用笼统“查看页面正常”生成一条用例替代。`;
  if(!reason)continue;row.状态='不适用';row.说明=reason;row.不适用依据={来源片段:unit.原文,原因:reason};n++;
 }
 await save(`${task}/requirement-coverage.json`,cov);
 const script=`${family}/classify-source-context-units.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前场景背景与原型实现说明逐条职责分类',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,场景背景及实现说明归档:n,恢复条件结果条款:restored,删除原始证据:0}));
}
