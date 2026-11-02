import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const item=(point,pre,steps,result)=>({执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证本人在${page.name}执行切换后的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.页面[0]==='search.html'&&r.条款==='提交关键词或点击历史词 -> 写入最近使用记录并进入搜索结果页')return [item('点击历史词更新最近顺序',['普通用户U1本人正常登录，当前设备搜索历史从新到旧为甲、乙、丙；各只有一条，当前在搜索页，无其他搜索或历史变更'],['点击历史词乙','点击返回搜索按钮','查看当前全部搜索历史'],'搜索历史从新到旧为乙、甲、丙')];
 if(r.页面[0]==='invite-friends.html'&&r.条款==='切换奖励/邀请记录 -> 展示统计或记录列表')return [item('邀请奖励切到记录显示本人好友',['普通用户U1本人正常登录，当前已成功邀请好友甲、乙、丙三人，当前所有本人邀请记录只有一页；无其他邀请、并发变更或账号切换','当前在本人邀请好友页的奖励统计区域，尚未切到邀请记录'],['点击邀请记录按钮','查看当前邀请记录中的好友昵称'],'当前邀请记录包含好友甲、好友乙、好友丙')];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-history-and-invite-tab-results.mjs`)}));
