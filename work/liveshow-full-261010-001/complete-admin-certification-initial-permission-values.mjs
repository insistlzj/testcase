import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(!['BR-63BCA244B2B580','BR-060938FEE578B3'].includes(r.规则标识))return [];
 const platform=r.规则标识==='BR-63BCA244B2B580',out=[];
 for(const live of ['开启','关闭'])for(const guild of ['允许','不允许'])out.push({执行角色:'平台管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(['admin-host-review.html','admin-host-review-detail.html','admin-host-list.html','admin-host-detail.html']),验证子项:`终审平台${live}且公会${guild}管理时保存${platform?'平台直播':'公会管理'}初始值`,场景:`验证终审通过后的${platform?'平台直播':'公会管理'}权限初始值`,用例类型:'业务流程',用例契约:{前置条件:['平台管理员A1本人正常登录，具备主播认证终审及主播详情查询权限；独立测试申请J1和账号U1(ID2001)，无并发平台、公会权限修改或其他认证审核','U1账号正常，当前没有主播身份或有效公会关系；J1已通过启用公会G1初审，当前待平台终审，认证材料及本次公会初审信息可核对；本条不把年龄阈值作为权限结果的判定依据','本次终审由A1明确选择通过，相关审核、身份、权限及详情查询服务正常，原申请公会G1在提交和查询期间持续启用'],操作步骤:['进入主播认证申请列表','点击J1详情入口','点击通过操作',`设置本次平台直播权限初始值为${live}`,`设置本次公会管理权限为${guild}管理`,'点击确认按钮提交本次终审','进入主播列表','点击U1认证后对应主播详情',`查看该主播${platform?'平台直播权限':'公会管理权限'}`],预期结果:[platform?`该主播平台直播权限初始值为${live}`:`该主播公会管理权限为${guild==='允许'?'开启':'关闭'}`]}});
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-certification-initial-permission-values.mjs`)));
