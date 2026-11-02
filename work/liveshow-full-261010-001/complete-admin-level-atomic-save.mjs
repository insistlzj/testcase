import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-level-config.html')return [];
 const tabs=['主播等级','财富等级','粉丝等级','粉丝团等级'],proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/整组配置|错误等级|失败保留输入/.test(x.条款)).flatMap(x=>x.来源);
 const make=(tab,point,edit,observe,result,reread=false)=>({执行角色:'具有等级配置维护权限的平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:`${tab}${point}`,场景:`验证A1在${tab}修改一组门槛时${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:['A1本人正常登录并有四类等级配置维护权限；四个Tab各自已保存1至3级，门槛分别0、100、200，粉丝等级每行有有效灯牌图，其余Tab每行有有效勋章图','当前所有字段和图片没有其他修改，无并发配置更新；保存查询服务正常；本条只操作所选Tab，其他Tab保持原配置'],操作步骤:[`点击${tab}Tab`,...edit,'点击保存按钮',...(reread?['刷新等级配置页面',`点击${tab}Tab`]:[]),observe],预期结果:[result]},入口证据:proof});
 if(r.条款==='2 级及以上必填，并且必须大于上一级，否则禁止保存并定位到错误等级')return tabs.flatMap(tab=>[
  make(tab,'二级空值不覆盖原配置',['清空2级金币门槛'],'查看2级已保存金币门槛','2级已保存金币门槛仍为100',true),
  make(tab,'三级等于二级定位错误行',['输入2级金币门槛150','输入3级金币门槛150'],'查看本次错误定位','本次错误定位在3级配置行'),
  make(tab,'三级低于二级定位错误行',['输入2级金币门槛150','输入3级金币门槛149'],'查看本次错误定位','本次错误定位在3级配置行')
 ]);
 if(r.条款==='保存当前 Tab 的整组配置，全部成功或全部失败')return tabs.map(tab=>make(tab,'三级错误不部分保存合法二级',['输入2级金币门槛150','输入3级金币门槛149'],'查看2级已保存金币门槛','2级已保存金币门槛仍为100',true));
 if(r.条款==='无效数值或缺少对应图片阻止保存，失败保留输入，成功后留在当前 Tab')return tabs.map(tab=>make(tab,'整组保存失败保留错误输入',['输入2级金币门槛150','输入3级金币门槛149'],'查看3级当前输入内容','3级当前输入内容仍为149'));
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-level-atomic-save.mjs`)}));
