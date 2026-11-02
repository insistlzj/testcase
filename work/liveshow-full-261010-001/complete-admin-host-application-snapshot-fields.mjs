import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const key=r.页面[0],out=[];
 const add=(point,pre,steps,result)=>out.push({执行角色:'平台管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(['admin-host-review.html','admin-host-review-detail.html']),验证子项:point,场景:`验证主播认证申请的${point}`,用例类型:'功能需求',用例契约:{前置条件:['平台管理员A1本人正常登录，具备主播认证申请列表及详情查询权限；U1(ID2001)本次申请J1明确可定位，无并发材料或认证状态变更',...pre],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-6CAA980838AFE3')for(const [field,value]of [['公会名称','测试公会甲'],['公会ID','3001']])add(`认证列表展示本次申请目标${field}`,['J1本次申请目标为启用公会G1，名称测试公会甲，ID3001；J1已经G1初审通过并进入平台待审核；另有公会G2名称测试公会乙、ID3002，不是J1目标'],['进入主播认证申请列表',`查看J1的${field}`],`J1目标${field}为${value}`);
 if(r.规则标识==='BR-305ED356A297B2')for(const [field,result]of [['证件类型','J1认证材料的证件类型仍为提交时KTP'],['实名','J1认证材料的实名仍为提交时Alpha User'],['年龄','J1认证材料的年龄仍为提交时26岁'],['公会初审信息','J1认证材料的公会初审信息对应G1对J1的本次初审记录']])add(`认证材料${field}保持本次申请快照`,['J1提交快照为证件类型KTP、实名Alpha User、年龄26岁；G1对J1初审通过后提交平台；原始申请及本次初审记录可供核对','J1现已完成终审，原申请材料不可修改；U1当前实名资料已变更为Beta User，当前年龄27岁，其后另有其他申请J2材料，不用于替换J1快照'],['进入主播认证申请列表','点击J1详情入口',`查看J1认证材料的${field}`],result);
 if(r.规则标识==='BR-171A9A4AE6F559')for(const [field,result]of [['失效原因','J1失效原因显示“申请公会已停用”'],['失效时间','J1失效时间为2026年10月12日09:30']])add(`已失效认证详情显示${field}`,['J1原已通过G1公会初审，待平台終审期间G1于2026年10月12日09:30被停用；J1同步自动转为已失效，本次失效记录可供核对','当前查询时间为2026年10月13日10:00，失效与查询使用同一业务时区，未发生其他处置'],['进入主播认证申请列表','点击已失效Tab','点击J1详情入口',`查看J1${field}`],result);
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-host-application-snapshot-fields.mjs`)));
