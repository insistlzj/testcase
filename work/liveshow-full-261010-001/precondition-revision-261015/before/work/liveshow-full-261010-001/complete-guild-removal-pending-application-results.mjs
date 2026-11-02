import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-host-detail.html'||!['移除主播时，将该主播尚待审核的退会申请改为已失效，记原因“主播已被公会移除”和失效时间','历史申请保留'].includes(r.条款))return [];
 const pre=['公会长A1本人正常登录公会App，可管理启用公会G1；H1(ID1001)为本会主播，账号正常且当前未开播，平台未限制本次移除操作','H1的退会申请L01在2026年10月12日10:00提交，当前仍待审核；之前的退会申请L00在10月1日已驳回，理由为“排班沟通”，本条没有其他申请或并发审核','当前已打开H1主播详情；本次确认移出公会时平台业务时间固定为2026年10月13日11:00，移除成功并完成申请状态同步'];
 const steps=['点击管理按钮','点击移出公会按钮','点击确认按钮','进入本公会退会申请L01详情'];
 const proof=extraction.规则.filter(x=>['guild-host-detail.html','guild-leave-review-detail.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')&&/移除|失效|历史申请|已处理记录只读|驳回理由/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,operations,result)=>({执行角色:'移除本公会主播的公会长A1本人',目标端:'公会App',页面:['guild-leave-review-detail.html'],入口:index.页面['guild-leave-review-detail.html'].file,验证子项:point,场景:`验证本次移除主播后${point}`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:operations,预期结果:[result]},入口证据:proof});
 if(r.条款==='历史申请保留')return [{...make('本次移除保留已驳回L00历史',steps.slice(0,3).concat(['进入本公会已退会主播列表','点击H1(ID1001)主播记录','查看H1详情的申请记录']),'H1申请记录仍包含10月1日已驳回的L00'),页面:['guild-host-detail.html'],入口:page.file,入口证据:[...proof,...extraction.规则.filter(x=>['guild-host-detail.html','guild-member-list.html'].includes(x.页面[0])&&/申请类型|申请时间|申请原因|点击主播|已退会/.test(x.字段+' '+x.条款)).flatMap(x=>x.来源)]}];
 return [make('本次移除使待审L01失效',[...steps,'查看申请状态'],'L01申请状态为已失效'),make('本次移除在L01记录明确原因',[...steps,'查看失效原因'],'L01失效原因为“主播已被公会移除”'),make('本次移除在L01记录实际时点',[...steps,'查看失效时间'],'L01失效时间为2026年10月13日11:00')];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-removal-pending-application-results.mjs`)}));
