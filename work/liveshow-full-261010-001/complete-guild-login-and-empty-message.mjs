import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proofFor=(pages)=>extraction.规则.filter(x=>pages.includes(x.页面[0])&&!x.来源.some(e=>e.证据类型==='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const add=(target,point,scene,pre,steps,result,proof)=>items.push({执行角色:'公会长A1本人',目标端:'公会App',页面:[target],入口:index.页面[target].file,入口证据:proof,验证子项:point,场景:scene,用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.页面[0]==='guild-login.html'&&r.条款==='登录校验通过 -> 进入「选择公会」')for(const password of ['Abc12345','Abc1234567890123456!'])add('guild-switch.html',`有效${password.length}位公会密码进入选择公会`,'验证启用公会长正确凭据登录的页面去向',['A1(ID2001)是平台创建且启用的公会长账号，账号名AlphaOwner，不是运营账号；A1当前密码为'+password+'，管理启用公会G1(ID3001，AlphaGuild)；无其他设备会话、无账号停用或密码并发变更','本机当前没有公会长会话；登录服务正常，不预设登录后的页面'],['进入公会登录页面','输入账号AlphaOwner',`输入密码${password}`,'点击登录按钮','查看当前页面'],'当前页面为选择公会',proofFor(['guild-login.html','guild-switch.html']));
 if(r.页面[0]==='guild-switch.html'&&r.条款==='当前选中的公会显示「当前公会」，其他公会显示选择入口')add('guild-switch.html','非当前G2显示选择入口','验证公会选择列表的当前关系标记',['A1(ID2001)为已登录公会长，可管理启用公会G1(ID3001，AlphaGuild)及G2(ID3002，BetaGuild)，当前选中G1；数据服务正常，无管理关系或公会状态变更'],['进入选择公会页面','查看G2(ID3002，BetaGuild)的操作入口'],'G2显示选择入口',proofFor(['guild-switch.html']));
 if(r.页面[0]==='guild-message-compose.html'&&r.条款==='必填，最多 500 字符，显示当前字数/500'){
  const pre=['A1为已登录公会长，当前管理启用公会G1；H1(ID1001，AlphaHost)为G1当前主播；新建运营消息已选定仅发送H1','消息文字为空且不上传图片；页面和发送服务正常，没有其他发送或草稿内容'];
  add('guild-message-compose.html','空运营消息字数为0','验证新建运营消息空内容的计数',pre,['进入新建运营消息页面','选择指定主播H1','清空文字内容','查看字数显示'],'字数显示为0/500',proofFor(['guild-message-compose.html','guild-host-select.html']));
  add('guild-message-compose.html','空运营消息必填校验未通过','验证新建运营消息必填校验',pre,['进入新建运营消息页面','选择指定主播H1','清空文字内容','点击发送按钮','查看文字内容校验结果'],'文字内容必填校验未通过',proofFor(['guild-message-compose.html','guild-host-select.html']));
 }
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-login-and-empty-message.mjs`)));
