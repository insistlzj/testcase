import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-decoration-card-navigation.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 // 商城期限字段已通过repair-decoration-market-field-scope.mjs独立复核，禁止恢复旧的已拥有观察路径。
 if(r.规则标识!=='BR-F27C7267AC0233')return [];
 const proof=currentPageEvidence(['my-decoration.html']);
 const base=['普通非运营用户U1(ID1001)本人正常登录，当前中文，业务日期2026年10月14日；装扮查询和佩戴服务正常，无并发购买、过期、注销或佩戴变化','U1已获得D1头像框甲、D2聊天气泡乙、D3勋章丙；资源合法且可读取，三项均限时可佩戴日期2026年10月12日至11月11日，当前有效，按各自类型在已拥有列表展示；本条不购买新商品'];
 const out=[];
 for(const [type,id] of [['头像框','D1'],['聊天气泡','D2'],['勋章','D3']]){
  const steps=['进入本人我的装扮页','点击'+type+'分类'];
  const add=(point,pre,actions,result)=>({执行角色:'普通用户U1本人',目标端:'用户App',页面:['my-decoration.html'],入口:page.file,验证子项:point,场景:'验证本人已拥有装扮卡片的操作和期限字段',用例类型:'功能需求',入口证据:proof,用例契约:{前置条件:[...base,...pre],操作步骤:[...steps,...actions],预期结果:[result]}});
  if(r.规则标识==='BR-F27C7267AC0233')for(const action of ['佩戴','卸下'])out.push(add(type+'卡片'+action+'保持当前页面',[action==='佩戴'?'当前U1三类装扮均未佩戴，'+id+'为未佩戴状态':'当前U1仅佩戴'+id+'，该卡片显示已佩戴；其他装扮均未佩戴'],['点击'+id+'已拥有卡片，执行'+action+'操作','查看当前页面'],'当前仍为本人我的装扮页'));
  else {out.push(add(type+'限时期限定值不显示字段名',['当前'+id+'未佩戴，显示有效可佩戴日期范围；本条核对是否出现期限字段名称，不验证字体、颜色、间距或排版美观'],['查看'+id+'卡片的期限值和字段名称'],id+'期限值旁不显示期限字段名'));
   out.push(add(type+'已拥有限时装扮日期范围',['当前'+id+'未佩戴，期限按当前已保存的起止日期显示'],['查看'+id+'卡片的可佩戴期限值'],id+'可佩戴期限值为12/10/2026-11/11/2026'));
  }
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
