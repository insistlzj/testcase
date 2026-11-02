import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const k=r.页面[0],t=r.条款;let pre,steps,result;
 if(k==='admin-host-review.html'&&t==='状态、主播和公会筛选取交集'){
  pre='当前仅有终审申请A01(H1用户ID1001，公会ID2001，待审核)、A02(H1用户ID1001，公会ID2002，待审核)、A03(H1用户ID1001，公会ID2001，已驳回)、A04(H2用户ID1002，公会ID2001，待审核)；待审核记录均已完成公会初审且公会正常启用';
  steps=['在主播筛选中输入ID1001','在公会筛选中输入ID2001','选择待审核状态'];result='查询结果仅包含终审申请A01';
 }
 if(k==='admin-placement-config.html'&&t==='查询 -> 位置、周期和状态取交集'){
  pre='当前平台业务日期2026年10月12日；仅有展位P1(直播广场运营位，展示，周期2026年10月12日)、P2(直播广场运营位，展示，周期2026年10月10日)、P3(直播广场运营位，隐藏，周期2026年10月12日)、P4(福利中心轮播位，展示，周期2026年10月12日)；各周期为对应日期全天且数据已同步';
  steps=['位置选择直播广场运营位','选择展示状态','周期开始日期选择2026年10月12日','周期结束日期选择2026年10月12日'];result='查询结果仅包含展位P1';
 }
 if(!result)return [];
 return [{执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:'三个筛选条件同时取交集',场景:`验证${page.name}三个条件不会遗漏任一个条件的筛选`,用例类型:'逻辑校验',用例契约:{前置条件:[`平台管理员A1已登录并具有${page.name}查询权限`,pre,'除指定筛选外其余为空或全部，所有测试记录均处于管理员可查询范围'],操作步骤:[`进入${page.name}页`,'点击重置按钮',...steps,'点击查询按钮','查看查询结果'],预期结果:[result]}}];
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-admin-three-condition-intersections.mjs`)}));
