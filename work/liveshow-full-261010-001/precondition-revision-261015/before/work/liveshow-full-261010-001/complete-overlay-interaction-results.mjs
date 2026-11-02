import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 const make=(actor,point,pre,steps,result)=>({执行角色:actor,目标端:'用户App',入口:page.file,验证子项:point,场景:`验证${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源)});
 if(r.页面[0]==='views/live-room/more-actions.html'&&r.条款==='点击遮罩 -> 关闭菜单')return [make('普通观众U1本人','观众更多菜单遮罩关闭',['U1正常登录并观看H1普通房S1，双方无准入限制；已打开当前直播间更多操作菜单，未选择转发或举报，直播仍进行中'],['点击更多操作菜单外的遮罩','查看当前更多操作菜单'],'当前更多操作菜单已关闭')];
 if(r.页面[0]==='views/invite-friends/share-options.html'&&r.条款==='点击取消或遮罩 -> 关闭分享选项')return ['取消','遮罩'].map(action=>make('普通用户U1本人',`邀请分享选项${action}关闭`,['U1正常登录并在本人邀请好友页，已打开分享选项；当前未发起系统分享或保存图片，未点击复制链接'],[`点击分享选项${action}`,'查看当前分享选项'],'当前分享选项已关闭'));
 if(r.页面[0]==='views/live-room-host/cohost-invite-notice.html'&&r.条款==='点击提示 -> 打开全部待处理邀请')return [make('在播主播H1本人','点击连麦提示显示全部有效邀请',['H1、H2、H3均正在普通房直播且未连麦，账号之间无拉黑；H1当前收到H2邀请I1和H3邀请I2，二者均有效待处理，没有其他邀请或并发处理','H1当前收到的新邀请提示仍在4秒展示时间内；邀请查询服务正常'],['点击当前连麦邀请提示','查看全部待处理邀请列表'],'待处理邀请列表包含I1和I2')];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-overlay-interaction-results.mjs`)}));
