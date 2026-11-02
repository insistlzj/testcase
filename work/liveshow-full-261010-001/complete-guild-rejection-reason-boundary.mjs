import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-leave-review-detail.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款')||r.条款!=='选填，最多 200 字符')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='guild-leave-review-detail.html'&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 return [199,200].map(n=>({执行角色:'公会长A1本人',目标端:'公会App',页面:['guild-leave-review-detail.html'],入口:index.页面['guild-leave-review-detail.html'].file,入口证据:proof,验证子项:`退会驳回理由${n}字符完整保存`,场景:'验证退会审核理由在允许长度内按输入保存',用例类型:'逻辑校验',用例契约:{前置条件:['公会长A1已登录并管理启用公会G1，拥有退会审核权限；本公会H1退会申请L01待审核，H1仍在会且认证有效；无并发审核或移除操作','审核服务及详情查询正常；理由使用ASCII大写A，无空格、换行或组合字符'],操作步骤:['进入退会申请L01详情','点击驳回入口','清空驳回理由输入框',`输入驳回理由“${'A'.repeat(n)}”`,'点击确认驳回按钮','重新进入退会申请L01详情','查看本次保存的驳回理由'],预期结果:[`本次驳回理由完整显示连续${n}个大写A字符`]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-rejection-reason-boundary.mjs`)));
