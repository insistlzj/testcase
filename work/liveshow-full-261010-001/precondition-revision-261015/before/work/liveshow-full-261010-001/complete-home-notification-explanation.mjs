import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='live-plaza.html')return [];
 const out=[],base=['执行账号为普通用户U1，当前已成功登录，账号正常；首次登录且从未选择通知说明的开启或暂不开启，本条从首次进入首页前开始，不含其他弹窗触发'],proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&x.条款==='登录成功后首次进入首页显示通知授权说明').flatMap(x=>x.来源);
 const add=(point,steps,result,pre=base)=>out.push({执行角色:'普通用户本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证首页通知说明${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(r.条款==='登录成功后首次进入首页显示通知授权说明')add('首次成功登录首页显示说明',['进入首页','查看通知授权说明'],'首页显示通知授权说明');
 if(r.条款==='标题“开启通知”')add('通知说明采用明确标题',['进入首页','查看通知说明标题'],'通知说明标题为“开启通知”');
 if(r.字段==='通知说明弹窗'&&r.条款.startsWith('正文“'))add('通知说明采用明确正文',['进入首页','查看通知说明正文'],'通知说明正文为“开启后，你可以及时收到关注主播开播、互动消息及平台公告。”');
 if(r.条款==='按钮“暂不开启、开启通知”')for(const label of ['暂不开启','开启通知'])add(`通知说明提供${label}入口`,['进入首页',`查看通知说明中的${label}入口`],`通知说明提供“${label}”操作入口`);
 if(r.条款==='选择开启或暂不开启后均不在后续登录中重复展示')for(const choice of ['开启通知','暂不开启'])add(`已选择${choice}后重新登录不重复说明`,['进入首页','查看是否显示通知授权说明'],'首页不再显示通知授权说明',[`普通用户U1首次登录曾在通知说明中选择${choice}，该选择已成功保存；本轮为此后一次重新登录且已成功，当前从本轮进入首页前开始；本条不删除本地数据、不重置账号选择记录，不断言系统权限弹窗或系统授权状态`]);
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-home-notification-explanation.mjs`)}));
