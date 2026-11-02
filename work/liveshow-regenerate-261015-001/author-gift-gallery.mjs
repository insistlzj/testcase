import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-gift-gallery.mjs',check=await runGeneratorPreflight(process.cwd());
const file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),sha=fingerprint(raw),proof=(line,证明内容)=>({路径:file,SHA256:sha,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证明内容});assert(lines[3408].includes('历史收到数量和图鉴记录保留'));
const ordinary='H1无其他收礼历史，普通账号已通过正常直播赠礼给H1成功赠送普通G1两件、G2三件，逐笔单件成功结果及实际礼物ID已独立记录；期间无新增赠送、撤销或其他变动';
const open=['点击H1主页的礼物展馆'];
const st={共同业务对象:'平台普通礼物G上架状态',来源状态:'上架',触发动作:'平台管理员确认下架普通礼物G',执行角色:'平台管理员',操作端:'管理后台',目标状态:'下架',观察端:['管理后台','用户App']};
const rows=[
 {rule:'BR-E352E5A6A688D8',description:'验证普通成功赠礼按件数累加到展馆',point:'主播累计收礼件数',pre:[ordinary],steps:[...open,'查看累计收到'],result:'累计收到为5件'},
 {rule:'BR-E352E5A6A688D8',description:'验证无成功收礼记录时累计件数为零',point:'累计收礼零边界',pre:['H1实际无成功收礼记录，观察期间无赠送事件'],steps:[...open,'查看累计收到'],result:'累计收到为0件'},
 {rule:'BR-432248748111E2',description:'验证各礼物分别显示目标主播收到数量',point:'按礼物统计的数量',pre:[ordinary],steps:[...open,'查看G1的收到数量'],result:'G1收到数量为2件'},
 {rule:'BR-AF96B93F212862',description:'验证两种已收礼物与实际目录总量的比例',point:'已收种类与目录种类口径',pre:[ordinary,'当前礼物目录至少含G1、G2、G3；执行前独立记录目录总种类数N，期间目录不变'],steps:[...open,'查看已收种类与总种类'],result:'已收种类与总种类为2 / N'},
 {rule:'BR-503624764B9008',description:'验证从未收到的礼物显示未收到',point:'单个礼物无记录文案',pre:['G3在当前礼物目录中，H1从未收到G3；已独立记录G3实际ID和当前名称，目录及收礼记录不变'],steps:[...open,'查看G3的收到数量位置'],result:'G3显示未收到'},
 {rule:'BR-CB487621A43994',description:'验证未收到礼物仍保留目录条目',point:'未收礼物的目录可见性',pre:['G3在当前礼物目录中，H1从未收到G3；已独立记录G3实际ID和当前名称，目录及收礼记录不变'],steps:[...open,'查看礼物目录中的G3记录'],result:'展馆中显示G3记录'},
 {rule:'BR-01D31A6BC7FCB7',description:'验证其他主播收礼不计入当前主播数量',point:'主播之间的收礼数据隔离',pre:[ordinary,'另一主播H2有普通账号成功赠送G1七件，已独立记录H1和H2实际身份及各次成功赠送结果'],steps:[...open,'查看H1的G1收到数量'],result:'H1的G1收到数量仍为2件'},
 {rule:'BR-5BEE3EA739596E',description:'验证运营账号赠礼不混入展馆累计件数',point:'运营账号记录排除',pre:[ordinary,'另有运营账号通过正常虚拟金币流程给H1成功赠送普通礼物七件，实际账号身份及逐笔结果已记录；普通成功赠送仍仅为G1两件和G2三件'],steps:[...open,'查看累计收到'],result:'累计收到仍为5件'},
 {rule:'BR-ABC9702C1D5E54',description:'验证余额不足导致赠礼失败不增加展馆数量',point:'失败赠礼的计数排除',pre:['H1已收到普通账号成功赠送G1两件，实际记录已独立保存，无其他G1收礼','另一普通账号实际金币B小于G1单价P，随后赠送一件G1因不足支付失败；失败结果及B、P均已实际记录，期间无其他成功赠送'],steps:[...open,'查看G1的收到数量'],result:'G1收到数量仍为2件'},
 {rule:'BR-CE085AD780A334',description:'验证幸运礼物按实际赠送件数计入展馆',point:'幸运礼物件数口径',pre:['H1无其他成功收礼，普通账号通过已开启的幸运礼物正常完成四次各一件成功赠送，已独立记录实际礼物ID、件数和成功时间；不指定中奖次数及返奖金额'],steps:[...open,'查看累计收到'],result:'累计收到为4件'},
 {rule:'BR-650F797BBFB8F9',description:'验证展馆沿用当前目录中礼物的相对顺序',point:'礼物目录顺序传递',pre:['当前礼物目录含G1、G2、G3，已从正常目录配置独立记录三者相对顺序为G1、G2、G3，实际ID已记录，观察期间目录配置不变'],steps:[...open,'查看G1、G2、G3的相对顺序'],result:'三者相对顺序为G1、G2、G3'},
 {rule:'BR-346E110CE9982D',description:'验证从礼物展馆返回原目标主播主页',point:'展馆返回的主播对象保持',pre:['已独立记录H1当前可唯一识别的昵称，期间未改名'],steps:[...open,'点击返回','查看当前主播主页昵称'],result:'当前主播主页昵称为已记录的H1昵称'},
];
for(const field of ['数量','记录'])rows.push({rule:'BR-D0DFC3CE88B3C2',description:`验证普通礼物下架后保留H1历史收礼${field}`,point:`下架后历史${field}保留`,state:true,pre:['普通礼物G原为上架；H1已收到普通账号成功赠送G两件，实际礼物ID、当前名称及逐笔成功结果已独立记录',`${st.触发动作}须在本端第1步之前通过普通礼物列表下架操作并确认成功；期间不删除G、不撤销旧记录或新增赠送`],steps:[...open,field==='数量'?'查看G的收到数量':'查看已记录的G礼物条目'],result:field==='数量'?'G收到数量仍为2件':'展馆中仍显示已记录的G礼物条目'});
assert.equal(rows.length,14);
const review='展馆只观察用户端真实入口和当前主播的统计，不给普通用户补写后台操作。不同输入场景独立准备，成功件数来自逐笔正常业务结果，不能抄取展馆当前汇总作为期望。普通、运营、失败和幸运计数分别隔离；幸运只按件数，不推导返奖或收益比例。目录未收记录、零边界、当前主播和排序均有单一预期。下架与删除不同，旧记录由同一礼物ID绑定，下架触发在用户操作前完成。未定义撤销入口时保留待设计，不伪造撤销动作。未实际运行业务操作。';
for(const end of ['user','admin']){
 console.log(end,await publishSourceContracts(base+'/'+end,(r,page,x,index)=>{
 const selected=end==='user'?rows.filter(row=>row.rule===r.规则标识):r.规则标识==='BR-968179D413EEEE'?[{description:'验证确认下架后普通礼物状态变为下架',point:'普通礼物下架确认',state:true,pre:['G为当前已上架普通礼物，已独立记录实际礼物ID及名称，期间无其他管理员修改'],steps:['进入普通礼物','点击全部','点击重置','输入G实际ID','点击查询','点击G的下架','点击确认','查看G状态'],result:'G状态为下架'},{description:'验证取消下架不改变普通礼物状态',point:'普通礼物下架取消',pre:['G为当前已上架普通礼物，已独立记录实际礼物ID及名称，期间无其他管理员修改'],steps:['进入普通礼物','点击全部','点击重置','输入G实际ID','点击查询','点击G的下架','点击取消','查看G状态'],result:'G状态仍为上架'}]:[];
 return selected.map(row=>{const admin=end==='admin',p=currentDesign(r,index.页面[admin?'admin-gift-list.html':'host-gift-gallery.html'],{description:row.description,point:row.point,pre:[admin?'平台管理员已登录并具有普通礼物上下架权限':'普通用户U0已登录，已通过实际入口打开准备时确定的H1主播主页',...row.pre],steps:row.steps,result:row.result,role:admin?'平台管理员':'用户',priority:row.state||['运营账号记录排除','失败赠礼的计数排除'].includes(row.point)?'P1':'P2',priorityReason:row.state?'下架应阻止新增取得且保留历史记录，不得误删历史收礼':/排除/.test(row.point)?'运营及失败记录不得污染真实收礼数据':'主播礼物件数、目录和导航应准确对应目标主播',type:row.state?'业务流程':'功能需求',...(row.state?{state:st}:{}),proof:[proof(3342,'主播主页礼物展馆真实入口'),proof(3405,'非运营成功记录参与统计，失败或撤销不计入'),proof(3409,'下架保留历史数量与图鉴'),proof(16927,'普通礼物下架须确认')],review});p.页面=[admin?'admin-gift-list.html':'host-gift-gallery.html'];
 if(!admin)p.用例契约.备注.push('执行准备：work/liveshow-regenerate-261015-001/user/test-data/gift-gallery/README.md；仅准备本条所需数据，实际记录模板为空，本轮未执行');
 if(row.state){p.状态转换标识='ST-'+fingerprint(st).slice(0,16).toUpperCase();p.投影类型=admin?'触发动作':'结果观察';p.投影依据=admin?{触发操作步骤:['点击确认'],结果观察端:['管理后台']}:{共同对象准备:st.共同业务对象,本端观察步骤:row.steps.at(-1),结果观察端:['用户App']};if(!admin)p.外部配合=[{角色:'平台管理员',端:'管理后台',动作:st.触发动作,时点:'本端第1步之前完成并确认下架成功',共同对象:st.共同业务对象,证据:[r.来源.length+3]}];}
 selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;});
 },script));console.log(await refineContracts(end,()=>undefined));
}
const up=base+'/user/generation-input-manifest.json',um=JSON.parse(await fs.readFile(up));for(const n of ['README.md','execution-record-template.json']){const p=base+'/user/test-data/gift-gallery/'+n;if(!um.输入文件.some(e=>e.路径===p))um.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'本轮礼物展馆正常准备说明和空执行记录',允许定义业务规则:false});}await fs.writeFile(up,JSON.stringify(um,null,2)+'\n');
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const d=base+'/'+end,p=d+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(p));s.状态转换=root.状态转换;await fs.writeFile(p,JSON.stringify(s,null,2)+'\n');const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);
