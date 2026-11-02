import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.规则标识!=='BR-499DDB59EFC17A')return [];
 const base='U1(ID2001,本人甲)正常登录用户App，所有测试账号状态正常；通知查询正常，没有并发关注、好友处理或通知生成；各账号昵称唯一且本条数据均属于相应账号真实发生的已生成通知',foreign='U20另有U21新增关注通知及U22发来的好友申请，均仅发送给U20；U1向U10发出的好友申请仍待处理，没有同意、拒绝或失效结果；这些事件不属于U1已收到的通知或发出申请的处理结果',follow='U2(ID2002,关注甲)关注U1，已为U1生成本次新增关注通知；无其他关注通知',received='U1收到了U3(ID2003,申请甲)、U4(ID2004,申请乙)、U5(ID2005,申请丙)、U6(ID2006,申请丁)四笔独立好友申请；四笔原通知状态依次为待处理、已同意、已拒绝、已失效，已处理记录仍保留；每个状态属于不同申请人，没有同一双方重复待处理申请',sent='U1向U7(ID2007,结果甲)、U8(ID2008,结果乙)、U9(ID2009,结果丙)发出三笔独立申请，对方分别同意、拒绝及发生失效，本人已收到三笔对应处理结果通知',fs='关注甲的新增关注',rs='申请甲的待处理好友申请、申请乙的已同意好友申请、申请丙的已拒绝好友申请及申请丁的已失效好友申请',ss='结果甲的同意结果、结果乙的拒绝结果及结果丙的失效结果';
 return [
  ['本人互动通知只列收到的新增关注',[follow,'本条U1没有收到的好友申请记录或发出申请的处理结果'],'当前互动通知事件集合仅为'+fs],
  ['本人收到好友申请覆盖四种处理状态',[received,'本条U1没有新增关注通知或发出申请的处理结果'],'当前互动通知事件集合仅为'+rs],
  ['本人发出申请只列三种处理结果',[sent,'本条U1没有新增关注通知或收到的好友申请通知'],'当前互动通知事件集合仅为'+ss],
  ['本人三类互动事件并存不混其他账号',[follow,received,sent],'当前互动通知事件集合仅为'+fs+'、'+rs+'、'+ss]
 ].map(([point,data,result])=>({执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,入口证据:currentPageEvidence(['interaction-notifications.html']),验证子项:point,场景:'验证互动通知覆盖本人收到事件及本人发出申请的结果，排除其他账号与未处理发出申请',用例类型:'功能需求',用例契约:{前置条件:[base,...data,foreign,'除本条列出的事件外，U1没有其他互动通知；不通过通知列表中的不可见内部通知ID识别记录，使用通知类型、对方昵称及已显示状态核对'],操作步骤:['进入本人互动通知页','查看通知事件类型、对方昵称及处理状态'],预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-interaction-notification-owned-event-range.mjs`)));
