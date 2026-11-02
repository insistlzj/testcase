import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-messages.html')return [];
 const base=['公会长A1本人正常登录公会App，当前管理启用G1，可访问本会运营消息；平台业务时钟为2026年10月13日18:00，查询期间没有并发发送、修改或成员变更',
 'G1只有本条两笔已发送记录：M1于2026年10月13日10:15:20发送文字NAV-M01给指定主播H1(ID1001，主播甲)；M2于同日11:30:40发送文字NAV-M02给全体主播；H1、H2(ID1002，主播乙)为G1当前两名在会主播；M1、M2没有图片'];
 const proof=extraction.规则.filter(x=>['guild-messages.html','guild-message-compose.html','guild-message-detail.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const make=(point,steps,result,key='guild-messages.html')=>({执行角色:'查看本公会消息记录的公会长A1本人',目标端:'公会App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:`验证本会消息列表的${point}`,用例类型:'功能需求',用例契约:{前置条件:base,操作步骤:['进入G1运营消息列表',...steps],预期结果:[result]},入口证据:proof});
 if(r.字段==='发送对象'&&r.条款==='全体主播，或指定主播名称和主播 ID')return [make('消息列表指定对象显示H1名称',['查看正文NAV-M01所在记录的发送对象名称'],'发送对象名称为主播甲'),make('消息列表指定对象显示H1ID',['查看正文NAV-M01所在记录的发送对象ID'],'发送对象ID为1001'),make('消息列表全体对象显示全体主播',['查看正文NAV-M02所在记录的发送对象'],'发送对象显示全体主播')];
 if(r.字段==='发送时间'&&r.条款==='本次消息实际发送时间')return [make('消息列表M1采用实际发送时刻',['查看正文NAV-M01所在记录的发送时间'],'发送时间为2026年10月13日10:15:20')];
 if(r.条款==='新建 -> 进入发送页')return [make('消息列表新建入口进入发送页',['点击新建入口','查看当前消息发送页'],'进入G1新建运营消息发送页','guild-message-compose.html')];
 if(r.条款==='点击消息记录 -> 进入消息详情')return [make('消息列表M1入口保留所选正文',['点击正文NAV-M01所在消息记录','查看消息详情正文'],'消息详情正文为NAV-M01','guild-message-detail.html')];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-message-list-fields-and-entry-targets.mjs`)}));
