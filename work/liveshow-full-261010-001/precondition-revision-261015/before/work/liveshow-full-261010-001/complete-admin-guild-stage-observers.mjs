import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/admin`,states=JSON.parse(await fs.readFile(`${family}/reviewed-state-transitions.json`)).状态转换;
function author(r,page){
 if(r.页面[0]!=='admin-host-review.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proofs=currentPageEvidence(['admin-host-review.html','admin-host-review-detail.html','guild-application.html','guild-join-review-detail.html']),items=[];
 const add=(id,point,pre,result)=>{
  const state=states.find(s=>s.状态转换标识===id),core=Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,state[k]]));
  items.push({执行角色:'平台管理员P1本人',目标端:'管理后台',页面:r.页面,入口:page.file,入口证据:proofs,验证子项:point,场景:'验证平台终审只承接经过公会初审通过的本次申请',用例类型:'业务流程',状态转换:core,状态转换标识:id,外部配合:[{角色:state.执行角色,端:state.操作端,动作:state.触发动作,时点:'P1执行本次后台查询之前',共同对象:state.共同业务对象,证据:[...r.来源,...proofs].map((_,i)=>i)}],用例契约:{前置条件:['P1为已登录且可查询平台主播审核的管理员；U1(ID1001，Alpha)为普通用户，尚未入会；G1(ID3001，AlphaGuild)为启用公会，由公会长C1管理；审核和查询服务正常，无并发审核、停用或其他申请','U1旧申请J0已被平台驳回，结果保留；U1修正为有效测试材料，姓名Alpha User、联系方式+6281234567890及本人的完整认证材料已准备；年龄为26岁，材料不是其他账号的材料；U1没有其他处理中申请',...pre,`外部配合：${state.触发动作}`],操作步骤:['进入平台主播审核列表','点击待审核状态按钮','清空主播昵称或ID输入框','输入主播ID1001','清空公会昵称或ID输入框','输入公会ID3001','点击查询按钮','查看本次申请J1的查询结果'],预期结果:[result]}});
 };
 if(r.条款==='用户修改材料并重新申请时生成新单，须由公会重新审核，通过后才提交平台'){
  add('ST-4F1C8B354DE8319B','重新提交后平台待审核不包含公会待审J1',['本条外部用户动作由U1本人执行：在用户App填写上述有效材料并确认向G1重新提交申请，新单号J1不同于J0；C1尚未对J1进行公会审核，不预设后台显示结果'],'平台待审核列表不包含申请J1');
  add('ST-C26B50997DB7D8D6','公会通过新J1后平台待审核显示本单',['U1已向G1重新提交新申请J1，目前J1待公会审核；C1为G1有效公会长，在公会端进入J1详情，核验本单后点击通过并确认；本条没有平台审核操作'],'平台待审核列表包含申请J1');
 }
 if(r.条款==='公会或平台驳回后本次申请单结束')add('ST-4E3E9EA7ACA39ED4','公会驳回J1后不进入平台待审核',['U1已向G1重新提交新申请J1，目前J1待公会审核；本条外部公会动作由C1执行，在公会App进入J1详情后点击驳回，填写原因材料需要更正并确认；没有对J1进行公会通过或平台审核'],'平台待审核列表不包含申请J1');
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(task,author,`${family}/complete-admin-guild-stage-observers.mjs`)));
const manifest=JSON.parse(await fs.readFile(`${task}/generation-input-manifest.json`)),reader=`${family}/read-current-mainbasis-entry-evidence.mjs`;
if(!manifest.输入文件.some(e=>e.路径===reader))manifest.输入文件.push({路径:reader,角色:'执行工具',允许定义业务规则:false});
manifest.输入文件.find(e=>e.路径===reader).内容类型='直接回读当前MainBasis各端入口与批注';
for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(`${task}/generation-input-manifest.json`,JSON.stringify(manifest,null,2)+'\n');
