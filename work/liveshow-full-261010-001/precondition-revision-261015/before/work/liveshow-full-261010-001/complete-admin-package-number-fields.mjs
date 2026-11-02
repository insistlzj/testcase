import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-recharge-package-detail.html')return [];
 const common=['平台管理员A1本人正常登录，有充值套餐查询与编辑权限；K1(ID4001)为常规套餐、上架、排序1，封面已上传有效PNG，常规限购与有效时间均不限','业务时间固定为2026年10月13日12:00；受控开发者商品为iOS商品luma.ios100、Android商品luma.android100，均为100金币档位、5.00 USD、地区ID，两个商品均无其他套餐绑定；没有并发编辑或订单，保存查询正常'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/金币|至少启用|排序|默认|留在当前|只读/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,pre,steps,result)=>({执行角色:'维护充值套餐K1的平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证A1固定其他有效套餐配置时${point}的处理结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...common,...pre],操作步骤:steps,预期结果:[result]},入口证据:proof});
 const only=platform=>[`本条K1只启用${platform}平台并已选择对应商品，该平台充值金币100、赠送金币10；另一平台关闭且不参与销售，当前在K1编辑表单`];
 if(r.条款==='充值金币为正整数，赠送金币为非负整数')return ['iOS','Android'].flatMap(platform=>[['充值金币',[0,-1,0.5,'空',1],100],['赠送金币',[-1,0.5,'空',0,1],10]].flatMap(([field,values,old])=>values.map(value=>{const valid=typeof value==='number'&&Number.isInteger(value)&&(field==='充值金币'?value>0:value>=0);return make(`${platform}${field}${value}保存值`,only(platform),[`清空${platform}${field}输入框`,...(value==='空'?[]:[`输入${platform}${field}：${value}`]),'点击保存按钮','刷新K1详情',`查看${platform}${field}`],`${platform}${field}为${valid?value:old}金币`);}))) ;
 if(r.字段==='排序'&&r.条款==='整数')return [0,-1,0.5].map(value=>make(`套餐排序${value}保存值`,only('iOS'),['清空排序输入框',`输入排序：${value}`,'点击保存按钮','刷新K1详情','查看排序'],`K1排序为${Number.isInteger(value)?value:1}`));
 if(r.字段==='套餐 ID'&&r.条款==='保存后由系统生成，只读')return [make('既有套餐ID在编辑中只读',only('iOS'),['查看K1编辑表单的套餐ID输入状态'],'套餐ID4001为只读')];
 if(r.字段==='更新时间'&&r.条款==='系统记录，只读')return [make('套餐更新时间不可手动输入',only('iOS'),['查看K1编辑表单的更新时间'],'更新时间为只读')];
 if(r.条款==='切换为活动套餐 -> 限购默认为 1 次，有效时间默认为从当前时间起一个月')return [make('活动套餐切换默认限购一次',only('iOS'),['选择套餐类型活动','查看单用户限购次数'],'单用户限购次数为1次'),make('活动套餐切换默认一个自然月',only('iOS'),['选择套餐类型活动','查看活动开始及结束时间'],'活动有效时间为2026年10月13日12:00至2026年11月13日12:00')];
 if(r.条款==='保存成功后留在当前页')return [make('有效套餐保存留在本详情',only('iOS'),['点击保存按钮','查看当前页面'],'当前仍为套餐K1的详情页')];
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-package-number-fields.mjs`)}));
