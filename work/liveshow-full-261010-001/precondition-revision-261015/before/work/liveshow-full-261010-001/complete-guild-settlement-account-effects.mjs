import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(!['BR-4091AC4A1B89A6','BR-8D0A3878A260A5'].includes(r.规则标识))return [];
 const success=r.规则标识==='BR-8D0A3878A260A5',out=[],pre=['平台财务管理员A1本人正常登录，具备公会分成上传及公会账户余额查询权限；服务正常，无并发入账、余额修正或其他上传','公会G1和G2均存在于公会账户余额中，上传前余额分别100 USD、200 USD；本条金额为USD，不涉及礼物金币兑换或财务比例推算','本条独立文件F1按当前正式公会分成模板T0准备，结构及全部必填字段合法，未曾导入；G1明细分成10 USD、G2明细分成20 USD，备注公会十月结算乙',...(success?['F1仅有上述两条明细，全部公会ID都在公会账户余额中']:['F1另有公会ID80099的一条明细，金额30 USD；80099不在公会账户余额中，除该行ID外没有其他校验问题'])],upload=['进入公会分成记录页面','点击上传分成入口','输入分成备注“公会十月结算乙”','选择文件F1','点击确认上传操作'];
 for(const [i,host]of ['G1','G2'].entries()){
  const before=i===0?100:200,amount=i===0?10:20;
  out.push({执行角色:'平台财务管理员A1本人',目标端:'管理后台',页面:['admin-guild-account-balance.html','admin-guild-settlement-record.html'],入口:index.页面['admin-guild-account-balance.html'].file,入口证据:currentPageEvidence(['admin-guild-settlement-record.html','admin-guild-account-balance.html']),验证子项:`公会分成${success?'成功增加':'单行失败不增加'}${host}余额`,场景:`验证公会分成整批上传${success?'成功':'失败'}的${host}余额结果`,用例类型:success?'业务流程':'异常用例',用例契约:{前置条件:pre,操作步骤:[...upload,'进入公会账户余额页面','点击查询入口',`查看${host}账户余额`],预期结果:[success?`${host}账户余额计算结果为${before}+${amount}=${before+amount} USD`:`${host}账户余额仍为${before} USD`]},...(success?{计算:{公式:'上传后余额 = 上传前余额 + 本次该公会已上传分成金额',数据范围:`仅本条F1的${host}入账，无其他余额变化`,结果单位:'USD',证据:[0],变量:[{名称:'B',业务含义:'该公会上传前账户余额',单位:'USD',数值:before},{名称:'A',业务含义:'该公会本次已核算并成功上传分成金额',单位:'USD',数值:amount}],表达式:{运算:'+',参数:[{变量:'B'},{变量:'A'}]},最终值:before+amount}}:{})});
 }
 if(success)for(const action of ['编辑','删除'])out.push({执行角色:'平台财务管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(['admin-guild-settlement-record.html']),验证子项:`本次成功上传公会记录不可${action}`,场景:`验证本次公会分成导入后记录锁定的${action}限制`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:[...upload,`查看本次新增分成记录的${action}操作可用性`],预期结果:[`本次新增的公会分成记录不可${action}`]}});
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-guild-settlement-account-effects.mjs`)));
