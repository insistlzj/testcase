import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const specs={'admin-system-account.html':{clause:'编辑 -> 账号详情',target:'admin-system-account-detail.html',point:'后台编辑账号对应所选A2标识',field:'账号 ID',label:'账号A2',id:'3001',data:'列表有后台账号A2(ID3001，登录账号qa3001，姓名审核甲)和A3(ID3002，登录账号qa3002，姓名审核乙)，均为可编辑的非内置账号'},'admin-system-role.html':{clause:'编辑 -> 角色详情',target:'admin-system-role-detail.html',point:'后台编辑角色对应所选R1标识',field:'角色 ID',label:'角色R1',id:'4001',data:'列表有自定义角色R1(ID4001，名称审核角色甲)和R2(ID4002，名称审核角色乙)，均为非内置角色'}};
 const s=specs[r.页面[0]];if(!s||r.条款!==s.clause)return [];
 const proof=extraction.规则.filter(x=>x.页面[0]===s.target&&(x.字段===s.field||x.条款.includes('编辑只读'))).flatMap(x=>x.来源);
 return [{执行角色:'内置超级管理员本人',目标端:'管理后台',页面:[s.target],入口:index.页面[s.target].file,验证子项:s.point,场景:`验证编辑列表指定${s.label}后读取对应详情`,用例类型:'业务流程',用例契约:{前置条件:['内置超级管理员S1本人正常登录管理后台，具备本次系统配置访问和编辑权限',s.data,'当前列表能够区分这两条记录，没有并发删除、编号变化或权限变化'],操作步骤:[`进入${r.页面[0]==='admin-system-account.html'?'后台账号':'角色管理'}列表`,`点击${s.label}(ID${s.id})行的编辑入口`,`查看详情${s.field}`],预期结果:[`详情${s.field}为${s.id}`]},入口证据:proof}];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-system-edit-target-identities.mjs`)}));
