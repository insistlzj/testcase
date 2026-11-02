import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-guild-date-display-contracts.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs=[
 ['guild-notifications.html','通知N1生成时间','N1为实际发送给C1的本会通知，生成时刻为T，列表中可唯一识别N1','查看通知N1的生成时间'],
 ['guild-notification-detail.html','通知N1发送时间','N1为实际发送给C1的本会通知，生成时刻为T，C1有该通知访问资格','打开通知N1详情后查看发送时间'],
 ['guild-join-review.html','申请J1提交时间','普通U1(ID1001)本次给G1的唯一入会申请J1已于T提交且待公会初审，材料可读取，未再提交或审核','选择审核中状态后查看U1本次J1申请时间'],
 ['guild-join-review-detail.html','申请J1用户提交节点时间','普通U1(ID1001)本次给G1的唯一入会申请J1已于T提交且待公会初审，材料可读取，未再提交或审核','打开U1本次J1申请详情后查看用户提交节点时间'],
 ['guild-leave-review.html','退会L1提交时间','有效在会主播H1(ID2001)于T提交本次唯一退会申请L1，当前待公会处理，G1关系仍有效','选择审核中状态后查看H1本次L1申请时间'],
 ['guild-leave-review-detail.html','退会L1处理时间','有效在会主播H1(ID2001)本次退会L1于本日00:04提交，C1已于T驳回，H1仍在G1，驳回理由个人安排','打开H1本次已驳回L1详情后查看处理时间'],
 ['guild-messages.html','运营消息M1发送时间','本会历史运营消息M1于T成功发送给在会主播H1，正文为甲团通知，记录未撤回且无同名重复发送','查看运营消息M1发送时间'],
 ['guild-message-detail.html','运营消息M1详情发送时间','本会历史运营消息M1于T成功发送给在会主播H1，正文为甲团通知，记录未撤回且无同名重复发送','打开运营消息M1详情后查看发送时间'],
 ['guild-operation-gift-records.html','运营赠送E1时间','本会启用运营账号O1(ID6001)于T在H1普通房S1成功赠送2个普通礼物Gf1，每个10虚拟金币，成功消费20；当前仅E1记录符合O1和本日条件','选择O1及本日日期范围后查看成功赠送E1时间'],
 ['guild-host-data.html','场次S1开播时间','本会有效主播H1(ID2001)普通房S1(ID7001)于T实际开播，于本日14:04结束；没有其他场次，本条时间T早于14:04','选择H1及本日日期范围后查看S1开播时间'],
 ['guild-live-gift-detail.html','场次S1详情开播时间','本会有效主播H1(ID2001)普通房S1(ID7001)于T实际开播，于本日14:04结束；没有其他场次，本条时间T早于14:04','打开H1本日S1详情后查看开播时间'],
 ['guild-live-gift-detail.html','非运营赠送E2时间','本会有效主播H1(ID2001)普通房S1(ID7001)于本日00:04开播，于14:04结束；普通观众U1(ID1001)于T成功赠送1个10金币普通礼物Gf1，实际消费10，非运营记录E2可查询','打开H1本日S1详情后查看非运营成功赠送E2时间'],
 ['guild-all-violations.html','直播违规V1举报时间','本会有效主播H1(ID2001)本次直播违规V1举报时间为T；V1可查询，类型为直播间违规，没有其他同ID记录','选择本日日期及H1后查看V1举报时间'],
 ['guild-all-violations.html','账号违规V2发生时间','本会有效主播H1(ID2001)本次账号违规V2实际发生时间为T；V2可查询，类型为账号违规，没有其他同ID记录','选择本日日期及H1后查看V2发生时间']
];
function author(r,page,ex,index){
 if(r.规则标识!=='BR-E69D72406F0136')return [];
 const out=[];
 for(const [p,label,data,observe]of specs){
  const proof=currentPageEvidence([p]);assert(proof.some(e=>/时间/.test(e.原文)),p);
  for(const hour of ['03','13']){const display='01/02/2026 '+hour+'.04',t='2026年2月1日'+hour+':04';
   out.push({执行角色:'公会长C1本人',目标端:'公会App',页面:[p],入口:index.页面[p].file,验证子项:label+'日期时间格式'+hour+'时',场景:'验证公会端已有业务时间字段采用统一日期和时分显示',用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:['启用公会G1(ID3001，公会甲)有效公会长C1(ID4001)本人正常登录、当前选择G1，有本条目标页面及业务记录查看权限；数据查询正常且无缓存、并发更改或身份切换',
    '本条受控平台业务时钟为2026年2月1日15:00，使用平台已登记业务时区，不在本条转换时区；目标记录已存在，所有日期筛选选中2026年2月1日或包含该日的本月范围',data.replaceAll('T',t),'日期时间字段按实际业务数据准备，不使用静态演示时间或本机时钟作为业务预期'],操作步骤:['进入有权限的'+index.页面[p].name+'页面',observe,'查看本条目标时间字段的完整显示文本'],预期结果:[label+'显示为“'+display+'”']}});
  }
 }
 for(const [p,label,data]of [['guild-member-list.html','H1加入公会日期','H1(ID2001)自2026年2月1日起为G1有效在会主播，没有退会或移除，加入日期字段不含时间值'],['guild-leave-review-detail.html','H1公会关系生效日期','H1(ID2001)自2026年2月1日起为G1有效在会主播，本次L1退会申请尚待公会处理，加入日期字段不含时间值']]){
  const proof=currentPageEvidence([p]);assert(proof.some(e=>/生效日期/.test(e.原文)),p);
  out.push({执行角色:'公会长C1本人',目标端:'公会App',页面:[p],入口:index.页面[p].file,验证子项:label+'不附加时间',场景:'验证公会纯日期字段不附加时分',用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:['启用G1(ID3001)有效公会长C1(ID4001)本人已登录、当前选择G1，有本条H1或L1记录查看权限；查询服务正常，无资料及关系并发变更',data],操作步骤:['进入有权限的'+index.页面[p].name+'页面','查看'+label+'的显示文本'],预期结果:[label+'不附加时分']}});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/guild',author,script)));
