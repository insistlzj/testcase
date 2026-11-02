import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const key=r.页面[0],host=key==='admin-settlement-record-detail.html',out=[];
 const add=(point,pre,steps,result,pages=[key])=>out.push({执行角色:'平台财务管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(pages),验证子项:point,场景:`验证历史分成快照的${point}`,用例类型:'功能需求',用例契约:{前置条件:['平台财务管理员A1本人正常登录，具备本条分成记录及详情查询权限；使用独立批次B1，无其他导入或历史数据修正',...pre],操作步骤:steps,预期结果:[result]}});
 const hostSnapshot='B1在H1为有效主播且所属公会G1时成功导入并锁定，原始明细为主播H1、所属公会G1、分成10 USD；原始上传快照可供比对';
 const guildSnapshot='B1在公会G1正常启用时成功导入并锁定，原始明细为名称原公会甲、ID80001、分成10 USD；原始上传快照可供比对';
 if(r.规则标识==='BR-25D19BD54833B0')for(const [state,fixture]of [['退会成为普通用户','导入之后H1已按既定流程退会并变为普通用户，当前没有所属公会'],['更换所属公会','导入之后H1已按既定流程从G1转为所属公会G2，当前仍为有效主播'],['账号最终注销','导入之后H1账号已完成最终注销，当前无法作为有效账号登录']])for(const [field,result]of [['主播','H1明细仍对应导入时的主播账号H1'],['所属公会','H1历史明细所属公会仍为G1'],['分成金额','H1历史明细分成金额仍为10 USD']])add(`主播${state}后历史${field}保持导入值`,[hostSnapshot,fixture,'本条只查询既存财务记录，不通过已失效的主播账号或其他端入口执行动作'],['进入主播分成批次B1详情',`查看H1历史明细的${field}`],result);
 if(r.规则标识==='BR-C9C0A9F029A8D7')for(const [state,fixture]of [['退会成为普通用户','H1在导入后已完成退会并变为普通用户'],['账号最终注销','H1在导入后已完成账号最终注销']])add(`主播${state}后原分成批次仍可查询`,[hostSnapshot,fixture],['进入主播分成记录列表','查看本条已上传批次B1'],'主播分成记录列表仍保留可查询的原始批次B1');
 if(r.规则标识==='BR-F2CBFDA95AC477')for(const [state,fixture]of [['停用','导入之后G1已停用，当前公会状态不是正常启用'],['更名','导入之后G1名称已改为新公会乙，ID仍为80001']])for(const [field,result]of [['公会名称','G1历史明细公会名称仍为原公会甲'],['公会ID','G1历史明细公会ID仍为80001'],['分成金额','G1历史明细分成金额仍为10 USD']])add(`公会${state}后历史${field}保持导入值`,[guildSnapshot,fixture],['进入公会分成批次B1详情',`查看G1历史明细的${field}`],result);
 if(r.规则标识==='BR-2F503C4B861B60')add('公会停用后原分成批次仍可查询',[guildSnapshot,'导入之后G1已停用，当前公会状态不是正常启用'],['进入公会分成记录列表','查看已上传的公会G1批次B1'],'公会分成记录列表仍保留可查询的原始批次B1');
 if(['BR-5B5C36F1723DC8','BR-21B0D977D3FA2A'].includes(r.规则标识))add(`${host?'主播':'公会'}分成详情不提供线上审批`,[host?hostSnapshot:guildSnapshot], [`进入${host?'主播':'公会'}分成批次B1详情`,'查看本详情可执行的业务操作'],'本分成批次详情不提供线上审批操作');
 if(['BR-5B5C36F1723DC8','BR-21B0D977D3FA2A'].includes(r.规则标识))add(`${host?'主播':'公会'}详情导入字段整体只读`,[host?hostSnapshot:guildSnapshot], [`进入${host?'主播':'公会'}分成批次B1详情`,'查看批次信息、明细、去重数量及总金额字段的可编辑入口'],'本详情不存在修改导入快照字段的可执行入口');
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-settlement-history-after-identity-changes.mjs`)));
