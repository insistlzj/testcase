import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const calc=(values,unit,meanings,formula)=>({公式:formula,数据范围:'公会G1所选主播及2026年10月11日至12日范围',结果单位:unit,证据:[0],变量:values.map((n,i)=>({名称:`V${i}`,数值:n,单位:unit,业务含义:meanings[i]})),表达式:{运算:'+',参数:values.map((_,i)=>({变量:`V${i}`}))},最终值:values.reduce((a,b)=>a+b,0)});
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-host-data.html')return [];
 const out=[],base=['公会长A1正常登录且管理公会G1；本条已经在主播业绩页选择G1的H1(ID2001)、H2(ID2002)、H3(ID2003)，日期范围2026年10月11日至12日；数据已同步，无其他并发场次或消费','受控当前时刻2026年10月12日15:00；H1场次S1于10月11日10:00开始，普通房，主题直播甲，完成时长30分钟；H1场次S2于10月12日14:55开始，门票房，仍直播中且累计5分钟；H2场次S3于10月12日10:00开始，密码房，已完成20分钟；H3场次S4于10月12日14:50开始且仍直播中；所选范围只有这四场','10月10日H1的已完成S0不属于日期范围；G2主播H4有10月12日已完成场次S5但不在所选主播范围'];
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'公会长',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证公会长查看已选主播业绩时${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 const view=field=>['查看当前主播业绩页的场次S1',`查看S1的${field}`];
 if(r.条款==='该直播场次标题')add('业绩直播主题对应场次',[],view('直播主题'),'S1直播主题为直播甲');
 if(r.条款==='区分普通、门票、密码等直播房型')for(const [id,type] of [['S1','普通房'],['S2','门票房'],['S3','密码房']])add(`业绩${type}房型标识`,[],[`查看当前主播业绩页的场次${id}`,`查看${id}的房型标识`],`${id}房型标识为${type}`);
 if(r.条款==='多主播范围显示所属主播信息，单主播范围由顶部标识')for(const [field,value] of [['主播名称','主播甲'],['主播ID','2001']])add(`多主播业绩记录${field}属于本场`,['H1当前昵称主播甲，H2昵称主播乙，两个账号ID及昵称不同'],view(field),`S1的${field}为${value}`);
 if(r.条款==='本场直播开始时间')add('业绩开播时间采用场次起点',[],view('开播时间'),'S1开播时间为2026年10月11日10:00');
 if(r.条款==='当前场次累计时长，以小时、分钟展示'){
  add('业绩已结束场次时长保留',[],view('直播时长'),'S1直播时长为30分钟');
  add('业绩直播中时长取累计值',[],['查看场次S2的直播时长'],'S2直播时长为5分钟');
 }
 if(r.条款==='本场进入直播间的去重非运营账号用户数，重复进入只计 1 人')add('业绩场次观众排除运营并去重',['S1实际进入记录为普通用户U1两次、普通用户U2一次、运营账号O1三次，没有其他用户进入；S2另有U3进入不计入S1'],view('观众'),'S1观众数量为2人');
 if(r.条款==='本场非运营账号成功收到的礼物件数总和，不是送礼人数')add('业绩场次收礼数量按成功件数',['S1只有普通U1成功送普通礼物3件、普通U2成功送定制礼物2件；另有普通用户失败赠送9件及运营账号虚拟赠送7件'],view('收礼数量'),'S1收礼数量合计为3+2=5件',{计算:calc([3,2],'件',['U1成功赠送件数','U2成功赠送件数'],'本场非运营账号成功礼物件数之和')});
 if(r.条款==='本场计入主播收益的金币，排除运营账号')add('业绩本场收益不累计虚拟礼物',['S1普通礼物主播收益30金币、定制礼物主播收益40金币，其他真实礼物及门票收益0；运营账号O1虚拟赠送显示价值70虚拟金币，不计入真实收益'],view('收益'),'S1收益合计为30+40=70金币',{计算:calc([30,40],'金币',['S1普通礼物主播收益','S1定制礼物主播收益'],'本场计入的非运营礼物主播收益之和')});
 if(r.条款==='所选主播在所选日期范围内创建的直播场次总数')add('业绩场次包含已创建未结束场次',[],['查看数据中心直播场次指标'],'直播场次为4场');
 if(r.条款==='所选日期范围内至少完成 1 场直播的去重主播数')add('业绩开播人数排除仅未完成主播',[],['查看数据中心开播人数指标'],'开播人数为2人');
 if(r.条款==='点击直播场次 -> 进入「直播场次详情」，带入主播 ID、日期和场次 ID')for(const [field,value] of [['主播ID','2001'],['场次ID','S1'],['开播时间','2026年10月11日10:00']])add(`业绩进入详情保留${field}`,[],['点击直播场次S1入口',`查看场次详情${field}`],`场次详情${field}为${value}`,{页面:['guild-live-gift-detail.html'],入口:index.页面['guild-live-gift-detail.html'].file,入口证据:extraction.规则.filter(x=>x.页面[0]==='guild-live-gift-detail.html'&&/本场唯一 ID|所属主播|本场开始时间/.test(x.条款)).flatMap(x=>x.来源)});
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-host-data-field-and-count-results.mjs`)}));
