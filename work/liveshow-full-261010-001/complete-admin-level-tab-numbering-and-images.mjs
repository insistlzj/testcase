import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const tabs=['主播等级','财富等级','粉丝等级','粉丝团等级'];
function author(r,page,extraction,index){
 if(r.页面[0]!=='admin-level-config.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='admin-level-config.html'&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const base=['具有运营配置权限的平台管理员A1本人已登录；四类等级Tab各自均已保存1、2、3级，门槛依次为0、100、200；全部原图片均为本轮有效素材截图甲.jpg；粉丝等级图片作为灯牌，其他类型作为勋章；服务正常，没有并发配置变更',
 '截图甲.jpg与截图乙.jpg为两张内容可区分的有效JPG测试素材，截图乙尚未用于原配置；本条只验证图片资源与对应等级的绑定，不评价图案美观或排版'];
 const make=(point,steps,result)=>({执行角色:'有运营配置权限的平台管理员A1本人',目标端:'管理后台',页面:['admin-level-config.html'],入口:index.页面['admin-level-config.html'].file,验证子项:point,场景:'验证四类等级配置的固定编号、草稿保留和资源归属',用例类型:'功能需求',入口证据:proof,用例契约:{前置条件:base,操作步骤:steps,预期结果:[result]}});
 const open=tab=>['进入等级配置页',`点击${tab}Tab`];
 if(['等级编号由系统生成，不提供手动修改','等级为从 1 开始连续递增的固定数字，不可编辑'].includes(r.条款))return tabs.map(tab=>make(`${tab}已有等级编号不可编辑`,[...open(tab),'查看1至3级的等级编号可编辑状态'],'1至3级等级编号均不可编辑'));
 if(r.条款==='1 级金币数值固定为 0 且不可修改')return tabs.flatMap(tab=>[make(`${tab}一级金币门槛为零`,[...open(tab),'查看1级金币门槛'],'1级金币门槛为0'),make(`${tab}一级金币门槛不可修改`,[...open(tab),'查看1级金币门槛的可编辑状态'],'1级金币门槛不可修改')]);
 if(r.条款==='每次新增等级，当前 Tab 的等级编号自动加 1，金币数值留空待填写')return tabs.flatMap(tab=>[make(`${tab}新增第四级自动编号`,[...open(tab),'点击新增等级按钮','查看新增配置行等级编号'],'新增配置行等级编号为4'),make(`${tab}新增第四级金币留空`,[...open(tab),'点击新增等级按钮','查看新增4级金币门槛输入框'],'新增4级金币门槛输入框为空')]);
 if(r.条款==='四个 Tab 各自独立编号')return tabs.flatMap(tab=>tabs.filter(other=>other!==tab).map(other=>make(`${tab}新增不增加${other}行数`,[...open(tab),'点击新增等级按钮',`点击${other}Tab`,'查看当前等级配置行数'],`${other}配置行数仍为3`)));
 if(r.条款==='切换 Tab 保留各自未保存的输入和图片')return tabs.flatMap(tab=>{
 const other=tabs.find(t=>t!==tab),steps=[...open(tab),'清空2级金币门槛输入框','输入2级金币门槛150','点击2级更换图片按钮','选择有效JPG文件截图乙.jpg',`点击${other}Tab`,`点击${tab}Tab`];
 return [make(`${tab}切换返回保留未保存门槛`,[...steps,'查看2级金币门槛输入框'],'2级当前输入金币门槛为150'),make(`${tab}切换返回保留未保存图片`,[...steps,'查看2级图片预览'],'2级图片预览为截图乙.jpg')];
 });
 if(r.条款==='每个等级单独上传或更换图片')return tabs.map(tab=>make(`${tab}更换二级图片预览采用新资源`,[...open(tab),'点击2级更换图片按钮','选择有效JPG文件截图乙.jpg','查看2级图片预览'],'2级图片预览为截图乙.jpg'));
 if(r.条款==='上传及更换仅影响对应 Tab 的对应等级')return tabs.flatMap(tab=>{
 const change=[...open(tab),'点击2级更换图片按钮','选择有效JPG文件截图乙.jpg'];
 return [make(`${tab}更换二级不修改三级图片`,[...change,'查看3级图片预览'],'3级图片预览仍为截图甲.jpg'),...tabs.filter(other=>other!==tab).map(other=>make(`${tab}更换二级不修改${other}图片`,[...change,`点击${other}Tab`,'查看2级图片预览'],`${other}2级图片预览仍为截图甲.jpg`))];
 });
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-level-tab-numbering-and-images.mjs`)}));
