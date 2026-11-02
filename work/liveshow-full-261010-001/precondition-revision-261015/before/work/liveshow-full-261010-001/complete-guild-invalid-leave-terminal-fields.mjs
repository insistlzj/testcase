import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-leave-review-detail.html'||r.字段!=='处理时间 / 结果'||r.条款!=='终态显示相应时间和结果')return [];
 const pre=['执行角色为公会长A1本人，正常登录公会App，可管理启用公会G1','H1(ID1001)原为G1在会主播，退会申请L01于2026年10月12日10:00提交且当时待审核；公会于当日11:00成功移除H1，使L01已失效，原因主播已被公会移除','本条只查看已同步的L01历史详情，未对L01通过或驳回；移除时间与申请失效时间均为当日11:00，无并发修改'];
 return [['处理时间','退会已失效详情处理时间','L01终态处理时间为2026年10月12日11:00'],['处理结果','退会已失效详情处理结果','L01处理结果为已失效']].map(([field,point,result])=>({执行角色:'查看本公会历史申请的公会长A1本人',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证移除导致退会申请失效后${field}与本单终态对应`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['进入当前公会退会申请L01详情',`查看${field}`],预期结果:[result]},入口证据:extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/失效|终态|申请状态/.test(x.条款)).flatMap(x=>x.来源)}));
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-invalid-leave-terminal-fields.mjs`)}));
