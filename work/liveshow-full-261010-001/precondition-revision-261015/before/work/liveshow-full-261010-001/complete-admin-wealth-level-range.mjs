import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='admin-user-list.html'||r.条款!=='筛选上下限为非负整数且上限不得小于下限'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='admin-user-list.html'&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const common=['平台管理员A1本人已登录并具备用户列表查询权限；查询服务正常，无并发等级变化；查询前清空昵称、手机号、公会及日期条件，选择全部账号状态','本批查询可见用户只有U1(ID1001)、U2(ID1002)、U3(ID1003)、U4(ID1004)，当前财富等级分别为1、2、3、4；都是非运营正常账号，无其他可见用户'];
 return [[0,0,[]],[2,2,['U2(ID1002)']],[1,3,['U1(ID1001)','U2(ID1002)','U3(ID1003)']],[-1,3,null],[1,-1,null],[0.5,3,null],[1,3.5,null],[3,2,null]].map(([min,max,ids])=>({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-user-list.html'],入口:index.页面['admin-user-list.html'].file,入口证据:proof,验证子项:`财富等级范围下限${min}上限${max}${ids?'筛选结果':'校验拒绝'}`,场景:'验证财富等级筛选的整数、非负及上下限关系',用例类型:ids?'逻辑校验':'异常用例',用例契约:{前置条件:common,操作步骤:['进入用户列表','点击重置按钮','清空财富等级最低与最高输入框',`输入最低财富等级${min}`,`输入最高财富等级${max}`,'点击查询按钮',ids?'查看当前完整查询用户集合':'查看本次财富等级范围校验是否通过'],预期结果:[ids?(ids.length?`查询用户集合包含且仅包含${ids.join('、')}`:'本次查询用户集合为空'):`财富等级范围下限${min}、上限${max}未通过校验`]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-wealth-level-range.mjs`)));
