import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='live-end-viewer.html')return [];
 const base=['普通观众U1本人正常登录，普通账号正常；H1昵称主播甲，上一场S1已成功结束并同步，U1当前为刚观看S1后的观众结束页；未被封禁或拉黑，无其他账号处置',
 'U1与H1没有关注关系；H1尚未再次开播，客户端当前场次引用仍为S1，没有新场次替换或并发开播'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='live-end-viewer.html'&&['直播结束状态','结束提示','返回首页'].includes(x.字段)).flatMap(x=>x.来源);
 const out=[],add=(point,steps,result,pre=base)=>out.push({执行角色:'普通观众U1本人',目标端:'用户App',入口:page.file,页面:['live-end-viewer.html'],验证子项:point,场景:'验证观众本场结束页的状态和导航行为',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(['BR-6F6302DE7377B8','BR-2A22DD766E153A'].includes(r.规则标识))add('本人从S1结束页返回直播广场',['点击返回首页入口','查看当前页面'],'当前页面为直播广场');
 if(r.规则标识==='BR-2FF4CCE1861F7B'){
  const pre=[...base,'本轮测试入口保留刚观看S1的同一场次地址或已保存S1场次引用，能再次打开S1；地址固定S1，不按主播最新场次重定向；不是在直播广场查找已结束卡片'];
  add('重复打开S1仍显示原本场结束状态',['打开测试入口保留的S1同一场次地址','查看当前结束页直播结束状态'],'当前仍显示“主播甲 的直播已结束”',pre);
  add('重复打开已结束S1不能观看直播',['打开测试入口保留的S1同一场次地址','查看当前直播内容'],'S1直播内容不能继续观看',pre);
 }
 if(r.规则标识==='BR-6B9DAFB9EE643C')add('整理提示期间仍为S1结束状态',['查看当前结束页的结束提示','查看当前直播结束状态'],'当前仍显示“主播甲 的直播已结束”',[...base,'当前结束页已显示“主播正在整理本场内容”提示；本条仅验证该提示不把已结束S1变成新场次']);
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-viewer-ended-page-actions.mjs`)}));
