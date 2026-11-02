import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-decoration-purchase-fields.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(!['BR-8DF5EA8029190F','BR-DDBB74C7E97D93'].includes(r.规则标识))return [];
 const proof=currentPageEvidence(['my-decoration.html','admin-prop-detail.html']);
 const base=['普通非运营用户U1(ID1001)本人正常登录，当前界面中文，业务日期2026年10月14日；商品和真实金币余额查询服务正常，无并发购买、发放、上下架、期限或价格变化','当前P1头像框甲、P2聊天气泡乙、P3勋章丙是普通允许购买且已上架的商品，不是身份、等级或活动专属勋章；三项当前可佩戴日期均为2026年10月12日至11月11日，U1全部尚未获得','外部准备：具有道具配置权限的平台管理员已成功保存三项四语名称和可识别的合法资源，P1资源标识为头像框甲、P2为气泡乙、P3为勋章丙，资源均可读取；P1、P2、P3当前金币价格分别100、200、300。资源标识用于识别所选道具，不比较颜色、字体、间距或美观度'];
 const out=[];
 for(const [type,id,name,price] of [['头像框','P1','头像框甲',100],['聊天气泡','P2','聊天气泡乙',200],['勋章','P3','勋章丙',300]]){
  const steps=['进入本人我的装扮页','点击装扮商城分类','点击'+type+'商品分类','点击'+id+'未获得商品卡片'];
  const add=(point,balance,view,result)=>({执行角色:'普通用户U1本人',目标端:'用户App',页面:['my-decoration.html'],入口:page.file,验证子项:point,场景:'验证所选'+type+'商品按当前余额显示购买弹窗字段',用例类型:'功能需求',入口证据:proof,用例契约:{前置条件:[...base,'当前U1真实金币余额为'+balance+'；弹窗内容按当前真实余额与所选商品价格判断，不采用原型点击次数交替演示作为业务条件'],操作步骤:[...steps,'查看购买弹窗中的'+view],预期结果:[result]}});
  if(r.规则标识==='BR-8DF5EA8029190F')for(const [label,view,result] of [['装扮预览','装扮预览','弹窗包含'+id+name+'的装扮预览'],['名称','商品名称','商品名称为'+name],['可佩戴期限','可佩戴期限值','可佩戴期限值为12/10/2026-11/11/2026'],['金币价格','金币价格','金币价格为'+price+'金币'],['取消按钮','取消按钮','弹窗包含取消按钮'],['购买按钮','购买按钮','弹窗包含购买按钮']])out.push(add(type+'足额购买弹窗'+label,1000,view,result));
  else for(const [label,view,result] of [['余额值','金币不足提示中的当前余额','提示中的当前真实金币余额为'+(price-1)+'金币'],['取消按钮','取消按钮','弹窗包含取消按钮'],['去充值按钮','去充值按钮','弹窗包含去充值按钮']])out.push(add(type+'不足额购买弹窗'+label,price-1,view,result));
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
