import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 const out=[];
 if(r.页面[0]==='admin-recharge-package.html'){
  const pre=['执行角色为平台管理员A1本人，正常登录且具有充值套餐查询权限','当前唯一目标套餐K1(ID4001)为常规上架套餐，排序7；封面为已保存有效图片Cover1.jpg；更新时间为2026年10月13日12:00','K1启用双平台，商品档位一致，销售价格5.00 USD、地区US；iOS充值100加赠10，Android充值120加赠20；无其他管理员修改，查询正常'];
  const make=(point,field,result)=>({执行角色:'查询充值套餐的平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证后台套餐列表K1的${field}采用当前保存数据`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['进入充值套餐列表','输入套餐ID：4001','点击查询按钮',`查看K1行的${field}`],预期结果:[result]}});
  if(r.条款==='列表展示套餐 ID、封面、类型、商店销售价格、上下架、排序和更新时间')for(const [f,result]of [['套餐ID','K1行套餐ID为4001'],['封面','K1行封面为已保存Cover1.jpg图片内容'],['类型','K1行类型为常规'],['商店销售价格','K1行商店销售价格为5.00 USD'],['上下架','K1行上下架状态为上架'],['排序','K1行排序为7'],['更新时间','K1行更新时间为2026年10月13日12:00']])out.push(make(`套餐列表当前${f}`,f,result));
  if(r.条款==='列表只展示两个平台的到账金币合计')for(const [p,total]of [['iOS',110],['Android',140]])out.push(make(`套餐列表${p}合计包含赠送`,`${p}到账金币合计`,`K1行${p}到账金币合计为${total}金币`));
 }
 if(r.页面[0]==='admin-recharge-package-detail.html'){
  const common=['执行角色为平台管理员A1本人，具有充值套餐编辑权限，当前在K1(ID4001)编辑表单','K1常规套餐，封面有效、上架、排序1、限购和有效时间不限；当前受控开发者商品iOS luma.ios100与Android luma.android100均可选、未被其他套餐绑定，档位一致、价格5.00 USD、币种USD、地区US一致','两平台充值金币100、赠送金币10，没有并发绑定或编辑，保存及查询正常'];
  const make=(point,pre,steps,result)=>({执行角色:'编辑充值套餐的平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证K1有效平台商品配置${point}`,用例类型:'逻辑校验',用例契约:{前置条件:[...common,...pre],操作步骤:steps,预期结果:[result]},入口证据:extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/启用|商品 ID|不同|金币/.test(x.条款)).flatMap(x=>x.来源)});
  if(r.条款==='至少启用一个平台')out.push(make('套餐双平台有效配置可保存',['K1原仅启用iOS，Android关闭'],['勾选Android启用开关','选择Android商品luma.android100','输入Android充值金币：100','输入Android赠送金币：10','点击保存按钮','刷新K1详情','查看已启用平台'],'K1已启用平台集合包含iOS和Android'));
  if(r.条款==='同一个平台商品 ID 只能绑定一个套餐')for(const p of ['iOS','Android'])out.push(make(`${p}未绑定商品可保存到K1`,[`K1仅启用${p}，当前商品未被其他套餐占用，初始已选择对应商品并填入100充值金币及10赠送金币`],['点击保存按钮','刷新K1详情',`查看${p}商品ID`],`K1的${p}商品ID为${p==='iOS'?'luma.ios100':'luma.android100'}`));
  if(r.条款==='两端商品 ID 可以不同')out.push(make('双平台一致属性允许不同商品ID',['K1同时启用双平台，各选择上述不同ID商品并填入金币'],['点击保存按钮','刷新K1详情','查看iOS和Android所选商品ID'],'K1商品ID组合为iOS luma.ios100和Android luma.android100'));
 }
 return out;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-package-list-and-valid-bindings.mjs`)}));
