import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,indexRules,index){
 if(r.规则标识!=='BR-7B5DE65F595BCA')return [];
 const proof=currentPageEvidence(['interaction-notifications.html','user-home.html','direct-message.html']);
 return ['接收方','发起方'].map(side=>{
  const received=side==='接收方',body=received?'好友恢复甲':'好友恢复乙',initial=received?'U2向U1提交R1，本条U1收到待处理申请，当前在本人互动通知页，尚未点击同意':'U1向U2提交R1；触发前R1待U2处理，随后U2本人在互动通知页点击R1同意并处理成功，本条U1随后查看本次处理结果';
  return {执行角色:'普通用户U1本人',目标端:'用户App',页面:['direct-message.html'],入口:page.file,入口证据:proof,验证子项:`好友申请同意后${side}可发送新私信`,场景:'验证好友申请同意后双方分别恢复实际文字发送权限',用例类型:'业务流程',...(received?{}:{外部配合:[{角色:'申请接收方U2本人',端:'用户App',动作:'同意本次好友申请R1',时点:'U1进入本次互动通知结果之前',共同对象:'U1与U2的好友申请R1',证据:[...r.来源,...proof].map((_,i)=>i)}]}),用例契约:{前置条件:['U1(ID2001,用户甲)本人正常登录用户App；U2(ID2002,用户乙)为正常普通用户；双方原非好友，没有任何拉黑关系或其他私信放行条件；双方仅有本次待处理好友申请R1，无并发关系变更','通知与私信服务正常；U1与U2会话中原无本条测试正文，本条仅发送一次且没有并发新消息',initial,...(received?[]:['外部配合：同意本次好友申请R1'])],操作步骤:received?['点击R1的同意按钮','点击本次U2申请记录的头像','点击U2主页的私信入口',`输入文字${body}`,'点击发送按钮','查看本次新增消息']:['进入本人互动通知页','点击本次R1同意结果记录的U2头像','点击U2主页的私信入口',`输入文字${body}`,'点击发送按钮','查看本次新增消息'],预期结果:[`与U2会话新增一条由U1发送的“${body}”消息`]}};
 });
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-friend-acceptance-private-message-recovery.mjs`)));
