import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
const normal='U1(ID2001)本人正常登录用户App；公会查询服务正常，没有并发入会、退会、移除或申请审核；公会G1(ID3001,公会甲)、G2(ID3002,公会乙)、G3(ID3003,公会丙)、G4(ID3004,公会丁)、G5(ID3005,公会戊)、G6(ID3006,公会己)均有独立记录';
const history='U1历史申请G3已被驳回且未入会，G4历史申请已失效且未入会，G5历史入会已通过后退会成功，当前已退出；U2(ID2002)申请G6且处理中，U1从未申请G6；除本条列出的记录外U1没有其他公会申请或关系';
const multi='U1无主播身份且未加入任何公会，仅有一笔处理中入会申请J3；与G1的历史依次为J1入会驳回(2026年9月1日)、J2入会通过(9月2日)、L1退会通过(9月10日)、J3入会待公会审核(10月12日)；均为U1与G1的独立申请，没有沿用旧单状态';
function author(r,page,indexRules,index){
 if(page.endName!=='用户App'||page.file.split('/').at(-1)!=='guild-application-records.html')return [];
 const out=[],add=(point,pre,steps,result,dest='guild-application-records.html')=>out.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:[dest],入口:page.file,入口证据:currentPageEvidence(['guild-application-records.html',...(dest==='guild-detail.html'?['guild-detail.html']:[])]),验证子项:point,场景:'验证本人公会关系按账号归属及当前关系展示并保留旧申请',用例类型:'功能需求',用例契约:{前置条件:[normal,...pre],操作步骤:['进入本人我的公会页',...steps],预期结果:[result]}});
 if(r.规则标识==='BR-C8E749BE325B40'){
  add('申请中本人公会集合排除其他账号',['U1无主播身份或在会关系，当前仅G1的入会申请处理中',history],['查看当前公会卡片的公会ID集合'],'公会卡片ID集合仅为3001、3003、3004及3005');
  add('已入会本人公会集合保留历史三种状态',['U1已认证并加入G2，没有处理中入会申请',history],['查看当前公会卡片的公会ID集合'],'公会卡片ID集合仅为3002、3003、3004及3005');
 }
 if(r.规则标识==='BR-88D962AFC0A9EE')for(const [kind,state]of [['失效','U1申请G1后因目标公会停用而已失效，未加入任何公会'],['退出','U1曾申请并加入G1后成功退会，当前已退出且没有其他在会关系']])add(`${kind}后本人旧公会卡片保留`,[state,'G1是U1唯一申请过的公会；目前无其他公会卡片'],['查看当前公会卡片的公会ID集合'],'公会卡片ID集合仅为3001');
 if(r.规则标识==='BR-9188DEB7D64F43'){
  add('同一公会四笔申请仅一张卡片',[multi,'本条U1仅申请过G1'],['查看G1的公会卡片数量'],'G1的公会卡片数量为1');
  add('同公会入退申请归入所选详情',[multi,'本条U1仅申请过G1'],['点击G1公会卡片','查看所选公会详情的申请时间轴标识集合'],'申请时间轴标识集合仅为J1、J2、L1及J3','guild-detail.html');
 }
 if(r.规则标识==='BR-302126DAE4073E'){
  add('最新入会处理中卡片不沿用旧退会通过',[multi,'本条U1仅申请过G1'],['查看G1卡片的当前关系状态'],'G1卡片关系状态为申请中');
  add('退会申请中卡片仍为已加入',['U1已认证并加入G1，当前L2退会申请待公会审核；没有其他在会关系或处理中入会申请'],['查看G1卡片的当前关系状态'],'G1卡片关系状态为已加入');
 }
 if(r.规则标识==='BR-924D7BA239E75B')add('退会驳回卡片不改为已驳回',['U1已认证并加入G1，最近一次L2退会申请已被公会驳回，当前仍在G1；没有其他在会关系或处理中申请'],['查看G1卡片的当前关系状态'],'G1卡片关系状态为已加入');
 if(r.规则标识==='BR-3F9EAF292F733F'){
  add('公会卡片打开所选G1详情标识',[multi,'本人记录另含G2的已退出历史；G2当前名称公会乙'],['点击G1公会卡片','查看详情的公会ID'],'详情公会ID为3001','guild-detail.html');
  add('公会卡片进入详情保持当前关系',[multi,'本人记录另含G2的已退出历史；G2当前名称公会乙'],['点击G1公会卡片','查看详情的公会关系'],'详情公会关系为申请中','guild-detail.html');
  add('公会卡片进入详情保留四笔时间轴',[multi,'本人记录另含G2的已退出历史；G2当前名称公会乙'],['点击G1公会卡片','查看详情的申请时间轴标识集合'],'申请时间轴标识集合仅为J1、J2、L1及J3','guild-detail.html');
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-my-guild-record-ownership-and-history.mjs`)));
