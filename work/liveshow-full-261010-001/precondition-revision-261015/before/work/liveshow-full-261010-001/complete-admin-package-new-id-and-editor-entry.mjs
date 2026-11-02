import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const items=[],proof=currentPageEvidence(['admin-recharge-package.html','admin-recharge-package-detail.html']);
 const add=(point,pre,steps,result)=>items.push({执行角色:'维护充值套餐的平台管理员A1本人',目标端:'管理后台',页面:['admin-recharge-package-detail.html'],入口:index.页面['admin-recharge-package-detail.html'].file,入口证据:proof,验证子项:point,场景:'验证后台套餐编辑入口及新建保存后的系统标识',用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 const base=['平台管理员A1本人已登录，有充值套餐查询、新增及编辑权限；当前服务正常，无并发创建或配置变更'];
 if(r.规则标识==='BR-39BAA3FDE04629'){
  add('套餐列表新增进入新建编辑页',base,['进入充值套餐列表','点击新增套餐入口','查看当前页面'],'当前为新建充值套餐编辑页');
  add('套餐列表编辑进入选中K1详情',[...base,'列表中既有K1(ID4001)和K2(ID4002)，两套餐均可编辑，本次只操作K1'],['进入充值套餐列表','点击ID4001的K1编辑入口','查看编辑页套餐ID'],'编辑页套餐ID为4001');
 }
 if(r.规则标识==='BR-F61E6A2F3B398A')add('新建有效套餐保存后生成非空ID',[...base,'本轮素材work/liveshow-full-261010-001/admin/test-fixtures/公会Logo甲.png为可解码PNG，本条用作套餐封面；不对图片风格作断言','开发者测试账号提供可选且未绑定套餐的iOS商品luma.iosNew100，价格5.00 USD、币种USD、地区ID；本条只启用iOS，充值金币100、赠送金币0，常规套餐、上架、排序1；常规套餐限购和有效时间不限，全部配置有效；保存及查询正常'],['进入充值套餐列表','点击新增套餐入口','选择常规套餐类型','上传本轮公会Logo甲.png作为套餐封面','输入排序1','设置套餐上架','开启iOS平台','选择iOS商品luma.iosNew100','输入iOS充值金币100','输入iOS赠送金币0','关闭Android平台','点击保存按钮','查看本次保存后的套餐ID'],'本次保存后的新套餐ID非空');
 return items;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-package-new-id-and-editor-entry.mjs`)}));
