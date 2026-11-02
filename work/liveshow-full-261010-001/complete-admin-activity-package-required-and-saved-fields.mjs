import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.规则标识!=='BR-6936E2D83E3BCC')return [];
 const items=[],proof=currentPageEvidence(['admin-recharge-package-detail.html']);
 const pre=['平台管理员A1本人已登录，有充值套餐编辑权限；当前业务时间2026年10月14日12:00；当前在活动套餐K1(ID4001)编辑表单，保存与刷新读取服务正常，没有并发修改或订单','K1已保存限购次数2、有效开始时间2026年10月15日12:00、有效结束时间2026年10月31日12:00；常规字段均有效：上架、排序1、可解码PNG封面，仅开启iOS并绑定luma.ios100，商品5.00 USD、地区ID、充值金币100、赠送金币10，Android关闭；商品没有被其他套餐绑定','本次不改变类型、商品、金币和其他公共字段；刷新K1详情从服务读取已保存配置'];
 const add=(point,steps,result)=>items.push({执行角色:'维护活动套餐的平台管理员A1本人',目标端:'管理后台',页面:['admin-recharge-package-detail.html'],入口:index.页面['admin-recharge-package-detail.html'].file,入口证据:proof,验证子项:point,场景:'验证活动套餐的三个必填字段与有效配置保存',用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 for(const [field,old]of [['单用户限购次数','2'],['有效开始时间','2026年10月15日12:00'],['有效结束时间','2026年10月31日12:00']])add(`活动套餐${field}空不覆盖原值`,[`清空${field}输入框`,'点击保存按钮','刷新K1详情',`查看K1已保存的${field}`],`K1已保存的${field}仍为${old}`);
 const steps=['输入单用户限购次数3','设置有效开始时间2026年10月16日12:00','设置有效结束时间2026年11月1日12:00','点击保存按钮','刷新K1详情'];
 for(const [field,value]of [['单用户限购次数','3'],['有效开始时间','2026年10月16日12:00'],['有效结束时间','2026年11月1日12:00']])add(`活动套餐有效配置保存${field}`,[...steps,`查看K1已保存的${field}`],`K1已保存的${field}为${value}`);
 return items;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-activity-package-required-and-saved-fields.mjs`)}));
