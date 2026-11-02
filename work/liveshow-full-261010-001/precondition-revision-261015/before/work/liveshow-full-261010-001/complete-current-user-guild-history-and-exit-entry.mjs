import {verifyMainBasis} from '../../scripts/mainbasis.mjs';import {publishSourceContracts} from './source-contract-publisher.mjs';import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-user-guild-history-and-exit-entry.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const supported=['BR-4BD38DA781543D','BR-EA3F95D49DE93C','BR-341B6B9815E7FA','BR-306EA5A992AE1D','BR-4D59132F408D8F','BR-A2C4F175D5E6CC','BR-8B647C57F0EA5A','BR-AF6E2605E6D7AC','BR-3DF423C52C2C25','BR-8230CE42C842AA'];
 if(!supported.includes(r.规则标识))return [];
 const proof=currentPageEvidence(['guild-detail.html','guild-application-records.html','guild-leave-application.html']);
 const make=(point,state,relation,extra,steps,result,observe='guild-detail.html')=>({执行角色:relation==='已加入'?'主播U1本人':'普通用户U1本人',目标端:'用户App',页面:[observe],入口:observe==='guild-leave-application.html'?'liveshow-proto/prototype/pages/user/guild/guild-leave-application.html':page.file,验证子项:point,场景:'验证本人公会历史申请范围、关系及退出入口',用例类型:'功能需求',入口证据:proof,用例契约:{前置条件:['U1(ID1001)本人正常登录，当前中文，业务时间2026年10月14日15:00；从本人我的公会记录进入G1(ID3001)详情，不从停用公会搜索入口进入；无并发审核、停用、移除或资料修改','G1与U1历史加入申请J0于2026年9月1日10:00提交、9月2日11:00平台通过，退出申请L0于9月30日12:00提交并于当日13:00通过；本轮加入申请J1于10月1日10:00提交，申请资料为姓名申请甲、电话+6281234567890，本人照片使用本轮本人甲.png','当前视图为'+state+'，当前公会关系为'+relation+'；'+(relation==='已加入'?'U1仍有主播身份':'U1当前无主播身份'),...extra],操作步骤:['进入本人我的公会页','点击G1公会卡片进入详情',...steps],预期结果:[result]}});
 const out=[];
 if(r.规则标识==='BR-4BD38DA781543D')for(const [view,rel,id,extra,reason] of [
  ['入会已驳回','已驳回','J1','J1于10月2日11:00被公会驳回，驳回原因为资料照片不清晰','资料照片不清晰'],
  ['入会已驳回','已驳回','J1','J1公会已通过，10月2日11:00被平台驳回，驳回原因为证件信息不一致','证件信息不一致'],
  ['退会已驳回','已加入','L1','J1平台已通过，L1退会申请于10月14日10:00提交、11:00被公会驳回，驳回原因为请联系公会负责人','请联系公会负责人']
 ])out.push(make(id+reason+'驳回原因展示',view,rel,[extra],['查看'+id+'申请卡片的驳回原因'],'该笔申请显示驳回原因为“'+reason+'”'));
 if(r.规则标识==='BR-4BD38DA781543D')out.push(make('已驳回但历史原因空值隐藏','入会已驳回','已驳回',['J1是已被公会驳回的历史申请，保存的驳回原因为空，本条不测试提交审核时原因必填'],['查看J1申请卡片的驳回原因字段'],'J1申请卡片不显示驳回原因字段'));
 if(r.规则标识==='BR-EA3F95D49DE93C')for(const type of ['KTP','SIM']){
  const extra=['J1已平台通过；本次申请提交时选择'+type+'，正反面材料使用本轮'+type.toLowerCase()+'正甲.png和'+type.toLowerCase()+'反甲.png，成功提交后未替换该笔材料'];
  out.push(make(type+'申请证件类型快照','已加入','已加入',extra,['点击J1加入申请的申请资料按钮','查看J1申请资料的证件类型'],'J1申请资料显示证件类型'+type));
  for(const side of ['正面','反面'])out.push(make(type+side+'材料只读','已加入','已加入',extra,['点击J1加入申请的申请资料按钮','查看J1申请资料的证件'+side+'材料区域'],'J1证件'+side+'材料区域不可编辑'));
 }
 if(r.规则标识==='BR-AF6E2605E6D7AC')for(const type of ['KTP','SIM'])for(const [field,name] of [['本人照片','本人甲.png'],['证件正面',type.toLowerCase()+'正甲.png'],['证件反面',type.toLowerCase()+'反甲.png']]){
  const extra=['J1已平台通过，本次申请提交时选择'+type+'；本人、证件正面及反面材料分别使用本轮本人甲.png、'+type.toLowerCase()+'正甲.png、'+type.toLowerCase()+'反甲.png，材料均已成功提交且保留在J1资料快照中'];
  out.push(make(type+field+'不暴露文件名','已加入','已加入',extra,['点击J1加入申请的申请资料按钮','查看'+field+'材料区域的展示文案'],'该材料区域不显示文件名“'+name+'”'));
  out.push(make(type+field+'材料占位展示','已加入','已加入',extra,['点击J1加入申请的申请资料按钮','查看'+field+'材料区域'],'该区域显示'+field+'材料占位'));
 }
 if(['BR-341B6B9815E7FA','BR-306EA5A992AE1D'].includes(r.规则标识)){
  const extra=['J1于10月2日11:00平台通过；L1于10月14日10:00提交退出申请，当前待审核；U1在G1恰有J0、L0、J1、L1四笔申请；U1还存在G2被驳回的入会申请J2，另一用户U2(ID1002)在G1有申请J3'];
  if(r.规则标识==='BR-341B6B9815E7FA')for(const [point,result] of [['完整本人当前公会记录','G1申请时间轴包含J0、L0、J1、L1四笔申请'],['排除本人其他公会记录','G1申请时间轴不包含G2的J2申请'],['排除他人同公会记录','G1申请时间轴不包含U2的J3申请']])out.push(make(point,'退会申请中','已加入',extra,['查看G1详情中本人申请时间轴'],result));
  else out.push(make('四笔加入退出申请按提交时间排序','退会申请中','已加入',extra,['查看G1详情中申请时间轴从上至下的顺序'],'申请顺序为L1、J1、L0、J0'));
 }
 if(r.规则标识==='BR-4D59132F408D8F')for(const [view,state] of [['退会申请中','待审核'],['退会已驳回','驳回']])out.push(make(view+'关系仍已加入',view,'已加入',['J1已平台通过，L1退出申请于10月14日10:00提交，当前状态为'+state+'；没有随后通过或移除操作'],['查看G1详情的当前公会关系'],'G1当前公会关系为已加入'));
 if(r.规则标识==='BR-A2C4F175D5E6CC')for(const [view,extra] of [['已退出','J1已平台通过，L1退出申请于10月14日10:00提交、11:00被公会通过，之后未再次入会'],['退会已失效','J1已平台通过，L1退出申请待审核时，U1于10月14日11:00被公会移除，L1已失效，之后未再次入会']])out.push(make(view+'关系已退出',view,'已退出',[extra],['查看G1详情的当前公会关系'],'G1当前公会关系为已退出'));
 if(r.规则标识==='BR-8B647C57F0EA5A')for(const [view,rel,id,extra] of [['入会已失效','已失效','J1','J1公会已通过、平台终审待审核时，G1于10月14日11:00停用，J1已失效并保存原因申请公会已停用及失效时间'],['退会已失效','已退出','L1','J1平台已通过，L1退会待审核时，U1于10月14日11:00被公会移除，L1已失效并保存原因主播已被公会移除及失效时间']])for(const field of ['失效原因','失效时间'])out.push(make(view+field+'只读',view,rel,[extra],['查看'+id+'申请卡片的'+field+'编辑状态'],id+'申请卡片的'+field+'不可编辑'));
 if(r.规则标识==='BR-3DF423C52C2C25')for(const [view,extra] of [['已加入','J1平台已通过，当前没有处理中退会申请'],['退会已驳回','J1平台已通过，L1退会申请已被公会驳回，当前没有处理中退会申请']]){
  out.push(make(view+'允许申请退出按钮',view,'已加入',[extra],['查看G1详情的申请退出入口'],'当前详情显示申请退出按钮'));
  out.push(make(view+'申请退出打开申请页',view,'已加入',[extra],['点击申请退出按钮','查看当前页面'],'当前页面为G1的退出申请页','guild-leave-application.html'));
 }
 if(r.规则标识==='BR-8230CE42C842AA')for(const [view,rel,extra] of [['入会申请中','申请中','J1当前公会待审核，U1没有加入任何公会'],['入会已驳回','已驳回','J1已被公会驳回，U1没有加入任何公会'],['入会已失效','已失效','J1平台终审待审核时G1停用，J1已失效'],['退会申请中','已加入','J1平台已通过，L1退会申请当前待审核'],['退会已失效','已退出','J1平台已通过，L1退会待审核时U1被公会移除，L1已失效'],['已退出','已退出','J1平台已通过，L1退会申请已通过，之后未重新入会']])out.push(make(view+'不显示申请退出',view,rel,[extra],['查看G1详情的申请退出入口'],'当前详情不显示申请退出按钮'));
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
