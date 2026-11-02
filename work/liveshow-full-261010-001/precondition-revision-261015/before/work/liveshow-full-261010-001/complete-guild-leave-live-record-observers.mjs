import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const formal=(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8')).split('\n');
function author(end){return (r,page,extraction,index)=>{
 if(end==='guild'&&!(r.页面[0]==='guild-host-detail.html'&&r.字段==='直播次数'&&r.条款==='当前主播在本公会关系有效期间完成的直播场次数'))return [];
 if(end==='admin'&&!(r.页面[0]==='admin-live-detail.html'&&r.字段==='直播状态'))return [];
 const publicProof=[];let key='';for(const [i,line]of formal.entries()){if(line.startsWith('## '))key=line.split(' ')[1];if(line.startsWith('[当前批注原文]')&&((key==='guild-leave-review-detail.html'&&line.includes('通过 -> 立即结束当前直播'))||(key==='guild-host-detail.html'&&line.includes('移除主播'))||(key==='guild-member-list.html'&&/历史退会主播|点击主播 ->/.test(line))))publicProof.push({路径:r.来源[0].路径,SHA256:r.来源[0].SHA256,位置:`MainBasis统一需求文档.md:${i+1}`,原文:line,页面:key,证据类型:'MainBasis当前批注'});}
 const result=[];for(const approved of [true,false]){
  const action=approved?'对H1退会申请L1二次确认通过':'在G1所属H1主播详情确认移除H1';
  const common=['触发前H1(ID3001，主播甲)有已认证主播身份、与启用G1的有效在会关系及双重直播权限；当前普通房S1(ID7001)正在直播；退会申请L1(ID8001)为待公会审核，没有其他关系、权限或账号处置',
   '本次业务日期2026年10月14日；H1当天09:00在G1有效关系期间开播S1，H1本公会历史仅S1一场，触发前没有任何已完成场次；H1没有主动结束或断流，平台不执行关播，处置和查询同步正常，期间没有S2新场次'];
  const core={共同业务对象:'H1当前普通房直播场次S1',来源状态:'S1正在直播',触发动作:approved?'公会长C1确认通过H1退会申请L1':'公会长C1确认移除在播主播H1',执行角色:'公会长C1本人',操作端:'公会App',目标状态:'S1已结束',观察端:['用户App','公会App','管理后台']};
  if(end==='guild')result.push({执行角色:'公会长C1本人',目标端:'公会App',入口:page.file,页面:['guild-host-detail.html'],验证子项:approved?'公会通过在播退会后H1完成场次变一':'公会移除在播H1后完成场次变一',场景:'验证公会本人处理在播主播关系后原公会历史场次完成统计',用例类型:'业务流程',用例契约:{前置条件:['公会长C1本人正常登录，可管理启用G1及审核L1、移除H1和查看本公会历史主播数据；本条仅操作C1自己的公会端',...common],操作步骤:[...(approved?['进入G1的H1退会申请L1详情','点击通过按钮','点击二次确认中的通过按钮']:['进入G1的H1主播详情','点击管理按钮','点击移除主播按钮','点击二次确认中的移除按钮']),'进入G1成员列表','选择已退会状态','输入主播ID3001','点击H1主播记录','查看H1本公会数据中心直播次数'],预期结果:['H1在G1关系有效期间已完成直播次数为1']},入口证据:[...publicProof,...currentPageEvidence(['guild-member-list.html','guild-leave-review-detail.html','guild-host-detail.html'])],状态转换:core,投影类型:'触发动作',投影依据:{触发操作步骤:approved?['点击通过按钮','点击二次确认中的通过按钮']:['点击移除主播按钮','点击二次确认中的移除按钮'],结果观察端:['用户App','公会App','管理后台']}});
  else{
   const proof=[...publicProof,...currentPageEvidence(['admin-live-management.html','admin-live-detail.html'])];
   result.push({执行角色:'平台管理员P1本人',目标端:'管理后台',入口:page.file,页面:['admin-live-detail.html'],验证子项:approved?'后台观察公会通过退会后S1已结束':'后台观察公会移除H1后S1已结束',场景:'验证公会关系处理后平台单场直播状态的结果投影',用例类型:'业务流程',用例契约:{前置条件:['平台管理员P1本人正常登录且有直播场次和详情查询权限；本条只查询，不执行平台关播、账号封禁或权限修改',...common,'外部配合：公会长C1'+action+'，操作成功与数据同步已完成；查询范围没有其他过滤条件，结束历史S1仍保留'],操作步骤:['进入管理后台直播场次页面','点击重置按钮','输入直播场次ID7001','点击查询按钮','点击S1记录查看入口','查看S1直播状态'],预期结果:['S1直播状态为已结束']},入口证据:proof,外部配合:[{角色:'公会长C1本人',端:'公会App',动作:action,时点:'S1仍在直播且L1待审核时执行；平台本人查询前公会处置和数据同步已完成',共同对象:'G1的H1关系、L1及直播场次S1',证据:[...r.来源,...proof].map((e,i)=>e.页面===(approved?'guild-leave-review-detail.html':'guild-host-detail.html')?i:-1).filter(i=>i>=0)}],状态转换:core});
  }
 }
 return result;
};}
for(const end of ['guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author(end),`${family}/complete-guild-leave-live-record-observers.mjs`)}));
