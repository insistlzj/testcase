import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page,extraction,index){
 const key=rule.页面[0],t=rule.条款,items=[];
 if(key==='guild-operation-gift-records.html'&&t==='默认全部运营账号、今日')items.push({执行角色:'公会长',目标端:'公会App',入口:page.file,用例契约:{前置条件:['执行角色为已登录公会长A1，当前管理G1；G1只有O1、O2两个运营账号','本次首次打开送礼记录且未从其他页带入账号条件'],操作步骤:['进入送礼记录页面','点击选择运营账号入口','查看O1和O2的勾选状态'],预期结果:['O1和O2均已勾选']},验证子项:'送礼记录默认选择全部运营账号',场景:'验证送礼记录首次打开的运营账号选择范围',用例类型:'逻辑校验'});
 if(key!=='admin-recharge-package-detail.html')return items;
 const add=(point,pre,steps,result)=>items.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,用例契约:{前置条件:['执行角色为平台管理员，具备充值套餐配置及保存权限',...pre],操作步骤:['进入充值套餐新建页面',...steps],预期结果:[result]},验证子项:point,场景:`验证充值套餐配置的${point}`,用例类型:'逻辑校验'});
 if(t==='切换为常规套餐 -> 限购和有效时间显示不限')add('常规套餐有效时间不限',['当前为未保存新套餐，先选择首充类型'],['切换为常规套餐','查看有效时间'],'有效时间显示不限');
 if(t==='未选择商品 -> 金币输入不可用')for(const platform of ['iOS','Android'])for(const field of ['充值金币','赠送金币'])add(`${platform}未选商品禁${field}`,['当前为未保存新套餐，两个平台均未选择任何商店商品'],[`开启${platform}平台`,`查看${platform}${field}输入状态`],`${platform}${field}输入不可用`);
 if(t==='选择商品 -> 回显销售价格和地区，开放充值金币、赠送金币输入')for(const platform of ['iOS','Android']){
  const pre=`开发者账号提供可选${platform}商品P1，商店售价10 USD、销售地区美国；当前未选择该平台商品`;
  add(`${platform}选择商品回显价格`,[pre],[`开启${platform}平台`,`选择${platform}商品P1`,`查看${platform}销售价格`],`${platform}销售价格为10 USD`);
  add(`${platform}选择商品回显地区`,[pre],[`开启${platform}平台`,`选择${platform}商品P1`,`查看${platform}销售地区`],`${platform}销售地区为美国`);
  for(const field of ['充值金币','赠送金币'])add(`${platform}选商品开放${field}`,[pre],[`开启${platform}平台`,`选择${platform}商品P1`,`查看${platform}${field}输入状态`],`${platform}${field}输入可用`);
 }
 if(t==='关闭平台 -> 商品及金币输入不可用，该平台不参与销售')for(const platform of ['iOS','Android'])for(const field of ['商品','充值金币','赠送金币'])add(`${platform}关闭禁${field}`,[`当前新套餐${platform}原启用，已选择有效商品P1并填写基础100、赠送20金币`],[`关闭${platform}平台`,`查看${platform}${field}输入状态`],`${platform}${field}输入不可用`);
 if(t==='销售价格 / 地区'||rule.字段==='销售价格 / 地区'&&t==='选择商店商品后自动回显，不可手动修改')for(const platform of ['iOS','Android'])for(const field of ['销售价格','销售地区'])add(`${platform}${field}不可手动改`,[`当前新套餐${platform}已选商品P1，售价10 USD、地区美国`],[`查看${platform}${field}的编辑状态`],`${platform}${field}不可手动修改`);
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-recharge-configuration-contracts.mjs`)}));
