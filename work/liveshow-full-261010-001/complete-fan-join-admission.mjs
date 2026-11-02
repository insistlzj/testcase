import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='views/live-room/fan-club-not-joined.html')return [];
 const base=['普通用户U1本人正常登录，正在观看H1普通房S1，未加入F1粉丝团；双方无拉黑、当前场次踢出或其他准入限制','H1当前仅有粉丝团F1，名称粉丝团甲；H2的F2名称粉丝团乙，不混入本条；加入服务及网络正常，无并发成员或条件变化'];
 const entry=['点击H1当前直播间粉丝团入口'];
 const make=(point,pre,steps,result,proof=[])=>({执行角色:'未入团的普通用户U1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证本人申请加入F1时的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:[...entry,...steps],预期结果:[result]},入口证据:proof});
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/500|全部加入条件|未满足进群条件|已加入视图/.test(x.条款)).flatMap(x=>x.来源);
 if(r.条款==='展示主播粉丝团名称、成员数和当前等级')return [['名称','粉丝团甲'],['成员数','480'],['当前等级','3']].map(([field,value])=>make(`未加入视图采用H1团${field}`,['F1有480个有效成员，团等级为3；F2有20个有效成员，团等级为1'],[`查看当前粉丝团${field}`],[`当前视图F1${field}为${value}`][0]));
 if(r.条款==='达到 500 人上限后不可加入'||r.条款==='每位主播一期仅有一个粉丝团；达到 500 人上限后不可加入')return [make('五百成员时拒绝新加入',['U1已关注H1，F1累计贡献门槛0，U1满足全部加入条件；F1已有500个有效成员'],['点击加入粉丝团入口','查看本人当前团籍状态'],'U1未获得F1团籍',proof)];
 if(r.条款==='普通用户须满足全部加入条件，且与主播不存在拉黑关系')return [49,50,51].map(n=>make(`贡献${n}与门槛50比较`,[`U1已关注H1，F1要求已关注及累计贡献至少50金币，当前有效成员499人；U1给H1成功送达的累计礼物贡献为${n}金币，均非运营号虚拟金币，无失败送礼或其他贡献`],['点击加入粉丝团入口','查看本人当前团籍状态'],n<50?'U1未获得F1团籍':'U1获得F1有效团籍',proof));
 if(r.条款==='条件未满足或加入请求失败 -> 不加入并提示“未满足进群条件”')return [make('未关注时展示条件未满足提示',['F1要求已关注，贡献门槛0；U1未关注H1，F1有效成员480人'],['点击加入粉丝团入口','查看本次提示'],'提示“未满足进群条件”',proof),make('贡献不足时展示条件未满足提示',['F1要求已关注及累计贡献至少50金币；U1已关注H1，累计成功送礼贡献49金币，F1有效成员480人'],['点击加入粉丝团入口','查看本次提示'],'提示“未满足进群条件”',proof)];
 if(r.条款==='加入成功 -> 切换为已加入视图并开放粉丝群入口')return [make('成功加入切换本人已加入视图',['U1已关注H1，F1贡献门槛0且有效成员480人'],['点击加入粉丝团入口','查看本次粉丝团视图'],'当前F1视图为本人已加入视图',proof),make('成功加入开放本人粉丝群入口',['U1已关注H1，F1贡献门槛0且有效成员480人'],['点击加入粉丝团入口','查看当前F1粉丝群入口'],'当前F1已加入视图提供粉丝群入口',proof)];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-join-admission.mjs`)}));
