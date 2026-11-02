import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction){
 if(page.endName!=='公会App'||r.规则标识!=='BR-902BD916558193')return [];
 const corroboration=extraction.规则.find(x=>x.条款==='退会申请仅由公会审核，不进入平台终审');if(!corroboration)throw Error('当前退会审核范围证据缺失');
 const base={执行角色:'公会长C1',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:[...currentPageEvidence(['guild-people.html','guild-host-detail.html']),...corroboration.来源]};
 const pre=['C1(ID4001)当前管理启用公会G1(ID3001)，主播H1(ID2101)仍在G1，详情读取服务正常，无并发审核','H1历史入会申请J1已通过：公会处理时间2026年10月1日09:00，平台处理时间10:00；后来退会申请L1被公会驳回，处理时间2026年10月2日11:00，未发生平台审核；两笔记录均归属H1和G1'];
 return [['加入','J1','公会审核及平台审核'],['退出','L1','公会审核']].map(([kind,id,nodes])=>({...base,验证子项:`主播历史${kind}申请只显示相应审核节点`,场景:'验证主播申请历史按申请类型展示审核节点',用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:['进入主播管理列表','点击主播H1进入详情',`查看本主播${kind}申请${id}的审核节点`],预期结果:[`${kind}申请${id}审核节点集合仅为${nodes}`]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-application-node-types.mjs`)));
