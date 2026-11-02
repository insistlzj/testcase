import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/author-cohost-search-history.mjs',folder=d+'/test-data/cohost-search-history';
const file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw),proof=(line,证明内容)=>({路径:file,SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});
assert(lines[10129].includes('关键词去重'));assert(lines[10236].includes('已有发出请求'));
const check=await runGeneratorPreflight(process.cwd()),page='views/live-room-host/cohost-hosts.html',searchPage='views/live-room-host/cohost-hosts-search-result.html',image=d+'/test-data/image-A.png',imageSha=fingerprint(await fs.readFile(image));
const rows=[],open=['点击发起主播连麦'],target='H2为不同于H1的正常主播，当前在普通房直播且未连麦，与H1无双向拉黑；H1也未连麦且无发出的待处理邀请，已独立记录H2实际主播ID和其自己资料中的当前昵称；操作期间状态不变';
const add=(rule,description,point,pre,steps,result,extra={})=>rows.push({rule,description,point,pre,steps,result,...extra});
add('BR-646D6C7EBAB3B4','验证连麦搜索入口提示限定普通房主播','搜索框的房型范围提示',[],[...open,'查看搜索框提示语'],'提示语为“查询普通房中的主播”');
for(const kind of ['ID','昵称'])add('BR-864CDA10582880',`验证用目标主播${kind}找到对应可连麦对象`,'主播对象的查询映射',[target], [...open,`输入已记录的H2完整${kind==='ID'?'实际主播ID':'当前昵称'}`,'提交当前搜索关键词','查看H2搜索结果的主播ID'],'H2结果的主播ID等于独立记录的H2实际主播ID');
add('BR-C6AA8DDFAC92FE','验证无匹配关键词返回明确空结果','不存在对象的搜索反馈',['已通过当前正常账号目录独立确认，没有任何主播ID或昵称匹配测试关键词NoSuchHostCase1'],[...open,'输入关键词NoSuchHostCase1','提交当前搜索关键词','查看搜索结果提示'],'显示“查询结果为空或主播未在普通房直播”');
add('BR-C6AA8DDFAC92FE','验证未开播主播不出现在普通房连麦结果','离线对象的查询限制',['H2为已独立记录实际ID的正常主播，当前未开播；H1与H2无拉黑，期间H2不发起直播'],[...open,'输入已记录的H2完整实际主播ID','提交当前搜索关键词','查看搜索结果提示'],'显示“查询结果为空或主播未在普通房直播”');
add('BR-C6AA8DDFAC92FE','验证密码房主播不作为普通房连麦对象','受限房型的查询限制',['H2为已独立记录实际ID的正常主播，已通过正常开播设置在启用的密码房直播；H1与H2无拉黑且均未连麦，期间房型和场次不变'],[...open,'输入已记录的H2完整实际主播ID','提交当前搜索关键词','查看搜索结果提示'],'显示“查询结果为空或主播未在普通房直播”');
// The ID query already observes the candidate ID; do not repeat it as a separate field case.
for(const field of ['头像','昵称','直播状态'])add('BR-22493E6A7847D3',`验证连麦候选的${field}属于被查询主播`,'候选主播的身份与状态映射',[target,...(field==='头像'?[`H2已在开播前通过正常资料编辑上传图片A（${image}）并审核生效；本条只比较素材内容，不验像素或美观`]:[])],[...open,'输入已记录的H2完整实际主播ID','提交当前搜索关键词',`查看H2结果的${field}`],field==='头像'?'H2结果头像对应已正常保存图片A的素材内容':field==='昵称'?'H2结果昵称等于独立记录的H2当前昵称':'H2结果显示其当前在播状态',{image:field==='头像'});
const words=Array.from({length:11},(_,i)=>'HistoryQ'+String(i+1).padStart(2,'0'));
for(const n of [0,1,9,10,11]){
 const expected=words.slice(0,n).reverse().slice(0,10);
 add('BR-647D53EEAC4C71',`验证已有${n}次不同搜索时的最近记录集合`,'搜索历史的零值与十条边界',[n===0?'H1本轮已通过正常历史编辑清空全部，之后未提交任何搜索或发起邀请':`H1本轮先通过正常历史编辑清空全部，再依次正常提交${words.slice(0,n).join('、')}，每个关键词一次，实际先后顺序已独立记录，之后无其他搜索或邀请`],[...open,'点击搜索框','清空搜索内容','查看搜索历史记录集合'],expected.length?`历史记录按最近到最早为[${expected.join(' / ')}]`:'搜索历史记录集合为空');
}
add('BR-8561A474F32D00','验证再次搜索旧关键词只移动已有历史项','搜索历史去重与最近顺序',['H1本轮通过正常搜索依次形成HistoryQ01、HistoryQ02、HistoryQ03三条记录，无其他历史'],[...open,'输入关键词HistoryQ01','提交当前搜索关键词','点击搜索框','清空搜索内容','查看搜索历史记录集合'],'历史记录按最近到最早为[HistoryQ01 / HistoryQ03 / HistoryQ02]');
for(const observation of ['输入','结果'])add('BR-7D63B425AB71D4',`验证点击历史项会${observation==='输入'?'回填原关键词':'查询对应主播'}`,observation==='输入'?'历史项与搜索框的值传递':'历史选择后的对象查询',[target,'H1已通过正常搜索将H2完整实际主播ID记录到历史；期间目标身份及状态不变'],[...open,'点击搜索框','清空搜索内容','点击以H2完整实际主播ID为内容的历史记录',observation==='输入'?'查看搜索框内容':'查看H2搜索结果的主播ID'],observation==='输入'?'搜索框内容等于独立记录的H2完整实际主播ID':'H2结果的主播ID等于独立记录的H2实际主播ID');
for(const clear of [false,true])add('BR-196A7825FF82EB',clear?'验证清空历史只留下空集合':'验证删除单条历史保留其他记录',clear?'搜索历史的整组清除':'搜索历史的单项删除',['H1本轮通过正常搜索依次形成HistoryQ01、HistoryQ02、HistoryQ03三条记录，无其他历史'],[...open,'点击搜索框','清空搜索内容','点击搜索历史编辑图标',clear?'点击清空全部':'点击HistoryQ02的删除入口','查看搜索历史记录集合'],clear?'搜索历史记录集合为空':'历史记录按最近到最早为[HistoryQ03 / HistoryQ01]');
const state={共同业务对象:'主播H1发给H2的连麦邀请',来源状态:'未发起',触发动作:'主播H1向H2成功发出邀请',执行角色:'主播',操作端:'用户App',目标状态:'待处理',观察端:['用户App']};
add('BR-BE4A33FC199F58','验证正常发起邀请后候选记录进入等待状态','成功邀请的待处理标记',[target,'H2配合主播在本条观察完成前不接受、拒绝或结束直播'],[...open,'输入已记录的H2完整实际主播ID','提交当前搜索关键词','点击H2对应搜索结果','查看H2邀请状态'],'H2邀请状态为邀请中',{state:true});
add('BR-E9B774DAC90092','验证已有发出请求时再次邀约收到限制提示','单一待处理请求的提交约束',[target.replace('且无发出的待处理邀请',''),'H1已通过正常邀请向另一普通房主播H3发出仍待处理的唯一请求；H3实际ID及当前邀请状态已独立记录，期间不接受、拒绝、取消或结束直播'],[...open,'输入已记录的H2完整实际主播ID','提交当前搜索关键词','点击H2对应搜索结果','查看邀请结果提示'],'提示“已有发出请求，请先取消”',{page:searchPage});
assert.equal(rows.length,21);assert.deepEqual(words.slice(0,11).reverse().slice(0,10),['HistoryQ11','HistoryQ10','HistoryQ09','HistoryQ08','HistoryQ07','HistoryQ06','HistoryQ05','HistoryQ04','HistoryQ03','HistoryQ02']);
await fs.mkdir(folder,{recursive:true});const fixture=folder+'/dataset-template.json',readme=folder+'/README.md';
const dataset={性质:'虚构业务测试数据设计，全部未测；不代表已开播、搜索或发起邀请',历史测试关键词:words,场景:rows.map((r,i)=>({数据标识:`COHOST-SEARCH-${String(i+1).padStart(2,'0')}`,场景:r.description,准备:r.pre,独立预期:r.result,实际主播及场次映射:[],实际昵称记录:[],实际历史准备记录:[],实际邀请记录:[],实际结果:null,测试结果:'未测'}))};
const instructions='# 连麦查询与搜索历史准备\n\n21组为独立设计，全部未执行。H1为本条执行主播，先正常登录、选择中文并在普通房开播。H2、H3由配合人员使用不同正常主播账号准备，记录实际账号和场次ID；变量不能直接输入为真实ID。只为目标测试准备所需账号，历史记录测试无需H2或H3。\n\n候选查询组从H2自己的正常资料独立记录昵称、实际主播ID；头像组使用已提供图片A正常上传并审核生效。未开播和密码房组独立准备，不与普通房正例同时使用。观察期间维持来源所需的在播、房型、连麦及拉黑关系。\n\n历史组通过本端正常清空、提交搜索形成指定记录，先后顺序独立保存；关键词是测试输入，不是假造账号ID，也不规定无结果的占位画面。各组单独准备，不能把21组历史相互叠加。最多十条按最近到最早核对完整集合；不从当前历史列表抄值作预期。\n\n邀请成功组在H2仍有效且无其他请求时正常提交；H2在观察前不处理。已有请求组先由H1正常邀请H3，保持待处理，再查H2；不要求按钮固定灰显或隐藏，不绕过客户端。请求失败注入、并发胜负、受邀接受及失效处理尚未由本批覆盖。实际ID、准备记录和结果均留空，执行时填入副本，不覆盖本轮输入基线。\n';
for(const [p,content]of [[fixture,JSON.stringify(dataset,null,2)+'\n'],[readme,instructions]]){try{assert.equal(await fs.readFile(p,'utf8'),content,'不覆盖不同准备数据或执行记录');}catch(e){if(e.code!=='ENOENT')throw e;await fs.writeFile(p,content);}}
const review='逐当前连麦查询原文设计，执行视角固定主播H1，查询结果的实际身份来自H2独立资料；头像只比较已提供素材。普通房、未开播和密码房分别准备，不伪造候选列表。历史只测试正常搜索形成的最近记录、零与1/9/10/11边界、去重、回填、查询及删除；完整集合同时表达顺序和成员，作为一个列表结果，不附带无依据空态文案。发送邀请与已存在其他待处理邀请的限制分开，依当前明确提示验证，不编造按钮灰显形式。每组独立，无实际搜索、开播或连麦；受邀处理、邀请失效和网络失败仍保留生成缺口。';
console.log(await publishSourceContracts(d,(r,p,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{
 const item=currentDesign(r,index.页面[row.page||page],{description:row.description,point:row.point,pre:['执行主播H1已正常登录并正在普通房直播，未处于连麦中；当前账号语言为中文，连麦查询入口可用',...row.pre],steps:row.steps,result:row.result,data:[`正常准备方法见${readme}；本条独立数据见${fixture}中的“${row.description}”，实际映射及结果尚未填写`],role:'主播',priority:row.state||row.rule==='BR-E9B774DAC90092'?'P1':'P2',priorityReason:row.state||row.rule==='BR-E9B774DAC90092'?'邀请应按有效对象和当前待处理状态建立，避免多发':'候选身份、房型限制及用户历史应保持正确对象、成员与顺序',type:row.state?'业务流程':'功能需求',...(row.state?{state}:{}),proof:[proof(10094,'连麦查询按主播ID或昵称'),proof(10102,'候选身份及直播状态'),proof(10110,'普通房仅双主播连麦'),proof(10130,'搜索历史与邀请交互'),proof(10225,'搜索关键词及提示语'),proof(10237,'点击结果发送邀请与已有请求提示')],review});item.页面=[row.page||page];item.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(JSON.stringify(dataset,null,2)+'\n')),位置:row.description,用途:'本条独立测试数据和空执行记录，禁止定义业务规则'},...(row.image?[{路径:image,SHA256:imageSha,位置:'完整文件',用途:'正常头像配置素材，不做视觉验收'}]:[])];if(row.state)Object.assign(item,{状态转换标识:'ST-'+fingerprint(state).slice(0,16).toUpperCase(),投影类型:'触发动作',投影依据:{触发操作步骤:['点击H2对应搜索结果'],结果观察端:['用户App']}});selectPreparation(item,item.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:item.优先级依据});recordPreparationReview(item,review);return item;
}),script));console.log(await refineContracts('user',()=>undefined));
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));
for(const end of ['user','guild','admin']){const dir=base+'/'+end,sp=dir+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=root.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=dir+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(end==='user')for(const p of [fixture,readme])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'本轮连麦搜索历史正常准备数据，未执行业务',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);
