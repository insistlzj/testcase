import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='guild-operation-account-compose.html'||r.条款!=='账号不符合规则时保留输入并提示修改'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['guild-operation-account-compose.html']);
 for(const [kind,account]of [['七位','Ab12345'],['二十一位','Ab12345678901234567890'],['含符号','Alpha_01'],['全平台重复','AlphaOp01']]){
  const pre=['公会长C1本人正常登录并管理启用公会G1，有创建本公会运营账号权限；平台额度单账号100、公会500，G1本月已发放0，无并发创建、发放或额度调整','本轮素材work/liveshow-full-261010-001/guild/test-fixtures/运营甲.png为可解码PNG；拟创建名称运营新甲、初始密码123456//、初始发放20虚拟金币，均满足各自规则','平台另有G2运营账号O2(ID5002)，登录账号AlphaOp01；除这一账号外，本条拟用登录账号没有既有匹配；当前在未提交的新建运营账号页'];
  const steps=['选择运营甲.png作为头像','输入名称运营新甲',`输入登录账号${account}`,'输入初始发放金币20','点击确认创建按钮'];
  for(const [field,last,result]of [['账号','查看登录账号输入框',`登录账号输入仍为${account}`],['名称','查看名称输入框','名称输入仍为运营新甲'],['发放数量','查看发放金币输入框','发放金币输入仍为20'],['头像','查看头像预览','头像预览仍为运营甲.png对应图片'],['修改提示','查看本次账号校验提示','页面提示修改不符合规则的账号']])items.push({执行角色:'公会长C1本人',目标端:'公会App',页面:['guild-operation-account-compose.html'],入口:page.file,入口证据:proof,验证子项:`运营账号${kind}失败保留${field}`,场景:`验证创建账号${kind}校验失败后的${field}单项结果`,用例类型:'异常用例',用例契约:{前置条件:pre,操作步骤:[...steps,last],预期结果:[result]}});
 }
 return items;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-invalid-account-keeps-current-input.mjs`)}));
