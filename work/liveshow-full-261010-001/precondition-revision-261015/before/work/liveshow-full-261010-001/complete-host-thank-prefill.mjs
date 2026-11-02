import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='views/live-room-host/thank-message.html')return [];
 const proof=extraction.规则.filter(x=>['views/live-room-host/thank-message.html','views/live-room-host/profile-host.html','views/live-room-host/audience-viewers.html','live-room-host.html'].includes(x.页面[0])&&/答谢|点击用户|点击主播|评论最多/.test(x.条款)).flatMap(x=>x.来源);
 const base=['主播H1本人正常登录并正在普通房S1直播，当前公屏输入为空，发送权限正常；普通观众U1(ID1001，昵称观众甲)当前在线且未被踢出，没有并发昵称变化','本条开始时已由H1在本场观众列表点击U1，打开U1的主播权限资料卡；另有观众U2(ID1002，昵称观众乙)用于区分；公屏和送礼服务正常，没有其他消息或礼物变化'];
 const make=(point,pre,steps,result)=>({执行角色:'当前场次主播H1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证H1对资料卡U1使用快捷答谢时${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:['点击U1资料卡的答谢按钮',...steps],预期结果:[result]},入口证据:proof});
 if(r.条款==='使用当前资料卡用户昵称，并以 @用户名 开头')return [make('答谢对象采用所选观众昵称',[],['查看直播间公屏输入框的预填内容'],'公屏输入框预填“@观众甲 谢谢你送的礼物！”')];
 if(r.条款==='固定预填“谢谢你送的礼物！”，主播可在发送前修改')return [make('答谢预填可以在发送前编辑',[],['将公屏输入框内容修改为“@观众甲 感谢支持！”','查看公屏输入框内容'],'公屏输入框内容为“@观众甲 感谢支持！”')];
 if(r.条款==='快捷答谢本质为公屏文案预填，不赠送礼物，不产生礼物记录，也不自动发送')return [make('答谢预填不自动写入公屏',['当前S1公屏只有消息“历史评论甲”，没有“@观众甲 谢谢你送的礼物！”；本条不点击发送'],['查看当前公屏消息'],'当前公屏未新增“@观众甲 谢谢你送的礼物！”消息')];
 if(r.条款.startsWith('点击答谢 -> 关闭资料卡并返回直播间输入区'))return [
  make('答谢后所选用户资料卡关闭',[],['查看U1用户资料卡'],'U1用户资料卡已关闭'),
  make('答谢后公屏输入框获得焦点',[],['查看公屏输入框的焦点状态'],'公屏输入框获得输入焦点'),
  make('答谢原文点击发送才写入公屏',['S1原公屏没有“@观众甲 谢谢你送的礼物！”；本次评论审核通过，发送服务成功，没有其他同文消息'],['点击直播间发送按钮','查看当前公屏消息'],'当前公屏新增H1发送的“@观众甲 谢谢你送的礼物！”'),
  make('答谢修改后发送采用修改文本',['S1原公屏没有“@观众甲 感谢支持！”；本次评论审核通过，发送服务成功，没有其他同文消息'],['将公屏输入框内容修改为“@观众甲 感谢支持！”','点击直播间发送按钮','查看当前公屏消息'],'当前公屏新增H1发送的“@观众甲 感谢支持！”')
 ];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-host-thank-prefill.mjs`)}));
