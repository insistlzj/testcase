import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const out=[],common=['平台管理员A1本人正常登录，具备用户列表和详情查看权限；U1(ID1001，AlphaUser)与U2(ID1002，BetaUser)为不同账号，均在可查询范围内；查询服务正常，数据已同步，没有并发资料、设备或会话变更'];
 const add=(point,pre,steps,result,pages)=>out.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:[r.页面[0]],入口:page.file,入口证据:currentPageEvidence(pages),验证子项:point,场景:'验证当前查询用户的资料或设备字段对应实际对象',用例类型:'逻辑校验',用例契约:{前置条件:[...common,...pre],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-8C103B4579C78A')add('用户列表头像取U1当前P1',['U1当前头像为本轮work/liveshow-full-261010-001/user/test-fixtures/P1.jpg；以前头像为同目录P2.jpg，U2使用P3.jpg；三张图片均可解码且图像不同'],['进入用户列表','点击重置按钮','输入用户ID1001','点击查询按钮','查看U1行头像'],'U1行头像为当前P1',['admin-user-list.html']);
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-user-list-current-avatar.mjs`)));
