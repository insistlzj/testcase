import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.页面[0]!=='invite-friends.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=currentPageEvidence(['invite-friends.html']);
 const pre=['U1(ID1001，Alpha)为已登录普通用户；本次活动页面展示每成功邀请1人奖励10金币，奖励及邀请记录服务正常，无其他活动奖励、重复归因或并发邀请','U1本活动已有一笔成功邀请U2(ID1002，Beta)，成功邀请记录及对应奖励已完成；U3(ID1003，Gamma)只有邀请发送记录但未被本活动认定成功，U4(ID1004，Delta)属于其他邀请人U5；U1没有其他成功邀请'];
 const add=(point,result)=>({执行角色:'普通用户U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:proof,验证子项:point,场景:'验证本人本活动成功邀请与金币奖励对应',用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:['进入本人邀请好友页面','点击奖励入口','查看累计获得金币'],预期结果:[result]}});
 if(r.条款==='每成功邀请 1 位好友，可获得 10 金币')return [add('本人唯一成功邀请累计获得10金币','累计获得金币为10')];
 if(r.条款==='数据范围：当前账号成功邀请的好友及对应奖励')return [add('本人邀请奖励排除未成功及他人记录','累计获得金币为10')];
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-invite-reward-and-current-records.mjs`)));
