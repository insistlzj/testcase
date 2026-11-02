import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='views/live-room/fan-club-not-joined.html'||r.条款!=='普通用户须满足全部加入条件，且与主播不存在拉黑关系')return [];
 const base=['普通用户U1本人正常登录，当前在H1普通房S1且未加入H1粉丝团F1；F1当前480个有效成员，双方未拉黑，无本场踢出或其他准入限制','H1已成功保存下述F1当前加入条件并完成同步；U1仅从当前房间的F1入口申请，加入服务与网络正常，无并发团籍或配置变更'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='fan-club-settings.html'&&/开启后|全部历史贡献|最小值|保存成功/.test(x.条款)||x.页面[0]==='views/live-room/fan-club-not-joined.html'&&/全部历史贡献|未满足进群条件|已加入视图/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,pre,result)=>({执行角色:'按当前配置申请入团的普通用户U1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证U1在F1当前已保存配置下申请加入时的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:['点击H1直播间粉丝团入口','点击加入粉丝团入口','查看本次F1团籍状态'],预期结果:[result]},入口证据:proof});
 return [make('无需关注且贡献零时允许入团',['F1需要关注关闭，累计贡献门槛0；U1未关注H1且给H1累计成功送礼贡献0金币'],'U1获得F1有效团籍'),
 make('需要关注时非关注账号不能入团',['F1需要关注开启，累计贡献门槛0；U1未关注H1且给H1累计成功送礼贡献0金币'],'U1未获得F1团籍'),
 make('入团累计贡献包括退团期间历史',['F1需要关注开启，累计贡献门槛50；U1已关注H1，曾加入并退出F1；给H1成功送礼入团前20、原团籍期间20、退出后10金币，无新送礼和失败记录'],'U1获得F1有效团籍'),
 make('其他主播贡献不能满足H1门槛',['F1需要关注开启，累计贡献门槛50；U1已关注H1，给H1成功送礼49金币、给H2成功送礼100金币，均非运营虚拟金币，无其他贡献'],'U1未获得F1团籍')];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-configured-conditions.mjs`)}));
