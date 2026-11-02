export function designAuth(add){
  const page='auth-login-register.html',role='未登录用户';
  const a=x=>add({page,role,...x});
  for(const provider of ['Google','Facebook','Apple ID','TikTok']){
    const device=provider==='Apple ID'?'设备为 iOS':'设备支持当前第三方登录 SDK';
    const refs=['SRC-9d7a8c8e26660cbe','SRC-bf43560617e5cf2a'];
    a({title:`${provider}已同意协议时唤起授权页`,point:`${provider}授权页唤起`,pre:[device,'当前版本用户协议和隐私政策均已勾选'],steps:[`点击${provider}登录入口`],result:`唤起${provider}授权页面`,refs:[refs[0]],type:'业务流程'});
    for(const agreement of ['协议确认未勾选']){
      a({title:`${provider}在${agreement}时阻止授权`,point:`${provider}授权前协议校验`,pre:[device,agreement],steps:[`点击${provider}登录入口`],result:'当前页提示先同意《用户协议》和《隐私政策》',refs:['SRC-38be4b15dfad6a4b'],type:'异常用例'});
    }
    a({title:`${provider}已有正常账号授权后进入首页`,point:`${provider}已有账号登录落点`,pre:[device,'当前版本两份协议均已勾选',`${provider}测试账号已经绑定一个状态正常的 Luma Live 账号，已记录用户 ID`],steps:[`点击${provider}登录入口`,`确认${provider}测试账号授权`],result:'进入已登录状态的首页',refs,priority:provider==='Google'?'P0':'P1',priorityReason:provider==='Google'?'主登录入口的最小成功链路，作为冒烟入口。':'检查第三方已有账号凭证建立登录会话的核心分支。',type:'业务流程'});
    a({title:`${provider}首次授权进入资料补全`,point:`${provider}新账号首次登录落点`,pre:[device,'当前版本两份协议均已勾选',`${provider}测试账号尚未关联任何 Luma Live 账号`],steps:[`点击${provider}登录入口`,`确认${provider}测试账号授权`],result:'进入新账号资料补全页面',refs,priority:'P1',priorityReason:'新用户注册主链的账号分流，失败将阻止新用户进入产品。',type:'业务流程'});
    a({title:`${provider}取消授权时留在登录入口`,point:`${provider}取消授权提示`,pre:[device,'当前版本两份协议均已勾选'],steps:[`点击${provider}登录入口`,`取消${provider}授权`],result:'登录与注册页提示“已取消授权”',refs:['SRC-02e585ebcf9cf3be','SRC-f0e50e63ecf5fb83'],type:'异常用例'});
    a({title:`${provider}授权服务失败时提示重试`,point:`${provider}授权失败提示`,pre:[device,'当前版本两份协议均已勾选',`环境准备要求：需具备可令${provider}授权回调返回失败的测试能力；在本次授权回调时注入失败，测试后恢复回调；当前尚无可用模拟环境`],steps:[`点击${provider}登录入口`,`确认${provider}测试账号授权`],result:'登录与注册页提示“登录失败，请重试”',refs:['SRC-f0e50e63ecf5fb83'],type:'异常用例',priority:'P3',priorityReason:'依赖故障注入的授权失败容错检查，正常主链另行覆盖。'});
    a({title:`${provider}授权未返回有效账号标识时拒绝登录`,point:`${provider}无有效标识的登录会话拦截`,pre:[device,'当前版本两份协议均已勾选',`环境准备要求：需在${provider}授权回调中返回缺失账号标识的响应，测试后恢复；当前尚无可用模拟环境`],steps:[`点击${provider}登录入口`,`确认${provider}测试账号授权`],result:'仍停留未登录的登录与注册页',refs:['SRC-02e585ebcf9cf3be'],type:'异常用例',priority:'P1',priorityReason:'无有效身份凭证不得建立会话，属于身份校验边界。'});
    a({title:`${provider}已封禁账号不能登录`,point:`${provider}封禁账号拦截提示`,pre:[device,'当前版本两份协议均已勾选',`${provider}账号已绑定状态为封禁的 Luma Live 账号`],steps:[`点击${provider}登录入口`,`确认${provider}测试账号授权`],result:'登录与注册页提示“账号已封禁”',refs:['SRC-7d79ef943ccd9f67'],type:'异常用例',priority:'P1',priorityReason:'直接验证封禁账号的登录权限隔离。'});
    a({title:`${provider}注销冷静期账号展示恢复入口`,point:`${provider}注销冷静期弹窗`,pre:[device,'当前版本两份协议均已勾选',`${provider}账号绑定的 Luma Live 账号处于未到期的注销冷静期`],steps:[`点击${provider}登录入口`,`确认${provider}测试账号授权`],result:'展示含可取消截止时间、“暂不取消”和“取消注销”的冷静期弹窗',refs:['SRC-6b7c22315843925e','SRC-e9e0489a4bfa3d6f'],type:'业务流程',priority:'P1',priorityReason:'注销状态账号应进入恢复分支，不能绕过账号状态控制。'});
  }
  for(const [os,result]of[['iOS','登录与注册页显示 Apple ID 登录入口'],['Android','登录与注册页不显示 Apple ID 登录入口']])a({title:`${os}设备的Apple登录入口适配`,point:`${os}设备Apple入口可见性`,pre:[`设备系统为${os}`],steps:['查看第三方登录入口列表'],result,refs:['SRC-9292c0fb045084e1'],type:'功能需求'});
  for(const [name,target,ref]of[['手机号','手机号登录页','SRC-e73de14064d4f297'],['邮箱','邮箱登录页','SRC-845700acd2a8900f']])a({title:`从入口选择${name}登录`,point:`${name}登录入口跳转`,steps:[`点击${name}登录入口`],result:`进入${target}`,refs:[ref],type:'功能需求'});
  a({title:'未勾选协议仍可游客进入',point:'游客首页访问',pre:['用户协议和隐私政策均未勾选'],steps:['点击游客进入'],result:'以游客身份进入首页',refs:['SRC-2643e91158847f15'],type:'业务流程'});
  for(const [target,file]of[['首页','live-plaza.html'],['主播榜','host-ranking.html'],['贡献榜','contribution-ranking.html'],['福利页','welfare-center.html'],['邀请好友页','invite-friends.html']])add({page:file,role:'游客',title:`游客访问白名单${target}`,point:`${target}游客访问权限`,pre:['当前无登录会话'],steps:[`进入${target}`],result:`展示${target}内容，未要求先登录`,refs:['SRC-90ee1174bd4cc29f'],type:'功能需求'});
  for(const [name,file,account,codeRef,passwordRef,sendRef,continueRef,defaultRef,switchRef,coolingRef]of[
    ['手机号','auth-phone-login.html','+62 81234567890','SRC-e463b836cd888cf6','SRC-f405d0261fb0f18c','SRC-e0bfe26ba39e7302','SRC-2c975fdfb3b5457b','SRC-557bc9e8096c35ca','SRC-22f618bf68127de3','SRC-b3638cfc149285c4'],
    ['邮箱','auth-email-login.html','qa.login@example.test','SRC-69fac681ba675078','SRC-f68f6c23563e25c2','SRC-ebd04770613b2172','SRC-f898bc14589e8ca7','SRC-cd6279269c693d8f','SRC-a818b26feb5ccb47','SRC-4001e879f74fa9df']]){
    const b=x=>add({page:file,role,...x});
    const loginPre=[`已准备可接收测试验证码的${name}账号 ${account}，账号状态正常`,'当前版本两份协议均已勾选'];
    b({title:`${name}登录初始采用验证码方式`,point:`${name}默认登录方式`,pre:['本次从登录与注册页进入'],steps:['查看登录凭证输入区域'],result:`展示${name==='手机号'?'短信':'邮箱'}验证码登录表单`,refs:[defaultRef],type:'功能需求'});
    for(const mode of ['密码','验证码'])b({title:`${name}切换为${mode}登录`,point:`${name}${mode}登录表单`,pre:[`当前采用${mode==='密码'?'验证码':'密码'}登录方式`],steps:[`点击使用${mode==='验证码'?(name==='手机号'?'短信验证码':'邮箱验证码'):'密码'}登录`],result:`展示${mode}输入框`,refs:[switchRef],type:'功能需求'});
    b({title:`${name}验证码发送后限制重复获取`,point:`${name}验证码60秒重发限制`,pre:loginPre,steps:[`输入${name} ${account}`,'点击获取验证码','查看获取验证码按钮'],result:'60秒倒计时期间获取验证码按钮不可再次触发发送',refs:[sendRef],priority:'P2'});
    for(const mode of ['验证码','密码'])b({title:`${name}${mode}登录成功`,point:`${name}${mode}登录会话`,pre:[...loginPre,...(mode==='密码'?['已设置测试密码 QaPass123!']:['本账号已收到发出不足5分钟且未使用的6位验证码'])],steps:[`切换${mode}登录方式`,`输入${name} ${account}`,`输入${mode==='密码'?'密码 QaPass123!':'本次收到的6位验证码'}`,'点击继续'],result:'进入已登录状态的首页',refs:[continueRef,mode==='密码'?passwordRef:codeRef,switchRef],priority:'P1',priorityReason:'检查手机号或邮箱凭证建立登录会话的核心链路。',type:'业务流程'});
    for(const [label,value]of[['5位','12345'],['7位','1234567'],['含字母','12a456'],['为空','']])b({title:`${name}验证码${label}不能提交`,point:`${name}验证码格式校验`,pre:loginPre,steps:[`输入${name} ${account}`,value?`输入验证码 ${value}`:'清空验证码输入框','查看继续按钮'],result:'继续按钮不可用于提交无效验证码登录',refs:[codeRef,continueRef],type:'异常用例'});
    b({title:`${name}验证码超过5分钟后失效`,point:`${name}验证码过期拦截`,pre:[...loginPre,'验证码发出已超过5分钟，尚未成功使用'],steps:[`输入${name} ${account}`,'输入该次已过期的6位验证码','点击继续'],result:'未建立登录会话，仍停留登录页面',refs:[codeRef],priority:'P1',priorityReason:'直接检查过期凭证不能建立登录会话。',type:'异常用例'});
    b({title:`${name}验证码连续错误5次后失效`,point:`${name}验证码错误次数上限`,pre:[...loginPre,'本验证码仍在5分钟有效期内，已连续提交错误验证码5次'],steps:[`输入${name} ${account}`,'输入本次收到的正确6位验证码','点击继续'],result:'本验证码不能建立登录会话',refs:[codeRef],priority:'P1',priorityReason:'验证码错误次数上限属于凭证防滥用控制。',type:'异常用例'});
    for(const [label,pwd]of[['7位','Ab12345'],['21位','Ab'+'1'.repeat(19)],['仅字母','abcdefgh'],['仅数字','12345678'],['仅符号','!@#$%^&*']])b({title:`${name}密码${label}不能提交`,point:`${name}密码格式校验`,pre:[...loginPre,'当前为密码登录方式'],steps:[`输入${name} ${account}`,`输入密码 ${pwd}`,'查看继续按钮'],result:'继续按钮不可用于提交该无效格式密码',refs:[passwordRef,continueRef],type:'异常用例'});
    b({title:`${name}登录命中注销冷静期`,point:`${name}冷静期恢复入口`,pre:[`账号 ${account} 处于注销冷静期且具备有效验证码`,'当前版本两份协议均已勾选'],steps:[`输入${name} ${account}`,'输入本次有效的6位验证码','点击继续'],result:'展示含可取消截止时间及取消注销操作的冷静期弹窗',refs:[coolingRef],priority:'P1',priorityReason:'验证待注销账号的状态分流，不能直接建立常规登录会话。',type:'业务流程'});
  }
  const complete=x=>add({page:'auth-profile-completion.html',role:'新注册用户',...x});
  complete({title:'首次资料补全跳过时保留默认资料',point:'首次资料补全默认资料保留',pre:['本账号刚完成首次注册，已记录系统默认头像和昵称'],steps:['点击先跳过','打开我的页面查看头像和昵称'],result:'个人头像和昵称仍为注册时生成的默认资料',refs:['SRC-8ec4e05aadd66af3','SRC-956a1dfa89504771'],type:'功能需求'});
  for(const [size,valid]of[[0,false],[1,true],[20,true],[21,false]])complete({title:`首次补全昵称${size}字符的长度边界`,point:`首次补全昵称${size}字符校验`,pre:['本账号刚完成首次注册','环境准备要求：有效昵称测试数据不命中风控词库'],steps:[size?`输入昵称 ${'A'.repeat(size)}`:'清空昵称输入框','点击保存并进入首页'],result:valid?'昵称长度校验通过，进入首页':size===21?'不能保存超过20个字符的昵称':'不接受空昵称，停留资料补全页',refs:['SRC-0e3f8c40945e5333','SRC-dbb54b52c62cd831'],type:valid?'逻辑校验':'异常用例'});
}
