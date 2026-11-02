import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/user',script=b+'/author-host-center-basics.mjs',folder=d+'/test-data/host-center-basics',fixture=folder+'/dataset-template.json',readme=folder+'/README.md',page='host-center.html';
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [x,index]=await Promise.all(['source-rule-extraction.json','mainbasis-page-index.json'].map(read));const rule=id=>{const r=x.规则.find(r=>r.规则标识===id);assert(r?.页面.includes(page));return r;};
const base=['主播H1已正常登录并选择中文，已具备主播身份；独立记录H1实际用户ID，执行中不切换账号'];
const guild='H1当前有效所属公会为G1，已独立保存当前关系及G1真实ID和名称，观察中不退出、转会或停用公会';
const open=['从我的页面进入主播中心'];
const rows=[];const add=(rule,description,point,pre,steps,result,extra={})=>rows.push({rule,description,point,pre:[...base,...pre],steps:[...open,...steps],result,priority:'P2',priorityReason:'本条核对主播中心的一个资料、入口或展示规则',type:'功能需求',...extra});
add('BR-1AB4F74BA4D2AE','验证主播中心头像对应当前账号','当前主播头像', ['已通过H1自己的正常资料编辑页独立保存当前头像A，期间不修改头像'],['查看主播头像'],'主播头像对应H1当前已保存的头像A');
add('BR-1AB4F74BA4D2AE','验证主播中心昵称对应当前账号','当前主播昵称', ['已通过H1自己的正常资料编辑页独立记录已保存昵称N，期间不修改昵称'],['查看主播昵称'],'主播昵称等于H1当前已保存的昵称N');
add('BR-57A8133205F024','验证主播中心显示当前账号的唯一标识','主播真实ID',[],['查看主播ID'],'主播ID等于独立记录的H1实际用户ID');
add('BR-102A86D6C54843','验证主播中心公会名称对应当前有效关系','当前所属公会名称',[guild],['查看公会名称'],'公会名称等于独立记录的G1当前名称');
for(const [rid,label,target,pre]of[
 ['BR-41B58FA55FAF36','数据中心','直播数据页',[]],
 ['BR-74C93B00A9F0FD','当前公会名称','我的公会',[guild]],
 ['BR-E88F2D6295E7A1','粉丝列表','当前主播的粉丝列表',[]],
 ['BR-E88F2D6295E7A1','粉丝团管理','当前主播的粉丝团管理页',[]],
 ['BR-E88F2D6295E7A1','房管管理','当前主播的房管管理页',[]],
 ['BR-376A90327F9192','公会管理','我的公会',[guild]],
 ['BR-D7ADF1D847474D','公会通知','公会通知列表',[guild]]
])add(rid,`验证主播中心的${label}进入对应工具`,`${label}的目标页面`,pre,[`点击${label}`,'查看当前页面'],`当前页面为${target}`);
add('BR-C16955A400CD8E','验证主播中心直播记录入口给出当前原型提示','直播记录入口反馈',[],['点击直播记录','查看当前提示'],'直播记录入口显示提示');
add('BR-2513F1B0CD2725','验证首次进入主播中心默认选择今日','统计周期初始选择',['本次正常启动App后尚未进入主播中心，不通过改本地存储或注入页面状态准备默认值'],['查看当前选中的统计周期'],'当前统计周期为今日');
add('BR-2513F1B0CD2725','验证主播中心统计周期可切换到本月','本月周期选择',[],['点击今日','点击本月','查看当前选中的统计周期'],'当前统计周期为本月');
add('BR-2513F1B0CD2725','验证主播中心从本月切回今日','今日周期恢复',[],['点击本月','点击今日','查看当前选中的统计周期'],'当前统计周期为今日');
for(const [rid,period,field,visible]of[
 ['BR-5B5EB14E865669','今日','时长',true],['BR-5B5EB14E865669','本月','时长',false],
 ['BR-1F275329C80DA5','本月','有效天数',true],['BR-1F275329C80DA5','今日','有效天数',false],
 ['BR-C06CC563780B92','今日','当日有效天进度',true],['BR-CF335139E71B66','本月','当日有效天进度',false]
])add(rid,`验证选择${period}时${field}${visible?'可见':'隐藏'}`,`${period}的${field}显示范围`,[],[`点击${period}`,`查看${field}区域`],visible?`${field}区域已显示`:`当前不显示${field}区域`);
const available='H1当前账号可用、已通过主播认证，所属公会G1有效且关系有效，平台直播权限及公会直播权限均开启；独立保留当前正常资格记录';
add('BR-2E4EA2C25E22F9','验证有效开播权限下不出现关闭提示','正常权限的中心提示',[available],['查看主播信息区的直播权限提示'],'主播信息区不显示直播权限已关闭提示');
add('BR-F252DE4BCB73BA','验证主播中心在权限有效时进入开播设置','开始直播的资格通过路径',[available,'H1当前没有进行中的直播场次，未发生资格或权限变化'],['点击开始直播','查看当前页面'],'当前页面为开播设置',{priority:'P1',priorityReason:'具备正常资格的主播应能进入开播设置',type:'业务流程',supports:['BR-637B0F34FD1385']});
const off={
 平台:'H1账号可用、主播认证已通过，公会G1及关系有效，平台直播权限已由正常管理员流程关闭并保留记录；公会管理项维持平台关闭造成的真实状态，不伪造平台关闭但派生权限仍开启；H1当前无进行中场次，执行期间没有权限或账号变化',
 公会:'H1账号可用、主播认证已通过，公会G1及关系有效，平台直播权限仍开启，公会直播权限已通过正常有权流程关闭并保留记录；H1当前无进行中场次，执行期间没有权限或账号变化'
};
for(const who of['平台','公会']){
 add('BR-34CFBD6F297468',`验证${who}关闭直播权限后主播中心给出联系提示`,`${who}关闭权限的中心提示`,[off[who]],['查看主播信息区的直播权限提示'],'主播信息区显示直播权限已关闭，请联系公会');
 add('BR-E559DD9DE920EA',`验证${who}关闭直播权限后开始直播被拦截`,`${who}关闭权限的开始直播拦截`,[off[who]],['点击开始直播','查看权限拦截弹窗'],'弹窗提示直播权限已关闭，请联系公会',{priority:'P1',priorityReason:'权限关闭不得进入开播流程'});
 add('BR-E559DD9DE920EA',`验证关闭${who}权限拦截弹窗后留在主播中心`,`${who}权限提示的确认返回`,[off[who]],['点击开始直播','点击权限拦截弹窗中的知道了','查看当前页面'],'当前页面仍为主播中心',{priority:'P1',priorityReason:'关闭拦截提示后不得误进入开播设置'});
}
add('BR-B42100F871B464','验证主播中心没有有效关注时粉丝为零','当前关注总数零值',['H1为正常新认证账号，从正常创建至观察前未收到任何关注，独立保存准备过程，观察期间无关注变动'],['查看主播信息区的粉丝数量'],'粉丝数量为0人');
add('BR-B42100F871B464','验证主播中心按当前有效关注统计粉丝','当前关注总数正值',['H1在正常创建后仅收到U1、U2、U3三个不同普通用户的正常成功关注，均仍关注且未加入H1粉丝团，独立保存三个真实用户ID及其自己的关注状态；H1没有其他关注关系，观察期间无关系变动'],['查看主播信息区的粉丝数量'],'粉丝数量为3人');
assert.equal(rows.length,31);
const check=await runGeneratorPreflight(process.cwd()),review='逐条回读主播中心当前账号资料、正常工具入口、今日/本月显示范围及直播权限拦截原文。各条只准备其观察需要的实际身份、当前资料或资格；只有公会名称、管理及通知才附加当前公会关系。周期显示不要求消费、时长满额或其他用户，未由可见性断言统计口径已经核对。平台关闭场景保留真实的派生权限状态，不制造与权限联动冲突的单因子数据；公会关闭场景保持平台仍开。关注总数用正常独立关系准备，不把粉丝团人数或涨粉差额当总粉丝数。当前原型直播记录仅保证提示，不编造正式记录页或提示原文。';
const net=[
 {id:'SC-632EB5CC8B3933',positive:['U1','U2','U3'],negative:['U4'],n:2},
 {id:'SC-AD1FE5FFA05B89',positive:['U1'],negative:['U2','U3','U4'],n:-2},
 {id:'SC-A82CBA9C855385',positive:['U1','U2'],negative:['U3','U4'],n:0}
];
const netPre=q=>[...base,guild,'G1当前这段有效关系开始于本平台自然日开始之前，今日内关系持续有效；已独立记录平台实际业务时区及本日边界，观察不跨自然日边界',`${q.negative.join('、')}分别为不同普通用户，均在今日开始前已正常关注H1；${q.positive.join('、')}分别为不同普通用户，今日开始前均未关注H1；所有别名映射到独立实际用户ID`,`${q.positive.join('、')}已在今日通过各自正常账号各新增关注H1一次；${q.negative.join('、')}已在今日通过各自正常账号各取消关注H1一次；逐人独立保留成功记录及实际时间，未重复关注/取关；本自然日H1没有其他关注变动，期间没有转会`];
const data={性质:'本轮主播中心正常准备数据与独立计算设计，全部未执行',场景:rows.map((q,i)=>({数据标识:`HOST-CENTER-${String(i+1).padStart(2,'0')}`,场景:q.description,准备:q.pre,独立预期:q.result,实际账号及关系:null,实际资料或权限记录:[],实际结果:null,测试结果:'未测'})),涨粉计算:net.map(q=>({...q,准备:netPre(q),计算:`${q.positive.length}-${q.negative.length}=${q.n}`,实际用户映射:[],实际业务时区:null,实际本日边界:null,实际关注记录:[],实际取关记录:[],实际结果:null,测试结果:'未测'}))};
await fs.mkdir(folder,{recursive:true});const instructions='# 主播中心数据准备\n\n31个新场景独立执行。H1为正常已认证主播，使用中文正常登录。资料取H1自己的正常资料及独立记录的实际用户ID；公会字段或入口才要求独立记录当前有效关系G1。统计周期和区域显示只查看范围，不要求充值、送礼、满3小时或制造不必要数据。默认今日使用正常启动后首次进入，不删除存储或注入状态。直播记录只按当前正式原型要求提示，不虚构正式记录页。\n\n平台关闭与公会关闭分别准备：平台关闭时保留系统真实联动后的公会管理权限，不强行打开派生权限来构造错误单因子；公会关闭组保持平台直播权限开启。正常开播资格另核对账号可用、公会及关系有效、认证通过及平台和公会权限开启，且没有正在直播场次。全部由正常有权流程准备，H1只在自己的App查看或点击开始直播，不在用户步骤中伪装后台管理员。权限提示的关闭仅点知道了，不因此声称权限已恢复。\n\n粉丝零值使用正常创建后从未收到关注的新认证H1；3人组仅U1/U2/U3各自正常关注，全部保持关注且未入粉丝团。实际关系来自配合用户自己的正常关注记录，不从被测总数反抄。\n\n既有三条涨粉计算细化为本平台自然日内的正常独立事件：正值3人关注减1人取关=2；负值1人关注减3人取关=-2；零值2人关注减2人取关=0。每个别名是不同普通账号，每人只做一次变化，避免重复关注/取关人数语义歧义。取关者在本日之前正常关注，新关注者此前未关注；可选择已有来源明确的正常数据，不改系统时钟或回填时间。逐人保存实际时间和成功状态，记录当前业务时区及本日边界，H1当前G1有效关系覆盖整日且期间不转会。没有其他变化；在主播中心明确点今日，再核对涨粉。原数学值保持，实际账号、时区、记录及结果均为空。\n\n数据标识及U/H/G均为设计别名，不是账号或执行证据。全部未测；没有创建账号、改权限、关注、取关或开播。\n';
for(const[p,v]of[[fixture,JSON.stringify(data,null,2)+'\n'],[readme,instructions]]){try{assert.equal(await fs.readFile(p,'utf8'),v,'不覆盖不同准备或执行记录');}catch(e){if(e.code!=='ENOENT')throw e;await fs.writeFile(p,v);}}
console.log(await publishSourceContracts(d,r=>rows.filter(q=>q.rule===r.规则标识).map(q=>{const p=currentDesign(r,index.页面[page],{description:q.description,point:q.point,pre:q.pre,steps:q.steps,result:q.result,data:[`正常准备见${readme}，独立空记录见${fixture}中的“${q.description}”`],role:'主播',priority:q.priority,priorityReason:q.priorityReason,type:q.type,proof:x.规则.filter(r=>[q.rule,...(q.supports||[])].includes(r.规则标识)).flatMap(r=>r.来源),review});p.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(JSON.stringify(data,null,2)+'\n')),位置:q.description,用途:'本条独立正常准备与空执行记录，禁止定义业务规则'}];selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;}),script));
const changed=new Map();console.log(await refineContracts('user',p=>{const q=net.find(q=>q.id===p.场景标识);if(!q)return;assert.equal(p.计算.最终值,q.n);assert.deepEqual(p.计算.变量.map(v=>v.数值),[q.positive.length,q.negative.length]);p.正常准备复核={原始契约:structuredClone(p.用例契约),原因:'独立补全本自然日、当前有效关系、各实际用户及正常关注/取关过程；原公式与数值不变，不把计算示例当已发生数据。'};p.用例契约.前置条件=netPre(q);p.用例契约.操作步骤=[...open,'点击今日','查看数据中心区域的涨粉'];p.用例契约.预期结果=[`涨粉=${q.n}人`];p.用例契约.备注=[`测试数据：正常准备见${readme}，独立事件及空记录见${fixture}中的${q.id}`];p.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(JSON.stringify(data,null,2)+'\n')),位置:q.id,用途:'本条独立关注/取关准备及空记录，禁止定义业务规则'}];p.入口证据=rule('BR-9D3FE2C785CFB5').来源;if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});changed.set(q.id,p);return review+'；三条既有净增计算补齐本日及正常逐人事件，仅修正观察字段名为正式涨粉，公式和数学值保持。';}));
const cov=await read('requirement-coverage.json'),units=await read('requirement-units.json');for(const row of cov.逐项){const map=new Map((row.分支基线||[]).map(p=>[p.标识,p.源场景标识]));let touched=false;for(const rr of row.结果基线||[]){if(rr.分支标识.length!==1)continue;const p=changed.get(map.get(rr.分支标识[0]));if(!p)continue;row.分支细化记录??=[];row.分支细化记录.push({原始结果基线:structuredClone(rr),原因:review});rr.结果说明=p.用例契约.预期结果[0];touched=true;}if(touched)row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const p of[fixture,readme])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'本轮主播中心正常准备数据，未执行业务',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({新增场景:31,既有涨粉准备细化:changed.size,实际业务已执行:false});
