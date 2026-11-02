import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='用户App'||r.页面[0]!=='profile-edit.html')return [];
 const base={执行角色:'普通用户U1本人',目标端:'用户App',页面:r.页面,入口:page.file,入口证据:currentPageEvidence(['profile.html','profile-edit.html'])};
 const out=[];
 if(r.规则标识==='BR-68E6FC087E5174')for(const [field,n] of [['昵称',20],['签名',80],['地区',30]])out.push({...base,验证子项:`本人${field}超长输入不增加提示`,场景:'验证个人资料输入长度上限不新增提示',用例类型:'逻辑校验',用例契约:{前置条件:['U1正常登录可编辑本人资料，当前页面没有错误提示，本条只输入列明字段'],操作步骤:['进入我的页面','点击编辑资料入口',`清空${field}输入框`,`输入${field}文本${'甲'.repeat(n+1)}`,'查看当前页面本次输入提示'],预期结果:[`本次超过${field}长度上限的输入未增加提示`]}});
 for(const field of ['头像','昵称']){
  const old=field==='头像'?'本轮U1.jpg':'Alpha2001',next=field==='头像'?'本轮U1-new.jpg':'Beta2001';
  const prep=['U1(ID2001)正常登录，原已保存头像为本轮U1.jpg、昵称为Alpha2001；两张头像图片内容不同且可正常解码，昵称与其他必填资料合法，无并发修改','本条只修改'+field+'；测试合规服务能按本次请求返回列明结果，测试故障不影响本人资料读取服务'];
  const modify=field==='头像'?['点击修改头像按钮','上传本轮test-fixtures/U1-new.jpg图片']:['清空昵称输入框','输入昵称Beta2001'];
  const make=(kind,condition,tail,result)=>({...base,验证子项:`本人${field}${kind}`,场景:'验证本人资料修改后的合规保存结果',用例类型:kind.includes('异常')||kind.includes('不合规')?'异常用例':'业务流程',用例契约:{前置条件:[...prep,condition],操作步骤:['进入我的页面','点击编辑资料入口',...modify,'点击保存按钮',...tail],预期结果:[result]}});
  if(r.规则标识==='BR-C750ED24FF670E')out.push(make('合规校验中加载状态','本次合规请求已发起但服务响应受控延迟，检查时尚未返回',['查看保存请求等待期间的加载状态'],'合规校验响应返回前显示loading状态'));
  if(r.规则标识==='BR-0FB9D1126B5EA4')out.push(make('合规通过保存当前新值','本次合规服务返回校验成功，资料保存服务正常成功',['重新进入本人编辑资料页面',`查看本人已保存${field}`],`本人已保存${field}为${next}`));
  if(r.规则标识==='BR-CACFC546874CD5')out.push(make('不合规提示','本次合规服务返回校验失败',['查看本次保存提示'],'显示提示“头像或昵称不合规”'));
  if(r.规则标识==='BR-4DE10655A30BD3')out.push(make('网络异常提示','本次合规请求发生受控网络异常，尚未成功保存',['查看本次保存提示'],'显示提示“网络异常，请重试”'));
  if(r.规则标识==='BR-34F014D8980BF6')for(const kind of ['不合规','网络异常']){
   const condition=kind==='不合规'?'本次合规服务返回校验失败':'本次合规请求发生受控网络异常，尚未成功保存';
   out.push(make(`${kind}保留编辑值`,condition,[`查看当前编辑页面${field}编辑内容`],`当前编辑页面保留${field}${next}`));
   out.push(make(`${kind}未覆盖已保存资料`,condition,['点击编辑资料页面返回按钮',`查看我的页面本人${field}`],`我的页面本人${field}仍为原已保存${old}`));
  }
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-profile-compliance-outcomes.mjs`)));
