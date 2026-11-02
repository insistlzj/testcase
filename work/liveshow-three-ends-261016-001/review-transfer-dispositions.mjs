import fs from 'node:fs/promises';
import {reviewHash} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-three-ends-261016-001/basis';
const units=JSON.parse(await fs.readFile(base+'/context-units.json'));
const report=JSON.parse(await fs.readFile(base+'/context-transfer.json'));
const rows=new Map(report.逐项.map(x=>[x.来源标识,x]));
const summary=units.目标.filter(t=>t.路径.endsWith('/系统概要 .md'));
const targetEnd=source=>source.includes('/01-')?'01-用户主播App':source.includes('/02-')?'02-公会App':'03-管理后台';
const currentAnnotation=units.目标.filter(t=>/\/0[123]-/u.test(t.路径)&&!t.原文.startsWith('- ')&&!t.原文.startsWith('{'));
const tokenise=text=>new Set([...String(text).matchAll(/[\p{Script=Han}]{2,}|[A-Za-z][A-Za-z0-9_-]+/gu)].flatMap(m=>{const x=m[0];return /[\p{Script=Han}]/u.test(x)?Array.from({length:Math.max(0,x.length-1)},(_,i)=>x.slice(i,i+2)):[x.toLowerCase()];}));
function related(source,candidates){const tokens=tokenise(source),rank=candidates.map(t=>({t,score:[...tokenise(t.原文)].filter(x=>tokens.has(x)).length})).filter(x=>x.score>2).sort((a,b)=>b.score-a.score);return rank.slice(0,3).map(x=>x.t);}
const known=[
 [/提现|结算申请|分账|分成规则|没收|冻结中金额|应付额/u,/不提供线上结算|线下与主播|不计算具体的分成|分成比例和应结/u,'结算责任及申请审批以系统概要3.6.2的线下结算、上传结果和不计算具体分成金额为准；旧派生文档不能另建线上提现审批或商品分成系统。'],
 [/邀请码|邀请绑定|邀请.*奖励|返利|邀请.*充值|拉新/u,/邀请|10 金币/u,'邀请采用系统概要3.8的安装链接归因、注册成功一次奖励10金币；不沿用旧派生清单的手填码、充值返利或后台改绑设定。'],
 [/账号状态|封禁类型|永久封禁|申诉恢复|禁言中|封禁申诉/u,/账号状态|封禁账号|封禁后|正常.*封禁/u,'账号状态及封禁后果采用系统概要的正常/封禁、强制下线和旧请求拒绝；不能将直播场次禁言状态并入账号枚举，也不推定申诉、没收、补偿流程。'],
 [/马甲|运营账号|虚拟金币/u,/运营账号|虚拟金币|平台不创建/u,'运营账号由公会创建、发币，平台仅管理状态和权限；虚拟金币分账户且不计真实统计，采用系统概要3.7及当前专用页面规则。'],
 [/申请.*主播|成为主播|已加入工会|开通直播权限|入会|退会/u,/初审|终审|主播身份|入会申请|退会/u,'身份采用公会初审、平台终审通过后同时入会并获得主播身份；审批单重新提交和失效按当前概要，旧派生表述不另外增加认证或提现审批阶段。'],
 [/RTP|幸运礼物|返奖|1%|不足 1|小数直接舍去/u,/幸运礼物|返奖|主播收益/u,'幸运礼物按送出价值与生效比例计算主播收益，送出和返奖分别留流水；初始概率是当前概要已写明的初始值，不能当成固定不变阈值或未定义的舍入规则。'],
 [/私信|好友|拉黑/u,/私信|好友|拉黑/u,'私信按当前概要区分从未为好友、现为好友、已解除好友、申请中及拉黑关系；不采用旧清单中主播无限私聊或单向关系推定。'],
];
let dispositions={};
for(const source of units.来源){const row=rows.get(source.标识);if(row.去向!=='未处理')continue;const file=source.路径,text=source.原文.trim();let reason,targets=[];
 if(source.二进制&&file.includes('/app-store-screenshots/'))reason='竞品应用商店宣传截图，仅为外部视觉参考，本轮未授权竞品需求或视觉测试，不读取、不据此定义业务。';
 else if(file.startsWith('同步前:')){
  if(file.endsWith('/原型页面目录结构.md')||/^#{1,6} |^>|^来源|^模块：|^本页位置：|^\{|^\|/u.test(text)){row.去向='不适用';reason='同步前派生清单的目录、标题、来源、包装元数据；保留完整原文用于回退，不作为新业务来源。';}
  else{row.去向='已替代';const decision=known.find(([pattern])=>pattern.test(text));targets=decision?summary.filter(t=>decision[1].test(t.原文)).slice(0,4):related(text,currentAnnotation.filter(t=>t.路径.includes(targetEnd(file))));reason=decision?.[2]||'同步前派生段落不独立证明业务；本批从当前原型说明、完整批注及系统概要重新表达该端功能，未复制旧派生阈值、入口或示例预期。当前对应条款见目标引用，未匹配内容保留原文和复核记录，不据此建立确定用例。';}
 }
 else if(file.includes('/prototype/annotations/'))reason='结构化批注的容器、章节名、页面键或程序语法行；全部sections.d当前字符串已逐字传递并绑定目标，不将语法本身当作业务规则。';
 else if(/\.(?:html|js|mjs)$/u.test(file))reason='当前原型实现、渲染、Mock或测试代码行，不独立证明已确认业务预期；页面与实际控件已另行登记入口定位，已确认需求从概要、当前批注和说明取得。未建立完整服务端调用链，不将模拟成功写成真实业务结果。';
 else if(file.includes('/workspace/')||/原型分析报告|原型排查|批注核对清单|批注校对清单/u.test(file))reason='项目旧工作记录、修订检查表或分析报告，仅保留文件建档与过程追溯；本批禁止从历史结论提取业务规则，当前规范以系统概要和原型原文重新核对。';
 else if(/\/AGENTS\.md$|\/CLAUDE\.md$|\/\.gitignore$|配色规范|原型规范|页面视图规范|需求来源策略\.json/u.test(file))reason='项目身份、开发/视图组织规范、视觉约定或来源策略元数据；本轮业务测试不据此生成额外产品操作和结果。';
 else if(file.endsWith('/项目说明.md')){const decision=known.find(([pattern])=>pattern.test(text));targets=decision?summary.filter(t=>decision[1].test(t.原文)).slice(0,4):related(text,summary);row.去向=targets.length?'已替代':'不适用';reason=decision?.[2]||'项目导航和简要概述不替代已登记系统概要；当前身份、权限、语言及业务流程在最高优先级概要与原型逐项表达，失效文档链接不用于推导产品入口。';}
 else if(file.endsWith('/Luma Live-原型说明.md'))reason='原型说明中未单独传递的标题、表头、视觉排版或查看器组织说明；三端全部页面业务摘要和后台通用日期/数值/灰度规则均已逐字传递，源内差异后续进入覆盖或冲突核对。';
 else throw new Error('未分类来源，必须继续复核 '+file+':'+source.行);
 if(row.去向==='未处理')row.去向='不适用';row.说明=reason;row.目标标识=targets.map(t=>t.标识);dispositions[row.去向]=(dispositions[row.去向]||0)+1;
}
report.语义复核={说明:'本轮三端全范围需求传递复核：当前完整批注字符串解码后逐字保留；实际页面及控件另有HTML行号，当前原型说明页面摘要、通用后台格式规则和全部公共context均有目标。系统概要3.1/3.3/3.6/3.7/3.8优先处理旧派生清单中身份、私信、结算、虚拟币及邀请口径。历史检查表与旧工作记录不作为本批业务输入，源代码只提供入口及实现定位。代码模拟不证明后台行为，文本传递不等于场景覆盖或运行测试通过；下游仍逐需求拆分并局部隔离真实冲突。',内容SHA256:''};report.语义复核.内容SHA256=reviewHash(report);
await fs.writeFile(base+'/context-transfer.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({本次去向:dispositions,剩余:report.逐项.filter(x=>x.去向==='未处理').length}));
