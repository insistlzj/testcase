import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',state=JSON.parse(await fs.readFile(`${family}/reviewed-state-transitions.json`)).状态转换.find(s=>s.状态转换标识==='ST-6E60D0959DC24A4E');
function author(r,page,indexRules,index){
 if(r.规则标识!=='BR-7BA7CDBF98F039')return [];
 return [{执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-host-review.html'],入口:page.file,入口证据:currentPageEvidence(['admin-host-review-detail.html','admin-host-review.html']),验证子项:'终审通过后J1认证申请列表显示已通过',场景:'验证平台终审通过后的申请单终态，不以主播身份或公会字段代替申请审核结果',用例类型:'业务流程',状态转换标识:state.状态转换标识,状态转换:Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,state[k]])),用例契约:{前置条件:['A1正常登录管理后台并具备主播认证审核及申请列表查看权限；U1(ID1001,申请人甲)账号正常，原无主播身份或在会关系；申请公会G1(ID2001,公会甲)启用','J1是U1唯一提交过的入会申请，已经公会初审通过且当前待平台审核；本条已打开J1可处理的审核表单，必要测试身份资料完整，审核结果已选择通过，平台直播权限开启且允许公会管理，但本次尚未确认','审核提交及列表查询服务正常，没有并发审核或公会状态变更；不使用新生成的模拟证件图片作为身份材料审核通过依据'],操作步骤:['点击J1审核表单的确认按钮','点击返回审核列表入口','点击重置按钮','点击全部认证状态Tab','在主播昵称或ID输入框输入1001','点击查询按钮','查看本次J1记录的认证状态'],预期结果:['J1记录的认证状态为已通过']}}];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-final-review-application-terminal.mjs`)));
