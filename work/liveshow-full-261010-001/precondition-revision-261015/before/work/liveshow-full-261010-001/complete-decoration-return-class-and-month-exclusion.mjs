import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(['my-decoration.html','views/my-decoration/purchase-confirm.html'].includes(r.页面[0])&&r.条款==='继续购买关闭弹窗并停留商城，去佩戴返回“我的装扮-已拥有”并自动切换至对应装扮分类'){
  const make=(point,type,steps,result)=>({执行角色:'普通用户',目标端:'用户App',页面:['my-decoration.html'],入口:index.页面['my-decoration.html'].file,验证子项:point,场景:`验证装扮购买后的${point}`,用例类型:'业务流程',用例契约:{前置条件:['普通用户U1已登录，账号正常且不是运营账号；当前查看本人装扮商城',`商品P1为上架且允许金币购买的${type}，U1尚未获得，价格100金币，可佩戴期限为永久；没有其他消费、获得或并发配置修改`,'U1当前真实金币余额100，本次购买服务成功'],操作步骤:['点击P1购买入口','点击购买弹窗的购买按钮',...steps],预期结果:[result]},入口证据:extraction.规则.filter(x=>x.页面[0]==='my-decoration.html'&&['页面分类','已拥有分类','商城商品'].includes(x.字段)).flatMap(x=>x.来源)});
  return [make('购买后继续购买关闭成功弹窗','头像框',['点击继续购买按钮','查看购买结果弹窗'],'购买结果弹窗已关闭'),make('购买后继续购买停留商城','头像框',['点击继续购买按钮','查看当前装扮页面'],'当前仍位于装扮商城'),make('购买后去佩戴进入已拥有','头像框',['点击去佩戴按钮','查看当前装扮列表'],'当前显示本人已拥有装扮列表'),...['头像框','聊天气泡','勋章'].map(type=>make(type==='头像框'?'购买后去佩戴自动选中对应分类':`购买后去佩戴自动选中${type}分类`,type,['点击去佩戴按钮','查看当前分类Tab'],`当前选中${type}分类Tab`))];
 }
 if(r.页面[0]==='views/live-data/month.html'&&r.字段==='收益'&&r.条款==='虚拟金币、失败或撤销消费不计入')return [{执行角色:'主播',目标端:'用户App',页面:['live-data.html'],入口:index.页面['live-data.html'].file,验证子项:'收益排除虚拟失败撤销',场景:'验证主播月收益不纳入虚拟金币或失败及撤销消费',用例类型:'逻辑校验',用例契约:{前置条件:['执行角色为主播H1，当前归属公会G1；当前账号可查看自己的主播数据','H1当前在G1最近一段有效关系从2026年9月1日开始，以下九月数据全部产生于此段关系期间，未特别说明时没有其他数据','九月H1只有成功普通礼物收益100金币；另有运营账号送500虚拟金币、普通用户失败消费200金币和已撤销消费300金币'],操作步骤:['进入主播数据页面','选择月数据','选择2026年9月','点击确定按钮','查看收益'],预期结果:['收益为100金币']},入口证据:extraction.规则.filter(x=>x.页面[0]==='live-data.html'&&x.字段==='收益').flatMap(x=>x.来源)}];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-decoration-return-class-and-month-exclusion.mjs`)}));
