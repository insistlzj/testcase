import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const current=JSON.parse(await fs.readFile(`${family}/user/independent-source-contracts.json`));
function author(r,page,extraction){
 if(r.页面[0]!=='live-plaza.html')return [];
 const out=[],add=(point,pre,result)=>out.push({执行角色:'普通用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证首页场次访问次数${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['进入直播广场','查看S1直播卡片','查看S1卡片访问次数'],预期结果:[result]}});
 if(r.条款==='同一用户重复进入重复累计，列表曝光、密码校验失败、购票失败等未进入行为不计入'){
  for(const p of current.场景契约.filter(p=>p.规则标识.includes('BR-C53045FF42A109')&&!p.尚缺内容.length&&['卡片曝光不增加场次访问','普通用户成功进入2次按事件累计','密码错误未进入不增加访问'].includes(p.验证子项))){const item={};for(const k of ['执行角色','目标端','入口','验证子项','场景','用例类型','用例契约','入口证据','外部配合','计算'])if(p[k]!==undefined)item[k]=structuredClone(p[k]);item.入口证据=[...(item.入口证据||[]),...p.来源];out.push(item);}
  add('购票失败未进入不增加访问',['普通用户U1正常登录，当前在直播广场外，非运营账号且尚未进入S1；S1为H1当前正在直播的门票房，允许U1在广场查看卡片','已准备本场服务事件：普通用户U2成功进入S1两次，普通用户U3成功进入S1一次；U4另有两次购票请求均失败，没有生成有效本场门票且未进入；上述事件及卡片数据同步完成，没有其他账号进入或并发变更'],'S1直播卡片访问次数为3');
 }
 if(r.条款==='访问次数 = 非运营账号本场成功进入直播间的访问事件总数')add('场次访问排除运营账号进入事件',['普通用户U1正常登录且可查看直播广场，尚未进入S1；H1正在普通场次S1直播','已准备本场进入事件：普通用户U2成功进入两次，普通用户U3成功进入一次，运营账号O1成功进入七次；没有其他进入事件，卡片数据同步完成，U1只在广场观察、不进入直播间'],'S1直播卡片访问次数为3');
 if(r.条款==='场次开始时从 0 累计，结束后固化')add('新场次不继承主播历史访问次数',['普通用户U1正常登录且可查看直播广场，当前尚未进入S1','H1上一场S0已结束且有50次成功进入事件；H1新建普通场次S1正在直播，S1尚无非运营账号成功进入事件，所有场次索引同步完成；没有其他账号进入或并发变更'],'S1直播卡片访问次数为0');
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-plaza-visit-event-branches.mjs`)}));
