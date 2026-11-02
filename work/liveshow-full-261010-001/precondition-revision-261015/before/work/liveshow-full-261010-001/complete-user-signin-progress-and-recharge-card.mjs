import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='welfare-center.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['welfare-center.html','recharge.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const add=(point,pre,steps,result)=>items.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:['welfare-center.html'],入口:index.页面['welfare-center.html'].file,入口证据:proof,验证子项:point,场景:'验证福利展示读取当前签到及充值奖励配置',用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 const signPre=['普通用户U1已登录，不是运营账号；签到任务开启，仅配置连续第1、2、3天，金币奖励分别为20、35、80','昨天U1成功完成连续第1天手动签到；今天已登录但没有签到，未断签或关闭任务；页面和配置服务正常'];
 if(r.条款==='按连续签到周期展示已签到日、今日和后续签到日')for(const [day,state] of [[1,'已签到日'],[2,'今日待签到日'],[3,'后续签到日']])add(`签到第${day}天展示${state}`,signPre,['进入福利中心',`查看签到进度中连续第${day}天的业务状态`],`连续第${day}天对应${state}`);
 if(r.条款==='每个日期同时展示对应金币奖励')for(const [day,coins] of [[1,20],[2,35],[3,80]])add(`签到第${day}天奖励展示${coins}金币`,signPre,['进入福利中心',`查看连续第${day}天对应的金币奖励`],`连续第${day}天对应奖励为${coins}金币`);
 if(r.条款==='卡片「+10金币」取套餐中赠送金币最多的数值')add('充值福利提示采用最高赠送80金币',['U1已登录且不是运营账号，充值福利开启；当前可用充值套餐P1、P2、P3基础金币分别为100、500、1000，赠送金币分别为20、80、35；没有其他套餐','套餐配置、福利及充值查询服务正常，页面已经读取这组配置；当前未进行支付'],['进入福利中心','查看充值福利卡片的赠送金币提示'],'充值福利卡片提示赠送80金币');
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-signin-progress-and-recharge-card.mjs`)));
