import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],k=r.页面[0],t=r.条款;
 if(k!=='live-plaza.html'||!t.includes('访问次数 = 非运营账号本场成功进入直播间的访问事件总数'))return out;
 const pre=['普通用户U1已正常登录，非运营账号且可查看直播广场；H1当前正在进行场次S1，场次访问次数为0','除本条由U1执行的访问之外，没有其他账号进入S1，没有其他访问事件或并发变更；本次数据同步已完成'];
 const proof=(key,re)=>extraction.规则.filter(x=>x.页面[0]===key&&re.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,data,steps,n,extra={})=>out.push({执行角色:'普通用户',目标端:'用户App',入口:page.file,用例契约:{前置条件:[...pre,...data],操作步骤:steps,预期结果:[`S1直播卡片访问次数为${n}`]},验证子项:point,场景:`验证直播广场在${point}场景下的本场访问计数`,用例类型:'业务流程',...extra});
 add('卡片曝光不增加场次访问',['S1为普通房，U1当前尚未进入S1'],['进入直播广场','查看S1直播卡片','查看S1卡片访问次数'],0);
 for(const n of [1,2])add(`普通用户成功进入${n}次按事件累计`,['S1为普通房，U1每次进入与退出操作均成功；当前尚未进入S1'],['进入直播广场',...Array.from({length:n},()=>['点击S1直播卡片','查看S1直播内容','点击退出直播间入口']).flat(),'查看S1卡片访问次数'],n,{入口证据:proof('live-room.html',/直播内容|退出|普通房/)});
 add('密码错误未进入不增加访问',['S1为密码房，当前有效密码1234；U1不是主播且未在本场成功验证，准备错误密码5678'],['进入直播广场','点击S1直播卡片','输入房间密码5678','点击密码确认按钮','查看密码校验结果','返回直播广场','查看S1卡片访问次数'],0,{入口证据:proof('views/live-room/room-password.html',/密码|错误/)});
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-live-card-visit-results.mjs`)}));
