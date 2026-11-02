import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-settings.html')return [];
 const out=[],base=['公会长C1(用户ID1001)本人正常登录公会端，当前管理G1(公会ID2001)，同时有可管理G2(公会ID2002)；G1名称为公会甲，C1名称为公会长甲，G1旗下H1昵称为主播甲，本条期间资料和管理公会不被其他操作修改'],add=(point,steps,result,extra={},pre=[])=>out.push({执行角色:'公会长本人',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证公会长本人设置${point}的结果`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 if(r.条款==='当前登录公会长资料'){
  add('账号设置名称采用公会长本人',['进入账号设置页','查看公会长名称'],'公会长名称为公会长甲');
  add('账号设置头像不采用公会标识',['进入账号设置页','查看公会长头像'],'公会长头像为C1已保存的头像甲',{},['C1已保存头像甲，G1公会标识为另一张图乙，两张图内容不同且都可加载']);
 }
 if(r.条款==='当前管理公会的 ID，不是公会长用户 ID')add('账号设置ID采用当前管理公会',['进入账号设置页','查看公会ID'],'公会ID为2001');
 if(r.条款==='中文、English、Bahasa Indonesia、Bahasa Melayu')for(const lang of ['中文','English','Bahasa Indonesia','Bahasa Melayu'])add(`公会语言选项包含${lang}`,['进入账号设置页','点击语言按钮',`查看${lang}选项`],`语言选择提供${lang}选项`);
 if(['进入修改密码页','修改密码 -> 独立页面'].includes(r.条款)){
  const key='guild-password.html';add('公会账号设置打开修改密码',['进入账号设置页','点击修改密码入口','查看当前页面'],`当前页面为${index.页面[key].name}`,{页面:[key],入口:index.页面[key].file,入口证据:extraction.规则.filter(x=>x.页面[0]===key).slice(0,1).flatMap(x=>x.来源)});
 }
 if(r.条款==='语言设置作用于当前登录账号的公会端，不修改公会或主播资料'){
  const change=['进入账号设置页','点击语言按钮','选择English'];
  add('公会语言切换保留公会名称',[...change,'返回公会首页','查看当前公会名称'],'当前公会名称仍为公会甲',{},['C1公会端当前语言为Bahasa Indonesia']);
  add('公会语言切换保留公会ID',[...change,'返回公会首页','查看当前公会ID'],'当前公会ID仍为2001',{},['C1公会端当前语言为Bahasa Indonesia']);
  const key='guild-host-detail.html';add('公会语言切换保留主播昵称',[...change,'返回公会首页','进入主播管理','打开G1旗下H1主播详情','查看主播昵称'],'H1主播昵称仍为主播甲',{页面:[key],入口:index.页面[key].file,入口证据:extraction.规则.filter(x=>x.页面[0]===key).slice(0,1).flatMap(x=>x.来源)},['C1公会端当前语言为Bahasa Indonesia']);
 }
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-settings-identity-and-language.mjs`)}));
