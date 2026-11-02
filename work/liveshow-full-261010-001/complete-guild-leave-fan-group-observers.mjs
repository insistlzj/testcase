import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const lines=(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8')).split('\n');
function author(r,page,extraction,index){
 if(r.规则标识!=='BR-804EC3C86EA4D3')return [];
 const proof=[];let key='';for(const [i,line]of lines.entries()){
  if(line.startsWith('## '))key=line.split(' ')[1];
  if(line.startsWith('[当前批注原文]')&&((key==='guild-leave-review-detail.html'&&line.includes('通过 -> 立即结束当前直播'))||(key==='guild-host-detail.html'&&line.includes('移除主播'))))proof.push({路径:r.来源[0].路径,SHA256:r.来源[0].SHA256,位置:`MainBasis统一需求文档.md:${i+1}`,原文:line,页面:key,证据类型:'MainBasis当前批注'});
 }
 const pages=['my-fan-clubs.html','message-center.html','fan-group-chat.html'];
 proof.push(...extraction.规则.filter(x=>pages.includes(x.页面[0])&&/团籍|群聊|粉丝群|群消息/.test(x.条款)&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),...currentPageEvidence(pages));
 return [true,false].flatMap(approved=>['card','list','history'].map(kind=>{
  const target=kind==='card'?pages[0]:kind==='list'?pages[1]:pages[2],action=approved?'对H1退会申请L1二次确认通过':'在G1所属H1主播详情确认移除H1';
  return {执行角色:'普通用户U2本人（原F1及有效F2成员视角）',目标端:'用户App',入口:index.页面[target].file,页面:[target],验证子项:`${approved?'通过退会':'移除主播'}解除F1${kind==='card'?'团籍卡片':kind==='list'?'群会话访问':'原群消息访问'}`,场景:'验证公会解除主播关系后原成员的粉丝团与群聊访问',用例类型:'业务流程',入口证据:proof,
   用例契约:{前置条件:['普通用户U2(ID1002)本人正常登录；触发前H1(ID3001，主播甲)是启用G1的已认证在会主播，拥有已创建的F1（甲团），L1(ID8001)待公会审核；H2(ID3002，主播乙)是启用G2的已认证在会主播，拥有F2（乙团）；H1和H2未直播或连麦',
    '触发前U2仅有F1和F2两条有效团籍，两群均可查看和发言；F1已有唯一群消息MSG1，正文“甲团原消息”；F2已有唯一群消息MSG2，正文“乙团保留消息”；两群会话均已在U2消息页粉丝团分类出现；U2未被禁言或拉黑，无全员禁言或平台群聊限制',
    '外部配合：公会长C1'+action+'，该次成功处置与粉丝团解散事件和客户端查询已完成同步；H1未注销或主动解散，U2未主动退团或被单独移出；H2及F2保持有效，无其他成员、消息、关系变更',
    ...(kind==='history'?['触发前U2已由F1卡片群聊入口打开并读取MSG1，保持App前台且未主动离开；处置后实际界面和导航由访问权限变化决定，不预设仍停留原群页或某句提示']:[])],
    操作步骤:kind==='card'?['进入U2本人我的页','点击粉丝团入口','查看本人全部粉丝团名称集合']:kind==='list'?['进入U2本人消息页','点击粉丝团分类','查看本类全部可访问群会话的最后消息正文集合']:['查看本人当前界面是否仍开放F1原MSG1正文'],
    预期结果:[kind==='card'?'本人粉丝团名称集合只包含乙团':kind==='list'?'本类可访问群会话的最后消息正文集合只包含“乙团保留消息”':'F1原MSG1正文“甲团原消息”不再向U2开放查看']},
   外部配合:[{角色:'公会长C1本人',端:'公会App',动作:action,时点:'U2具有有效F1团籍且已读取旧群消息时执行；本人查询前公会处置与解散事件同步完成',共同对象:'G1的H1关系、L1、H1创建的F1及U2团籍群籍',证据:[...r.来源,...proof].map((e,i)=>e.页面===(approved?'guild-leave-review-detail.html':'guild-host-detail.html')?i:-1).filter(i=>i>=0)}],
   状态转换:{共同业务对象:'H1创建的粉丝团F1及原成员U2的团籍群籍访问',来源状态:'F1有效，U2有F1有效团籍群籍并可读取MSG1',触发动作:approved?'公会长C1确认通过H1退会申请L1':'公会长C1确认移除在会主播H1',执行角色:'公会长C1本人',操作端:'公会App',目标状态:'F1解散，U2的F1团籍群籍及原消息访问解除',观察端:['用户App']}};
 }));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-guild-leave-fan-group-observers.mjs`)));
