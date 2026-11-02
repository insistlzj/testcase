import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='guild-leave-application.html')return [];
 const pre=['执行角色为已入会主播U1本人，正常登录用户App；当前唯一有效公会关系为G1(ID7001，名称公会甲)，没有处理中退会申请','当前由本人公会详情进入退会申请表单；无其他管理员移除、审核或公会关系变更'];
 const make=(point,steps,result)=>({执行角色:'提交本人退会申请的主播U1',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证本人退会表单${point}的限定数据`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.字段==='当前公会'&&r.条款==='来源于当前有效公会关系，只读')return [make('退会表单采用本人有效公会',['查看当前公会名称'],'当前公会名称为“公会甲”'),make('退会表单当前公会不能编辑',['查看当前公会字段编辑状态'],'当前公会字段为只读')];
 if(r.字段==='退会原因'&&r.条款==='必填，去除首尾空格后不能为空')return [make('退会原因全半角空格不能提交',['清空退会原因输入框','输入退会原因：三个半角空格（U+0020）','查看提交申请按钮可用状态'],'提交申请按钮不可用'),make('退会原因首尾空格内有效文字可提交',['清空退会原因输入框','输入退会原因：半角空格、个人安排、半角空格','查看提交申请按钮可用状态'],'提交申请按钮可用')];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-guild-leave-form-data.mjs`)}));
