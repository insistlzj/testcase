import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='live-room-host.html')return [];
 const warning=r.条款==='平台执行警告 -> 居中弹窗提示“直播间存在违规，请及时调整”，关闭后继续直播';
 const close=r.条款==='执行强制关播 -> 居中弹窗提示本场直播已被关闭，确认后进入直播结束页';
 if(!warning&&!close)return [];
 const action=warning?'平台管理员A1在S1直播详情填写原因并确认警告处置成功':'平台管理员A1在S1直播详情填写原因并确认关播处置成功';
 const pre=['主播H1(ID3001)本人在正常启用公会G1中，主播身份及直播权限有效；本设备当前为本人普通房直播场次S1(ID9101)的主播页面，场次最初正常推流，没有连麦或其他处置','独立平台管理员A1拥有直播即时处置权限，在管理后台只处理S1，不执行账号封禁、关闭直播权限或其他场次操作；通知与查询正常，无并发处置',`外部配合动作：${action}；H1本条查看客户端提示之前完成，平台通知已经送达H1当前设备`];
 const proof=extraction.规则.filter(x=>x.页面[0]==='live-end-host.html').flatMap(x=>x.来源);
 const make=(point,steps,result,obs)=>({执行角色:'接收本场S1平台处置通知的主播H1本人',目标端:'用户App',入口:page.file,...(obs?{页面:[obs]}:{}),验证子项:point,场景:`验证H1收到S1${warning?'警告':'关播'}通知后${point}的客户端结果`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:proof,外部配合:[{执行角色:'处理直播场次S1的平台管理员A1本人',动作:action,时点:'H1查看客户端提示之前，且本条仅对S1成功处置一次'}]});
 if(warning)return [make('本场警告通知给出调整提示',['查看S1当前处置弹窗'],'弹窗提示“直播间存在违规，请及时调整”'),make('关闭警告提示返回原主播直播页',['点击处置弹窗的知道了按钮','查看当前页面'],'当前仍为H1的S1主播直播页')];
 return [make('本场强制关播通知说明场次关闭',['查看S1当前处置弹窗'],'弹窗说明本场S1直播已被平台关闭'),make('确认平台关播进入本人结束页',['点击处置弹窗的知道了按钮','查看当前页面'],'当前页面为H1本场S1的主播直播结束页','live-end-host.html')];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-host-platform-moderation-observations.mjs`)}));
