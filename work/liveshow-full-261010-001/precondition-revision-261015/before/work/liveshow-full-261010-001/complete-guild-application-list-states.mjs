import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const k=r.页面[0],t=r.条款;if(!['guild-join-review.html','guild-leave-review.html'].includes(k))return [];
 const join=k==='guild-join-review.html',name=join?'入会':'退会',detail=join?'guild-join-review-detail.html':'guild-leave-review-detail.html',out=[];
 const pre=['公会长A1已登录并选择启用公会G1，具有本公会申请查询权限；列表及申请详情数据已同步',join?'G1只有入会申请A01(用户ID1001，待公会审核)、A02(用户ID1002，平台审核中)、A03(用户ID1003，公会驳回)、A04(用户ID1004，平台驳回)、A05(用户ID1005，平台通过)、A06(用户ID1006，目标公会停用后已失效的历史申请)，每笔申请人为不同用户；G1后来已重新启用，旧A06未恢复':'G1只有退会申请L01(主播ID1001，待公会审核)、L02(原主播ID1002，已通过)、L03(主播ID1003，已驳回)、L04(原主播ID1004，被公会移除后已失效)'];
 const add=(point,key,steps,result)=>out.push({执行角色:'公会长',目标端:'公会App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:`验证公会G1${name}列表在${point}时的申请对应关系`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:[`进入当前公会${name}申请列表`,...steps],预期结果:[result]},入口证据:extraction.规则.filter(x=>x.页面[0]===detail&&/本次申请人|节点|申请状态|退会原因/.test(x.条款)).flatMap(x=>x.来源)});
 if(t==='状态 Tab -> 筛选对应状态'){
  const expected=join?{'审核中':'A01和A02','已通过':'A05','已驳回':'A03和A04','已失效':'A06'}:{'审核中':'L01','已通过':'L02','已驳回':'L03','已失效':'L04'};
  for(const [tab,ids]of Object.entries(expected))add(`${name}${tab}列表按状态过滤`,k,[`点击${tab}状态Tab`,'查看申请卡片列表'],`当前列表仅包含申请${ids}`);
 }
 if(t==='审核中包含待公会审核和平台审核中')add('入会审核中同时包含两个审核阶段',k,['点击审核中状态Tab','查看申请卡片列表'],'当前列表包含待公会审核A01和平台审核中A02');
 if(t==='驳回区分公会驳回、平台驳回'){
  add('入会公会驳回显示对应节点',k,['点击已驳回状态Tab','查看用户ID1003的申请状态'],'用户ID1003申请状态显示公会驳回');
  add('入会平台驳回显示对应节点',k,['点击已驳回状态Tab','查看用户ID1004的申请状态'],'用户ID1004申请状态显示平台驳回');
 }
 if(t==='点击申请卡片 -> 进入申请详情'){
  const id=join?'A01':'L01';add(`${name}卡片进入申请详情`,detail,['点击审核中状态Tab',`点击用户ID1001的申请${id}卡片`,'查看当前页面'],`当前页面为${name}申请详情页`);
  add(`${name}详情申请人对应所选卡片`,detail,['点击审核中状态Tab',`点击用户ID1001的申请${id}卡片`,'查看详情申请人ID'],'详情申请人ID为1001');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-guild-application-list-states.mjs`)}));
