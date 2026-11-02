import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/guild',script=base+'/author-guild-live-gift-fields.mjs',check=await runGeneratorPreflight(process.cwd());
const login='公会长已登录当前可管理公会并有直播记录查看权限';
const session='目标场次S1属于当前公会主播H1，已记录实际主播ID、场次ID及与场次ID不同的直播间ID；S1已结束，主题为周五才艺直播甲，实际开播10:00、结束12:00，开始日期及所用时区已记录；当前直播记录筛选包含S1，无其他数据变更';
const gifts='S1中有普通用户U1成功赠送普通玫瑰一笔，单价10金币、数量3件；普通用户U2成功赠送定制星河一笔，单价20金币、数量2件；普通用户U1成功赠送幸运星一笔，总价值500金币，实际返奖200金币且平台收益比例为1%；另有用户U3因余额不足失败的一笔普通送礼及运营账号O1成功赠送的一笔普通礼物；无其他送礼，已记录每笔实际用户ID、名称、礼物、发生时间和结果';
const open=['进入直播记录','打开已记录的目标场次S1'];
const review='直接按当前直播场次及送礼明细规则设计，数据别名绑定实际场次、用户与礼物记录。消费金币和计入主播收益是不同指标：普通/定制按实际成功消费，幸运礼物按总价值乘配置比例，不被返奖金额改变；运营账号虚拟金币和失败尝试均不计入本页。普通30加定制40加幸运5等于75。每条只观察一个字段或同一记录集合，资料字段按准备时核对的实际账号读取；未要求未定义的用户等级、后台接口或新增查询入口。';
const rows=[
 ['BR-05058A37B3AF50','验证场次详情展示目标直播主题','直播场次主题',[session],[...open,'查看直播主题'],'直播主题为周五才艺直播甲'],
 ['BR-1FFB6B4E5789FE','验证场次详情展示该场实际开播时间','直播场次开始时间',[session],[...open,'查看开播时间'],'开播时间为已记录日期的10:00'],
 ['BR-6CBE58CE80C6D6','验证已结束场次按首尾时刻计算累计时长','已结束场次累计时长',[session],[...open,'查看累计时长'],'累计时长为120分钟'],
 ['BR-BA3D963B071073','验证本场明细只列成功的非运营赠送','成功送礼记录范围',[session,gifts],[...open,'查看全部送礼记录'],'送礼记录集合与已记录的三笔普通用户成功赠送集合一致'],
 ['BR-8698AACEDB6BA3','验证送礼详情使用本笔成功赠送发生时间','送礼发生时间',[session,gifts],[...open,'点击普通玫瑰的对应送礼记录','查看赠送时间'],'赠送时间与已记录的该笔普通玫瑰实际成功发生时间一致'],
 ['BR-D8E5FD3B579D9A','验证送礼详情按当前记录显示礼物名称','送礼名称归属',[session,gifts],[...open,'点击普通玫瑰的对应送礼记录','查看礼物名称'],'礼物名称为普通玫瑰'],
 ['BR-CF4083F63E16F9','验证普通礼物详情消费按单价乘件数计算','普通礼物消费金额',[session,gifts],[...open,'点击普通玫瑰的对应送礼记录','查看消费金币'],'消费金币为30'],
 ['BR-CF4083F63E16F9','验证定制礼物详情消费按单价乘件数计算','定制礼物消费金额',[session,gifts],[...open,'点击定制星河的对应送礼记录','查看消费金币'],'消费金币为40'],
 ['BR-6D3F220D85D86A','验证幸运礼物消费不同于比例计算的主播收益','幸运礼物消费与收益区分',[session,gifts],[...open,'点击幸运星的对应送礼记录','查看消费金币'],'消费金币为500'],
 ['BR-55B17A9669155F','验证点击消费记录进入对应赠送详情','送礼详情记录定位',[session,gifts],[...open,'点击定制星河的对应送礼记录','查看礼物名称'],'礼物名称为定制星河'],
 ['BR-FF53986F1A61F5','验证送礼详情读取赠送采用的单件价格','送礼单价快照',[session,gifts,'普通玫瑰在本笔成功赠送后已由平台调价为20金币，已记录原成交单价10金币'],[...open,'点击普通玫瑰的对应送礼记录','查看礼物单价'],'礼物单价为10金币'],
 ...[['普通玫瑰','普通礼物'],['定制星河','定制礼物'],['幸运星','幸运礼物']].map(([name,type])=>['BR-39C7518016E396',`验证${name}的赠送详情展示正确礼物类型`,'本笔赠送的礼物类型',[session,gifts],[...open,`点击${name}的对应送礼记录`,'查看礼物类型'],`礼物类型为${type}`]),
 ['BR-164BAF5F534182','验证送礼数量展示该笔件数而非用户人数','单笔礼物件数',[session,gifts],[...open,'点击普通玫瑰的对应送礼记录','查看礼物数量'],'礼物数量为3件'],
 ['BR-6F759AE6A06B96','验证送礼用户名称属于本笔实际赠送者','赠送者名称',[session,gifts,'普通用户U1当前名称为赠送用户甲，已记录其实际ID，期间无账号资料变更'],[...open,'点击普通玫瑰的对应送礼记录','查看赠送用户名称'],'赠送用户名称为赠送用户甲'],
 ['BR-6F759AE6A06B96','验证送礼用户唯一标识属于本笔赠送者','赠送者唯一标识',[session,gifts],[...open,'点击普通玫瑰的对应送礼记录','查看赠送用户ID'],'赠送用户ID与已记录的U1实际ID一致'],
 ['BR-7438C440C8FC6F','验证场次收益按三类成功礼物归并','场次礼物收益汇总',[session,gifts],[...open,'查看金币收益'],'金币收益为75'],
 ['BR-B0E1AB99CB3774','验证普通和定制礼物收益按成功消费求和','普通定制礼物收益',['目标场次S2属于当前公会且当前筛选包含S2；仅有普通用户成功普通礼物消费30金币、成功定制礼物消费40金币，另有失败消费90金币和运营账号虚拟金币消费60；没有其他收礼或门票消费'],['进入直播记录','打开目标场次S2','查看金币收益'],'金币收益为70'],
 ['BR-D15E06C7A4938E','验证幸运礼物返奖不扣减按比例计入的收益','幸运礼物收益及返奖隔离',['目标场次S3属于当前公会且当前筛选包含S3；仅有普通用户一笔幸运礼物成功赠送，总价值1000金币，返奖500金币，平台未修改默认收益比例1%，没有其他消费或收益'],['进入直播记录','打开目标场次S3','查看金币收益'],'金币收益为10'],
 ['BR-D15E06C7A4938E','验证幸运礼物按本笔后台配置比例计算收益','幸运礼物自定义收益比例',['目标场次S4属于当前公会且当前筛选包含S4；仅有普通用户一笔幸运礼物成功赠送，总价值1000金币，配置收益比例为5%，实际返奖0金币，没有其他消费或收益，已记录该笔实际采用比例'],['进入直播记录','打开目标场次S4','查看金币收益'],'金币收益为50']
];
const byRule=new Map();for(const row of rows){const a=byRule.get(row[0])||[];a.push(row);byRule.set(row[0],a);}
console.log(await publishSourceContracts(d,(r,page,x,index)=>(byRule.get(r.规则标识)||[]).map(([,description,point,pre,steps,result])=>{
 const p=currentDesign(r,index.页面['guild-live-gift-detail.html'],{description,point,pre:[login,...pre],steps,result,proof:x.规则.filter(q=>['BR-DF8AE7555A563B','BR-D15E06C7A4938E','BR-7438C440C8FC6F','BR-3CF099F07B304E'].includes(q.规则标识)).flatMap(q=>q.来源),priority:'P2',priorityReason:'直播场次和礼物账目必须绑定实际记录及收益口径',type:'功能需求',review});p.页面=['guild-live-gift-detail.html'];return p;
}),script));console.log(await refineContracts('guild',()=>undefined));await assertGeneratorPreflightCurrent(process.cwd(),check);
