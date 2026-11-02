import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',state=JSON.parse(await fs.readFile(`${family}/reviewed-state-transitions.json`)).状态转换.find(s=>s.状态转换标识==='ST-4E3E9EA7ACA39ED4');
function author(r,page){
 const map={
  'BR-076D83982DC4D1':[
   ['公会驳回J1后本人时间线显示驳回','查看J1公会审核节点状态','J1公会审核节点显示驳回'],
   ['公会驳回J1后本人看到本单理由','查看J1公会审核驳回原因','J1公会审核驳回原因显示材料需要更正'],
  ],
  'BR-7F2852601A495B':[['公会驳回J1后本人可重新申请','查看本单操作入口','本单显示重新申请入口']],
 };
 if(!map[r.规则标识])return [];
 const proof=currentPageEvidence(['host-center-pending.html','guild-join-review-detail.html']);
 return map[r.规则标识].map(([point,observe,result])=>({执行角色:'申请人U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:proof,验证子项:point,场景:'验证公会驳回后本单在申请人端的结果',用例类型:'业务流程',状态转换标识:state.状态转换标识,状态转换:Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,state[k]])),外部配合:[{角色:state.执行角色,端:state.操作端,动作:state.触发动作,时点:'U1打开本单时间线之前',共同对象:state.共同业务对象,证据:[...r.来源,...proof].map((_,i)=>i)}],用例契约:{前置条件:['U1(ID1001，Alpha)为正常已登录普通用户，尚未获得主播身份，也没有有效入会关系；G1(ID3001，AlphaGuild)启用，C1是G1有效公会长；申请、审核及查询服务正常','触发前U1本次申请J1已成功提交且待公会审核，没有其他处理中申请；C1在公会App打开J1详情，点击驳回，输入理由材料需要更正并确认；本条没有平台审核、重新申请或并发材料修改','外部配合：公会驳回申请'],操作步骤:['进入本人主播中心申请页',observe],预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-guild-rejection-observers.mjs`)));
