import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-leave-review-detail.html')return [];
 const out=[],t=r.条款,base=['公会长A1正常登录且可管理启用公会G1；原主播H1(ID1001)退会申请L01曾为待审核','H1已被G1成功移除，L01自动失效；失效时间为2026年10月12日12:00，原申请记录仍保留，数据已同步，无其他账号或关系变更'];
 const add=(point,steps,result)=>out.push({执行角色:'公会长',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证待审核退会申请被移除触发失效后${point}的详情`,用例类型:'业务流程',用例契约:{前置条件:base,操作步骤:['进入当前公会退会申请列表','选择已失效状态','点击H1(ID1001)的申请L01卡片',...steps],预期结果:[result]},入口证据:extraction.规则.filter(x=>x.页面[0]==='guild-leave-review.html'&&/卡片|状态/.test(x.条款)).flatMap(x=>x.来源)});
 if(t==='移除主播导致失效时显示“主播已被公会移除”及失效时间'){
  add('退会失效原因采用移除说明',['查看申请失效原因'],'失效原因显示“主播已被公会移除”');
  add('退会失效时间取实际移除时间',['查看申请失效时间'],'失效时间为2026年10月12日12:00');
 }
 if(t==='待审核时公会先移除该主播 -> 退会申请已失效，不再允许审核'){
  add('已失效退会申请不能再通过',['查看当前申请审核操作'],'申请L01没有可执行的通过审核操作');
  add('已失效退会申请不能再驳回',['查看当前申请审核操作'],'申请L01没有可执行的驳回审核操作');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-guild-invalid-leave-details.mjs`)}));
