import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const key=r.页面[0];if(!['admin-prop-list.html','admin-prop-detail.html'].includes(key))return [];
 const out=[],base=['平台管理员A1(ID1001，名称管理员甲)正常登录，有道具查询、新增和编辑权限；当前业务日期2026年10月12日，没有其他人并发修改道具'],add=(point,pre,steps,result,extra={})=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证后台道具${point}的结果`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 if(key==='admin-prop-detail.html'&&r.条款==='默认当天至当天后第 30 天'){
  add('新建道具默认开始采用当天',[],['进入道具配置列表','点击新增道具按钮','查看可佩戴开始日期'],'可佩戴开始日期为12/10/2026');
  add('新建道具默认结束为三十天后',[],['进入道具配置列表','点击新增道具按钮','查看可佩戴结束日期'],'可佩戴结束日期为11/11/2026');
 }
 if(key==='admin-prop-detail.html'&&r.条款==='只能选择 APP 已支持的固定类型'){
  const proof=extraction.规则.filter(x=>x.页面[0]==='admin-prop-list.html'&&x.条款==='仅使用 APP 已支持的勋章、气泡、头像框，不支持新增').flatMap(x=>x.来源);
  add('道具类型仅提供三种固定类型',[],['进入道具配置列表','点击新增道具按钮','点击道具类型选择器','查看可选道具类型'],'可选道具类型仅为勋章、气泡、头像框',{入口证据:proof});
 }
 if(key==='admin-prop-list.html'&&r.条款==='排序权重越大越靠前')add('道具同类型按权重降序',['当前仅有同为勋章的D1(ID10001，权重1)、D2(ID10002，权重3)、D3(ID10003，权重2)；三条配置有效并可查询，ID与权重排序不同'],['进入道具配置列表','点击勋章类型Tab','查看道具列表顺序'],'道具列表从上到下为D2、D3、D1');
 const valid=['D1(ID10001)为既有勋章；四语名称全部有效，单价10金币，排序1，状态上架，可佩戴期限12/10/2026至11/11/2026，图标与素材均合法并已保存，其他字段保持不变；本次保存服务可用'];
 if(key==='admin-prop-detail.html'&&r.条款==='整数，数值越大越靠前'){
  const proof=extraction.规则.filter(x=>x.页面[0]===key&&x.条款.startsWith('保存 -> 校验')).flatMap(x=>x.来源);
  add('道具排序小数不更新原配置',valid,['进入D1道具详情','输入排序权重1.5','点击保存按钮','点击返回道具配置入口','点击D1编辑入口','查看已保存排序权重'],'已保存排序权重仍为1',{入口证据:proof});
  for(const n of [0,-1])add(`道具排序整数${n}可保存`,valid,['进入D1道具详情',`输入排序权重${n}`,'点击保存按钮','点击返回道具配置入口','点击D1编辑入口','查看已保存排序权重'],`已保存排序权重为${n}`,{入口证据:proof});
 }
 if(key==='admin-prop-detail.html'&&r.条款==='保存变更说明、操作人和时间'){
  const pre=[...valid,'本条保存时测试时钟固定为2026年10月12日10时00分，未推进；其他管理员A2没有操作D1'],steps=['进入D1道具详情','输入单价20','点击保存按钮','点击操作记录入口'];
  add('道具操作记录采用实际操作人',pre,[...steps,'查看本次新增记录的操作人'],'本次新增记录的操作人为A1管理员甲');
  add('道具操作记录采用本次保存时间',pre,[...steps,'查看本次新增记录的操作时间'],'本次新增记录的操作时间为2026年10月12日10时00分');
  add('道具操作记录说明本次单价变更',pre,[...steps,'查看本次新增记录的变更说明'],'本次新增记录的变更说明反映D1单价修改');
 }
 return out;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-prop-defaults-sorting-and-records.mjs`)}));
