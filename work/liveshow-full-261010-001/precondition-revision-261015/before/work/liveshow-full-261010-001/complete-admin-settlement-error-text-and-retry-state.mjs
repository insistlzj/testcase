import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(!['BR-19618A185259F7','BR-DBCA22A8D48923','BR-50D034FB6230A2'].includes(r.规则标识))return [];
 const pre=['平台财务管理员A1本人正常登录并有主播分成上传及查询权限；当前位于主播分成上传弹窗，服务正常，无并发上传或账户变化','本次按当前正式模板准备的文件已完成一次确认上传，备注为十月结算甲；除第8行和第9行主播ID校验失败外，文件结构、必填字段及其他明细全部合法','第8行主播ID为77219999、第9行为77330000，两个ID均不在主播账户余额中，且是两名不同对象；第8行对应账号虽存在于普通用户中，但无主播账户余额记录；本次已发生ID校验失败，当前弹窗保留这次失败结果'];
 const out=[],add=(point,steps,result,extra=[])=>out.push({执行角色:'平台财务管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(['admin-settlement-record.html']),验证子项:point,场景:'验证本次主播分成上传失败的行号及ID错误文本和重新上传的弹窗状态',用例类型:'异常用例',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-19618A185259F7'){
  add('分成错误第8行绑定未查询到的本行ID',['查看上传弹窗中第8行对应的错误文本'],'第8行对应错误文本为“第8行，未查询到主播ID77219999”');
  add('分成错误第9行不沿用上一行ID',['查看上传弹窗中第9行对应的错误文本'],'第9行对应错误文本为“第9行，未查询到主播ID77330000”');
  add('分成失败错误文本可完整复制',['选择弹窗中的全部错误数据文本','复制选中的错误数据文本','在已打开的纯文本编辑器输入剪贴板内容，使用粘贴操作','查看纯文本编辑器中的粘贴结果'],'粘贴所得纯文本与本次弹窗中全部选中的错误文本一致',['已打开空白纯文本编辑器，作为本条复制结果观察工具；选择和复制使用文本操作，不假定后台另有复制按钮']);
 }
 if(r.规则标识==='BR-DBCA22A8D48923')add('分成校验失败弹窗提供本次完整错误文本',['查看当前上传失败弹窗的错误数据文本'],'当前错误数据的失败行号与主播ID配对集合为(8,77219999)、(9,77330000)');
 if(r.规则标识==='BR-50D034FB6230A2')add('分成重新上传保留当前上传弹窗',['点击重新上传入口','查看当前页面的上传弹窗'],'当前仍显示主播分成上传弹窗');
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-settlement-error-text-and-retry-state.mjs`)));
