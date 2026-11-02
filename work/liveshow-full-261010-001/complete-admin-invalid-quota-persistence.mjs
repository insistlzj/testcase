import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='管理后台'||!['BR-6E1A64089D38A5','BR-E513EC9B7C78B0'].includes(r.规则标识))return [];
 const base={执行角色:'平台管理员A1本人',目标端:'管理后台',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['admin-operation-guild-controls.html'])};
 if(r.规则标识==='BR-E513EC9B7C78B0')return [['公会月度额度',101],['单账号月度额度',100]].map(([field,value])=>({...base,验证子项:`公会额度101大于单账号100时保存${field}`,场景:'验证公会月度额度关系的有效边界',用例类型:'逻辑校验',用例契约:{前置条件:['A1正常登录且具有公会运营额度配置权限；G1(ID3001)当前已保存公会月度额度1000、单账号月度额度200，本月尚无发放记录；查询与保存服务正常，无并发配置修改'],操作步骤:['进入公会运营额度限制页面','查询公会G1(ID3001)','点击G1配置额度按钮','清空单账号月度额度输入框','输入单账号月度额度100','清空公会月度额度输入框','输入公会月度额度101','点击保存按钮','刷新公会运营额度限制页面','查询公会G1(ID3001)','点击G1配置额度按钮',`查看重新读取的${field}`],预期结果:[`${field}已保存值为${value}`]}}));
 return [99,100].flatMap(monthly=>[['公会月度额度',1000],['单账号月度额度',200]].map(([field,old])=>({...base,验证子项:`公会额度${monthly}不大于单账号100时${field}不保存`,场景:'验证不合法额度组合没有写入配置',用例类型:'逻辑校验',用例契约:{前置条件:['A1正常登录且具有公会运营额度配置权限；G1(ID3001)当前已保存公会月度额度1000、单账号月度额度200；查询与保存服务正常，无并发配置修改'],操作步骤:['进入公会运营额度限制页面','查询公会G1(ID3001)','点击G1配置额度按钮','清空单账号月度额度输入框','输入单账号月度额度100','清空公会月度额度输入框',`输入公会月度额度${monthly}`,'点击保存按钮','点击取消按钮关闭额度弹窗','点击G1配置额度按钮',`查看重新读取的${field}`],预期结果:[`${field}仍为原已保存值${old}`]}})));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-invalid-quota-persistence.mjs`)));
