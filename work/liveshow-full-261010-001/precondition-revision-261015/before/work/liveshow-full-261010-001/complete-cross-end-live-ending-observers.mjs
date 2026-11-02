import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const user=JSON.parse(await fs.readFile(`${family}/user/source-rule-extraction.json`)),states=JSON.parse(await fs.readFile(`${family}/reviewed-state-transitions.json`));
const userProof=user.规则.filter(r=>r.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')&&((r.页面[0]==='start-live-settings.html'&&r.条款.includes('已授权时创建新场次'))||(r.页面[0]==='live-end-host.html'&&r.条款==='结束后关闭当前场次'))).flatMap(r=>r.来源);assert.ok(userProof.length);
for(const end of ['guild','admin']){
 function author(r,page,extraction,index){
  if(r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
  const target=end==='guild'?'guild-live-gift-detail.html':'admin-live-management.html';
  if(r.页面[0]!==target||r.字段!=='直播时长'||r.条款!==(end==='guild'?'本场累计时长':'已结束 = 结束时间 - 开播时间'))return [];
  const endName=end==='guild'?'公会App':'管理后台',actor=end==='guild'?'公会长A1本人':'有直播场次查看权限的平台管理员A1本人';
  const proof=[...extraction.规则.filter(x=>[target,'guild-host-data.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),...userProof];
  return ['普通房','门票房','密码房'].map(kind=>{
   const st=states.状态转换.find(t=>t.共同业务对象===`主播H1本次${kind}新直播场次`&&t.目标状态==='本次新直播场次记录已结束（已记录结束时间）');assert.ok(st);
   const external=`主播H1本人在用户App使用已授权设备实际开始${kind}直播，新场次S1服务端开始时间为2026年10月13日18:00；H1本人在18:05点击结束直播并确认，S1服务端结束时间为18:05`;
   const joined=[...r.来源,...proof],citations=joined.map((e,i)=>userProof.some(p=>p.位置===e.位置&&p.SHA256===e.SHA256)?i:-1).filter(i=>i>=0);
   return {执行角色:actor,目标端:endName,页面:[target],入口:index.页面[target].file,验证子项:`${end==='guild'?'公会':'后台'}观察${kind}主动结束后五分钟时长`,场景:'验证主播主动结束后本端记录采用该场次最终直播时长',用例类型:'业务流程',入口证据:proof,
    状态转换:Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,st[k]])),状态转换标识:st.状态转换标识,
    外部配合:[{角色:'主播H1本人',端:'用户App',动作:external,时点:'本端观察者查询S1之前',共同对象:st.共同业务对象,证据:citations}],
    用例契约:{前置条件:[`${actor}已使用当前有效会话；H1(ID1001)与G1公会有效关系自2026年10月1日起持续；H1账号及认证有效、平台与公会直播权限开启；相机和麦克风已授权，推流及记录同步服务正常`,
     '测试服务使用统一可控业务时钟；本端读取时间固定为2026年10月13日18:10，S1全部结束记录已同步；H1当日只有S1，无其他场次或并发变更；三种房型均启用，门票房采用启用P2二十金币，密码房采用1234；本端筛选仅H1与10月13日',
     `外部配合：${external}`],操作步骤:end==='guild'?['进入公会主播直播场次列表','点击H1本次S1记录进入场次详情','查看S1本场累计直播时长']:['进入后台直播场次列表','点击查询按钮','查看H1本次S1记录的直播时长'],预期结果:['S1最终直播时长为18:05减18:00，即5分钟']}};
  });
 }
 console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-cross-end-live-ending-observers.mjs`)}));
}
