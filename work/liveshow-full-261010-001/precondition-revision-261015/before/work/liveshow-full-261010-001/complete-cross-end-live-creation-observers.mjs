import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const user=JSON.parse(await fs.readFile(`${family}/user/source-rule-extraction.json`)),states=JSON.parse(await fs.readFile(`${family}/reviewed-state-transitions.json`));
const userProof=user.规则.filter(r=>r.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')&&((r.页面[0]==='start-live-settings.html'&&r.条款.includes('已授权时创建新场次'))||(r.页面[0]==='live-end-host.html'&&r.条款==='结束后关闭当前场次'))).flatMap(r=>r.来源);assert.ok(userProof.some(e=>e.页面==='start-live-settings.html'));assert.ok(userProof.some(e=>e.页面==='live-end-host.html'));
for(const end of ['guild','admin']){
 function author(r,page,extraction,index){
  if(r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
  if(end==='guild'&&(r.页面[0]!=='guild-host-data.html'||r.条款!=='每次开播创建一个新场次'))return [];
  if(end==='admin'&&(r.页面[0]!=='admin-live-management.html'||r.字段!=='直播场次 ID'||r.条款!=='每次开播唯一'))return [];
  const endName=end==='guild'?'公会App':'管理后台',target=end==='guild'?'guild-live-gift-detail.html':'admin-live-management.html',actor=end==='guild'?'公会长A1本人':'有直播场次查看权限的平台管理员A1本人';
  const targetProof=extraction.规则.filter(x=>[r.页面[0],target].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),proof=[...targetProof,...userProof];
  return ['普通房','门票房','密码房'].map(kind=>{
   const st=states.状态转换.find(t=>t.共同业务对象===`主播H1本次${kind}新直播场次`&&t.目标状态==='本次新直播场次已实际开始');assert.ok(st);
   const external=`主播H1本人在用户App选择${kind}、主题新乙和启用分类C2新类乙，门票房选择启用P2二十金币、密码房输入1234；使用已授权设备开始直播，3秒倒计时后进入本人直播页，再点击结束直播并确认`;
   const joined=[...r.来源,...proof],citations=joined.map((e,i)=>userProof.some(p=>p.位置===e.位置&&p.SHA256===e.SHA256)?i:-1).filter(i=>i>=0);assert.ok(citations.length);
   return {执行角色:actor,目标端:endName,页面:[target],入口:index.页面[target].file,验证子项:`${end==='guild'?'公会':'后台'}观察${kind}新场次ID不沿用S0`,场景:'核对已授权主播开播在本端形成独立的新场次记录',用例类型:'业务流程',入口证据:proof,状态转换:Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,st[k]])),状态转换标识:st.状态转换标识,
    外部配合:[{角色:'主播H1本人',端:'用户App',动作:external,时点:'本端观察者读取本次新场次之前',共同对象:st.共同业务对象,证据:citations}],
    用例契约:{前置条件:[`${actor}已使用当前有效会话；H1(ID1001)与G1公会本次有效关系自2026年10月1日起持续；H1账号可用、认证通过，平台及公会直播权限开启，当前没有直播或连麦；相机及麦克风权限已授予，推流、记录同步及查询服务正常`,
    '业务日期为2026年10月13日；H1此前仅有10月12日已结束场次S0，实际ID已记为ID0；本条没有并发开播、关系或平台配置变更；C2新类乙、三种房型开关、P2二十金币均启用，本端已选择仅H1及10月13日范围',
    `外部配合：${external}`],操作步骤:end==='guild'?['进入公会主播直播场次列表','查看当日H1主题新乙的新场次记录','点击主题新乙记录进入直播场次详情','查看本场唯一场次ID','对比本场ID与原场次ID0']:['进入后台直播场次列表','点击查询按钮','查看H1主题新乙记录的直播场次ID','对比本场ID与原场次ID0'],预期结果:['本次新场次ID不同于ID0']}};
  });
 }
 console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-cross-end-live-creation-observers.mjs`)}));
}
