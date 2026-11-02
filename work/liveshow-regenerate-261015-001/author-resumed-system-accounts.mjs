import{publishSourceContracts}from'./source-contract-publisher.mjs';
import{currentDesign}from'./reviewed-current-design.mjs';
const base='work/liveshow-regenerate-261015-001';
function author(r,page,extraction){
 const rows=[],login='超级管理员已登录',open=`进入${page.name}并打开非内置账号A1`,save=['点击保存','返回后台账号列表','重新打开A1'];
 const add=(description,point,pre,steps,result,role='超级管理员')=>rows.push({description,point,pre:[role==='超级管理员'?login:'平台管理员A1已登录且有账号编辑页面查看权限',...pre],steps,result,role});
 if(r.规则标识==='BR-3134152CA21C41')for(const [field,old]of [['后台账号','AdminA1'],['姓名','测试管理员甲']])add(`验证清空${field}不能覆盖已有账号资料`,'账号编辑的必填字段保护',[`A1的后台账号AdminA1、姓名测试管理员甲，绑定启用角色R1，其他必填字段有效`],[open,`清空${field}`,...save,`查看${field}`],`${field}仍为${old}`);
 if(r.规则标识==='BR-04AAACBE5C6B67')add('验证修改为已被其他账号使用的登录账号不能保存','后台登录账号唯一性',['A1的登录账号为AdminA1，A2的登录账号为AdminA2；两者非内置账号，A1其他字段有效'],[open,'输入后台账号AdminA2',...save,'查看后台账号'],'后台账号仍为AdminA1');
 if(r.规则标识==='BR-2EE1B9ED9C044D'){
 add('验证清空所属角色不能保存账号资料','账号角色必选',['A1原所属角色为启用角色R1，其余必填字段有效'],[open,'清空所属角色',...save,'查看所属角色'],'所属角色仍为R1');
 add('验证停用角色不能被选作账号所属角色','账号角色状态筛选',['角色R1启用、R2停用；A1为非内置账号'],[open,'打开所属角色选项','查看R2的可选状态'],'R2不可选择');
 add('验证保存启用角色后账号回显新角色','角色绑定保存',['A1原角色R1，R1与R2均启用，其余字段有效'],[open,'选择所属角色R2',...save,'查看所属角色'],'所属角色为R2');
 }
 if(r.规则标识==='BR-DCDEBFDF895276')for(const [pwd,valid,dimension]of [['Ab123456',true,'8位下界'],['Ab123456789012345678',true,'20位上界'],['Ab12!xyz',true,'三类字符'],['Abcdefg!',true,'字母和符号'],['1234567!',true,'数字和符号'],['Ab12345',false,'7位越界'],['Ab1234567890123456789',false,'21位越界'],['abcdefgh',false,'仅字母'],['12345678',false,'仅数字'],['!!!!!!!!',false,'仅符号'],['',false,'空密码']]){
 const name=`PwdCase${dimension.replace(/[^0-9]/g,'')||pwd.charCodeAt(0)||'Empty'}${rows.length}`;
 add(`验证新建后台账号初始密码${dimension}${valid?'可保存':'不能保存'}`,'初始密码长度和字符类别',[`登录账号${name}在系统中不存在，启用角色R1可选`],[`进入${page.name}的新建页面`,`输入后台账号${name}`,'输入姓名密码规则测试','选择所属角色R1',pwd?`输入初始密码${pwd}`:'清空初始密码','点击保存','返回后台账号列表',`查询后台账号${name}`],valid?`存在后台账号${name}`:`不存在后台账号${name}`);
 }
 if(r.规则标识==='BR-D12DF190E10990')for(const field of ['后台账号','所属角色','状态'])add(`验证内置超级管理员的${field}不可修改`,'内置管理账号保护',['A0为系统内置超级管理员账号'],[`进入${page.name}并打开内置账号A0`,`查看${field}的编辑状态`],`${field}不可修改`);
 if(r.规则标识==='BR-87A38DF55EE87F')add('验证重置密码后目标账号原会话返回登录页','账号密码重置的会话失效',['A1当前会话有效，已打开账号编辑页面；另一超级管理员已在本会话之外完成A1密码重置，且重置前没有未提交的表单'],['刷新当前账号编辑页面','查看当前页面'],'当前页面为登录页','平台管理员');
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priority:'P1',priorityReason:'后台账号创建、认证凭证、角色与内置账号权限保护',type:'功能需求',review:`逐条依据当前条款“${r.条款}”。编辑失败只检查旧字段未被覆盖，不编造错误提示；新建密码通过可查询账号是否创建观察结果，不假设原型之外的登录表单。字符样本逐字计数，20位为Ab123456789012345678，21位为Ab1234567890123456789。会话用例只由受影响的已登录账号刷新操作，密码重置作为已完成前提，不混写另一角色的操作步骤。`}));
}
console.log(JSON.stringify(await publishSourceContracts(base+'/admin',author,base+'/author-resumed-system-accounts.mjs')));
