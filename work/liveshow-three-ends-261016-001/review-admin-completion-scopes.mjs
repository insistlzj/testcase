import fs from 'node:fs/promises';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {reviewHash} from '../../scripts/requirement-traceability.mjs';
const task='work/liveshow-three-ends-261016-001/admin-fresh-261029-001';
const read=async n=>JSON.parse(await fs.readFile(task+'/'+n+'.json'));
const units=await read('requirement-units'),coverage=await read('requirement-coverage');
const scopes=new Map();
const set=(numbers,reason)=>{for(const n of numbers)scopes.set(n,reason);};
set([193,6901,6902,6903],'本行直接观察位置在公会端登录或用户端公会搜索/展示；本轮仅管理后台。后台公会启停、账号自身状态与业务数据保留已在相应后台条款独立覆盖，不能以后台提交成功证明对端结果。');
set([365,390,443,445,459,544,7072,7073,7103,7129,7368,7369,7439,7455,8352,8378,8380,8431],'本行只规定用户端或公会端执行的获得、消费、佩戴、任务、开播准入或关系变化结果；没有本轮后台角色可执行的同名入口。后台相关配置、记录或统计另按当前后台明确条款覆盖；本行去向保留为关联端范围，不据此生成虚构后台步骤。');
set([6793,10638,10639,10640,10641,10642,10643,10644,10645,10646,10647,10648,10654,10655,10656,10657,10658,10664,10670,10676,10682,10690],'本行规定消息接收者在用户端/公会端的通知文案和跳转，管理后台无接收者会话入口；后台发起审核、处置或推送的动作及记录已另列本端覆盖。消息送达与接收端交互不能以后台成功提示替代。');
set([10581,10582,10583,10585,10587,10593,10599,10600,10601,10602,10603,10604,10605,10606,10607,10611,10615,10616,10617,10618,10619,10620],'本行定义用户/主播/房管的社交关系或直播间操作，当前管理后台无对应执行角色和入口；与后台举报、审核相关证据按后台条款单独保留。');
set([178,181,192,194,239,400,408,420,433],'本行是概要中的分组标题或示例引导语，没有独立可执行条件及结果；下属实际规则和初始配置表逐条保留，不将标题重复计为用例。');
set([8474,8502,8529,8555],'本行只概述超级管理员页面用途；本页具体字段、校验、状态和操作均在其后独立条款覆盖，不以用途描述重复生成用例。');
set([293],'本行清屏由主播端执行，原消息留存属于数据层保留规则；当前管理后台未定义独立公屏历史查询入口。已知内容保留为关联数据层验证去向，不虚构后台查看历史评论入口。');
set([157,159,185,521,529,7370,7440,7443,8432,8460,386,498,499,539 ],'本行直接动作或观察结果位于用户/主播/公会端，当前管理后台无发币、送礼、领奖、开播或对应等级查询入口；后台已明确的额度、状态、财务与统计结果按对应条款独立覆盖。本轮不把对端操作移植为后台步骤。');
let n=0;
for(const [line,reason] of scopes){const unit=units.find(u=>u.路径.endsWith('/统一需求文档.md')&&u.行===line);if(!unit)continue;const row=coverage.逐项.find(r=>r.来源标识===unit.标识);if(row.状态==='不适用')continue;if(line===178&&row.分支基线?.length){row.局部重建依据={原因:'公会创建标题误绑定已纠正，业务契约迁至下一行实际规则179；不从标题定义业务结果。',旧分支SHA256:row.分支基线锁定SHA256};for(const k of ['分支基线','结果基线','分支基线复核','分支基线锁定SHA256'])delete row[k];row.分支=[];}if(row.分支基线?.length)throw Error('本行已有本端分支，需先逐分支处理，禁止整行核销 '+line);Object.assign(row,{状态:'不适用',说明:reason,不适用依据:{来源片段:unit.原文,原因:reason}});n++;}
coverage.语义复核={说明:'按明确端侧执行者和观察入口逐条核定关联端范围；混合来源及已有后台分支均不按整行排除。',内容SHA256:reviewHash(coverage)};
await fs.writeFile(task+'/requirement-coverage.json',JSON.stringify(coverage,null,2)+'\n');
const manifest=await read('generation-input-manifest');
for(const p of [task+'/requirement-coverage.json','work/liveshow-three-ends-261016-001/review-admin-completion-scopes.mjs']){const tool=p.endsWith('.mjs'),item={路径:p,'SHA-256':hash(await fs.readFile(p)),内容类型:tool?'执行工具':'需求覆盖清单',角色:tool?'执行工具':'本次派生产物',允许定义业务规则:false};const i=manifest.输入文件.findIndex(x=>x.路径===p);if(i<0)manifest.输入文件.push(item);else manifest.输入文件[i]=item;}
await fs.writeFile(task+'/generation-input-manifest.json',JSON.stringify(manifest,null,2)+'\n');console.log(JSON.stringify({已逐条核定其他端或结构来源:n}));
