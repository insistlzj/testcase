import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='公会App'||r.页面[0]!=='guild-notifications.html')return [];
 const samples=r.规则标识==='BR-2ED740C2A35456'?[['入会申请待初审','申请J1，申请人U1(ID2001)，当前待公会初审'],['平台终审通过','申请J2，申请人U2(ID2002)，终审结果通过'],['平台终审驳回','申请J3，申请人U3(ID2003)，终审结果驳回']]:r.规则标识==='BR-058B33C2600562'?[['退会申请待审核','退会申请E1，主播H1(ID2101)，待公会审核']]:r.规则标识==='BR-3D7F9F72923FF2'?[['平台关闭直播场次','主播H1(ID2101)，直播场次S1被平台关闭'],['平台关闭直播权限','主播H1(ID2101)，直播权限关闭'],['平台恢复直播权限','主播H1(ID2101)，直播权限恢复']]:r.规则标识==='BR-A5C760E2AE31E8'?[['公会停用','当前公会G1(ID3001)在事件时点被停用'],['公会启用','当前公会G1(ID3001)在事件时点被启用'],['公会长账号停用','公会长C1(ID4001)在事件时点被停用'],['公会长账号启用','公会长C1(ID4001)在事件时点被启用'],['运营账号管理权限关闭','当前公会运营账号O1(ID5001)管理权限关闭'],['运营账号管理权限开启','当前公会运营账号O1(ID5001)管理权限开启']]:[];
 return samples.map(([kind,object],i)=>({执行角色:'公会长C1',目标端:'公会App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['guild-home.html','guild-notifications.html']),验证子项:`公会通知列表包含${kind}事件`,场景:'验证当前通知列表支持的业务事件类型',用例类型:'功能需求',用例契约:{前置条件:['公会长C1(ID4001)当前正常登录并管理启用公会G1(ID3001)，通知查询正常，无并发通知更新',`为本条独立准备归属C1与G1的当前通知记录N${i+1}，类型为${kind}，关联对象为${object}；通知事件发生在历史时点，当前登录账号及公会已处于可访问状态；查询结果仅返回该通知，不以其他公会或账号的记录替代`],操作步骤:['进入公会首页','点击通知入口','查看当前通知列表的业务事件'],预期结果:[`列表包含${kind}通知`]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-current-notification-types.mjs`)));
