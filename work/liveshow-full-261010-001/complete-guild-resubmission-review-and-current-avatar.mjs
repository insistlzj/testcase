import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const out=[],key=r.页面[0],add=(point,pre,steps,result)=>out.push({执行角色:'公会长C1本人',目标端:'公会App',入口:page.file,入口证据:currentPageEvidence([key]),验证子项:point,场景:`验证本公会申请记录的${point}`,用例类型:'功能需求',用例契约:{前置条件:['公会长C1本人正常登录，当前管理启用公会G1，具备本公会入会及退会申请查询、处理权限；无并发审核、关系或资料变更',...pre],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-37E91DA8E35200')add('退会申请头像取主播当前资料',['H1(ID500001)是G1当前主播，有一笔待审核退会申请L1；原头像为本轮test-fixtures/P2.jpg，当前生效头像为本轮test-fixtures/P1.jpg；两张图片均为本轮实际测试素材'],['进入本公会退会申请L1详情','查看申请人H1的头像'],'申请人H1头像为当前生效的本轮P1.jpg');
 if(r.规则标识==='BR-879F89700E263D')for(const old of ['公会驳回','平台驳回']){
  const pre=[`U1(ID2001)旧入会申请J1已${old}并结束，U1仍为普通用户且未加入任何公会；J1历史结果只读保留`,`U1随后已重新提交针对G1的独立新单J2，J2与J1编号不同，当前尚未由公会处理；本条C1仅操作公会App，不代替U1提交申请`];
  add(`${old}旧单后新J2仍待公会审核`,pre,['进入本公会新入会申请J2详情','查看J2当前处理阶段'],'新申请J2当前阶段为待公会审核');
  add(`${old}旧单后新J2通过须二次确认`,pre,['进入本公会新入会申请J2详情','点击通过按钮','查看本次审核确认弹窗'],'显示针对新申请J2的通过二次确认弹窗');
  add(`${old}旧单后新J2驳回入口仍可操作`,pre,['进入本公会新入会申请J2详情','点击驳回按钮','查看本次驳回理由输入弹窗'],'显示针对新申请J2的可选驳回理由输入弹窗');
 }
 if(r.规则标识==='BR-BC9DDFAEE9B1E3'){
  const pre=['U1(ID2001)向G1提交本次申请J1，本条只查看J1详情，不将其他申请的审核进度混入'];
  add('本次入会流程显示四个业务节点',[...pre,'J1当前待公会初审，申请服务正常'],['进入本公会入会申请J1详情','查看本单审核进度的业务节点'],'本单审核进度包含用户提交、公会审核、平台审核、成为主播四个业务节点');
  add('平台终审通过后到达成为主播阶段',[...pre,'J1已经公会初审和平台终审通过，U1已取得G1主播身份；相关结果同步完成'],['进入本公会入会申请J1详情','查看本单当前处理阶段'],'本单当前已到达成为主播阶段');
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-resubmission-review-and-current-avatar.mjs`)));
