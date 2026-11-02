import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const designs={
 'admin-user-list.html':{pre:'仅有用户A(ID1001，正常，财富等级10)、B(ID1002，封禁，财富等级10)、C(ID1003，正常，财富等级20)',steps:['选择账号状态正常','在财富等级最低与最高输入框均输入10'],result:'查询结果仅包含用户A（ID1001）'},
 'admin-host-review.html':{pre:'仅有申请A01(H1主播ID1001，公会G1，待审核)、A02(H1主播ID1001，公会G2，已驳回)、A03(H2主播ID1002，公会G1，待审核)；待审核申请均已通过公会初审且进入平台终审',steps:['在主播筛选中输入ID1001','选择待审核状态'],result:'查询结果仅包含申请A01'},
 'admin-live-management.html':{pre:'仅有场次S1(H1主播ID1001，普通房，已结束)、S2(H1主播ID1001，密码房，直播中)、S3(H2主播ID1002，普通房，已结束)',steps:['在主播筛选中输入ID1001','房型选择普通房'],result:'查询结果仅包含场次S1'},
 'admin-account-violation.html':{pre:'仅有账号举报R1(被举报用户ID1001，待处理)、R2(被举报用户ID1001，已处理)、R3(被举报用户ID1002，待处理)，均为有效当前账号举报工单',steps:['在账号筛选中输入ID1001','选择待处理状态'],result:'查询结果仅包含账号举报R1'},
 'admin-placement-config.html':{pre:'仅有展位P1(直播广场运营位，展示)、P2(直播广场运营位，隐藏)、P3(福利中心轮播位，展示)，周期筛选为空，数据不存在其他展位',steps:['位置选择直播广场运营位','选择展示状态'],result:'查询结果仅包含展位P1'},
 'admin-recharge-order.html':{pre:'仅有充值订单C1(用户ID1001，App Store，充值成功)、C2(用户ID1001，Google Play，充值成功)、C3(用户ID1002，App Store，充值成功)',steps:['在用户筛选中输入ID1001','渠道选择App Store'],result:'查询结果仅包含充值订单C1'},
 'admin-consumption-order.html':{pre:'仅有已完成消费订单C1(用户ID1001，普通礼物)、C2(用户ID1001，门票)、C3(用户ID1002，普通礼物)，所有订单均非运营账号真实金币消费',steps:['在用户筛选中输入ID1001','类型选择普通礼物'],result:'查询结果仅包含消费订单C1'},
 'admin-refund-order.html':{pre:'仅有已完成退款R1(用户ID1001，手动退款)、R2(用户ID1001，被动退款)、R3(用户ID1002，手动退款)',steps:['在用户筛选中输入ID1001','类型选择手动退款'],result:'查询结果仅包含退款单R1'}
};
function author(r,page){
 const d=designs[r.页面[0]];
 if(!d||!/查询.*交集|筛选.*交集/.test(r.条款))return [];
 return [{执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:'两个筛选条件取交集',场景:`验证${page.name}查询不会将两个筛选条件取并集`,用例类型:'逻辑校验',用例契约:{前置条件:[`平台管理员A1已登录并具有${page.name}查询权限`,d.pre,'所有测试记录均在可查询范围且数据同步完成；本次除指定两个条件外，其他筛选为空或全部'],操作步骤:[`进入${page.name}页`,'点击重置按钮',...d.steps,'点击查询按钮','查看查询结果列表'],预期结果:[d.result]}}];
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-admin-filter-intersections.mjs`)}));
