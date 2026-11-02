import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const items=[],proof=currentPageEvidence(['welfare-center.html']);
 const add=(point,pre,steps,result)=>items.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:['welfare-center.html'],入口:index.页面['welfare-center.html'].file,入口证据:proof,验证子项:point,场景:'验证本人福利签到累计或失败领取状态',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-6205DC4EC60762')add('签到进度本人连续天数采用一', ['普通用户U1(ID1001)本人已登录，不是运营账号；今天2026年10月14日；签到任务持续开启，仅配置连续第1、2、3天奖励20、35、80金币','U1昨天成功完成连续第1天手动签到，今天未签到；没有断签、配置变化或其他设备签到，服务正常'], ['进入福利中心','查看当前账号连续签到天数'], '当前账号连续签到天数为1天');
 if(r.规则标识==='BR-3C35AFE51C0090')add('暂停两日重开后签到累计第三天', ['普通用户U1(ID1001)本人已登录，不是运营账号；今天2026年10月14日11:00；没有其他设备签到或日期变化','签到配置仅连续第1天20金币、第2天30金币；U1于10月10日、11日分别手动签到成功，已连续签到2天；平台于10月12日00:00至10月14日00:00关闭签到；关闭两日没有签到操作，10月14日已重新开启且今天未签到','本次签到服务成功，配置没有其他变化'], ['进入福利中心','点击今日签到按钮','查看当前账号连续签到天数'], '当前账号连续签到天数为3天');
 if(r.规则标识==='BR-AE0A1A65CBF126')for(const [kind,amount,unit]of [['观看直播',10,'分钟'],['送出礼物',1,'个'],['分享直播间',1,'次']])add(`${kind}领取失败仍保留领取状态`, ['普通用户U1(ID1001)本人已登录，业务日期2026年10月14日；没有其他设备领取、日期、进度或配置变化',`仅开启${kind}任务并只配置${amount}${unit}奖励5金币；本人今日进度为${amount}${unit}，已达成未领取；当前该任务显示领取`, '本条领取测试服务处理失败且没有入账，没有重试或其他成功领取'], ['进入福利中心',`点击${kind}任务奖励领取按钮`,'查看本次领取失败提示',`查看${kind}任务奖励领取状态`], `${kind}任务奖励状态仍为领取`);
 return items;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-welfare-sign-count-and-failed-state.mjs`)}));
