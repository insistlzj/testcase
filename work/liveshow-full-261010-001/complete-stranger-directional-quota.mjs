import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='direct-message.html'||r.条款!=='仅从未建立过好友关系时，双方各自最多主动发送 3 条消息，即 A→B 最多 3 条、B→A 最多 3 条')return [];
 const pre=['普通用户A(ID1001)与B(ID1002)从未建立过好友关系，当前无关注、拉黑或待处理好友申请，账号正常；单聊文字发送服务及网络正常，无并发消息和关系变更'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='direct-message.html'&&/发送成功|最多发送三条/.test(x.条款)).flatMap(x=>x.来源);
 return ['A','B'].flatMap(who=>{const other=who==='A'?'B':'A';return [
 {已发送:2,对方已发送:3,point:`陌生人${who}第三条不受对方三条影响`,body:`${who}第三条验证甲`,expected:true},
 {已发送:3,对方已发送:0,point:`陌生人${who}第四条不因对方零条放行`,body:`${who}第四条验证甲`,expected:false}
 ].map(x=>({执行角色:`从未与${other}成为好友的普通用户${who}本人`,目标端:'用户App',入口:page.file,验证子项:x.point,场景:`验证本人${who}主动私信额度按本方向独立计算`,用例类型:'逻辑校验',用例契约:{前置条件:[...pre,`当前执行账号为${who}，已打开与${other}的既有单聊；${who}向${other}累计成功主动发送${x.已发送}条文字消息，${other}向${who}累计成功发送${x.对方已发送}条文字消息，无失败或其他消息；本次正文“${x.body}”此前不存在`],操作步骤:[`输入文字${x.body}`,'点击发送按钮','查看当前单聊消息'],预期结果:[x.expected?`会话新增一条由${who}发送的“${x.body}”消息`:`会话不新增由${who}发送的“${x.body}”消息`]},入口证据:proof}));});
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-stranger-directional-quota.mjs`)}));
