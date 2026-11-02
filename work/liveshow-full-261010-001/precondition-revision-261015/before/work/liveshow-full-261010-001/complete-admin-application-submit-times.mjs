import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',states=JSON.parse(await fs.readFile(`${family}/reviewed-state-transitions.json`)).状态转换;
function author(r,page){
 if(r.规则标识!=='BR-F555994D96E55E')return [];
 const proof=currentPageEvidence(['admin-host-review.html','guild-application-form.html','guild-join-review-detail.html']);
 const pre=['P1为已登录且具有平台主播认证申请查询权限的管理员；C1为启用公会G1(ID3001，AlphaGuild)的有效公会长；U1(ID1001，Alpha)为正常普通用户，尚未入会，不是运营账号','业务时钟为2026年10月13日；申请、审核及查询服务正常，后台其他筛选条件均为空，没有并发申请、处理或公会停用'];
 const query=['进入平台主播审核列表','点击待审核状态按钮','清空主播昵称或ID输入框','输入主播ID1001','清空公会昵称或ID输入框','输入公会ID3001','点击查询按钮'];
 const make=(point,extra,result,steps=[...query,'查看本次申请J1提交时间'])=>({执行角色:'平台管理员P1本人',目标端:'管理后台',页面:r.页面,入口:page.file,入口证据:proof,验证子项:point,场景:'验证平台申请的准入阶段及本单提交时间',用例类型:'业务流程',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]}});
 const items=[
  make('首次申请平台提交时间取公会初审完成时点',['J1为U1首次入会申请，用户于本日09:00提交，C1于本日10:00完成公会通过确认并提交平台；J1当前等待平台审核，平台尚未处理'],'J1提交时间为2026年10月13日10:00'),
  make('新申请平台提交时间不采用旧单时点',['旧申请J0已于2026年10月12日被平台驳回且只读保留；J0原提交平台时间为2026年10月11日15:00；U1重新申请生成J1，用户于本日09:30提交新单，C1于本日10:30通过J1并提交平台；J1尚未由平台审核'],'J1提交时间为2026年10月13日10:30'),
 ];
 const first=states.find(s=>s.状态转换标识==='ST-ADBEC4FDA64C1AAB');
 const item=make('首次提交待公会申请不进入平台待审核',['U1触发前没有任何入会申请或处理中申请；本条由U1本人在用户App提交向G1的首次申请J1；有效测试材料为姓名Alpha User、联系电话+6281234567890、本人照片及KTP正反两张可读取测试图片，类型为KTP且年龄26岁；C1和平台尚未审核J1','外部配合：用户提交入会申请'],'平台待审核列表不包含申请J1',[...query,'查看本次申请J1的查询结果']);
 item.状态转换标识=first.状态转换标识;item.状态转换=Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,first[k]]));
 item.外部配合=[{角色:first.执行角色,端:first.操作端,动作:first.触发动作,时点:'P1进行本条查询之前',共同对象:first.共同业务对象,证据:[...r.来源,...proof].map((_,i)=>i)}];
 items.push(item);return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-application-submit-times.mjs`)));
