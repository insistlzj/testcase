import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import fs from 'node:fs/promises';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const lines=(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8')).split('\n');
function author(r,page,extraction,index){
 if(!['BR-3D99F3BC5CB68B','BR-EA86672FB9F7F5'].includes(r.规则标识))return [];
 const proof=[];let key='';for(const [i,line]of lines.entries()){if(line.startsWith('## '))key=line.split(' ')[1];if(line.startsWith('[当前批注原文]')&&((key==='guild-leave-review-detail.html'&&line.includes('通过 -> 立即结束当前直播'))||(key==='guild-host-detail.html'&&line.includes('移除主播'))))proof.push({路径:r.来源[0].路径,SHA256:r.来源[0].SHA256,位置:`MainBasis统一需求文档.md:${i+1}`,原文:line,页面:key,证据类型:'MainBasis当前批注'});}
 proof.push(...extraction.规则.filter(x=>x.页面[0]==='live-end-viewer.html'&&x.字段==='直播结束状态').flatMap(x=>x.来源));
 const out=[];for(const approved of [true,false]){
  const action=approved?'对H1退会申请L1二次确认通过':'在G1所属H1主播详情确认移除H1';
  const state={共同业务对象:'H1当前普通房直播场次S1',来源状态:'S1正在直播',触发动作:approved?'公会长C1确认通过H1退会申请L1':'公会长C1确认移除在播主播H1',执行角色:'公会长C1本人',操作端:'公会App',目标状态:'S1已结束',观察端:['用户App','公会App','管理后台']};
  out.push({执行角色:'普通观众U2本人',目标端:'用户App',入口:index.页面['live-end-viewer.html'].file,页面:['live-end-viewer.html'],验证子项:approved?'公会通过在播H1退会后观众看到S1结束':'公会移除在播H1后观众看到S1结束',场景:'验证公会关系处理对正在直播场次的终止结果',用例类型:'业务流程',用例契约:{前置条件:['普通观众U2(ID1002)本人正常登录，普通账号正常；触发前正在H1(ID3001，主播甲)普通房场次S1(ID7001)观看，实时播放正常；U2不是主播或房管，与H1无拉黑，无其他准入限制',
   '触发前H1有已认证主播身份、与启用G1的有效在会关系及双重直播权限；H1退会申请L1(ID8001)为待公会审核，本场尚未结束；公会长C1正常登录且可管理G1，处置和通知同步服务正常',
   '外部配合：公会长C1'+action+'，该次成功处置与状态通知同步已完成；处理期间H1没有主动结束、断流、平台关播、权限关闭或账号注销，无其他关系变更；不存在S2新场次，U2保持触发前在线客户端接收本场状态变化'],操作步骤:['查看本人当前直播页面的S1结束状态'],预期结果:['当前显示“主播甲 的直播已结束”']},入口证据:proof,外部配合:[{角色:'公会长C1本人',端:'公会App',动作:action,时点:'U2在线正常观看S1之后、本人本场观察前；公会处理及通知同步已完成',共同对象:'G1的H1在会关系、退会申请L1及当前场次S1',证据:[...r.来源,...proof].map((e,i)=>e.页面===(approved?'guild-leave-review-detail.html':'guild-host-detail.html')?i:-1).filter(i=>i>=0)}],状态转换:state});
 }
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-live-ending-after-guild-leave.mjs`)}));
