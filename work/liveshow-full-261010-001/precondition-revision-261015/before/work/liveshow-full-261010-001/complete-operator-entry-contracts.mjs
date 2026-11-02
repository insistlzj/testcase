import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page,extraction,index){
 if(!rule.条款.startsWith('|\\-\\-|❌<br>进入一级页'))return[];
 const physical=index.页面['profile.html'];if(!physical)return[];
 const controls=['充值','我的装扮','粉丝团','邀请奖励','开始直播','主播中心','公会中心'];
 return controls.map(control=>({执行角色:'运营账号',目标端:'用户App',入口:physical.file,页面:['profile.html'],入口证据:extraction.规则.filter(r=>r.页面[0]==='profile.html'&&r.字段===control).flatMap(r=>r.来源),用例契约:{前置条件:['执行角色为公会创建且启用的运营账号O1，当前已登录用户App并在自己的“我的”页面，界面语言为中文'],操作步骤:[`点击${control}入口`,'查看操作结果提示'],预期结果:['提示“运营账号无法操作”']},验证子项:`运营账号${control}入口拦截`,场景:`验证系统概要禁止运营账号通过我的页执行${control}`,用例类型:'逻辑校验'}));
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-operator-entry-contracts.mjs`)}));
