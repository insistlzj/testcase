import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='公会App'||r.页面[0]!=='guild-host-select.html')return [];
 const pre=['公会长C1当前正常登录并管理启用公会G1(ID3001)；从新建运营消息进入指定主播选择，查询服务正常，无并发昵称修改或公会关系变更','当前公会G1有有效主播H1(ID2001，昵称Alpha新)与H2(ID2002，昵称Alpha新)，两人昵称相同但账号ID不同；H1此前昵称Alpha旧，当前修改已生效；其他公会G2的主播H3(ID2003，Alpha新)不属于G1'];
 const steps=field=>['进入新建运营消息页面','点击指定主播选择入口','清空搜索主播昵称或ID输入框','输入主播ID2001',`查看匹配H1行的${field}`];
 const points=r.规则标识==='BR-AD0B159A4385CD'?[['接收人H1名称采用当前生效昵称','名称','H1名称显示“Alpha新”']]:r.规则标识==='BR-F7EAA8F644B5F0'?[['接收人H1显示账号ID而非公会ID','主播ID','H1主播ID显示2001']]:[];
 return points.map(([point,field,result])=>({执行角色:'公会长C1',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['guild-message-compose.html','guild-host-select.html']),验证子项:point,场景:'验证运营消息指定接收人的当前账号身份',用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps(field),预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-recipient-current-identity.mjs`)));
