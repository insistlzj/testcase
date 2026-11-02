import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-switch.html'||r.条款!=='选择公会 -> 更新当前公会，返回首页并重新加载该公会数据')return [];
 const pre=['平台创建的公会长C1本人账号启用并正常登录，有权管理启用公会G1(ID2001，公会甲)和G2(ID2002，公会乙)，当前管理G1；无其他可管理公会','当前日期2026年10月13日；G1当日非运营账号成功普通礼物主播收益100金币，G2当日300金币，无定制礼物、幸运礼物、门票、失败或撤销消费','G1当前直播中去重主播1人，G2为3人；G1当日满3小时有效直播主播0人，G2为2人；这些主播均在对应公会关系有效期内，无并发开关、直播或收入变化，查询服务及网络正常'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='guild-home.html'&&['当日收益','直播中','达成有效天'].includes(x.字段)).flatMap(x=>x.来源);
 return [['收益','当日收益','300金币'],['直播人数','直播中','3人'],['有效天人数','达成有效天','2人']].map(([point,field,result])=>({执行角色:'同时可管理G1和G2的公会长C1本人',目标端:'公会App',入口:page.file,页面:['guild-home.html'],验证子项:`切换G2重新加载${point}`,场景:`验证C1从G1切换G2后首页${field}采用目标公会数据`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['进入选择公会页面','点击G2公会选择入口',`查看返回首页后的${field}`],预期结果:[`首页当前G2的${field}为${result}`]},入口证据:proof}));
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-switch-reload.mjs`)}));
