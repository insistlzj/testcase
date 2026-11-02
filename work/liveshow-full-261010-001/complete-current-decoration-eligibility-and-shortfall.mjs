import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-decoration-eligibility-and-shortfall.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const ids=['BR-0B1A88094FAC36','BR-72D715AB2CAE89','BR-DDBB74C7E97D93','BR-909CE9B268A4E9','BR-64EC63CFE101CE'];
 if(!ids.includes(r.规则标识))return [];
 const proof=currentPageEvidence(['my-decoration.html','recharge.html','admin-prop-detail.html']);
 const base=['普通非运营用户U1(ID1001)本人正常登录，当前中文，当前2026年10月14日；道具资源及余额查询服务正常，没有并发购买、余额变动或配置变更'];
 const make=(point,extra,steps,result)=>({执行角色:'普通用户U1本人',目标端:'用户App',页面:r.规则标识==='BR-909CE9B268A4E9'?['recharge.html']:['my-decoration.html'],入口:r.规则标识==='BR-909CE9B268A4E9'?'liveshow-proto/prototype/pages/user/wallet/recharge.html':page.file,验证子项:point,场景:'验证装扮商城购买资格及金币不足时的功能结果',用例类型:'功能需求',入口证据:proof,用例契约:{前置条件:[...base,...extra],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-64EC63CFE101CE')return [make('勋章数量仅在分类标签显示',['U1已持有并佩戴M1、M2、M3三个有效勋章，未佩戴其他勋章'],['进入本人我的装扮页','点击已拥有分类','点击勋章分类','查看勋章列表下方的数量信息'],'勋章列表下方不重复显示佩戴数量')];
 const out=[];
 for(const [type,id,price] of [['头像框','P1',100],['聊天气泡','P2',200],['勋章','P3',300]]){
  const steps=['进入本人我的装扮页','点击装扮商城分类','点击'+type+'商品分类'];
  if(['BR-0B1A88094FAC36','BR-72D715AB2CAE89'].includes(r.规则标识)){
   const conditions=[['允许购买','已上架'],['不允许购买','已上架'],['允许购买','已下架'],['不允许购买','已下架']];
   for(const [allow,status] of conditions){const visible=allow==='允许购买'&&status==='已上架';out.push(make(type+allow+status+'资格判定',['外部准备：具有道具配置权限的平台管理员已成功保存商品'+id+'，当前为普通商品，四语名称及'+type+'资源合法，价格'+price+'金币；其购买设置为'+allow+'，上架状态为'+status+'；U1未获得'+id+'，当前所选分类没有其他商品'],[...steps,'查看'+id+'在当前商城商品列表中的展示状态'],visible?'当前商城商品列表包含'+id:'当前商城商品列表不包含'+id));}
   continue;
  }
  const data=['当前'+id+'为允许购买且已上架的普通'+type+'，四语名称和资源合法，价格'+price+'金币，U1尚未获得；U1当前真实金币余额为'+(price-1)+'，当前可佩戴期限2026年10月12日至11月11日'];
  const open=[...steps,'点击'+id+'未获得商品卡片'];
  if(r.规则标识==='BR-909CE9B268A4E9'){out.push(make(type+'金币不足去充值进入充值页',data,[...open,'点击金币不足弹窗的去充值按钮','查看当前页面'],'当前页面为本人充值页'));continue;}
  for(const [point,view,result] of [['提示内容','余额提示','提示包含“金币余额”和“不足，请先充值”'],['装扮预览隐藏','装扮预览区域','金币不足弹窗不显示装扮预览'],['商品价格隐藏','商品价格内容','金币不足弹窗不显示商品价格'],['独立不足标题隐藏','独立标题内容','金币不足弹窗不显示“金币不足”独立标题']])out.push(make(type+'金币不足'+point,data,[...open,'查看金币不足弹窗的'+view],result));
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
