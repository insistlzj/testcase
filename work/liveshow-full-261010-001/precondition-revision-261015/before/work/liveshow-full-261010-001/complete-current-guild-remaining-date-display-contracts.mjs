import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-guild-remaining-date-display-contracts.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs=[
 [
  "guild-join-review-detail.html",
  "申请J1公会审核节点时间",
  "U1(ID1001)给G1的唯一入会J1于本日00:04提交，C1已于T通过初审，平台尚未终审",
  "打开U1本次J1详情后查看公会审核节点时间"
 ],
 [
  "guild-join-review-detail.html",
  "申请J1平台审核节点时间",
  "U1(ID1001)给G1的唯一入会J1于本日00:04提交，C1于01:04通过初审，P1于T通过终审，U1当前为G1有效主播",
  "打开U1本次J1详情后查看平台审核节点时间"
 ],
 [
  "guild-join-review-detail.html",
  "申请J1公会停用失效时间",
  "U1(ID1001)给G1的唯一入会J1已初审通过且待终审，G1于T停用使J1失效；G1之后14:04重新启用并恢复C1原有效管理状态，旧J1不恢复，C1现在有历史申请查看资格",
  "打开U1本次已失效J1详情后查看失效时间"
 ],
 [
  "guild-leave-review-detail.html",
  "退会L1详情提交时间",
  "有效在会主播H1(ID2001)于T提交唯一退会L1，当前待公会处理，H1与G1关系仍有效",
  "打开H1本次L1详情后查看申请时间"
 ],
 [
  "guild-leave-review-detail.html",
  "退会L1移除失效时间",
  "H1(ID2001)本次退会L1于本日00:04提交，C1于T实际确认移除H1，使待审核L1已失效，旧申请历史保留，C1现在有历史申请访问资格",
  "打开H1本次已失效L1详情后查看失效时间"
 ],
 [
  "guild-host-detail.html",
  "H1历史入会J1申请时间",
  "H1(ID2001)入会J1于T提交，公会和平台已于本日14:04与14:10先后通过；当前H1有效在会、无退会，历史申请J1只读保留",
  "打开H1详情后查看历史加入申请J1提交时间"
 ],
 [
  "guild-host-detail.html",
  "H1历史退会L1申请时间",
  "H1(ID2001)仍在G1，退会L1于T提交，C1于本日14:04驳回；历史L1只读保留，没有移除或其他申请",
  "打开H1详情后查看历史退出申请L1提交时间"
 ],
 [
  "guild-host-detail.html",
  "H1历史入会J1公会审核时间",
  "H1(ID2001)入会J1于本日00:04提交，C1于T通过，P1于14:04通过终审；当前H1有效在会，历史J1只读保留",
  "打开H1详情后查看历史加入申请J1公会审核节点时间"
 ],
 [
  "guild-host-detail.html",
  "H1历史入会J1平台审核时间",
  "H1(ID2001)入会J1于本日00:04提交，C1于01:04通过，P1于T通过终审；当前H1有效在会，历史J1只读保留",
  "打开H1详情后查看历史加入申请J1平台审核节点时间"
 ],
 [
  "guild-host-detail.html",
  "H1历史退会L1公会审核时间",
  "H1(ID2001)仍在G1，退会L1于本日00:04提交，C1于T驳回，未发生平台审核；历史L1只读保留",
  "打开H1详情后查看历史退出申请L1公会审核节点时间"
 ]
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
 for(const [p,label,data]of [
 [
  "guild-operation-account-detail.html",
  "O1每日消费自然日",
  "本会有效运营O1(ID6001)于2026年2月1日成功消费20虚拟金币，无其他日期消费；查询消费日数据时已选择包含该日的月份"
 ],
 [
  "guild-host-summary.html",
  "H1日数据自然日",
  "本会有效在会H1(ID2001)在2026年2月1日完成普通房S1，成功收到10金币普通礼物；当前选择H1的日数据模式及包含该日的月份"
 ],
 [
  "guild-income.html",
  "公会日数据自然日",
  "本会有效在会H1(ID2001)在2026年2月1日完成普通房S1，成功收到10金币普通礼物；公会收益页当前选择日数据模式及包含该日的月份，本条不验证财务分成金额"
 ],
 [
  "guild-income-day-detail.html",
  "经营详情当前自然日",
  "本会有效在会H1(ID2001)在2026年2月1日完成普通房S1，成功收到10金币普通礼物；当前查看2026年2月1日经营详情，所有指标有实际本会业务记录"
 ],
 [
  "guild-host-list.html",
  "主播业绩列表日期范围",
  "当前平台业务日为2026年2月1日，本页有权限查询，C1已在本页真实日期筛选选择起止日均为2026年2月1日并确认；其他筛选与当前记录不并发改变"
 ],
 [
  "guild-messages.html",
  "运营消息列表日期范围",
  "当前平台业务日为2026年2月1日，本页有权限查询，C1已在本页真实日期筛选选择起止日均为2026年2月1日并确认；其他筛选与当前记录不并发改变"
 ],
 [
  "guild-operation-account-detail.html",
  "O1详情日期范围",
  "当前平台业务日为2026年2月1日，本页有权限查询，C1已在本页真实日期筛选选择起止日均为2026年2月1日并确认；其他筛选与当前记录不并发改变"
 ],
 [
  "guild-host-data.html",
  "直播记录列表日期范围",
  "当前平台业务日为2026年2月1日，本页有权限查询，C1已在本页真实日期筛选选择起止日均为2026年2月1日并确认；其他筛选与当前记录不并发改变"
 ],
 [
  "guild-all-violations.html",
  "违规记录列表日期范围",
  "当前平台业务日为2026年2月1日，本页有权限查询，C1已在本页真实日期筛选选择起止日均为2026年2月1日并确认；其他筛选与当前记录不并发改变"
 ]
]){
  const proof=currentPageEvidence([p]);assert(proof.some(e=>/日期|自然日/.test(e.原文)),p);
  out.push({执行角色:'公会长C1本人',目标端:'公会App',页面:[p],入口:index.页面[p].file,验证子项:label+'不附加时间',场景:'验证公会纯日期字段不附加时分',用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:['启用G1(ID3001)有效公会长C1(ID4001)本人已登录、当前选择G1，有本条目标业务记录查看权限；查询服务正常，无资料及关系并发变更',data],操作步骤:['进入有权限的'+index.页面[p].name+'页面','查看'+label+'的显示文本'],预期结果:[label+'不附加时分']}});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/guild',author,script)));
