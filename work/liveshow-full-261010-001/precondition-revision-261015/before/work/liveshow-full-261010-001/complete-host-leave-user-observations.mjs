import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import fs from 'node:fs/promises';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const formalLines=(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8')).split('\n');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-detail.html'||r.条款!=='退会通过或被公会移除 -> 退出公会并失去主播身份')return [];
 const out=[];
 for(const approved of [true,false]){
  const action=approved?'对H1退会申请L01二次确认通过':'在主播详情确认移除H1',proofKey=approved?'guild-leave-review-detail.html':'guild-host-detail.html';
  const proofText=approved?'1. 通过 -> 立即结束当前直播、解除公会关系并失去主播身份。':'移除主播';
  let sourceKey='',evidence=[];for(const [n,line]of formalLines.entries()){if(line.startsWith('## '))sourceKey=line.split(' ')[1];if(sourceKey===proofKey&&line.startsWith('[当前批注原文]')&&line.includes(proofText))evidence.push({路径:r.来源[0].路径,SHA256:r.来源[0].SHA256,位置:`MainBasis统一需求文档.md:${n+1}`,原文:line,页面:proofKey,证据类型:'MainBasis当前批注',证明内容:'当前公会端对主播的退会或移除触发动作'});}
  const pre=['执行者为H1本人(ID1001)，当前用户App会话正常、账号未封禁；此前认证通过且与G1关系有效','H1已有待公会审核退会申请L01、已结束历史场次S0，当前没有直播；H1原昵称用户甲、真实金币120，退会处理期间无消费、退款、奖励或个人资料修改',`外部配合公会长A1${action}，操作成功后已同步本人资料与公会关系；不触发账号封禁或注销`];
  const add=(point,key,steps,result)=>out.push({执行角色:'原主播本人',目标端:'用户App',页面:[key],入口:index.页面[key].file,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证公会${approved?'通过退会':'直接移除'}后H1本人${point}的结果`,用例类型:'业务流程',外部配合:[{角色:'公会长',端:'公会App',动作:action,时点:'本条进入本人我的页之前',共同对象:'H1与G1关系及退会申请L01',证据:[r.来源.length]}],入口证据:[...evidence,...extraction.规则.filter(x=>['profile.html','host-center-pending.html','guild-application-records.html','guild-management.html'].includes(x.页面[0])&&/无主播身份|点击|公会|金币|用户 ID/.test(x.条款)).flatMap(x=>x.来源)]});
  if(!evidence.length)throw Error('公会外部配合动作缺少当前MainBasis来源');
  add(`${approved?'通过退会':'移除主播'}后我的公会显示已退出`,'guild-detail.html',['进入本人我的页','点击公会中心入口','点击我的公会入口','点击G1公会详情','查看当前账号与G1的关系状态'],'当前账号与G1的关系为已退出');
  add(`${approved?'通过退会':'移除主播'}后开播进入申请页`,'host-center-pending.html',['进入本人我的页','点击开始直播入口','查看当前页面'],'当前页面为申请成为主播页');
  add(`${approved?'通过退会':'移除主播'}后仍保留本人用户ID`,'profile.html',['进入本人我的页','查看本人用户ID'],'本人用户ID仍为1001');
  add(`${approved?'通过退会':'移除主播'}后仍保留原真实金币`,'profile.html',['进入本人我的页','查看真实金币余额'],'本人真实金币余额仍为120金币');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-host-leave-user-observations.mjs`)}));
