import{publishSourceContracts}from'./source-contract-publisher.mjs';
import{currentDesign}from'./reviewed-current-design.mjs';
const base='work/liveshow-regenerate-261015-001';
function author(r,page,extraction){
 const rows=[],id=r.规则标识,enter='进入我的页面';
 const add=(description,point,pre,steps,result,{role='用户',priority='P2'}={})=>rows.push({description,point,pre:[role==='运营账号'?'运营账号O1已登录':'用户U1已登录',...pre],steps,result,role,priority});
 if(id==='BR-DDCEE2D65BB89F')for(const [field,value]of [['头像','图片A'],['昵称','昵称甲'],['用户ID','77210001'],['财富等级','3级']])add(`验证我的页面${field}对应当前登录账号`,'个人主页身份资料隔离',['U1当前头像为图片A、昵称为昵称甲、用户ID为77210001、财富等级为3级；另一账号U2昵称乙、ID77210002、财富等级5级'],[enter,`查看${field}`],`${field}为${value}`);
 if(id==='BR-86DEACB6A3240B'){
 for(const n of [1,5])add(`验证我的页面显示${n}枚当前有效且已佩戴勋章`,'个人勋章展示资格',[`U1仅有${n}枚当前有效且已佩戴勋章，另外有有效未佩戴M8及已过期未佩戴M9`],[enter,'查看展示的勋章集合'],`展示的勋章仅为${n}枚当前有效且已佩戴勋章`);
 add('验证没有可展示勋章时隐藏勋章区域','无有效佩戴勋章的区域状态',['U1没有当前有效且已佩戴勋章，仅有未佩戴或已过期勋章'],[enter,'查看勋章区域'],'勋章区域隐藏');
 }
 if(id==='BR-9F6B7A53289C88')add('验证我的粉丝数仅统计当前仍关注账号','粉丝关系的当前有效计数',['U1当前仅被A、B、C三个账号关注；D和E以前关注但已取消；观察期间关系不变'],[enter,'查看粉丝数'],'粉丝数为3');
 if(id==='BR-7A804E0D5599C4')add('验证我的关注数排除已取消关注','主动关注关系有效计数',['U1当前仅关注A和B两个账号；以前关注的C已取消；观察期间关系不变'],[enter,'查看关注数'],'关注数为2');
 if(id==='BR-49BA760C8482E9')add('验证我的好友数仅统计当前有效好友','好友与申请及解除状态区分',['U1仅与A、B为有效好友；与C的好友关系已解除，向D的好友申请仍处理中，E只是关注对象；观察期间关系不变'],[enter,'查看好友数'],'好友数为2');
 if(id==='BR-62BA6FC15825B3')for(const amount of [-10,0,100])add(`验证我的页面展示当前可用金币${amount}`,'个人可用资产余额',['U1当前可用金币余额为'+amount+'金币，观察期间无资产变更'],[enter,'查看金币余额'],`金币余额为${amount}金币`,{priority:'P1'});
 const nav={
 'BR-B5F24442E586D2':['编辑资料','编辑资料页'],
 'BR-16DB6BC46F76EE':['设置','设置页'],
 'BR-F1E84D12AC733D':['黑名单','黑名单页'],
 'BR-5876384C31BDD5':['联系客服','联系客服页'],
 'BR-0F4226E4AAC54F':['查看好友列表','好友列表页'],
 'BR-B9B663D087B6B6':['查看粉丝列表','粉丝列表页']
 };
 if(nav[id]){const [button,target]=nav[id];add(`验证我的页面${button}入口打开对应页面`,'个人功能导航',[],[enter,`点击${button}`,'查看当前页面'],`当前页面为${target}`);}
 if(id==='BR-AB90C57599AC38'){
 add('验证普通用户可从我的页面进入装扮管理','普通账号的装扮入口',[],[enter,'点击我的装扮','查看当前页面'],'当前页面为我的装扮页');
 add('验证运营账号点击我的装扮显示操作限制','运营身份的装扮入口限制',[],[enter,'点击我的装扮','查看操作限制提示'],'显示“运营账号无法操作”',{role:'运营账号',priority:'P1'});
 }
 if(id==='BR-929542CD3C168B')for(const host of [false,true])add(`验证${host?'已有':'未有'}主播身份时主播中心入口的页面归属`,'主播身份决定中心入口',[host?'U1已具备主播身份':'U1从未获得主播身份且没有待处理主播申请'],[enter,'点击主播中心','查看当前页面'],host?'当前页面为主播中心':'当前页面为申请成为主播');
 if(id==='BR-CB2508912E7458')add('验证客服页面显示当前配置的WhatsApp号码','官方客服渠道映射',['运营当前配置官方WhatsApp号码为+6281234567890'],['进入联系客服','查看WhatsApp号码'],'WhatsApp号码为+6281234567890');
 if(id==='BR-655C312F757358')add('验证客服页面显示当前配置的邮箱','官方客服邮箱映射',['运营当前配置官方客服邮箱为support@example.com'],['进入联系客服','查看官方客服邮箱'],'官方客服邮箱为support@example.com');
 if(id==='BR-71028989D3986A')for(const [field,old,value]of [['WhatsApp','+6281111111111','+6282222222222'],['官方客服邮箱','old@example.com','new@example.com']])add(`验证运营变更${field}后客服页面显示新内容`,'客服配置更新后的展示',[`运营已将${field}从${old}修改为${value}并生效`],['进入联系客服',`查看${field}`],`${field}为${value}`);
 if(id==='BR-F11259821BD925')for(const [field,value]of [['WhatsApp','+6281234567890'],['官方客服邮箱','support@example.com']])for(const observation of ['内容','提示'])add(`验证点击${field}后复制${observation}`,'官方客服联系方式复制',[`当前客服页面${field}配置为${value}`],['进入联系客服',`点击${field}`,observation==='内容'?'查看系统剪贴板内容':'查看复制提示'],observation==='内容'?`系统剪贴板内容为${value}`:'显示“已复制”');
 const proof=extraction.规则.filter(x=>['profile.html','customer-service.html'].includes(x.页面[0])).flatMap(x=>x.来源);
 return rows.map(row=>currentDesign(r,page,{...row,proof,priorityReason:row.priority==='P1'?'可用金币或运营身份操作权限':'个人身份、社交计数、入口和官方客服联系内容',type:'功能需求',review:`核对当前条款“${r.条款}”。仅使用已确认入口，不假定开始直播在不同身份下的具体工具跳转。社交数量排除已解除或取消的关系，勋章只观察有效且已佩戴集合。普通账号与运营账号分开执行；客服号码和邮箱为明确测试配置值，复制内容与提示拆成检查点，不声称这些示例是线上联系方式。`}));
}
console.log(JSON.stringify(await publishSourceContracts(base+'/user',author,base+'/author-resumed-profile-service.mjs')));
