import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='管理后台'||r.规则标识!=='BR-E6D676002F1A2E')return [];
 return ['主播等级','财富等级','粉丝等级','粉丝团等级'].flatMap(tab=>['错误等级提示','新增配置不保存'].map(field=>({执行角色:'具有等级配置权限的平台管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(r.页面),验证子项:`${tab}三级缺图${field}`,场景:'验证当前等级组缺少三级图片时定位并阻止保存',用例类型:'异常用例',用例契约:{前置条件:[`A1本人已登录并有等级配置权限；${tab}当前仅保存1级门槛0及2级门槛100，两级对应JPG图片有效；其他Tab配置完整且不修改`,`当前查看${tab}，准备有效截图甲.jpg；本次保存与读取服务正常，无并发配置更新；本条新增3级时不选择图片，条件门槛填200，排除非法数值因素`],操作步骤:[`进入${tab}Tab`,'点击新增等级按钮','输入新增3级金币门槛200','点击保存按钮',...(field==='错误等级提示'?['查看缺少图片的错误定位等级']:['刷新等级配置页',`进入${tab}Tab`,'查看已保存等级编号集合'])],预期结果:[field==='错误等级提示'?'缺少图片提示定位到3级':'已保存等级编号集合仍仅为1及2']}})));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-level-image-missing-grade.mjs`)));
