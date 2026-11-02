import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='views/live-room-cohost-active/cohost-exit-confirm.html')return [];
 const out=[],t=r.条款,base=['执行者为连麦双方之一的主播H1本人，账号正常、公会及认证有效、直播权限开启','H1普通房场次S1与主播H2普通房场次S2均在直播中，双方已建立有效连麦，当前为H1本人连麦主播操作视角，不使用观众账号','本次没有封禁、强制关播、网络断开或其他并发连麦处理'];
 const start=['在H1本人连麦主播操作页点击退出主播连麦入口'];
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'主播',目标端:'用户App',入口:page.file,用例契约:{前置条件:[...base,...pre],操作步骤:[...start,...steps],预期结果:[result]},验证子项:point,场景:`验证连麦主播H1的${point}`,用例类型:'业务流程',说明:'本条明确使用主播H1本人视角：当前页面名称为连麦中-主播，存在退出主播连麦控件，业务及确认交互明确作用于两位主播。目录中观众标签不能替代该实际执行角色，不据此生成观众退出主播连麦用例。',入口证据:extraction.规则.filter(x=>x.页面[0]==='live-room-cohost-active.html'&&/两位主播|退出连麦确认/.test(x.条款)).flatMap(x=>x.来源),...extra});
 if(t==='确认 -> 双方退出连麦画面并恢复各自单人直播')add('确认退出恢复本人单人直播',['退出连麦请求正常返回成功'],['在退出连麦确认中点击确认','查看H1当前直播画面'],'H1恢复本人的单人直播画面',{状态转换:{共同业务对象:'主播H1与H2连麦关系',来源状态:'H1与H2有效连麦中',触发动作:'H1确认退出连麦成功',执行角色:'主播',操作端:'用户App',目标状态:'连麦关系结束且双方各自场次继续',观察端:['用户App']}});
 if(t==='取消或关闭 -> 保持连麦'){
  add('取消退出保留连麦',[],['在退出连麦确认中点击取消','查看H1当前直播画面'],'H1当前直播画面仍为与H2的连麦画面');
  add('关闭退出确认保留连麦',[],['关闭退出连麦确认视图','查看H1当前直播画面'],'H1当前直播画面仍为与H2的连麦画面');
 }
 if(t==='请求失败 -> 保持当前画面并提示“退出失败”'){
  add('退出请求失败保留连麦画面',['测试配合退出连麦请求返回失败，未执行解除连麦且未自动重试'],['在退出连麦确认中点击确认','查看H1当前直播画面'],'H1当前直播画面仍为与H2的连麦画面');
  add('退出请求失败给出明确提示',['测试配合退出连麦请求返回失败，未执行解除连麦且未自动重试'],['在退出连麦确认中点击确认','查看失败提示'],'提示“退出失败”');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-cohost-exit-host-paths.mjs`)}));
