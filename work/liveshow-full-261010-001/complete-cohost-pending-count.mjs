import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='live-room-host.html'||r.条款!=='新连麦邀请 -> 更新待处理数量')return [];
 const proof=extraction.规则.filter(x=>['live-room-host.html','views/live-room-host/cohost-hosts.html'].includes(x.页面[0])&&/当前仍有效的邀请数量|收到多个邀请|须正在直播|仅普通房/.test(x.条款)).flatMap(x=>x.来源);
 return [0,1].map(n=>{const actor=n===0?'H2':'H3',invite=n===0?'I1':'I2';return {执行角色:'接收邀请的在播主播H1本人',目标端:'用户App',入口:page.file,验证子项:`新连麦邀请使待处理数${n}变${n+1}`,场景:`验证H1已有${n}个有效邀请时收到一个新邀请后的数量`,用例类型:'逻辑校验',用例契约:{前置条件:['H1、H2、H3均正常登录并在各自普通房S1、S2、S3直播，三者均未连麦、无账号拉黑；邀请及同步服务正常，没有重复请求、其他邀请或处理动作',n===0?'本次新邀请前H1无待处理邀请': '本次新邀请前H1仅有H2发来的有效待处理邀请I1',`外部配合主播${actor}向H1成功发送唯一新邀请${invite}，同步完成后H1立即观察；原有有效邀请没有失效，尚未接受或拒绝任何邀请`],操作步骤:['查看当前直播间待处理连麦邀请数量'],预期结果:[`待处理连麦邀请数量为${n+1}`]},入口证据:proof,外部配合:[{角色:`在播主播${actor}本人`,端:'用户App',动作:`向在播主播H1成功发送连麦邀请${invite}`,时点:'H1本条读取待处理数之前，本次请求及同步均完成',共同对象:`H1待处理连麦邀请集合及新邀请${invite}`,证据:[0]}]};});
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-cohost-pending-count.mjs`)}));
