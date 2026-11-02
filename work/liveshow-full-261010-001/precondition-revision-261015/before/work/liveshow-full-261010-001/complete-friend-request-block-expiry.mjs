import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='interaction-notifications.html')return [];
 const out=[],proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&['申请失效后，申请人收到结果','被申请人原申请记录改为已失效，不另发通知','失效文案不透露哪一方拉黑','已失效的好友申请及申请人侧的结果仅展示状态，不展示同意、拒绝按钮'].includes(x.条款)||x.页面[0]==='views/user-home/block-confirm.html'&&x.条款.startsWith('确认拉黑后同步解除')).flatMap(x=>x.来源);
 for(const blocker of ['申请发起方','申请接收方'])for(const viewer of ['申请发起方','申请接收方']){
  const actor=viewer==='申请发起方'?'U1':'U2',who=blocker==='申请发起方'?'U1':'U2',other=who==='U1'?'U2':'U1',action=`使用账号${who}在${other}主页确认拉黑${other}`;
  const base=[`执行角色为好友${viewer}用户${actor}本人；U1(ID1101，申请人甲)向U2(ID1102，接收人乙)提交唯一好友申请R1，R1仍待处理，两者从未成为好友且未存在拉黑关系；当前语言中文`,`U2原收到申请通知N1，另有独立关注通知N2，共两条；U1尚无R1的处理结果，只有独立关注通知N3。没有其他互动通知、重复申请或并发关系变更`,`外部配合好友${blocker}${action}；本条查看互动通知之前已成功并完成通知及状态同步，本条执行者只查看自己的通知，不切换为对方账号`];
  const state={共同业务对象:'好友申请',来源状态:'待处理',触发动作:`好友${blocker}成功拉黑对方`,执行角色:`好友${blocker}用户`,操作端:'用户App',目标状态:'已失效',观察端:['用户App']};
  const external={角色:`好友${blocker}用户`,端:'用户App',动作:action,时点:'本条进入互动通知查看之前，确认拉黑及同步均完成',共同对象:'U1向U2发出的好友申请R1',证据:proof.map((_,i)=>r.来源.length+i)};
  const add=(point,result)=>out.push({执行角色:`好友${viewer}用户`,目标端:'用户App',入口:page.file,验证子项:`${blocker}拉黑后${point}`,场景:`验证好友申请因${blocker}拉黑失效后${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:base,操作步骤:['进入本人互动通知','查看本人R1关联记录'],预期结果:[result]},入口证据:proof,外部配合:[external],状态转换:state});
  if(r.条款==='申请待处理期间任一方拉黑对方 -> 立即失效')add(viewer==='申请接收方'?'接收方原申请失效':'发起方收到失效结果',viewer==='申请接收方'?'原申请通知N1的状态为已失效':'本人收到R1的已失效处理结果');
  if(r.条款==='申请失效后，申请人收到结果'&&viewer==='申请发起方')add('发起方收到失效结果','本人收到R1的已失效处理结果');
  if(r.条款==='被申请人原申请记录改为已失效，不另发通知'&&viewer==='申请接收方'){
   add('接收方原申请失效','原申请通知N1的状态为已失效');
   add('接收方不另增失效通知','本人互动通知仍只有N1和N2两条，未为R1另生成失效通知');
  }
  if(r.条款==='失效文案不透露哪一方拉黑')add(`${viewer}失效说明不暴露拉黑方`,'R1失效说明不指认拉黑由申请发起方或申请接收方执行');
 }
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-friend-request-block-expiry.mjs`)}));
