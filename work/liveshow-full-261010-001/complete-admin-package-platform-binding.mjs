import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-recharge-package-detail.html')return [];
 const common=['平台管理员A1本人有充值套餐查询与编辑权限；K1(ID4001)为已保存的常规上架套餐、有效封面已上传、排序1、限购与有效时间不限，当前在K1详情编辑表单','两个受控开发者商品luma.ios100、luma.android100价格档位、币种USD及地区US一致；各对应充值金币100、赠送金币10，除本条明示操作外其他配置有效，没有其他订单或配置更新，保存查询正常'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/启用|商品 ID|保存成功/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,pre,steps,result,external=[])=>({执行角色:'编辑K1平台配置的平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证A1维护单套餐平台配置时${point}的保存结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...common,...pre,...external.map(e=>`外部配合动作：${e.动作}；${e.时点}`)],操作步骤:steps,预期结果:[result]},入口证据:proof,外部配合:external});
 if(r.条款==='至少启用一个平台')return [make('套餐不能保存双平台全部关闭',['K1原仅启用iOS并已选luma.ios100，Android原关闭'],['取消勾选iOS启用开关','点击保存按钮','刷新K1详情','查看已启用平台'],'K1已启用平台集合仅包含iOS'),...['iOS','Android'].map(platform=>make(`套餐仅启用${platform}可保存`,['K1原同时启用iOS及Android，均选择各自对应的有效商品'],[`取消勾选${platform==='iOS'?'Android':'iOS'}启用开关`,'点击保存按钮','刷新K1详情','查看已启用平台'],`K1已启用平台集合仅包含${platform}`))];
 if(r.条款==='同一个平台商品 ID 只能绑定一个套餐')return ['iOS','Android'].map(platform=>{const shared=`luma.shared.${platform.toLowerCase()}`,action=`A2成功保存K2，使K2绑定${platform}商品${shared}`;return make(`${platform}商品被他套餐先绑定不覆盖K1`,[`K1原仅启用${platform}并绑定商品${platform==='iOS'?'luma.ios100':'luma.android100'}；共享商品${shared}初始未绑定任何套餐，当前可在开发者商品选择器选取`,`独立管理员A2有同等套餐编辑权限，K2为另一合法套餐；共享商品与K1其他商品属性、价格币种及地区一致；A2将在A1选中共享商品后、A1保存前先成功绑定该商品，A1不刷新表单`],[`选择${platform}商品${shared}`,'点击保存按钮','刷新K1详情',`查看${platform}商品ID`],`K1的${platform}商品ID仍为${platform==='iOS'?'luma.ios100':'luma.android100'}`,[{执行角色:'维护K2的平台管理员A2本人',动作:action,时点:'A1选择共享商品后、点击K1保存按钮之前；确认K2保存已成功'}]);});
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-package-platform-binding.mjs`)}));
