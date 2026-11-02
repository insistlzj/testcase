import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const contracts=await read(`${family}/user/independent-source-contracts.json`);
const adminContracts=await read(`${family}/admin/independent-source-contracts.json`);
const specs=[
 {id:'ST-1D9988F12C85A7',line:4835,category:'已复核为非状态提示展示规则',points:[50,100].flatMap(n=>['余额门槛','最终社交与粉丝团清理','七日撤销'].map(t=>'余额'+n+'注销弹窗提示'+t)),note:'当前MainBasis4835的触发是两种注销弹窗显示三条提示，并非展示弹窗就已删除账号或解除关系。低余额50与达到门槛100两类弹窗均已逐条设计提示结果。最终注销的真实社交解除、创建粉丝团解散和账号数据删除仍按5103冷静期满未取消转换独立保留，尤其ST-8F4E0FDC534859不因提示展示被核销。'},
 {id:'ST-B5F2A368FCA4D8',line:6992,category:'已复核为非状态条件展示规则',points:['门票仅展示有效档位'],note:'本条选择门票房后显示已启用价格档位，当前未开播配置选择不创建直播场次或门票订单。独立场景准备P1/P2启用和P3停用并验证可选集合；确认、校验、价格回填与实际门票房开播仍独立保留，不将展示档位建模为业务对象状态转换。'},
 {id:'ST-E962843174FF25',line:11389,source:'admin',category:'已复核为非状态保存校验规则',points:['数量规则添加0不改变保存序列','数量规则删除唯一数量不能保存空集合','数量规则清空全部礼物不能保存','数量规则R2启用时R1启用保存','数量规则R2停用时R1启用保存'],note:'保存触发数量、关联礼物和启用冲突校验是验证过程，不是名为校验的业务状态。当前独立场景已分别准备非法数量、空数量集合、空礼物及同礼物两个启用规则冲突与非冲突，核对不保存和有效保存。配置真实保存及客户端赠送数量另有生命周期基线；本分类不清除其他正整数、去重、拖动、礼物或启停结果分支。'},
 {id:'ST-066EE05AF87E72',line:2399,category:'已复核为非状态条件结果规则',points:['已结束卡片提示结束','已结束卡片不进入主播新场'],note:'原抽取把场次已结束这一条件当成触发动作。当前K1保存旧S1场次，S1已结束且H1新S2在播，M1本人点击旧卡片应提示直播已结束并仍处F1群聊；点击不创建或终止任何场次，不自动切到新场。场次由主播或平台实际结束的业务转换另行保留，不以此条件提示替代。'},
 {id:'ST-56769B501D27F3',line:2496,points:['群主有效公告保存关闭编辑弹窗','群主有效公告保存更新F1当前内容','群主更新公告后F1成员读取新内容'],note:'原状态发现只抽取保存后的弹窗关闭，为公告编辑过程交互。当前H1群主实际编辑保存后关闭、自己公告更新及U1有效成员读取新公告分别设计；真正F1公告从旧公告甲到甲团新公告另建业务状态。取消或关闭放弃不保存、字符边界、空白禁止保存仍独立覆盖，不以弹窗关闭证明所有公告结果。'},
 {id:'ST-6327C35B398158',line:595,points:['首次暂不开启关闭通知说明'],note:'首页通知用途说明暂不开启仅关闭当前说明，不请求系统权限。原抽取首页作为业务对象不适当，本条为交互关闭；后续登录是否重现、设备授权和用途说明选择记录各保留独立结果，不由关闭推定系统授权变更。'},
 {id:'ST-BC7D3E26E438D9',line:5111,points:['冷静期暂不取消关闭弹窗','冷静期暂不取消停留登录页'],note:'普通U1已经处于七日注销冷静期，点击暂不取消仅关闭当前提示并停留登录页。未取消注销，未建立常规登录会话，未删除账号；作为界面过程交互保留，期满删除及取消恢复分别建模。'},
 {id:'ST-2078D2DF57E05C',line:6916,points:['选择有效音乐分类关闭选择视图'],note:'当前条款仅选择分类回填并关闭；编辑本次配置并非已创建直播场次的分类转换。保留选择关闭交互用例，本次实际开播分类快照由既有开播场景独立验证，不以关闭声明保存或开播完成。'},
 {id:'ST-F1100EAEC332E8',line:6954,points:['确认普通房配置关闭房型视图'],note:'确认仅回填本次未开播配置并关闭房型编辑视图，没有创建直播场次。普通房实际开播、历史房型快照与门票密码校验仍独立保留。'},
 {id:'ST-BF1D1FDFFB8825',line:7083,points:['完成美颜配置关闭编辑视图'],note:'完成关闭美颜参数编辑视图属于交互过程；当前没有直播场次或身份转换。参数保留及实际视频效果仍保留各自覆盖，不以关闭视图证明视频美化。'},
 {id:'ST-B48FE586737613',line:6469,points:['成功保存本场新密码关闭编辑视图'],note:'仅归类保存成功后关闭密码编辑视图这一过程观察；有效密码1234到新密码的业务转换已另行建模，新旧密码重入验证与在线观众不退出不被此分类核销。'},
 {id:'ST-ACD3F241D43331',line:6505,points:['确认访问范围关闭当前编辑视图'],note:'只归类点击确认后的视图关闭子结果；访问范围设置生效是另一条未补转换ST-427FA1CC35B1D6，仍需来源状态及准入结果，不以视图关闭代替设置生效。'},
 {id:'ST-52290BE4088864',line:1902,category:'已复核为非状态数量展示规则',points:['新连麦邀请使待处理数0变1','新连麦邀请使待处理数1变2'],note:'回读本条及两条独立数据场景，原抽取对象直播间并未因新邀请转成另一场次状态；更新的是接收主播待处理邀请数量。0到1与1到2由接收账号分别观察。真实邀请从未发出到待处理以及接受、拒绝、结束失效仍保留在邀请生命周期基线，不以数量展示核销邀请或连麦状态。'},
 {id:'ST-109114BE0B6926',line:6179,points:['答谢后所选用户资料卡关闭','答谢对象采用所选观众昵称','答谢预填不自动写入公屏'],note:'点击答谢只关闭资料卡并预填公屏文案，关联业务明确不赠礼、不自动发送。当前发现没有任何业务对象从未发送到已发送，点击发送的正式评论结果另行验证；不以预填字段作为礼物订单或贡献变化。'},
 {id:'ST-79B136E5A97DE6',line:5899,points:['观众更多菜单遮罩关闭'],note:'当前条款的触发仅点击菜单遮罩，结果仅关闭更多菜单；没有修改直播场次、举报工单或准入关系。交互关闭单独保留用例，不新增业务生命周期状态。'},
 {id:'ST-004954A58896BD',line:6076,points:['切换停留排序保留观众弹层','在线观众贡献先于粉丝等级','在线观众停留先于贡献'],note:'当前条款描述排序展示切换，关联业务第5项明确排序不改变用户身份、权限和处置状态。按贡献与按停留的排序算法仍由各级比较场景验证；该原始发现不是观众身份转换，也不核销进出、踢出或禁言转换。'},
 {id:'ST-0F6A73FB8C315E',line:6349,points:['点击连麦提示显示全部有效邀请'],note:'点击提示仅打开有效待处理邀请列表；既有邀请仍为待处理，没有接受、拒绝或建立连麦。业务邀请生命周期另行保留，不以列表打开声称连麦流程闭环。'},
 {id:'ST-FC0DAD1B8F1619',line:6622,points:['邀请分享选项取消关闭'],note:'取消仅关闭分享选项，没有执行分享或增加成功邀请；属于可执行交互结果，不能建模为受邀账号注册或奖励转换。'},
 {id:'ST-748DCC0F428240',line:6622,points:['邀请分享选项遮罩关闭'],note:'遮罩仅关闭分享选项，与取消使用不同动作用例；没有改变邀请关系、成功人数或奖励状态。'}
];
const sourceText=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8');
const prior=await read(`${family}/user/state-transition-baseline.json`),records=structuredClone(prior.已复核发现||[]);
let n=0;
for(const spec of specs){
 const old=prior.待补转换.find(x=>x.状态转换标识===spec.id);if(!old)continue;
 const sourceContracts=spec.source==='admin'?adminContracts:contracts;
 const scenes=spec.points.map(point=>sourceContracts.场景契约.find(x=>x.验证子项===point&&!x.尚缺内容.length));if(scenes.some(x=>!x))throw Error('非状态发现缺少先行独立设计');
 const line=sourceText.split('\n')[spec.line-1];if(!line?.includes('[当前批注原文]'))throw Error('来源行失效');
 records.push({...old,建模状态:spec.category||'已复核为非状态交互规则',原始缺失字段:old.缺失字段,处理去向:scenes.map(x=>x.场景标识),结果观察场景:scenes.map(x=>x.场景标识),复核依据:{路径:'liveshow-proto/MainBasis/统一需求文档.md',行:spec.line,原文:line,SHA256:fingerprint(sourceText)},复核说明:spec.note,复核时间:new Date().toISOString()});n++;
}
for(const end of ['user','guild','admin']){
 const d=`${family}/${end}`,b=await read(`${d}/state-transition-baseline.json`),m=await read(`${d}/generation-input-manifest.json`);
 b.已复核发现=structuredClone(records);b.待补转换=b.待补转换.filter(x=>!specs.some(s=>s.id===x.状态转换标识));await save(`${d}/state-transition-baseline.json`,b);
 const p=`${family}/review-nonstate-overlay-discoveries.mjs`;if(!m.输入文件.some(x=>x.路径===p))m.输入文件.push({路径:p,角色:'执行工具',内容类型:'逐来源非状态交互发现复核',允许定义业务规则:false});
 for(const x of m.输入文件)x['SHA-256']=fingerprint(await fs.readFile(x.路径));await save(`${d}/generation-input-manifest.json`,m);
 console.log(JSON.stringify({端:end,本次非状态发现复核:n,待补业务状态发现:b.待补转换.length}));
}
