import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';
const family='work/liveshow-regenerate-261015-001',script=family+'/author-plaza-contracts.mjs';
function author(r,page,extraction){if(r.页面[0]!=='live-plaza.html')return[];let out=[],t=r.条款,proof=extraction.规则.filter(x=>x.页面[0]==='live-plaza.html'&&x.规则标识!==r.规则标识).flatMap(x=>x.来源);
const add=(point,pre,steps,result,data=[],role='用户',state)=>out.push(currentDesign(r,page,{point,pre,steps,result,data,role,state,proof,priority:state||role==='游客'?'P1':'P2',priorityReason:state||role==='游客'?'校验直播准入或身份边界，防止绕过访问限制':'核对首页明确展示及入口行为',type:state?'业务流程':'功能需求',review:`已核对当前首页原文“${t}”及同页入口。${point}使用明确场次、房型或账号关系；不将固定演示主播的交替拦截当作业务规则，不虚构授权结果或付费后的其他端记录。`}));
const pre=['用户U1已登录'],open=['进入直播广场'];
if(t==='普通房无准入标识')add('普通房没有门票或密码标识',[...pre,'主播H1当前开启普通房L1'],[...open,'查看L1直播卡片房型区域'],'L1卡片不显示门票或密码准入标识');
if(t==='门票房展示金币价格')add('门票卡片呈现本场价格',[...pre,'主播H1当前开启门票房L1'],[...open,'查看L1直播卡片门票价格'],'L1门票价格显示100金币',['L1本场门票价格100金币，另一个场次L2价格200金币']);
if(t==='密码房展示密码准入提示')add('密码房呈现准入提示',[...pre,'主播H1当前开启密码房L1且允许广场展示'],[...open,'查看L1直播卡片房型区域'],'L1卡片显示密码准入提示');
if(t==='仅展示当前用户已关注且正在直播的主播'||t==='关注区仅展示已关注且正在直播的主播')add('关注区交集筛选主播',[...pre,'U1已关注H1、H2，未关注H3'],[...open,'查看关注主播区域'],'关注主播区域仅有H1',['H1、H3直播中；H2未直播；U1无其他已关注主播']);
if(t==='无符合数据时隐藏')add('无直播关注对象隐藏区域',[...pre,'U1仅关注H1且H1未直播'],[...open,'查看关注主播区域'],'关注主播区域不显示');
if(t.startsWith('游客可查看'))for(const [action,result]of [['点击主播榜','进入主播榜页'],['点击贡献榜','进入贡献榜页'],['点击福利','进入福利页'],['点击邀请好友','进入邀请好友页']])add(`游客${action}可访问`,['当前为未登录游客'],[...open,action],result,[],'游客');
if(t.startsWith('游客点击直播间'))for(const action of ['点击直播卡片','点击搜索','点击消息','点击我的'])add(`游客${action}需登录`,['当前为未登录游客'],[...open,action],'进入登录页',[],'游客');
if(t==='点击搜索 -> 进入搜索页')add('已登录可进入搜索',pre,[...open,'点击搜索'],'进入搜索页');
if(t==='密码房校验正确后进入')add('正确密码允许准入',[...pre,'密码房L1正在直播，U1未被主播拉黑或踢出且满足本场其他准入限制'],[...open,'点击L1直播卡片','输入密码123456','点击确认'],'进入L1直播间',['L1当前密码123456']);
if(t==='校验失败时保留当前页面并提示重试'){add('错误密码不进入直播',[...pre,'密码房L1正在直播，U1可进行密码校验'],[...open,'点击L1直播卡片','输入错误密码000000','点击确认'],'仍停留在密码校验页面',['L1正确密码123456']);add('错误密码提供重试反馈',[...pre,'密码房L1正在直播，U1可进行密码校验'],[...open,'点击L1直播卡片','输入错误密码000000','点击确认'],'显示密码校验失败的重试提示',['L1正确密码123456']);}
if(t==='门票房购票后本场可重复进入')add('本场购票凭证支持重入',[...pre,'L1当前直播中，U1已购买本场门票且未被踢出'],[...open,'点击L1卡片进入直播间','退出L1直播间','再次点击L1直播卡片'],'直接进入L1直播间，无需再次购买门票');
if(t==='登录成功后首次进入首页显示通知授权说明')add('首次首页展示授权说明',['U1为从未完成通知说明选择的已登录账号'],open,'显示“开启通知”说明弹窗');
if(t==='选择开启或暂不开启后均不在后续登录中重复展示')for(const action of ['开启通知','暂不开启'])add(`已选${action}下次不再展示`,['U1首次登录首页显示通知说明弹窗'],[`点击${action}`,'退出当前账号','重新登录U1','进入直播广场'],'不再显示通知说明弹窗');
if(t==='点击暂不开启 -> 仅关闭说明，不请求系统权限'){add('暂不开启关闭说明',['U1首页正显示通知说明弹窗'],['点击暂不开启'],'通知说明弹窗关闭');add('暂不开启不触发系统权限',['U1首页正显示通知说明弹窗','系统尚未授予通知权限'],['点击暂不开启'],'不弹出系统通知授权请求');}
return out;}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
