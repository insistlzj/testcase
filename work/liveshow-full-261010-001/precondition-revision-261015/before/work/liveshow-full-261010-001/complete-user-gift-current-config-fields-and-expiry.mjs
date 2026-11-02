import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='views/live-room/gift.html')return [];
 const base=['普通观众U1本人正常登录用户App，界面语言为中文，已进入主播H1有效普通房场次S1，可正常赠礼；没有封禁、拉黑、踢出或赠礼限制，真实金币余额500，无并发收支或配置修改',
 '平台当前在本条礼物面板仅配置一个可赠普通礼物G1：中文名称测试鲜花甲、English名称GiftAlpha、印尼名称HadiahAlpha、马来名称HadiahMsAlpha；单价10金币，图标为实际测试文件work/liveshow-full-261010-001/user/test-fixtures/G1.png；G1已上架且有效，赠送数量包含1；配置已同步到本端，图片可加载'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='views/live-room/gift.html'&&(x.字段==='礼物'||/礼物须处于上架|下架后不可继续赠送/.test(x.条款))).flatMap(x=>x.来源);
 const make=(point,pre,steps,result)=>({执行角色:'查看礼物配置的普通观众U1本人',目标端:'用户App',页面:['live-room.html'],入口:index.页面['live-room.html'].file,验证子项:point,场景:`验证直播礼物面板的${point}`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:['点击打开礼物面板入口',...steps],预期结果:[result]},入口证据:proof});
 if(r.字段==='礼物'&&r.条款==='展示名称、图标、单价和可用状态，均由平台配置')return [make('礼物名称采用当前中文配置',[],['查看唯一普通礼物卡片的礼物名称'],'礼物名称为测试鲜花甲'),make('礼物图标采用当前平台文件',[],['查看唯一普通礼物卡片的图标'],'礼物图标为G1.png的图片内容'),make('礼物单价采用当前平台价格',[],['查看唯一普通礼物卡片的单价'],'礼物单价为10金币'),make('有效礼物显示可赠送状态',[],['点击唯一普通礼物G1卡片','选择赠送数量1','查看赠送按钮的可用状态'],'赠送按钮允许点击')];
 if(r.条款==='礼物须处于上架且未过期状态')return [make('过期定制礼物没有可执行赠送入口',['平台另有曾上架的定制礼物G2，中文名称过期定制乙，价格20金币，生效时间2026年10月12日10:00:00、结束时间2026年10月13日10:00:00；本条业务时点2026年10月13日11:00:00，G2已过期，未下架且配置已同步'],['查看过期定制礼物G2是否具有可执行的赠送入口'],'G2没有可执行的赠送入口'),make('有效礼物显示可赠送状态',[],['点击唯一普通礼物G1卡片','选择赠送数量1','查看赠送按钮的可用状态'],'赠送按钮允许点击'),make('下架未过期礼物没有可执行赠送入口',['平台另有未过期普通礼物G3，中文名称下架鲜花丙，价格20金币；G3曾经上架，当前已下架且配置已同步，其他有效条件与G1相同'],['查看已下架普通礼物G3是否具有可执行的赠送入口'],'G3没有可执行的赠送入口')];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-gift-current-config-fields-and-expiry.mjs`)}));
