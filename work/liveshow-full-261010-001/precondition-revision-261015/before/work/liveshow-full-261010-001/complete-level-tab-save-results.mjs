import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const out=[],k=r.页面[0],t=r.条款;if(k!=='admin-level-config.html')return out;
 const tabs=['主播等级','财富等级','粉丝等级','粉丝团等级'];
 const add=(point,pre,steps,result)=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,用例契约:{前置条件:['平台管理员A1已登录，具有等级配置编辑权限；没有其他管理员修改等级配置',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证等级配置在${point}场景下的保存结果`,用例类型:'业务流程'});
 for(const [i,tab]of tabs.entries()){
  const other=tabs[(i+1)%4],pre=[`${tab}当前只有1级、2级，1级门槛0、2级门槛100，两个等级均已有有效${tab==='粉丝等级'?'灯牌':'勋章'}图片；本次保存服务成功`];
  if(t==='无效数值或缺少对应图片阻止保存，失败保留输入，成功后留在当前 Tab')add(`${tab}有效保存停留本Tab`,pre,['进入等级配置页',`点击${tab}Tab`,'输入2级门槛150','点击保存按钮','查看当前选中Tab'],`当前选中Tab仍为${tab}`);
  if(t==='四类等级独立配置、独立计算')add(`${tab}保存不修改${other}门槛`,[...pre,`${other}当前2级门槛200，其他Tab未修改且没有未保存输入`],['进入等级配置页',`点击${tab}Tab`,'输入2级门槛150','点击保存按钮',`点击${other}Tab`,'查看2级门槛'],`${other}2级门槛仍为200金币`);
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-level-tab-save-results.mjs`)}));
