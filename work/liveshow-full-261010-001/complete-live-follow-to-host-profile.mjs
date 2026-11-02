import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='user-home.html'||r.条款!=='关注或取消关注成功 -> 同步更新关系状态和计数')return [];
 const live=index.页面['live-room.html'];
 const entry=live.entryEvidence.filter(x=>x.原文.includes('关注主播')||x.原文.includes('进入主播主页')).map(x=>({路径:r.来源[0].路径,SHA256:r.来源[0].SHA256,位置:`MainBasis统一需求文档.md:${x.行}`,原文:x.原文,证明内容:'观众直播间关注及主播主页入口'}));
 if(entry.length!==2)throw Error('当前封版直播关注及主页入口需要复核');
 const base=['观众U1(ID1001)正常登录，当前在主播H1(ID2001)正在进行的普通房S1中；U1与H1无双向拉黑，未被踢出，不是运营账号','U1当前尚未关注H1；H1当前粉丝数10人且不包含U1，粉丝团成员数3；没有同时新增、取消关注或资料更新','测试服务配合本条首次关注返回成功并同步关系与计数，点击关注前没有执行本次关注'];
 return [['直播关注成功可在主播主页核对关系','查看本人对H1的关注状态','本人对H1的关系状态为已关注'],['直播关注成功更新主播粉丝人数','查看H1粉丝数','H1粉丝数为11人']].map(([point,step,result])=>({执行角色:'观众',目标端:'用户App',入口:page.file,入口证据:entry,验证子项:point,场景:`验证观众U1从直播间关注主播后${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:base,操作步骤:['点击当前直播间关注主播按钮','点击进入主播主页入口',step],预期结果:[result]}}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-live-follow-to-host-profile.mjs`)}));
