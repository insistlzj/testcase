import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-system-account-detail.html'||r.条款!=='必选启用角色，权限继承角色配置')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='admin-system-account.html'&&/超级管理员查询|姓名必填/.test(x.条款)).flatMap(x=>x.来源);
 const base=['内置超级管理员SA1正常登录管理后台，当前为新建普通后台账号表单，非修改内置账号','已存在启用的自定义角色R1审核专员和停用的自定义角色R2旧审核；账号roleqa261013与姓名角色验证甲当前不存在，无其他账号或角色变更','当前新建表单已填写账号roleqa261013、姓名角色验证甲、初始密码Ab123456，账号状态启用；所属角色尚未选择'];
 const check=['点击保存按钮','若仍在账号编辑页，点击返回后台账号；已在账号列表时继续','在账号列表点击重置','在账号或姓名输入框输入roleqa261013','点击查询','查看登录账号精确为roleqa261013的记录'];
 return [
  ['未选角色不得创建后台账号',[],'账号roleqa261013未创建'],
  ['停用角色不得用于创建后台账号',['打开所属角色选择框','尝试选择停用角色R2旧审核；无法选择时保持未选择，不改选R1'],'账号roleqa261013未创建'],
  ['新后台账号采用所选启用角色',['打开所属角色选择框','选择启用的审核专员R1'],'账号roleqa261013记录的角色为审核专员R1']
 ].map(([point,steps,result])=>({执行角色:'超级管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证新后台账号的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:base,操作步骤:[...steps,...check],预期结果:[result]},入口证据:proof}));
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-account-role-selection.mjs`)}));
