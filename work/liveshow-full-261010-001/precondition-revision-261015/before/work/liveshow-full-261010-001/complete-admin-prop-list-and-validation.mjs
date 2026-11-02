import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const key=r.页面[0];if(!['admin-prop-list.html','admin-prop-detail.html'].includes(key))return [];
 const out=[],base=['平台管理员A1(ID1001)正常登录，有道具配置和编辑权限；当前没有并发配置修改','既有道具D1(ID10001)为勋章，D2(ID10002)为气泡，D3(ID10003)为头像框，三项配置完整且均上架；D1中文名勋章甲、英文名Badge Alpha、印尼语名Lencana Alpha、马来语名Lencana Alfa，单价10金币、排序1；对应图标和素材均已保存且可正常读取','D1当前可佩戴日期2026年10月12日至11月11日，本条实际业务日期10月12日；其他名称、类型、资源、日期和状态在测试中保持合法且不改变'],proof=extraction.规则.filter(x=>x.页面[0]==='admin-prop-detail.html'&&/保存 -> 校验|正整数/.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,steps,result,extra={})=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证后台道具配置${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:base,操作步骤:steps,预期结果:[result]},...extra});
 if(key==='admin-prop-list.html'&&r.条款==='类型 Tab -> 切换列表')for(const [type,id]of [['勋章','10001'],['气泡','10002'],['头像框','10003']])add(`道具${type}Tab按类型隔离`,['进入道具配置列表',`点击${type}类型Tab`,'查看当前道具列表'],`当前列表只包含道具ID${id}`);
 if(key==='admin-prop-list.html'&&r.条款==='新增或编辑 -> 详情'){
  add('新增道具打开未保存详情',['进入道具配置列表','点击新增道具按钮','查看当前页面'],'当前页面为道具详情',{页面:['admin-prop-detail.html'],入口:index.页面['admin-prop-detail.html'].file,入口证据:extraction.规则.filter(x=>x.页面[0]==='admin-prop-detail.html').slice(0,1).flatMap(x=>x.来源)});
  add('道具编辑打开选中ID详情',['进入道具配置列表','点击勋章类型Tab','点击D1编辑入口','查看道具ID'],'道具ID为10001',{页面:['admin-prop-detail.html'],入口:index.页面['admin-prop-detail.html'].file,入口证据:extraction.规则.filter(x=>x.页面[0]==='admin-prop-detail.html'&&x.条款==='新建唯一，编辑只读').flatMap(x=>x.来源)});
 }
 if(key==='admin-prop-detail.html'&&r.条款==='用户通过金币购买道具时，每件道具扣减的金币数量，必须为正整数'){
  for(const [label,value]of [['零','0'],['负数','-1'],['小数','1.5']])add(`道具单价${label}不更新原配置`,['进入D1道具详情',`输入单价${value}`,'点击保存按钮','点击返回道具配置入口','点击D1编辑入口','查看已保存单价'],'已保存单价仍为10金币',{入口证据:proof});
  add('道具单价一金币可保存',['进入D1道具详情','输入单价1','点击保存按钮','点击返回道具配置入口','点击D1编辑入口','查看已保存单价'],'已保存单价为1金币',{入口证据:proof});
 }
 if(key==='admin-prop-detail.html'&&r.条款==='新建唯一，编辑只读')add('既有道具ID字段只读',['进入D1道具详情','查看道具ID字段的可编辑状态'],'道具ID字段不可编辑');
 if(key==='admin-prop-detail.html'&&r.条款==='开始日期不能早于当天，结束日期必须晚于开始日期'){
  for(const [label,start,end]of [['开始早于当天','11/10/2026','11/11/2026'],['结束等于开始','12/10/2026','12/10/2026'],['结束早于开始','13/10/2026','12/10/2026']])add(`道具期限${label}不保存`,['进入D1道具详情','选择可佩戴开始日期'+start,'选择可佩戴结束日期'+end,'点击保存按钮','点击返回道具配置入口','点击D1编辑入口','查看已保存可佩戴期限'],'已保存可佩戴期限仍为12/10/2026至11/11/2026',{入口证据:proof});
  add('道具期限当日开始次日结束可保存',['进入D1道具详情','选择可佩戴开始日期12/10/2026','选择可佩戴结束日期13/10/2026','点击保存按钮','点击返回道具配置入口','点击D1编辑入口','查看已保存可佩戴期限'],'已保存可佩戴期限为12/10/2026至13/10/2026',{入口证据:proof});
 }
 return out;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-prop-list-and-validation.mjs`)}));
