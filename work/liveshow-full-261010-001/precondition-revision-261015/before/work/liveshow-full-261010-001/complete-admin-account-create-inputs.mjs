import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-system-account-detail.html')return [];
 const out=[],proof=extraction.规则.filter(x=>x.页面[0]==='admin-system-account.html'&&/超级管理员查询|登录名全局唯一/.test(x.条款)).flatMap(x=>x.来源);
 const pre=['内置超级管理员SA1正常登录管理后台，拥有后台账号维护权限；测试对象为新建的普通后台账号，非内置超级管理员账号','已存在启用的自定义角色审核专员R1和停用的自定义角色旧审核R2；本条创建使用R1，账号freshqa261013及姓名新审核甲当前均未被本条创建，无并发保存或角色状态变更','当前新建账号表单已经填写账号freshqa261013、姓名新审核甲、角色审核专员R1、初始密码Ab123456，状态启用；本条只改变指定输入'];
 const query=['点击保存按钮','若仍在账号编辑页，点击返回后台账号；已在账号列表时继续','在后台账号列表点击重置按钮','在账号或姓名输入框输入freshqa261013','点击查询按钮','查看账号精确为freshqa261013的记录'];
 function add(point,change,result,extra=[]){out.push({执行角色:'超级管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证后台普通账号新建的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...extra],操作步骤:[...change,...query],预期结果:[result]},入口证据:proof});}
 if(r.条款==='新建必填，须为 8-20 位，至少包含字母、数字、符号中的 2 种'){
  for(const [name,value] of [['空值',''],['七位','Ab12345'],['二十一位','Ab'+'1'.repeat(19)],['仅字母','abcdefgh'],['仅数字','12345678'],['仅符号','!@#$%^&*']])add(`后台初始密码${name}不创建`,[value?`将初始密码改为${value}`:'清空初始密码'],'账号freshqa261013未创建');
  for(const [name,value] of [['八位字母数字','Ab123456'],['二十位字母数字','Ab'+'1'.repeat(18)],['八位字母符号','Abcdef!!'],['八位数字符号','123456!!'],['八位三类字符','Ab1234!!']])add(`后台初始密码${name}可创建`,[`将初始密码改为${value}`],'账号列表存在唯一的freshqa261013普通后台账号');
 }
 if(r.条款==='均必填'){
  add('后台新账号登录名为空不创建',['清空后台账号输入框'],'账号freshqa261013未创建');
  add('后台新账号姓名为空不创建',['清空姓名输入框'],'账号freshqa261013未创建');
 }
 if(r.条款==='登录账号全局唯一')add('已有后台登录名不得重复创建',['保留账号freshqa261013，确认姓名仍为新审核甲'],'查询结果中没有姓名为新审核甲的新账号',['本条另有已存在的普通账号A2，登录名freshqa261013、姓名原审核乙；新表单尚未保存，不修改A2']);
 if(r.条款==='必选启用角色')add('停用角色不在可选角色中',['打开所属角色选择框','查看可选角色列表'],'可选角色中不包含停用的旧审核R2');
 return out;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-account-create-inputs.mjs`)}));
