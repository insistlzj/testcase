import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const key=r.页面[0],account=key==='admin-system-account.html';
 if(!['admin-system-account.html','admin-system-role.html'].includes(key)||r.字段!==(account?'账号 ID':'角色 ID')||r.条款!=='系统生成，全局唯一')return [];
 const proof=extraction.规则.filter(x=>[key,account?'admin-system-account-detail.html':'admin-system-role-detail.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const name=account?'NavExisting123':'现有标识对照角色',kind=account?'账号':'角色';
 return [{执行角色:'内置超级管理员S1本人',目标端:'管理后台',页面:[key],入口:index.页面[key].file,验证子项:`新后台${kind}ID不复用既有${kind}ID`,场景:`验证新后台${kind}标识与既有标识集合没有交集`,用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:[`内置超级管理员S1本人已使用有效后台会话；本次创建前，已通过${kind}列表全部分页记录现存${kind}ID集合E，包含内置${kind}及全部自定义${kind}，E非空；全部原记录在本条期间保留，没有并发创建、删除或标识修改`,account?'启用自定义角色R1已存在并允许绑定；全平台不存在登录名NavExisting123；本次新账号姓名为标识对照甲，初始密码Valid123!':'全平台不存在角色名称现有标识对照角色；从当前菜单权限树选取并记录可勾选叶子菜单L1'],操作步骤:[`进入后台${kind}列表`,'点击新建入口',`输入${account?'后台账号':'角色名称'}${name}`,...(account?['输入姓名标识对照甲','选择启用角色R1','输入初始密码Valid123!']:['勾选叶子菜单L1']),'点击保存按钮',`返回后台${kind}列表`,'点击重置按钮',`输入${account?'账号或姓名':'角色名称'}搜索值${name}`,'点击查询按钮',`查看${name}记录的${kind}ID`,`对比新${kind}ID与前置集合E`],预期结果:[`${name}的${kind}ID不属于创建前现存${kind}ID集合E`]}}];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-identifiers-against-existing.mjs`)}));
