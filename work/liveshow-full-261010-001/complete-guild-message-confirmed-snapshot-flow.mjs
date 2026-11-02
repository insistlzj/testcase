import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-message-compose.html'||!['发送对象和内容按确认时快照生成记录','发送后不支持编辑或撤回'].includes(r.条款))return [];
 const pre=['执行角色为公会长A1本人，正常登录，可管理启用公会G1并发送消息、移除本会主播；不存在平台管理权限锁定','G1当前仅有在会主播H1(1001)、H2(1002)、H3(1003)，三人账号正常，均未直播；H3无待审核退会申请；没有并发成员变化，消息发送及历史查询正常','本条新消息正文为唯一文本“SNAP-M01本周排班”，未附图，初始不存在同正文的消息记录'];
 const send=['进入本公会新建运营消息页','点击全体主播按钮','输入消息正文：SNAP-M01本周排班','点击发送消息按钮','查看二次确认接收人数为3人','点击确认发送按钮'];
 const view=['进入本公会运营消息列表','点击正文为SNAP-M01本周排班的本次消息记录','查看本次消息详情'];
 const proof=extraction.规则.filter(x=>['guild-message-detail.html','guild-messages.html','guild-host-detail.html','guild-member-list.html','guild-message-compose.html'].includes(x.页面[0])&&/只读|历史|移除|确认|正文|接收|消息记录|主播/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,steps,result)=>({执行角色:'操作本公会运营消息的公会长A1本人',目标端:'公会App',页面:['guild-message-detail.html'],入口:index.页面['guild-message-detail.html'].file,验证子项:point,场景:`验证公会消息确认发送后${point}的本次记录`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(r.条款==='发送对象和内容按确认时快照生成记录')return [make('运营消息新发送记录保留确认正文',[...send,...view,'查看正文'],'本次消息正文为“SNAP-M01本周排班”'),make('运营消息发送后移除主播仍保留三名接收人',[...send,'进入本公会在会主播列表','点击H3(ID1003)主播详情','点击移除主播入口','点击移除二次确认按钮',...view,'查看发送时接收人数'],'本次消息接收人数仍为3人')];
 return [make('运营消息新发送后无编辑入口',[...send,...view,'查看本次已发送消息可用操作'],'本次消息详情没有编辑消息入口'),make('运营消息新发送后无撤回入口',[...send,...view,'查看本次已发送消息可用操作'],'本次消息详情没有撤回消息入口')];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-message-confirmed-snapshot-flow.mjs`)}));
