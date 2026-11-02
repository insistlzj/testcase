import fs from 'node:fs/promises';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {reviewHash} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-three-ends-261016-001',formal='liveshow-proto/MainBasis/统一需求文档.md',text=await fs.readFile(formal,'utf8'),lines=text.split('\n'),sha=hash(text);
const source=(page,excerpt)=>{
 const begin=lines.indexOf('## '+page),next=lines.findIndex((l,i)=>i>begin&&l.startsWith('## ')),hits=lines.flatMap((l,i)=>i>begin&&(next<0||i<next)&&l.includes(excerpt)?[i]:[]);
 if(hits.length!==1)throw Error('生命周期来源不唯一 '+page+' '+excerpt);
 const i=hits[0];return {路径:formal,SHA256:sha,位置:`第${i+1}行 / ${page}`,原文:lines[i],页面:page,证据类型:'MainBasis当前批注'};
};
const definitions=[
 ['SUBMIT','未提交','用户提交完整入会申请','用户','用户App','待公会审核',['用户App','公会App'],'guild-application-form.html','提交后进入公会审核'],
 ['FIRSTREVIEW','待公会审核','公会长确认通过','公会长','公会App','待平台审核',['公会App','管理后台','用户App'],'guild-join-review-detail.html','本次申请公会审核通过后，自动进入平台审核节点'],
 ['GUILDREJECT','待公会审核','公会长驳回','公会长','公会App','公会驳回',['公会App','用户App'],'guild-join-review-detail.html','驳回 -> 填写可选理由 -> 结束申请'],
 ['PLATFORMAPPROVE','待平台审核','平台管理员通过认证终审','平台管理员','管理后台','已通过',['管理后台','公会App','用户App'],'admin-host-review-detail.html','通过后加入申请公会并获得主播身份'],
 ['PLATFORMREJECT','待平台审核','平台管理员驳回认证终审','平台管理员','管理后台','平台驳回',['管理后台','公会App','用户App'],'admin-host-review-detail.html','驳回原因 | 驳回时必填并通知申请人'],
 ['DISABLEDFIRST','待公会审核','平台管理员停用申请公会','平台管理员','管理后台','已失效',['管理后台','公会App','用户App'],'admin-host-review-detail.html','公会初审和平台终审待审核的入会申请均失效'],
 ['DISABLEDFINAL','待平台审核','平台管理员停用申请公会','平台管理员','管理后台','已失效',['管理后台','公会App','用户App'],'admin-host-review-detail.html','公会初审和平台终审待审核的入会申请均失效'],
];
const authored=definitions.map(([key,from,action,role,end,to,observers,page,excerpt])=>({状态转换标识:'ST-GUILD-JOIN-'+key,流程编号:'FLOW-GUILD-JOIN',共同业务对象:'主播入会认证申请',来源状态:from,触发动作:action,执行角色:role,操作端:end,目标状态:to,观察端:observers,证据:[source(page,excerpt)],建模依据:'当前申请按唯一单据贯通公会初审和平台终审；不同终态不可继承到新单。',语义复核:'按本次单据阶段拆开初审通过、双方驳回、终审通过及公会停用失效，不把初审当作主播身份生效。'}));
const additional=[
 ['GUILD-LEAVE','退会申请','SUBMIT','无处理中申请','主播提交有效退会原因','主播','用户App','待审核',['用户App','公会App'],'guild-leave-application.html','提交成功 -> 生成处理中申请'],
 ['GUILD-LEAVE','退会申请','APPROVE','待审核','公会长确认通过退会','公会长','公会App','已通过',['用户App','公会App'],'guild-leave-review-detail.html','通过 -> 立即结束当前直播、解除公会关系并失去主播身份'],
 ['GUILD-LEAVE','退会申请','REJECT','待审核','公会长驳回退会申请','公会长','公会App','已驳回',['用户App','公会App'],'guild-leave-review-detail.html','驳回 -> 保留主播身份和公会关系'],
 ['GUILD-LEAVE','退会申请','INVALIDATE','待审核','公会长先移除主播','公会长','公会App','已失效',['用户App','公会App'],'guild-leave-review-detail.html','待审核时公会先移除该主播 -> 退会申请已失效'],
 ['LIVE-START','直播场次','CREATE','尚未创建本场','合法主播确认开始直播且设备授权有效','主播','用户App','直播中',['用户App','公会App','管理后台'],'start-live-settings.html','已授权时创建新场次并显示 3 秒开播倒计时'],
 ['LIVE-START','直播场次','END','直播中','主播确认结束直播','主播','用户App','已结束',['用户App','公会App','管理后台'],'live-room-host.html','结束直播 -> 二次确认后执行'],
 ['LIVE-START','直播场次','GUILDCLOSE','直播中','公会长确认关闭主播直播权限','公会长','公会App','已结束',['用户App','公会App','管理后台'],'guild-host-detail.html','关闭正在直播主播的权限 -> 二次确认后立即结束当前直播'],
 ['LIVE-START','直播场次','PLATFORMCLOSE','直播中','平台关闭主播直播权限','平台管理员','管理后台','已结束',['用户App','公会App','管理后台'],'admin-host-list.html','平台关闭直播权限时立即关播并禁止再次开播'],
 ['COHOST','双主播连麦','CANCEL-EXIT','连麦中','主播取消退出确认','主播','用户App','连麦中',['用户App'],'live-room-cohost-active.html','取消 -> 保持连麦'],
 ['COHOST','双主播连麦','EXIT','连麦中','主播确认退出连麦','主播','用户App','已断开',['用户App'],'live-room-cohost-active.html','退出连麦确认 -> 双方退出连麦'],
 ['COHOST','双主播连麦','END-SESSION','连麦中','任一方结束自己的直播场次','主播','用户App','已断开',['用户App'],'live-room-cohost-active.html','任一方结束直播 -> 连麦立即结束'],
 ['ACCOUNT-DELETION','账号注销申请','COUNTDOWN','未申请','用户确认注销','用户','用户App','10秒倒计时中',['用户App'],'settings.html','点击确认注销 -> 新弹窗自动倒计时 10 秒'],
 ['ACCOUNT-DELETION','账号注销申请','CANCEL-COUNTDOWN','10秒倒计时中','用户在倒计时内取消','用户','用户App','未申请',['用户App'],'settings.html','点击取消 -> 停止倒计时，不提交申请'],
 ['ACCOUNT-DELETION','账号注销申请','SUBMIT','10秒倒计时中','倒计时正常结束后提交申请','用户','用户App','七日冷静期',['用户App'],'settings.html','倒计时结束 -> 提交注销申请，记录七日后的最终删除时间'],
 ['ACCOUNT-DELETION','账号注销申请','CANCEL','七日冷静期','用户在服务端截止前成功取消注销','用户','用户App','已取消注销',['用户App'],'settings.html','取消先成功就阻止删除'],
 ['ACCOUNT-DELETION','账号注销申请','DELETE','七日冷静期','服务端截止期满且未成功取消','系统','用户App','账号已最终删除',['用户App'],'settings.html','期满仍未取消时，才解除社交关系'],
 ['ACCOUNT-PASSWORD','用户登录凭据','SET','未设置密码','用户完成已绑定联系方式验证并设置合法密码','用户','用户App','已设置密码',['用户App'],'account-password-set.html','设置成功后，已绑定手机号和邮箱均可使用该密码登录'],
 ['ACCOUNT-PASSWORD','用户登录凭据','CHANGE','旧密码有效','用户正确验证旧密码并保存合法新密码','用户','用户App','新密码有效',['用户App'],'account-password-change.html','修改成功后新密码立即生效，旧密码不可再用于登录'],
 ['ACCOUNT-PASSWORD','用户登录凭据','RESET','旧密码有效','用户完成已绑定联系方式验证后重置密码','用户','用户App','新密码有效',['用户App'],'account-password-reset.html','重置成功后新密码立即生效，旧密码不可再用于登录'],
];
for(const [flow,object,key,from,action,role,end,to,observers,page,excerpt]of additional)authored.push({状态转换标识:`ST-${flow}-${key}`,流程编号:'FLOW-'+flow,共同业务对象:object,来源状态:from,触发动作:action,执行角色:role,操作端:end,目标状态:to,观察端:observers,证据:[source(page,excerpt)],建模依据:'由当前MainBasis明确动作及结果建立；每笔申请、账号凭据或场次分别维护，不合并不同对象状态。',语义复核:'自动系统触发与角色手工操作分开；各观察端尚须独立场景投影，基线不代表已完成覆盖。'});
const flows=new Set(authored.map(t=>t.流程编号));
for(const slug of (process.env.ENDS||'user,guild,admin').split(',')){
 const task=slug==='admin'&&process.env.ADMIN_TASK_DIR||base+'/'+slug,s=JSON.parse(await fs.readFile(task+'/state-transition-baseline.json'));
 s.状态转换=[...s.状态转换.filter(t=>!flows.has(t.流程编号)),...authored];
 s.复核状态='已建立入退会申请、直播场次、连麦、账号注销和用户密码的明确转换；其余对象及各端投影仍在复核';
 await fs.writeFile(task+'/state-transition-baseline.json',JSON.stringify(s,null,2)+'\n');
 const end={user:'用户App',guild:'公会App',admin:'管理后台'}[slug],c=JSON.parse(await fs.readFile(task+'/requirement-coverage.json')),old=new Map(c.状态转换处理.map(r=>[r.状态转换标识,r]));
 c.状态转换处理=s.状态转换.filter(t=>t.操作端===end||t.观察端.includes(end)).map(t=>old.get(t.状态转换标识)||{状态转换标识:t.状态转换标识,状态:'未覆盖',场景标识:[],说明:'当前来源确认的跨端申请转换，等待本端具体观察契约。'});
 c.语义复核={说明:'已补充当前来源六类共同对象的明确状态转换，未映射投影继续保持未覆盖，不以状态建模数代替用例。',内容SHA256:reviewHash(c)};
 await fs.writeFile(task+'/requirement-coverage.json',JSON.stringify(c,null,2)+'\n');
 const m=JSON.parse(await fs.readFile(task+'/generation-input-manifest.json'));for(const e of m.输入文件)e['SHA-256']=hash(await fs.readFile(e.路径));await fs.writeFile(task+'/generation-input-manifest.json',JSON.stringify(m,null,2)+'\n');
}
console.log(JSON.stringify({共同业务对象数:flows.size,明确状态转换:authored.length,闭环结论:'状态来源已拆分；三端观察投影仍须逐项绑定，不声明生命周期已完整覆盖'}));
