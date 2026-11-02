import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const out=[],k=r.页面[0],t=r.条款;
 if(!['guild-join-review-detail.html','guild-leave-review-detail.html'].includes(k))return out;
 const join=k==='guild-join-review-detail.html',kind=join?'入会':'退会';
 const add=(point,pre,steps,result)=>out.push({执行角色:'公会长',目标端:'公会App',入口:page.file,用例契约:{前置条件:['公会长A1已登录，当前管理启用公会G1，具有该申请的查看和适用审核权限',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${kind}审核中${point}的结果`,用例类型:'业务流程'});
 if((join&&t==='显示在对应审核节点，未填显示「未填写」')||(!join&&t==='已驳回时显示，未填显示「未填写」')){
  for(const reason of ['', '材料信息不一致'])add(`${kind}驳回理由${reason?'有值显示原文':'空值显示未填写'}`,[`本公会${kind}申请A01当前待公会审核；申请属于${join?'普通用户U1':'当前本公会主播H1'}，尚未被其他人处理`,`本次驳回服务成功，提交驳回理由为${reason?'“材料信息不一致”':'空'}`],[`进入${kind}申请A01详情`,'点击驳回入口',...(reason?['输入驳回理由材料信息不一致']:['清空驳回理由输入框']),'点击确认驳回按钮','查看本次公会审核驳回理由'],`本次公会审核驳回理由显示“${reason||'未填写'}”`);
 }
 if(join&&t==='已处理的旧单公会审核结果只读')for(const status of ['已通过','已驳回'])add(`入会旧单${status}审核只读`,[`入会申请A01的公会审核已处理为${status}，本次只查看原申请单；未提交重新申请`],['进入入会申请A01详情','查看公会审核结果的操作可用性'],'本次申请的公会审核结果不可再次修改');
 if(!join&&t==='已处理记录只读')for(const status of ['已通过','已驳回'])add(`退会旧单${status}审核只读`,[`退会申请A01已处理为${status}，本次查看该历史申请；没有新的待审申请`],['进入退会申请A01详情','查看审核操作可用性'],'该历史退会申请不可再次通过或驳回');
 if(join&&t==='申请提交的本人照片，可点开大图')add('入会本人照片可查看大图',['入会申请A01包含申请人本人照片“本人照片甲”，材料已成功存储可读取'],['进入入会申请A01详情','点击本人照片大图入口','查看图片大图'],'大图显示本次申请提交的本人照片甲');
 if(join&&t==='申请提交的证件图片，可分别查看')for(const label of ['正面','反面'])add(`入会证件${label}分别查看`,['入会申请A01包含证件正面“正面甲”和反面“反面乙”，两张材料可正常读取'],['进入入会申请A01详情',`点击证件${label}大图入口`,'查看图片大图'],`大图显示本次申请证件${label}${label==='正面'?'甲':'乙'}`);
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-guild-review-observations.mjs`)}));
