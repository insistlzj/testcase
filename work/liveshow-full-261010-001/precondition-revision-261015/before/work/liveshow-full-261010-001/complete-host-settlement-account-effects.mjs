import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(!['BR-155207C21C0C5B','BR-47BAE8EE58E948'].includes(r.规则标识))return [];
 const success=r.规则标识==='BR-47BAE8EE58E948',out=[];
 const pre=['平台财务管理员A1本人正常登录，具备主播分成上传及主播账户余额查询权限；服务正常，无并发入账或余额修正','主播H1和H2均存在于主播账户余额中，上传前余额分别为100 USD和200 USD；本条金额使用USD，不涉及礼物金币兑换或财务比例推算','文件F1按当前正式模板T0准备，结构及全部必填字段合法；H1金额10 USD、H2金额20 USD两行有效明细，备注十月结算乙；此前未上传该文件',...(success?['F1全部明细的主播ID都能在主播账户余额中查询']:['F1另有一行主播ID77219999，金额30 USD；该ID不在主播账户余额中，除该行ID外无其他校验问题'])];
 for(const [host,expected]of [['H1',success?110:100],['H2',success?220:200]])out.push({执行角色:'平台财务管理员A1本人',目标端:'管理后台',页面:['admin-host-account-balance.html','admin-settlement-record.html'],入口:index.页面['admin-host-account-balance.html'].file,入口证据:currentPageEvidence(['admin-settlement-record.html','admin-host-account-balance.html']),验证子项:`${success?'成功上传增加':'单行失败不增加'}${host}账户余额`,场景:`验证整批主播分成上传${success?'成功':'失败'}后的${host}账户余额`,用例类型:success?'业务流程':'异常用例',用例契约:{前置条件:pre,操作步骤:['进入主播分成记录页面','点击上传分成入口','输入分成备注“十月结算乙”','选择文件F1','点击确认上传操作','进入主播账户余额页面','点击查询入口',`查看${host}本次上传后的账户余额`],预期结果:[`${host}账户余额为${expected} USD`]}});
 if(success)for(const action of ['编辑','删除'])out.push({执行角色:'平台财务管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(['admin-settlement-record.html']),验证子项:`本次成功上传记录不可${action}`,场景:`验证本次有效文件导入后记录锁定的${action}限制`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:['进入主播分成记录页面','点击上传分成入口','输入分成备注“十月结算乙”','选择文件F1','点击确认上传操作',`查看本次新增分成记录的${action}操作可用性`],预期结果:[`本次新增的分成记录不可${action}`]}});
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-host-settlement-account-effects.mjs`)));
