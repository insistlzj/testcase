import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-guild-gift-detail-date-display-contracts.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs=[
 [
  "guild-operation-gift-records.html",
  "运营赠送E1明细时间",
  "本会启用运营O1(ID6001)于T在H1普通房S1成功赠送2个单价10虚拟金币普通礼物Gf1，消费20，E1在当前O1本日列表中可唯一识别，明细可查看",
  "选择O1及本日日期范围，点击成功赠送E1记录后查看明细赠送时间"
 ],
 [
  "guild-live-gift-detail.html",
  "非运营赠送E2明细时间",
  "本会有效主播H1(ID2001)普通房S1(ID7001)本日00:04开播并14:04结束，普通U1(ID1001)于T成功赠送1个单价10金币普通礼物Gf1，实际消费10，E2可唯一识别且明细可查看",
  "打开H1本日S1详情，点击非运营赠送E2记录后查看明细赠送时间"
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
  "guild-host-summary.html",
  "主播日数据筛选日期范围",
  "当前查看G1有效在会H1(ID2001)，选择日数据模式；C1已在本页真实日期筛选选择起止日均为2026年2月1日并确认，查询正常且有当日有效直播记录"
 ],
 [
  "guild-host-summary.html",
  "主播月数据月份字段",
  "当前查看G1有效在会H1(ID2001)并选择月数据模式，2026年2月有H1有效本会直播记录，月份字段为自然月而非某场次时间"
 ],
 [
  "guild-income.html",
  "公会月数据月份字段",
  "当前查看G1公会收益并选择月数据模式，2026年2月有本会H1有效直播记录，月份字段为自然月，本条不验证财务分成金额"
 ]
]){
  const proof=currentPageEvidence([p]);assert(proof.some(e=>/日期|月份/.test(e.原文)),p);
  out.push({执行角色:'公会长C1本人',目标端:'公会App',页面:[p],入口:index.页面[p].file,验证子项:label+'不附加时间',场景:'验证公会纯日期字段不附加时分',用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:['启用G1(ID3001)有效公会长C1(ID4001)本人已登录、当前选择G1，有本条目标业务记录查看权限；查询服务正常，无资料及关系并发变更',data],操作步骤:['进入有权限的'+index.页面[p].name+'页面','查看'+label+'的显示文本'],预期结果:[label+'不附加时分']}});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/guild',author,script)));
