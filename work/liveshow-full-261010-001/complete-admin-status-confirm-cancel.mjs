import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='admin-system-account.html'||r.条款!=='启停 -> 填写原因并确认 -> 立即生效并留痕')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='admin-system-account.html'&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 return ['启用','停用'].flatMap(before=>['确认','取消','关闭'].map(action=>{
 const after=before==='启用'?'停用':'启用';
 const point=`后台A2从${before}切换${after}后${action}的状态`;
 return {执行角色:'内置超级管理员S1本人',目标端:'管理后台',页面:['admin-system-account.html'],入口:index.页面['admin-system-account.html'].file,验证子项:point,场景:`验证${point}`,用例类型:'状态转换',入口证据:proof,用例契约:{前置条件:[`内置超级管理员S1本人已使用有效后台会话；普通后台账号A2(ID3001，登录名qa3001)当前${before}，不是内置账号；列表可查询A2；服务正常且没有并发状态变更`],操作步骤:['进入后台账号列表',`点击A2账号状态开关使其${after}`,'输入状态原因本条测试状态切换',action==='关闭'?'点击状态变更弹窗关闭按钮':`点击状态变更${action}按钮`,'点击重置按钮','输入账号或姓名搜索值qa3001','点击查询按钮','查看A2(ID3001)账号状态'],预期结果:[`A2账号状态为${action==='确认'?after:before}`]}};
 }));
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-status-confirm-cancel.mjs`)}));
