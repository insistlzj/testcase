import fs from'node:fs/promises';import{fingerprint,reviewHash,requirementBranchHash,sealCoverageBranches}from'../../scripts/requirement-traceability.mjs';
const d='work/liveshow-user-live-261016-001/user',read=async f=>JSON.parse(await fs.readFile(f,'utf8')),save=async(f,x)=>fs.writeFile(f,JSON.stringify(x,null,2)+'\n'),units=await read(d+'/requirement-units.json'),cov=await read(d+'/requirement-coverage.json'),candidate=await read(d+'/current-testcase-candidate.json'),formal='liveshow-proto/MainBasis/统一需求文档.md';
const questions=[
{line:1038,id:'Q-0001',scene:'主播结束直播后核对该场贡献榜历史快照',category:'需求范围',ask:'用户端是否需要提供已结束场次的历史贡献榜查看入口？',options:['A：需要；在主播直播记录的单场详情增加历史贡献榜入口，只读展示该结束场次快照。','B：不需要；历史榜仅供后台或数据层留存验证，用户端不提供入口。'],suggestion:'建议B：当前单场详情只明确场次数据与礼物明细，没有历史榜入口；若产品需要主播复盘则选择A并补原型。',known:'当前规则要求结束后保留贡献榜快照；61个直播相关页面只明确在播贡献榜与单场礼物明细，未定义结束后的历史榜入口。',missing:'历史贡献榜保留是否要求用户端可查看。',todo:['若选择A：从主播直播记录进入已结束场次历史榜，核对只读快照和注销账号入口限制'],initial:'本场已结束且历史贡献快照已保留',expected:'本端是否展示该场只读历史贡献榜取决于产品入口决定'},
{line:1123,id:'Q-0002',scene:'双方有待处理连麦邀请时，一方场次被改为门票房或密码房',category:'流程与状态',ask:'直播进行中是否允许把当前普通房直接切换为门票房或密码房？',options:['A：不允许；当前场次房型固定，受限房型仅在下一次开播生效，旧场邀请随原场次结束失效。','B：允许；由管理后台直播详情修改当前场次房型，保存生效时立即使双方不再合格的待处理邀请失效。'],suggestion:'建议A：当前主播更多菜单没有在播房型切换入口，开播配置按场次保存；该选择与当前可执行流程一致。',known:'连麦规则写明变更受限房型使邀请失效；主播在播菜单只有密码与访问范围管理，没有普通房转门票房/密码房入口，场次快照又规定房型按本场保存。',missing:'在播房型可变性及其合法触发方式。',todo:['若选择B：后台变更生效后用户端旧邀请失效、旧通知不可接受','若选择A：原场结束后新受限房不复用旧邀请'],initial:'双方普通房直播中且存在一条有效待处理邀请',expected:'在播房型是否允许变更及对应失效流程依产品决定'}
];
const proofFor=q=>({已查范围:['当前MainBasis系统概要直播场次、房型及连麦章节','当前MainBasis全部61个直播相关页面批注与入口元数据','当前MainBasis直播记录、单场详情、主播普通/密码/连麦更多菜单及房型设置页面'],已知依据:q.known,缺少业务决定:q.missing});
for(const q of questions){const u=units.find(x=>x.路径===formal&&x.行===q.line),r=cov.逐项.find(x=>x.来源标识===u.标识),gap=r.分支基线.find(x=>x.标识.startsWith('GAP-'));if(!gap)throw Error('业务问题必须对应保留的来源缺口'+q.line);
 Object.assign(gap,{执行角色:'主播',目标端:'用户App',用例契约:{前置条件:[q.initial],预期结果:[q.expected]},尚缺内容:['入口','操作步骤']});
 const before=r.分支;r.分支=before.map(x=>({标识:x.标识,状态:'未覆盖',说明:'从当前原文明确已知规则与缺失决定，先更新独立缺口再核对绑定'}));delete r.分支基线锁定SHA256;r.分支基线复核={说明:'GAP-01已回读当前全部直播页面及概要，已知分支保留；仅产品入口/流程决定缺失转为'+q.id,内容SHA256:requirementBranchHash(u,r)};sealCoverageBranches(units,cov);
 r.分支=before.map(x=>x.标识===gap.标识?{...gap,状态:'待确认',说明:q.missing,问题编号:q.id,缺失复核:proofFor(q)}:x);r.状态='部分覆盖';r.说明='已确认结果保留正式覆盖；'+q.id+'仅影响'+q.missing;
}
candidate.需求待确认=questions.map(q=>({问题编号:q.id,需求组编号:q.id,父问题编号:'',追问触发条件:'',阻塞等级:'部分阻塞',功能模块:'直播',具体场景:q.scene,问题分类:q.category,待决策问题:q.ask,可选方案:q.options.map(s=>s.slice(2)),测试建议:q.suggestion,产品结论:'',结论补充:'',已知依据:[`${formal}:${q.line}`,q.known],影响范围:[q.scene,'用户App主播视角；不影响其他已明确直播场景生成'],已有用例编号:[],确认后待补用例:q.todo,负责人:'多方确认',期望确认时间:'进入对应功能测试前',确认状态:'待确认'}));
cov.交付性质='部分覆盖';cov.语义复核={说明:'当前MainBasis全文逐条确定直播范围；按独立源设计核对本端单一结果；不将后台执行和留存声明视为前台入口。两个经缺失复核的问题保留待确认，未声明完整交付。',内容SHA256:''};cov.语义复核.内容SHA256=reviewHash(cov);
await save(d+'/requirement-coverage.json',cov);await save(d+'/current-testcase-candidate.json',candidate);await save(d+'/final-testcases.json',candidate);
const ruleByCase=new Map(candidate.测试用例.map(c=>[c.用例编号,c.备注.find(n=>n.startsWith('规则：')).slice(3)]));
await save(d+'/coverage-matrix.json',{规则处理:cov.逐项.map(r=>{const ids=[...new Set(r.分支.filter(x=>x.状态==='已设计').map(x=>ruleByCase.get(x.用例编号)).filter(Boolean))];return{原子标识:r.来源标识,去向:r.状态==='不适用'?'不适用':ids.length?'正式用例':r.状态==='待确认'?'需求待确认':'生成待复核',依据:r.说明,规则标识:ids,说明:r.说明,...(r.问题编号?{问题编号:r.问题编号}:{})};})});
const dedup=await read(d+'/semantic-dedup-review.json');dedup.候选SHA256=fingerprint(JSON.stringify(candidate,null,2)+'\n');await save(d+'/semantic-dedup-review.json',dedup);
const manifest=await read(d+'/generation-input-manifest.json');for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(d+'/generation-input-manifest.json',manifest);
console.log({用例数:candidate.测试用例.length,业务待确认数:questions.length,生成未完成行:cov.逐项.filter(r=>r.状态==='未覆盖').length});
