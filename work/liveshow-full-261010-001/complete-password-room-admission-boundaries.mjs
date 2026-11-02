import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const k=r.页面[0],t=r.条款;if(k!=='views/live-room/password-room-restricted.html')return [];
 const out=[],base=['普通观众U1本人已登录，账号正常、与主播H1不存在双向拉黑，本场未被踢出；成员限制关闭','H1当前有效密码房场次S1持续直播，当前有效密码1234；U1当前未通过本次准入，来源为首页直播卡片，密码校验服务正常'];
 const add=(point,value,result,key=k,extra=[])=>out.push({执行角色:'观众',目标端:'用户App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:`验证密码房准入在${point}条件下的结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...extra],操作步骤:['从首页点击H1当前S1密码房直播卡片',`输入房间密码${value}`,'提交密码准入请求','查看准入结果'],预期结果:[result]},入口证据:extraction.规则.filter(x=>['live-plaza.html','live-room.html'].includes(x.页面[0])&&/密码|卡片|进入/.test(x.条款)).flatMap(x=>x.来源)});
 if(t==='密码格式有效但不正确 -> 保留输入并提示“密码错误，请重新输入”'){
  add('格式合法错误密码给出明确提示','5678','提示“密码错误，请重新输入”');
  add('格式合法错误密码保留本次输入','5678','密码输入框仍保留5678');
 }
 if(t==='密码不是 4-12 个数字 -> 保留输入并提示“密码必须是4-12个数字”')for(const value of ['123','1234567890123','12a4']){
  add(`观众密码${value}违反格式提示`,value,'提示“密码必须是4-12个数字”');
  add(`观众密码${value}校验失败保留输入`,value,`密码输入框仍保留${value}`);
 }
 if(t==='密码正确 -> 进入直播间')add('正确当前密码进入本场直播','1234','当前显示S1观众直播画面','live-room.html');
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-password-room-admission-boundaries.mjs`)}));
