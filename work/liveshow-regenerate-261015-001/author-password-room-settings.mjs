import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/user',script=b+'/author-password-room-settings.mjs',folder=d+'/test-data/password-room-settings',fixture=folder+'/dataset-template.json',readme=folder+'/README.md',page='views/start-live-settings/room-password.html';
const x=JSON.parse(await fs.readFile(d+'/source-rule-extraction.json')),index=JSON.parse(await fs.readFile(d+'/mainbasis-page-index.json')),rule=id=>{const r=x.规则.find(r=>r.规则标识===id);assert(r);return r;};
const source=rule('BR-2C2895507DECC3').来源[0],bytes=await fs.readFile(source.路径),lines=bytes.toString().split(/\r?\n/);assert.equal(fingerprint(bytes),source.SHA256);
const evidence=n=>({路径:source.路径,SHA256:source.SHA256,位置:`MainBasis统一需求文档.md:${n}`,原文:lines[n-1].replace(/^\[当前批注原文\] /u,'')});
assert(lines[12178].includes('不保存、保留输入'));assert(lines[4087].includes('关闭抽屉或点击遮罩'));
const base='执行主播H1已正常登录并选择中文，账号可用、公会有效、主播认证通过且平台与公会直播权限均开启，当前没有正在直播的场次；独立记录实际主播ID，观察中不切换账号';
const available='平台已正常启用密码房，准备期间保持启用；本例只操作开播设置，不点击开始直播';
const plain='本次开播设置已通过正常房型确认选择普通房，独立记录当前主页面房型为普通；没有其他窗口修改本次配置';
const open=['从我的进入主播中心，点击开始直播进入开播设置','点击房型，选择密码房'];
const switches=[{key:'plaza',label:'在广场展示',object:'主播密码房的广场展示默认配置'},{key:'member',label:'仅粉丝团成员可进入直播间',object:'主播密码房的粉丝团成员限制默认配置'}];
const state=(object,from,action,to)=>({共同业务对象:object,来源状态:from,触发动作:action,执行角色:'主播',操作端:'用户App',目标状态:to,观察端:['用户App']});
const passState=state('主播当前开播设置的确认房型','普通房','主播确认有效密码房配置','密码房'),failState=state('主播当前开播设置的确认房型','普通房','主播确认无效密码房配置','普通房');
const rows=[];function add(rid,description,point,pre,steps,result,{st,priority='P2',input=null,kind='独立场景'}={}){rows.push({rule:rid,description,point,pre,steps,result,state:st,priority,input,kind});}
for(const [value,n]of[['0123',4],['012345678901',12]])add('BR-2C2895507DECC3',`验证${n}位纯数字密码可正常确认房型`,`${n}位数字的有效边界`,[base,available,plain],[...open,`在房间密码输入框输入${value}（${n}位数字，含开头0）`,'点击房型抽屉的确认','查看开播设置主页面的房型'],'本次确认的房型为密码房',{st:passState,priority:'P1',input:value,kind:`valid-${n}`});
for(const [key,value,label]of[['short','123','3位数字'],['empty','','空密码'],['nondigit','123a4','含非数字的5字符密码']]){
 const fill=value?`通过普通输入或粘贴在房间密码框完整填写${value}`:'清空房间密码输入框，不输入任何字符';
 const steps=[...open,fill,'点击房型抽屉的确认'];
 add('BR-EA88B5C79B331B',`验证${label}提交后提示密码格式限制`,`${label}的错误提示`,[base,available,plain],steps,'提示密码必须是4-12个数字',{input:value,kind:`${key}-tip`});
 add('BR-EA88B5C79B331B',`验证${label}校验失败后保留原输入`,`${label}的输入保留`,[base,available,plain],[...steps,'查看当前房间密码输入框'],value?`房间密码输入仍为${value}`:'房间密码输入仍为空',{input:value,kind:`${key}-retain`});
 add('BR-EA88B5C79B331B',`验证${label}不能替换已确认房型`,`${label}的不保存结果`,[base,available,plain],[...steps,'点击房型抽屉的关闭按钮×，查看主页面房型'],'本次已确认房型仍为普通房',{st:failState,priority:'P1',input:value,kind:`${key}-nosave`});
}
for(const [room,platform]of[['密码房',available],['普通房','普通房可正常选择；本例只操作开播设置，不点击开始直播'],['门票房','平台已正常启用门票房；本例只选择房型观察配置，不确认价格或开始直播']])add('BR-91C163CD36112E',`验证选择${room}时的成员限制入口`,`${room}的成员开关可见性`,[base,platform],['从我的进入主播中心，点击开始直播进入开播设置',`点击房型，选择${room}`,'查看房型抽屉的访问设置'],room==='密码房'?'显示仅粉丝团成员可进入直播间开关':'不显示仅粉丝团成员可进入直播间开关',{kind:`visible-${room}`});
for(const sw of switches){
 add('BR-3647F88F7CE908',`验证首次使用密码房时${sw.key==='plaza'?'默认展示广场':'默认关闭成员限制'}`,`${sw.label}的首次默认`,[base,available,'H1自正常认证成为主播以来从未确认过房型或访问开关设置；使用正常首次准备账号，不通过清理存储或删除记录构造无历史'],[...open,`查看${sw.label}开关`],`${sw.label}为${sw.key==='plaza'?'开启':'关闭'}`,{kind:`first-${sw.key}`});
 for(const old of ['开启','关闭']){
  const history=`H1此前通过正常密码房确认将${sw.label}保存为${old}，已独立保留该次成功确认及设置值；此后没有其他确认或开播，本次重新从主播中心进入开播设置`;
  const club=sw.key==='member'&&(old==='开启')?['H1已正常创建且当前保有自己的有效粉丝团']:[];
  add('BR-B47335165B64B8',`验证再次进入密码房读取${old}的${sw.key==='plaza'?'广场':'成员限制'}设置`,`${sw.label}的已确认${old}值`,[base,available,...club,history],[...open,`查看${sw.label}开关`],`${sw.label}为${old}`,{kind:`history-${sw.key}-${old}`});
  const next=old==='开启'?'关闭':'开启';
  const changePre=[base,available,...(sw.key==='member'?['H1已正常创建且当前保有自己的有效粉丝团']:[]),history,...(sw.key==='plaza'?['另一成员限制开关保持已确认关闭，期间不修改该开关']:[])];
  add('BR-E64EB4CFE95EBF',`验证确认${sw.key==='plaza'?'广场展示':'成员限制'}${next}后沿用该默认值`,`${sw.label}确认后的${next}默认`,changePre,[...open,`将${sw.label}从${old}切换为${next}`,'在房间密码框填写0123，点击房型抽屉的确认','点击返回主播中心，再点击开始直播重新进入开播设置','点击房型并选择密码房',`查看${sw.label}开关`],`${sw.label}为${next}`,{st:state(sw.object,old,`主播确认密码房${sw.label}设置`,next),priority:sw.key==='member'?'P1':'P2',input:'0123',kind:`save-${sw.key}-${next}`});
  for(const [close,action]of[['关闭按钮×','主播关闭访问设置抽屉'],['抽屉外的遮罩','主播点击访问设置遮罩']])add('BR-886C079543DBAA',`验证通过${close}放弃${sw.key==='plaza'?'广场':'成员限制'}${old}值的修改`,`${sw.label}${old}值的${close}放弃`,changePre,[...open,`将${sw.label}从${old}临时切换为${next}`,`不点击确认，点击${close}`,'再次点击房型并选择密码房',`查看${sw.label}开关`],`${sw.label}仍为${old}`,{st:state(sw.object,old,`${action}放弃${sw.label}修改`,old),priority:sw.key==='member'?'P1':'P2',kind:`cancel-${sw.key}-${old}-${close}`});
 }
}
add('BR-7592D47C967E56','验证未创建粉丝团的主播不能开启成员准入','未建团的成员限制拦截',[base,available,'H1正常认证后从未创建粉丝团，当前成员限制为关闭；不通过删除粉丝团或注入状态构造'],[...open,'尝试点击仅粉丝团成员可进入直播间开关开启限制','查看该开关状态'],'仅粉丝团成员可进入直播间仍为关闭',{priority:'P1',kind:'no-club'});
assert.equal(rows.length,33);
const check=await runGeneratorPreflight(process.cwd()),review='逐条回读当前正式密码房字段、校验及访问开关说明，4与12表示数字串长度，不是密码数值大小。有效密码使用带开头0的正常字符串，3位、空及含字母分别独立观察提示、保留与不保存；已确认普通房仅用于证明失败未替换房型。首次准备使用正常无确认记录账号，不清空本地存储；历史默认来自独立正常确认记录，不用上次直播或页面初值代替。成员开启相关路径要求主播已创建团，普通/门票可见性路径不额外要求密码房权限。保存与两种放弃方式分别检查下一次正常打开时的值，不要求实际开播、相机或麦克风授权，也不把配置确认当成已创建直播场次。优先级按本条是否校验准入、确认或无效配置保护逐项确定；本批未证明跨端准入和广场实际展示。';
for(const q of rows)q.priorityReason=q.priority==='P1'?'本条核对无效密码保护、有效房型确认或成员准入配置的保存及放弃':'本条核对普通字段可见性、默认值、输入反馈或广场展示配置，不独立证明直播准入';
const data={性质:'本轮密码房正常配置准备与空执行记录，全部未执行',公共准备:base,场景:rows.map((q,i)=>({数据标识:`PASSWORD-SETTINGS-${String(i+1).padStart(2,'0')}`,类型:q.kind,场景:q.description,前置条件:q.pre,密码输入:q.input,独立预期:q.result,实际主播ID:null,实际平台配置记录:[],实际已确认值及独立记录:[],实际粉丝团:null,实际操作记录:[],实际结果:null,测试结果:'未测'})),保留输入限制:[{场景标识:'SC-886A9B24FF923E',密码:'0123456789012',说明:'原型普通输入框maxlength=12；正常用户不能将13位完整字符串留在框中，不能绕过控件注入后作为UI用例。原分支保留生成待复核，不冒充已测或业务待确认。'},{场景标识:'SC-32EF82AE2BADD4',密码:'0123456789012',说明:'同一物理输入路径限制；保留原始13位边界分支，若后续存在已授权且正常可准备的观察路径再继续。'}]};
const dataBytes=JSON.stringify(data,null,2)+'\n';await fs.mkdir(folder,{recursive:true});await fs.writeFile(fixture,dataBytes,{flag:'wx'});await fs.writeFile(readme,'# 密码房设置准备\n\n33条独立场景；真实账号、平台记录、确认历史、粉丝团与执行结果全部留空，执行时填写正常准备副本。每条前置按dataset中的对应场景读取。首次账号从未确认设置，历史值由正常确认独立记录，不删除存储、不写localStorage、不改时钟、不用开发状态参数。成员开启及从开启值切换须主播已有自己的有效团；无需关注者、礼物或其他成员。\n\n密码按字符串处理：0123为4位，012345678901为12位，123为3位，空输入不填，123a4为5字符且含字母。使用普通输入或粘贴；如果目标客户端在输入阶段已过滤非数字，不能绕过控件注入，请保留该执行路径差异继续复核。13位原始边界在当前原型maxlength=12限制下不强造正式UI用例，原分支及原因继续保留。\n\n无效配置不保存从已正常确认普通房起步，失败后关闭抽屉回读主页面；有效配置只观察本次确认房型。两个开关分别使用正常旧值，改为相反值后确认重入或通过关闭按钮/外部遮罩放弃重开，单条仅检查一个结果。不开播，不要求相机、麦克风、直播间成员或跨端展示，不把配置确认当成已创建场次。全部未测，没有实际登录、改配置或建团。\n',{flag:'wx'});
const made=[];console.log(await publishSourceContracts(d,r=>rows.filter(q=>q.rule===r.规则标识).map(q=>{const p=currentDesign(r,index.页面[r.页面[0]],{description:q.description,point:q.point,pre:q.pre,steps:q.steps,result:q.result,data:[`正常准备及空执行记录见${fixture}中“${q.description}”；操作边界见${readme}`],role:'主播',priority:q.priority,priorityReason:q.priorityReason,type:q.state?'业务流程':'功能需求',state:q.state,proof:[...r.来源,evidence(3696),evidence(4036),evidence(12147),...(q.kind.includes('nosave')||q.kind.startsWith('valid')?[evidence(12179)]:[])],review});p.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(dataBytes)),位置:q.description,用途:'本轮独立正常配置准备与空执行记录，禁止定义业务规则'}];if(q.state)Object.assign(p,{状态转换标识:'ST-'+fingerprint(q.state).slice(0,16).toUpperCase(),投影类型:'本端触发',投影依据:{执行端:['用户App'],结果观察端:['用户App']}});selectPreparation(p,p.执行准备设计.条件用途,{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);made.push(p);return p;}),script));console.log(await refineContracts('user',()=>undefined));
const rootPath=b+'/reviewed-state-transitions.json',root=JSON.parse(await fs.readFile(rootPath));for(const p of made.filter(p=>p.状态转换)){const st=root.状态转换.find(s=>s.状态转换标识===p.状态转换标识);assert(st);for(const e of p.入口证据)if(!st.证据.some(v=>fingerprint(v)===fingerprint(e)))st.证据.push(e);}await fs.writeFile(rootPath,JSON.stringify(root,null,2)+'\n');
for(const end of['user','guild','admin']){const dir=b+'/'+end,sp=dir+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=root.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=dir+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(end==='user')for(const p of[fixture,readme])m.输入文件.push({路径:p,角色:'本次派生产物',内容类型:'本轮密码房正常配置准备与空执行记录',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({新增场景:33,实际执行业务:false});
