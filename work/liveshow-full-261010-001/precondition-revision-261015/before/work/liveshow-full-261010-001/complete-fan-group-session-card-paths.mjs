import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='fan-group-chat.html')return [];
 const out=[],proof=extraction.规则.filter(x=>['live-room.html','views/live-room/ticket-room-restricted.html','views/live-room/password-room-restricted.html'].includes(x.页面[0])&&(/进入普通房|普通用户进入密码房|中央显示购票弹窗|密码正确|实时真实金币余额/.test(x.条款))).flatMap(x=>x.来源);
 const common=['普通成员M1本人正常登录，账号正常且拥有主播H1粉丝群F1有效团籍，与H1无拉黑关系，未被S1踢出，无平台准入限制','当前在F1群聊，存在已成功发布、关联H1场次S1的直播卡片K1；没有其他卡片或账号权限变化'];
 function add(point,pre,steps,result){out.push({执行角色:'普通粉丝群成员',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证粉丝群卡片的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:[...common,...pre],操作步骤:steps,预期结果:[result]},入口证据:proof});}
 if(r.条款.startsWith('发送成功 -> 写入群消息')){
  add('普通房卡片进入原场次',['S1为普通房并持续直播，主题为原场直播甲；M1尚未在房内，实际直播内容含本场唯一标记S1画面甲'],['点击K1直播中卡片','查看进入后的直播内容'],'直播内容呈现S1画面甲');
  add('普通房卡片无准入遮挡',['S1为普通房并持续直播，M1尚未在房内'],['点击K1直播中卡片','查看直播内容区域'],'直播内容未被封面遮挡');
  add('门票房卡片先显示本场购票',['S1为门票房并持续直播，本场有效票价20金币；M1真实金币余额100，无S1有效门票，尚未购买；平台门票房开关开启'],['点击K1直播中卡片','查看中央购票弹窗'],'购票弹窗中的S1票价为20金币');
  add('门票未购买不能观看内容',['S1为门票房并持续直播，本场有效票价20金币；M1真实金币余额100，无S1有效门票，尚未购买；平台门票房开关开启'],['点击K1直播中卡片','保持未确认购票','查看直播内容区域'],'直播内容被封面毛玻璃遮挡');
  add('密码房卡片先校验密码',['S1为密码房并持续直播，当前有效密码1234，粉丝团成员限制开启；M1具有有效团籍但尚未验证本场密码；平台密码房开关开启'],['点击K1直播中卡片','查看中央准入弹窗'],'中央显示密码输入弹窗');
  add('已结束卡片提示结束',['S1已结束且状态已同步；H1后来开启新普通房场次S2，S2正在直播，主题为新场直播乙；K1仍关联S1'],['点击K1卡片','查看本次提示'],'提示直播已结束');
  add('已结束卡片不进入主播新场',['S1已结束且状态已同步；H1后来开启新普通房场次S2，S2正在直播，主题为新场直播乙；K1仍关联S1'],['点击K1卡片','查看当前页面'],'当前仍处于F1群聊');
 }
 if(r.条款==='直播卡片关联具体场次，不自动跳转至主播后续新场次'){
  add('旧卡片不复用新场主题',['S1已结束且状态已同步，K1保存S1主题原场直播甲；H1新场次S2主题为新场直播乙且正在直播，群中未发布S2新卡片'],['查看K1直播卡片主题'],'K1主题仍为原场直播甲');
 }
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-group-session-card-paths.mjs`)}));
