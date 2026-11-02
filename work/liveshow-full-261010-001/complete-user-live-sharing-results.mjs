import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='views/live-room/share-recipient.html')return [];
 const out=[],base=['观众U1(ID1001)正常登录，当前在H1的直播S1中且已打开本场转发面板，S1正常直播，U1有准入资格；期间未切换场次','当前有效好友为U2(ID2002，唯一昵称好友甲)和U3(ID2003，唯一昵称好友乙)；U4(ID2004，昵称其他甲)不是好友，U5(ID2005，昵称已删好友甲)的好友关系已删除；搜索框初始为空'];
 const add=(point,pre,steps,result)=>out.push({执行角色:'观众',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证观众U1转发当前直播时${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 if(r.条款==='置顶，可将直播卡片发送给自己')add('直播转发我的消息固定置顶',[],['查看转发对象列表首项'],'首项为“我的消息”');
 if(r.条款==='展示当前有效好友，按用户名搜索筛选'){
  add('直播转发只列当前有效好友',[],['查看转发面板好友对象列表'],'好友对象为好友甲、好友乙');
  add('直播转发按用户名搜索',[],['输入搜索好友用户名“好友乙”','查看转发好友搜索结果'],'好友搜索结果只包含好友乙');
  add('直播转发不匹配用户名为空结果',[],['输入搜索好友用户名“没有此昵称”','查看转发好友搜索结果'],'好友搜索结果为空');
  add('直播转发清空关键词恢复好友',[],['输入搜索好友用户名“好友乙”','清空搜索好友用户名','查看转发好友对象列表'],'好友对象恢复为好友甲、好友乙');
 }
 if(r.条款==='点击我的消息或好友 -> 发送直播卡片并提示结果'){
  for(const recipient of ['我的消息','好友甲'])add(`直播转发给${recipient}成功提示`,['测试服务配合本条首次直播卡片发送返回成功，点击对象前没有本次卡片发送；没有重复点击'],[`点击转发对象${recipient}`,'查看发送结果提示'],'显示直播卡片发送成功的结果提示');
 }
 if(r.条款==='点击复制链接 -> 复制并提示结果')add('复制当前直播链接成功反馈',['系统允许剪贴板写入，测试服务配合本次复制成功；本条不定义链接地址格式'],['点击复制链接按钮','查看复制结果提示'],'显示复制链接成功的结果提示');
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-live-sharing-results.mjs`)}));
