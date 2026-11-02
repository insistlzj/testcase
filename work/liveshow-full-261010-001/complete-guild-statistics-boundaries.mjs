import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const out=[],k=r.页面[0],t=r.条款;if(k!=='guild-host-summary.html')return out;
 const base=['公会长A1已登录公会App，当前管理启用公会G1，可查看H1在本公会的历史经营数据；当前业务日期2026年10月12日，无并发统计更新','H1仅在2026年10月5日12:00至10月6日12:00之间属于G1；此前属于G0，此后属于G2，各公会关系和统计归属已生效'];
 const add=(point,pre,steps,result)=>out.push({执行角色:'公会长',目标端:'公会App',入口:page.file,用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证主播汇总在${point}场景下的公会关系边界`,用例类型:'业务流程'});
 if(t==='仅统计主播在当前公会关系有效期间产生的数据'){
  const pre=['H1于10月5日10:00至12:00在G0有效直播2小时，成功普通礼物收益400金币、获4名新增关注；于13:00至16:00在G1有效直播3小时，成功普通礼物收益800金币、获2名新增关注','H1于10月6日15:00至19:00在G2有效直播4小时，成功普通礼物收益600金币、获3名新增关注；以上为这些日期全部数据，各关注为不同普通账号，收益不含运营金币、幸运礼物或分成金额'];
  for(const [field,value]of [['累计直播时长','3小时0分钟'],['新增关注人数','2人'],['收益金币','800金币']])add(`入会前数据不计本公会${field}`,pre,['进入H1主播汇总页','点击日数据Tab','选择本月日期范围',`查看2026年10月5日行的${field}`],`2026年10月5日本公会${field}为${value}`);
 }
 if(t==='有效天不跨公会合并')add('转会当日时长不合并判有效天',['H1于10月6日09:00至11:59在G1有效直播2小时59分钟；在G2有效直播1分钟，本人当日总计3小时；本日无其他直播'],['进入H1主播汇总页','点击日数据Tab','选择本月日期范围','查看2026年10月6日的有效天标记'],'2026年10月6日本公会有效天标记为“!”');
 if(t==='主播转会前或转入其他公会后的数据不展示')add('转出后本公会不展示其他公会经营数据',['H1于10月6日12:00转出G1后，于10月7日在G2成功普通礼物收益900金币；10月7日在G1关系已经无效且无G1收益'],['进入H1主播汇总页','点击日数据Tab','选择本月日期范围','查看本公会10月7日经营数据'],'本公会经营数据不包含H1在G2产生的900金币收益');
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-guild-statistics-boundaries.mjs`)}));
