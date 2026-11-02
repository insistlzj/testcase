import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='guild-leave-review-detail.html')return [];
 const base=['公会长A1正常登录，可管理启用公会G1；所选退会申请L01属于G1主播H1(ID1001)，没有其他账号或申请混入','H1本次加入G1日期为2026年10月1日；L01于2026年10月12日10:00提交，退会原因为“本人工作安排变化”；数据已同步，没有并发修改'];
 const out=[];const add=(point,pre,step,result)=>out.push({执行角色:'公会长',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证公会长查看L01退会申请时${point}的数据取值`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:['进入当前公会退会申请L01详情',step],预期结果:[result]}});
 if(r.条款==='当前公会关系生效日期')add('退会详情加入日期取本次关系',['L01当前待审核；H1早前一次关系加入日期为2026年9月1日，该旧关系已退出'],'查看加入时间','加入时间显示2026年10月1日');
 if(r.条款==='本次退会申请提交时间')add('退会详情申请时间取本单',['L01当前待审核；H1旧申请L00提交时间为2026年10月11日09:00且已驳回'],'查看申请时间','申请时间显示2026年10月12日10:00');
 if(r.条款==='主播提交的退会原因')add('退会详情保留申请原因原文',['L01当前待审核'],'查看退会原因','退会原因显示“本人工作安排变化”');
 if(r.条款==='待审核、已通过、已驳回或已失效')for(const state of ['待审核','已通过','已驳回','已失效'])add(`退会详情显示${state}申请状态`,[`L01当前申请状态为${state}；状态已经服务端处理并同步到详情`],'查看申请状态',`申请状态显示${state}`);
 if(r.条款==='终态显示相应时间和结果')for(const state of ['已通过','已驳回']){
  add(`退会${state}详情处理时间`,[`L01于2026年10月12日11:00处理为${state}`],'查看处理时间','处理时间显示2026年10月12日11:00');
  add(`退会${state}详情处理结果`,[`L01于2026年10月12日11:00处理为${state}`],'查看处理结果',`处理结果显示${state}`);
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-guild-leave-record-fields.mjs`)}));
