export function designSecurity(add){
 const u=(page,title,point,pre,steps,result,refs,priority='P2')=>add({page,title,point,pre,steps,result,refs,priority});
 for(const [field,max,ref] of [['昵称',20,'e19809919b44d631'],['签名',80,'e0ffa128dc3fcd2a'],['地区',30,'e9291daf27fde0ea']]){
  u('profile-edit.html',`${field}达到最大长度后继续输入`,`${field}长度限制`,[`账号已登录；${field}为${max}个“测”字`],[`输入一个“试”字到${field}末尾`],`${field}仍为${max}个“测”字，追加字符未进入输入框`,[ref,'3845ca28a192a095']);
 }
 u('profile-edit.html','昵称为空不能保存','昵称必填',['账号已登录'],['清空昵称输入框'],'保存按钮不可用',['3845ca28a192a095']);
 u('profile-edit.html','用户ID不可编辑','用户ID只读',['账号已登录'],['查看用户ID字段'],'用户ID为只读字段',['7631abda0172898a']);
 u('profile-edit.html','生日不能晚于今天','生日日期限制',['账号已登录'],['选择明天作为生日'],'不能保存晚于当前日期的生日',['71505557b4d9d1b6']);
 for(const field of ['昵称','头像'])for(const [outcome,msg] of [['合规拒绝','头像或昵称不合规'],['网络异常','网络异常，请重试']]){
  u('profile-edit.html',`${field}保存遇到${outcome}`,`${field}保存失败保留编辑内容`,[`账号已登录；${field}已修改且尚未保存`,`环境准备要求：可让本次内容校验返回${outcome}；具备此能力后执行`],['点击保存'],`显示“${msg}”，本次修改未保存且编辑内容保留`,['e7aae38d0cd91de6','5f31a4be8f025260'],'P1');
 }
 for(const field of ['昵称','头像'])u('profile-edit.html',`${field}合规通过后保存`,`${field}保存成功`,[`账号已登录；${field}已修改；内容校验可通过`],['点击保存'],`修改后的${field}保存成功`,['e7aae38d0cd91de6','5f31a4be8f025260']);
 for(const lang of ['中文','English','Bahasa Indonesia','Bahasa Melayu'])u('settings.html',`切换语言为${lang}`,'语言切换即时生效',['账号已登录'],['点击语言',`选择${lang}`],`当前界面使用${lang}，语言抽屉关闭`,['5ff91b0709f0d20a','a13d09656728eaeb']);
 for(const [cond,result] of [['已设置登录密码','显示“修改密码”'],['未设置密码且已绑定手机号','显示可点击的“设置密码”'],['第三方登录且未绑定手机号和邮箱','“设置密码”不可点击']])u('settings.html',cond+'时密码入口','密码入口可用性',[cond],['查看登录密码入口'],result,['4dde945be88c7ed0']);
 for(const balance of [0,99,100,101])u('settings.html',`金币余额${balance}时注销资格`,'注销余额条件',[`账号已登录，真实金币余额为${balance}`],['点击注销账号'],balance<100?'弹窗提供“确认注销”和“取消”':'弹窗提供“查看余额”和“取消”，不提供确认注销',['c4c3826fc8f517c0','70aefc6d09b54259','f62a8b793c053fb5'],'P1');
 u('settings.html','注销倒计时中取消','注销申请取消',['账号已登录且金币余额为0'],['点击注销账号','点击确认注销','点击取消（倒计时还剩5秒时）'],'倒计时停止，本次注销申请未提交',['f62a8b793c053fb5','ff3830dca5aa24ac'],'P1');
 u('settings.html','确认注销倒计时结束','注销申请提交',['账号已登录且金币余额为0'],['点击注销账号','点击确认注销','查看10秒倒计时结束后的页面'],'注销申请提交，退出到登录与注册页',['ff3830dca5aa24ac'],'P1');
 u('settings.html','退出账号二次确认','退出确认弹窗',['账号已登录'],['点击退出登录'],'显示退出登录二次确认弹窗',['7a459170bf05a393']);
 u('settings.html','确认退出登录','当前设备退出',['账号已登录'],['点击退出登录','点击确认'],'当前设备退出登录并返回登录页',['7828a215227ec1e5','7a459170bf05a393'],'P1');
 for(const [action,page,codeRef,pwdRef,badRef,button,successRef] of [
  ['设置','account-password-set.html','ee17cfb338ead49a','9dd749baf70af86c','202f6cc26131e9ce','完成','f627112e8c5a4cab'],
  ['重置','account-password-reset.html','0ce99b7c4046d48e','0837287383416324','8721a29b58b2d1c7','重置密码','0015']]){
  // Password reset success evidence is selected by its exact text below, not an inferred result.
  const success=action==='设置'?successRef:'校验成功 -> 重置密码并返回设置页';
  for(const state of ['错误','失效','已使用'])u(page,`${action}密码时验证码${state}`,`${action}密码验证码拒绝`,[`账号已登录且已绑定手机号；环境准备要求：准备${state}的六位数字验证码；新密码与确认密码均为Abcd1234`],[`输入该${state}验证码`,`点击${button}`],`不${action}密码并保留当前输入`,[codeRef,badRef],'P1');
  for(const value of ['Abc1234','12345678','abcdefgh','!!!!!!!!','Abcdefghijklmnopqr1234'])u(page,`${action}密码不符合格式：${value}`,`${action}密码格式限制`,['账号已登录且已绑定手机号；验证码为当前有效六位数字'],[`输入${value}作为新密码和确认密码`],`${button}按钮不可用`,[pwdRef,action==='设置'?'f3b290f0243cfcaf':'bf8f7eefd593ffd3'],'P2');
  for(const value of ['Abcd1234','Abcdefghijklmnopqr12'])u(page,`${action}密码使用${value.length}位有效密码`,`${action}密码成功`,['账号已登录且已绑定手机号；有效六位验证码已填入'],[`输入${value}作为新密码和确认密码`,`点击${button}`],`密码${action}成功并返回设置页`,[pwdRef,success],'P1');
 }
 for(const [old,newPwd,confirm,reason] of [['Wrong123','Newpass1','Newpass1','当前密码错误'],['Oldpass1','Oldpass1','Oldpass1','新旧密码相同'],['Oldpass1','Newpass1','Newpass2','确认密码不一致']])u('account-password-change.html',`修改密码遇到${reason}`,'修改密码拒绝',['账号已登录；当前密码为Oldpass1'],[`输入${old}作为当前密码`,`输入${newPwd}作为新密码`,`输入${confirm}作为确认新密码`,'点击保存'],`本次修改未生效，保留输入并提示${reason}`,['9a386c71c01bc3b1'],'P1');
 const a=(page,title,point,pre,steps,result,refs,priority='P2')=>add({end:'管理后台',role:'超级管理员',page,title,point,pre,steps,result,refs,priority});
 for(const field of ['后台账号','姓名'])a('admin-system-account-detail.html',`${field}必填`,'后台账号必填校验',['新建后台账号；其他必填字段已填写有效值'],[`清空${field}`,'点击保存'],'不保存缺少必填项的后台账号',['4dc11780d7822fa2']);
 a('admin-system-account-detail.html','重复登录账号不能保存','后台账号唯一性',['已有后台账号tester；新建账号其他字段有效'],['输入tester作为后台账号','点击保存'],'重复登录账号不能保存',['4dc11780d7822fa2','bbc97be80e87295e'],'P1');
 a('admin-system-account-detail.html','所属角色必须启用','账号角色选择限制',['存在启用角色A和停用角色B'],['查看所属角色可选项'],'仅可选择启用角色，停用角色B不可选',['a3d66b0a6cd53fef'],'P1');
 for(const field of ['账号','角色','状态'])a('admin-system-account-detail.html',`内置超级管理员${field}受保护`,'内置账号保护',['当前编辑系统内置超级管理员账号'],[`查看${field}编辑控件`],`${field}不可修改`,['17ae8a754f601db7'],'P1');
 a('admin-system-account.html','内置超级管理员不能停用','超级管理员停用保护',['列表包含内置超级管理员账号'],['查看该账号的启停操作'],'内置超级管理员账号不可停用',['a33959cc945e80f9'],'P1');
 for(const field of ['空名称','已存在的角色名称'])a('admin-system-role-detail.html',`${field}不能保存`,'角色名称校验',[`新建角色，权限选择有效；名称为${field}`],['点击保存'],'不保存名称为空或重复的角色',['6f3bd3e60356f8f7']);
 a('admin-system-role-detail.html','勾选父权限联动子权限','权限树全选',['普通角色；某父菜单下子菜单均未勾选'],['勾选该父菜单'],'该父菜单全部子菜单同步勾选',['ace54ed951773b36'],'P1');
 a('admin-system-role-detail.html','取消全部子权限联动父权限','权限树取消选择',['普通角色；某父菜单及全部子菜单已勾选'],['取消该父菜单下每个子菜单的勾选'],'该父菜单同步取消勾选',['ace54ed951773b36'],'P1');
 a('admin-system-role-detail.html','内置角色权限不可编辑','内置角色权限保护',['当前编辑内置超级管理员角色'],['查看菜单权限树'],'全部权限已选且不可修改',['351c4847c3db81c9'],'P1');
 for(const [guild,account] of [[100,100],[99,100]])add({end:'管理后台',role:'平台管理员',page:'admin-operation-guild-controls.html',title:`公会月额度${guild}不大于单账号${account}`,point:'公会额度大小关系',pre:['已选择一个公会'],steps:['点击配置额度',`输入${account}作为单账号月额度`,`输入${guild}作为公会月额度`,'点击保存'],result:'不保存并提示“单月累计上限须大于单月单账号上限”',refs:['811f00ffe6a1f43f','8eac84e9bfc55d1c'],priority:'P1'});
}
