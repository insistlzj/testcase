import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-join-review-detail.html'||r.条款!=='驳回时选填，最多 200 字符')return [];
 const out=[],base=['公会长C1本人已登录并管理启用公会G1，有本次入会初审权限；申请R1由用户U1提交到G1，仍待公会初审，公会审核未发生，平台审核未发生','当前R1详情的驳回确认弹窗已打开，理由原为空；每条使用独立R1，不重开弹窗，无其他审核、申请撤回、公会停用或账号变更'],proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&['显示在对应审核节点，未填显示「未填写」','驳回 -> 填写可选理由 -> 结束申请','公会或平台驳回后，本次申请单结束'].includes(x.条款)).flatMap(x=>x.来源);
 const add=(point,steps,result)=>out.push({执行角色:'公会长',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证入会初审驳回理由${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:base,操作步骤:steps,预期结果:[result]},入口证据:proof});
 add('空理由仍可完成驳回',['保持驳回理由为空','点击确认驳回按钮','查看R1公会审核节点'],'R1公会审核结果为已驳回');
 add('本次空理由采用未填写说明',['保持驳回理由为空','点击确认驳回按钮','查看R1公会审核节点的驳回理由'],'R1公会审核节点驳回理由显示“未填写”');
 add('二百字符理由可完成驳回',['输入由200个“理”组成的驳回理由','点击确认驳回按钮','查看R1公会审核节点'],'R1公会审核结果为已驳回');
 add('本次二百字符理由完整保存',['输入由200个“理”组成的驳回理由','点击确认驳回按钮','查看R1公会审核节点的驳回理由'],'R1公会审核节点驳回理由为200个“理”');
 add('二百零一字符不作为完整审核理由',['尝试输入由201个“理”组成的驳回理由','点击确认驳回按钮','若仍显示驳回确认弹窗，点击该弹窗取消按钮','查看R1公会审核节点的驳回理由'],'R1公会审核节点不显示201个“理”组成的完整驳回理由');
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-join-reject-reason-boundaries.mjs`)}));
