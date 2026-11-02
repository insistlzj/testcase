import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-push-configuration.mjs',check=await runGeneratorPreflight(process.cwd());
const file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw),proof=(line,证明内容)=>({路径:file,SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
assert(lines[18442].includes('状态变为已发送'));
const open=['进入推送管理','点击新建推送'],langs=['中文','英语','印尼语','马来语'];
const input=langs.flatMap(lang=>[`输入本条模板的${lang}标题`,`输入本条模板的${lang}内容`]);
const data='复制work/liveshow-regenerate-261015-001/admin/test-data/push/payload-template.json，以本次环境唯一执行标记替换{K}，记录实际K；四语均为非空标题及内容，不把模板null当作已发送结果';
const rows=[
 {rule:'BR-25315DF91523E7',description:'验证推送管理的新建入口打开空表单',point:'列表新建导航',steps:open.concat('查看当前页面'),result:'当前显示可编辑的新建推送页',data:false},
 {rule:'BR-A8605B2AF92CEA',description:'验证新建推送默认面向用户端',point:'新建推送端口默认值',steps:open.concat('查看推送端口'),result:'推送端口为用户端',data:false},
 {rule:'BR-F175E026698939',description:'验证新建推送默认目标为全部用户',point:'用户端初始目标',steps:open.concat('查看目标用户'),result:'目标用户为全部用户',data:false},
 {rule:'BR-C45D231487052E',description:'验证公会端只能选择公会账号',point:'公会端目标范围限制',steps:open.concat(['选择推送端口为公会端','查看目标用户可选项']),result:'目标用户可选集合仅为[全部公会账号]',data:false},
 {rule:'BR-F175E026698939',description:'验证用户端可选择全部用户或指定公会主播',point:'用户端目标类型集合',steps:open.concat(['选择推送端口为用户端','查看目标用户可选项']),result:'目标用户可选类型集合为[全部用户 / 指定公会主播]',data:false},
];
for(const lang of langs)for(const field of ['标题','内容'])rows.push({rule:'BR-7DBC2436920195',description:`验证新建推送缺少${lang}${field}时不能发送`,point:`${lang}${field}必填`,steps:open.concat(input,[`清空${lang}${field}`,'点击立即发送','查看当前页是否转为已发送只读详情']),result:'当前页未转为已发送只读详情'});
for(const port of ['用户端','公会端'])rows.push({rule:'BR-1AD1EEAD5E6E53',description:`验证向${port}有效目标立即发送后显示发送结果`,point:'有效推送的状态更新',port,steps:open.concat(input,[`选择推送端口为${port}`,`选择目标用户为${port==='用户端'?'全部用户':'全部公会账号'}`,'点击立即发送','查看推送状态']),result:'推送状态为已发送'});
for(const [label,field]of [['中文标题','中文标题'],['英语内容','英语内容'],['目标','目标用户'],['端口','推送端口']])rows.push({rule:'BR-F023DA76F16BA3',description:`验证已发送推送的${label}不能编辑`,point:'已发送配置只读',existing:true,steps:['进入推送管理','输入已记录的已发送推送P完整ID','点击查询','点击P的查看',`查看${field}可编辑状态`],result:`${field}不可编辑`});
rows.push({rule:'BR-F863C0326CF070',description:'验证推送列表查看入口进入指定记录',point:'已发送推送的详情对象传递',existing:true,steps:['进入推送管理','输入已记录的已发送推送P完整ID','点击查询','点击P的查看','查看推送ID'],result:'推送ID等于准备时独立记录的P实际ID'});
rows.push({rule:'BR-39CA1B6A43EE96',description:'验证推送列表使用中文标题识别记录',point:'后台列表标题语言',existing:true,steps:['进入推送管理','输入已记录的已发送推送P完整ID','点击查询','查看P的列表标题'],result:'P的列表标题等于发送前独立记录的中文标题'});
rows.push({rule:'BR-C4E2E299CEEDD2',description:'验证发送成功后记录执行管理员',point:'推送最后操作人',port:'用户端',steps:open.concat(input,['选择推送端口为用户端','选择目标用户为全部用户','点击立即发送','查看操作信息的最后操作人']),result:'最后操作人为本次已记录的管理员A1'});
assert.equal(rows.length,22);
const review='只使用当前MainBasis推送表单和列表入口，不把页面模拟成功当作实际站外送达或站内通知已经验证。八个四语必填分支逐一清空一个字段，其他字段与目标有效；不编造具体错误提示。成功状态、只读权限、对象传递、中文标题和操作人分别观察；发送人数依赖服务端接受结果，未从设备展示或当前列表值反推人数。公会端目标仅公会账号，不能用公会主播账号替代。测试模板仅为未执行输入，不含真实账号或发送结果。';
console.log(await publishSourceContracts(base+'/admin',(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{const list=['列表新建导航','后台列表标题语言'].includes(row.point),actualPage=list?'admin-push-management.html':'admin-push-detail.html',st=row.port?{共同业务对象:`平台${row.port}推送任务`,来源状态:'未发送',触发动作:'平台管理员填写有效四语内容和目标后点击立即发送',执行角色:'平台管理员',操作端:'管理后台',目标状态:'已发送',观察端:['管理后台']}:null;const p=currentDesign(r,index.页面[actualPage],{description:row.description,point:row.point,pre:[`平台管理员A1已登录并具有${row.existing?'推送查看':row.data===false?'推送管理及新建':'推送管理及新建发送'}权限${row.point==='推送最后操作人'?'，实际账号和显示名称已记录':''}`,...(row.existing?['P为通过正常新建并已发送的推送，已独立记录实际ID，未发生其他修改',...(row.point==='后台列表标题语言'?['已在发送前独立记录P中文标题，中文标题与其他语言标题明显不同']:[])]:row.data===false?[]:[data])],steps:row.steps,result:row.result,role:'平台管理员',priority:row.point.endsWith('必填')||row.point==='已发送配置只读'?'P1':'P2',priorityReason:row.point.endsWith('必填')?'缺少语言内容不能向相应用户发送不完整消息':row.point==='已发送配置只读'?'已发消息应保留不可修改的内容和发送结果':'推送目标、配置入口及发送后记录需准确对应',type:st?'业务流程':'功能需求',...(st?{state:st}:{}),proof:[proof(18336,'列表新建、查询与查看入口'),proof(18415,'四语标题和内容均必填'),proof(18443,'校验后成功显示已发送只读详情'),proof(18411,'已有推送ID只读')],review});p.页面=[actualPage];if(st){p.状态转换标识='ST-'+fingerprint(st).slice(0,16).toUpperCase();p.投影类型='触发动作';p.投影依据={触发操作步骤:['点击立即发送'],结果观察端:['管理后台']};}return p;}),script));
console.log(await refineContracts('admin',()=>undefined));
const mp=base+'/admin/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp)),fixture=base+'/admin/test-data/push/payload-template.json';if(!m.输入文件.some(e=>e.路径===fixture))m.输入文件.push({路径:fixture,角色:'本次派生产物',内容类型:'本轮四语推送表单测试输入模板，未实际发送',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const d=base+'/'+end,p=d+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(p));s.状态转换=root.状态转换;await fs.writeFile(p,JSON.stringify(s,null,2)+'\n');const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);
