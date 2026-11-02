import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='用户App'||r.页面[0]!=='profile-edit.html')return [];
 const base={执行角色:'普通用户U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['profile.html','profile-edit.html'])};
 const pre=['U1(ID2001)正常登录，可编辑本人资料；资料读取、保存与合规校验服务正常，没有其他设备并发修改；本次受控业务日期为2026年10月13日，应用与服务端日期一致','U1原昵称Alpha2001、签名原签名、地区Jakarta、性别男、生日1990年1月2日，头像为本轮U1-new.jpg；本条只修改列明字段，其他字段不变，保存服务正常响应；涉及昵称时合规服务判定通过'];
 const make=(point,steps,result,extra=[])=>({...base,验证子项:point,场景:'验证本人资料的可选字段和合法保存边界',用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...extra],操作步骤:['进入我的页面','点击编辑资料入口',...steps,'点击保存按钮','重新进入本人编辑资料页面',`查看${point}对应字段当前已保存值`],预期结果:[result]}});
 if(r.规则标识==='BR-EED7D73F05B252')return [1,20].map(n=>make(`本人昵称${n}字符保存`,['清空昵称输入框',`输入昵称${'甲'.repeat(n)}`],`本人已保存昵称为${'甲'.repeat(n)}`));
 if(r.规则标识==='BR-27B90AD4AECEC5')return [0,1,80].map(n=>make(`本人签名${n}字符保存`,['清空签名输入框',...(n?[`输入签名${'乙'.repeat(n)}`]:[])],n?`本人已保存签名为${'乙'.repeat(n)}`:'本人已保存签名为空'));
 if(r.规则标识==='BR-0596E3BB9CAF5C')return [0,1,30].map(n=>make(`本人地区${n}字符保存`,['清空地区输入框',...(n?[`输入地区${'丙'.repeat(n)}`]:[])],n?`本人已保存地区为${'丙'.repeat(n)}`:'本人已保存地区为空'));
 if(r.规则标识==='BR-C7B08F1AE2142A')return ['男','女','不公开'].map(g=>make(`本人性别${g}保存`,[`选择性别${g}`],`本人已保存性别为${g}`));
 if(r.规则标识==='BR-A16953CDF2C463')return [make('本人生日选填清空保存',['清空生日输入框'],'本人已保存生日为空'),make('本人生日过去日期保存',['选择生日2000年10月13日'],'本人已保存生日日期为2000年10月13日'),make('本人生日当前日期保存',['选择生日2026年10月13日'],'本人已保存生日日期为2026年10月13日'),make('本人生日明日不得保存',['选择生日2026年10月14日'],'本人已保存生日不存在晚于2026年10月13日的日期')];
 return [];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-profile-field-save-boundaries.mjs`)));
